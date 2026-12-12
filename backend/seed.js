require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
require("dotenv").config();
const mongoose = require("mongoose");
const { Tariff } = require("./models");

// Verified from KERC Tariff Order (FY2026-27, effective 01.04.2026):
// LT-1 Domestic energy charge ₹5.80/unit (flat) and fixed charge ₹150/kW/month.
const tariffs = [
  {
    code: "BESCOM-LT1",
    utility: "BESCOM",
    state: "Karnataka",
    fixedCharge: 150,
    slabs: [{ upTo: null, rate: 5.8 }]
  }
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  for (const t of tariffs) {
    await Tariff.findOneAndUpdate({ code: t.code }, t, { upsert: true });
  }
  console.log("Seeded verified tariffs");
  process.exit(0);
})();