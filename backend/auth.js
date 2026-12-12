const express = require("express");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");
const { User, Otp } = require("./models");

const router = express.Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const hash = (o) => crypto.createHash("sha256").update(o + process.env.JWT_SECRET).digest("hex");
const cleanPhone = (p) => String(p || "").replace(/\D/g, "").slice(-10);

async function sendSmsOtp(phone, otp) {
  // Real SMS delivery via Fast2SMS when FAST2SMS_API_KEY is configured
  if (!process.env.FAST2SMS_API_KEY) return;

  const url = new URL("https://www.fast2sms.com/dev/bulkV2");
  url.searchParams.set("authorization", process.env.FAST2SMS_API_KEY);
  url.searchParams.set("route", "otp");
  url.searchParams.set("variables_values", otp);
  url.searchParams.set("numbers", phone);

  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) {
    throw new Error("SMS gateway failed to send OTP");
  }
}

router.post("/send-otp", async (req, res) => {
  try {
    const phone = cleanPhone(req.body.phone);
    if (phone.length !== 10) {
      return res.status(400).json({ error: "Enter a valid 10-digit number" });
    }

    const otp = String(crypto.randomInt(100000, 1000000));
    await Otp.findOneAndUpdate(
      { phone },
      { hash: hash(otp), expiresAt: new Date(Date.now() + 5 * 60000), attempts: 0 },
      { upsert: true }
    );

    await sendSmsOtp(phone, otp);

    if (process.env.DEV_SHOW_OTP === "true") {
      console.log(`[DEV] OTP for ${phone}: ${otp}`);
    }

    res.json({
      ok: true,
      ...(process.env.DEV_SHOW_OTP === "true" && { devOtp: otp }),
    });
  } catch (e) {
    res.status(500).json({ error: e.message || "Failed to send OTP" });
  }
});

router.post("/verify-otp", async (req, res) => {
  const phone = cleanPhone(req.body.phone);
  const rec = await Otp.findOne({ phone });
  if (!rec || rec.expiresAt < new Date() || rec.attempts >= 5) {
    return res.status(400).json({ error: "OTP expired. Request a new one." });
  }
  if (rec.hash !== hash(String(req.body.otp || ""))) {
    await Otp.updateOne({ phone }, { $inc: { attempts: 1 } });
    return res.status(400).json({ error: "Wrong OTP" });
  }
  await Otp.deleteOne({ phone });
  const user = await User.findOneAndUpdate(
    { phone },
    { $setOnInsert: { phone, language: req.body.language || "en" } },
    { upsert: true, new: true }
  );
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
  res.json({ token, user });
});

// Real Gmail / Google ID Token Login
router.post("/google", async (req, res) => {
  try {
    const { credential, language } = req.body || {};
    if (!credential) {
      return res.status(400).json({ error: "Google credential is required" });
    }
    if (!process.env.GOOGLE_CLIENT_ID) {
      return res.status(500).json({ error: "GOOGLE_CLIENT_ID not configured" });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload?.email || !payload.email_verified) {
      return res.status(401).json({ error: "Verified Google email required" });
    }

    const email = payload.email.toLowerCase();
    const user = await User.findOneAndUpdate(
      { email },
      {
        $setOnInsert: {
          email,
          name: payload.name || email.split("@")[0],
          language: language || "en",
        },
      },
      { upsert: true, new: true }
    );

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, user });
  } catch {
    res.status(401).json({ error: "Google sign-in failed" });
  }
});
function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = { router, requireAuth };