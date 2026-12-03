/**
 * Real-time clinical threshold evaluation for incoming patient vitals.
 */
function evaluateVitals({ heartRate, spo2, systolicBp, diastolicBp }) {
  const alerts = [];

  if (typeof spo2 === "number" && spo2 < 92) {
    alerts.push({
      severity: "CRITICAL",
      metric: "SpO2",
      value: spo2,
      message: `Critical hypoxia detected: SpO2 dropped to ${spo2}%`,
    });
  }
  if (typeof heartRate === "number" && (heartRate > 120 || heartRate < 45)) {
    alerts.push({
      severity: "CRITICAL",
      metric: "HeartRate",
      value: heartRate,
      message: `Abnormal heart rate detected: ${heartRate} bpm`,
    });
  }
  if (typeof systolicBp === "number" && (systolicBp >= 160 || systolicBp < 85)) {
    alerts.push({
      severity: "HIGH",
      metric: "BloodPressure",
      value: `${systolicBp}/${diastolicBp || "--"}`,
      message: `Blood pressure outside safe range: ${systolicBp}/${diastolicBp || "--"} mmHg`,
    });
  }

  return alerts;
}

module.exports = { evaluateVitals };
