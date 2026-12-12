const mongoose = require("mongoose");

const Tariff = mongoose.model("Tariff", new mongoose.Schema({
  code: { type: String, unique: true },   // e.g. "BESCOM-LT1"
  utility: String,
  state: String,
  fixedCharge: { type: Number, default: 0 },
  slabs: [{ upTo: Number, rate: Number }]  // upTo: null = no limit
}));

const Appliance = mongoose.model("Appliance", new mongoose.Schema({
  name: String, watts: Number, hoursPerDay: Number, qty: { type: Number, default: 1 }
}, { timestamps: true }));

const Reading = mongoose.model("Reading", new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, date: { type: Date, default: Date.now }, units: Number, tariffCode: String, bill: Number
}));

const User = mongoose.model("User", new mongoose.Schema({
  phone: { type: String, unique: true }, name: String,
  language: { type: String, default: "en" }, tariffCode: { type: String, default: "BESCOM-LT1" }
}, { timestamps: true }));

const Otp = mongoose.model("Otp", new mongoose.Schema({
  phone: { type: String, unique: true }, hash: String, expiresAt: Date, attempts: { type: Number, default: 0 }
}));

module.exports = { Tariff, Appliance, Reading, User, Otp };
