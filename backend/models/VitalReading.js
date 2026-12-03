const mongoose = require("mongoose");

const vitalReadingSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, index: true },
    heartRate: { type: Number, required: true },
    spo2: { type: Number, required: true },
    systolicBp: { type: Number, required: true },
    diastolicBp: { type: Number, required: true },
    temperatureC: { type: Number, default: 36.8 },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("VitalReading", vitalReadingSchema);
