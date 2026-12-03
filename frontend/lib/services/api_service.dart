import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/vital.dart';

class ApiService {
  final String baseUrl;
  ApiService({this.baseUrl = 'http://10.0.2.2:4000'});

  Future<List<VitalReading>> fetchVitals(String patientId) async {
    final res = await http.get(Uri.parse('$baseUrl/api/vitals/$patientId'));
    if (res.statusCode != 200) {
      throw Exception('Failed to load vitals (${res.statusCode})');
    }
    final List<dynamic> items = jsonDecode(res.body) as List<dynamic>;
    return items.map((e) => VitalReading.fromJson(e as Map<String, dynamic>)).toList();
  }
}
