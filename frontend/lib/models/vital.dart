class VitalReading {
  final String patientId;
  final int heartRate;
  final int spo2;
  final int systolicBp;
  final int diastolicBp;
  final DateTime recordedAt;

  VitalReading({
    required this.patientId,
    required this.heartRate,
    required this.spo2,
    required this.systolicBp,
    required this.diastolicBp,
    required this.recordedAt,
  });

  factory VitalReading.fromJson(Map<String, dynamic> json) {
    return VitalReading(
      patientId: json['patientId'] as String,
      heartRate: (json['heartRate'] as num).toInt(),
      spo2: (json['spo2'] as num).toInt(),
      systolicBp: (json['systolicBp'] as num).toInt(),
      diastolicBp: (json['diastolicBp'] as num).toInt(),
      recordedAt: DateTime.parse(json['recordedAt'] as String),
    );
  }
}
