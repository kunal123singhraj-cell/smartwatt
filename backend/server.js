require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { Tariff, Reading, User } = require("./models");
const { router: authRouter, requireAuth } = require("./auth");
const { calcBill, applianceBreakdown, predict } = require("./calc");

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "*" }));
app.use(express.json());
app.use("/api/auth", authRouter);

const getTariff = async (code) => Tariff.findOne({ code: code || "BESCOM-LT1" }).lean();
const wrap = (fn) => (req, res) => fn(req, res).catch(e => res.status(500).json({ error: e.message }));

app.get("/api/health", (_, res) => res.json({ ok: true, db: mongoose.connection.readyState === 1 }));

app.get("/api/tariffs", wrap(async (_, res) => res.json(await Tariff.find().select("code utility state").lean())));

app.post("/api/bill", requireAuth, wrap(async (req, res) => {
  const { units, tariffCode } = req.body;
  if (!(units >= 0)) return res.status(400).json({ error: "units must be a number >= 0" });
  const t = await getTariff(tariffCode);
  if (!t) return res.status(404).json({ error: "Tariff not found. Run: npm run seed" });
  const bill = calcBill(units, t);
  await Reading.create({ user: req.user.id, units, tariffCode: t.code, bill: bill.total });
  res.json(bill);
}));

app.post("/api/appliances/breakdown", requireAuth, wrap(async (req, res) => {
  const { appliances, days = 30, tariffCode } = req.body;
  if (!Array.isArray(appliances) || !appliances.length) return res.status(400).json({ error: "appliances[] required" });
  const t = await getTariff(tariffCode);
  if (!t) return res.status(404).json({ error: "Tariff not found" });
  res.json(applianceBreakdown(appliances, days, t));
}));

app.post("/api/predict", requireAuth, wrap(async (req, res) => {
  const { unitsSoFar, dayOfCycle, cycleDays = 30, tariffCode } = req.body;
  if (!(unitsSoFar >= 0) || !(dayOfCycle > 0)) return res.status(400).json({ error: "unitsSoFar and dayOfCycle required" });
  const t = await getTariff(tariffCode);
  if (!t) return res.status(404).json({ error: "Tariff not found" });
  res.json(predict(unitsSoFar, dayOfCycle, cycleDays, t));
}));

app.get("/api/me", requireAuth, wrap(async (req, res) => res.json(await User.findById(req.user.id))));
app.patch("/api/me", requireAuth, wrap(async (req, res) => {
  const { name, language, tariffCode } = req.body;
  res.json(await User.findByIdAndUpdate(req.user.id, { $set: { ...(name && { name }), ...(language && { language }), ...(tariffCode && { tariffCode }) } }, { new: true }));
}));
app.get("/api/readings", requireAuth, wrap(async (req, res) => res.json(await Reading.find({ user: req.user.id }).sort({ date: -1 }).limit(20))));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("SMARTWATT API running")))
  .catch(e => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
