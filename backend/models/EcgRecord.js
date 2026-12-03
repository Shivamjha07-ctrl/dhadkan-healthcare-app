const mongoose = require("mongoose");

const ecgRecordSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, index: true },
    filePath: { type: String, required: true },
    notes: { type: String, default: "" },
    uploadedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("EcgRecord", ecgRecordSchema);
