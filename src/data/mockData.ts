export type ZoneStatus = "normal" | "warning" | "critical";
export type AlertSeverity = "low" | "medium" | "high" | "critical";
export type AlertStatus = "open" | "acknowledged" | "resolved";
export type UserRole = "admin" | "operator";

export interface Zone {
  id: string;
  name: string;
  pressure: number;
  flowRate: number;
  status: ZoneStatus;
  lastUpdated: string;
  lat: number;
  lng: number;
  elevation: number;
  population: number;
}

export interface Alert {
  id: string;
  type: string;
  zoneId: string;
  zoneName: string;
  severity: AlertSeverity;
  time: string;
  status: AlertStatus;
  message: string;
}

export interface LeakSuspect {
  id: string;
  zoneId: string;
  zoneName: string;
  confidence: number;
  reason: string;
  detectedAt: string;
  pressureDrop: number;
  flowSpike: number;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
  source: string;
}

export const zones: Zone[] = [
  { id: "z1", name: "Hotgi Road", pressure: 3.2, flowRate: 450, status: "normal", lastUpdated: "2026-02-09 10:30", lat: 17.68, lng: 75.92, elevation: 480, population: 45000 },
  { id: "z2", name: "Akkalkot Road", pressure: 1.8, flowRate: 320, status: "warning", lastUpdated: "2026-02-09 10:28", lat: 17.66, lng: 75.94, elevation: 510, population: 38000 },
  { id: "z3", name: "Vijapur Road", pressure: 0.9, flowRate: 180, status: "critical", lastUpdated: "2026-02-09 10:25", lat: 17.70, lng: 75.88, elevation: 530, population: 52000 },
  { id: "z4", name: "Jule Solapur", pressure: 2.9, flowRate: 410, status: "normal", lastUpdated: "2026-02-09 10:30", lat: 17.64, lng: 75.90, elevation: 475, population: 61000 },
  { id: "z5", name: "Kumatha Naka", pressure: 2.1, flowRate: 350, status: "warning", lastUpdated: "2026-02-09 10:27", lat: 17.67, lng: 75.91, elevation: 495, population: 33000 },
  { id: "z6", name: "Budhwar Peth", pressure: 3.5, flowRate: 480, status: "normal", lastUpdated: "2026-02-09 10:30", lat: 17.66, lng: 75.90, elevation: 470, population: 42000 },
  { id: "z7", name: "Railway Lines", pressure: 2.8, flowRate: 390, status: "normal", lastUpdated: "2026-02-09 10:29", lat: 17.65, lng: 75.91, elevation: 465, population: 29000 },
  { id: "z8", name: "Murarji Peth", pressure: 1.5, flowRate: 250, status: "critical", lastUpdated: "2026-02-09 10:22", lat: 17.69, lng: 75.93, elevation: 540, population: 36000 },
  { id: "z9", name: "Saat Rasta", pressure: 3.1, flowRate: 440, status: "normal", lastUpdated: "2026-02-09 10:30", lat: 17.67, lng: 75.89, elevation: 472, population: 48000 },
  { id: "z10", name: "Degaon", pressure: 2.3, flowRate: 310, status: "warning", lastUpdated: "2026-02-09 10:26", lat: 17.72, lng: 75.86, elevation: 520, population: 22000 },
  { id: "z11", name: "Chincholi", pressure: 3.4, flowRate: 460, status: "normal", lastUpdated: "2026-02-09 10:30", lat: 17.63, lng: 75.92, elevation: 468, population: 31000 },
  { id: "z12", name: "Shelgi", pressure: 1.2, flowRate: 200, status: "critical", lastUpdated: "2026-02-09 10:20", lat: 17.71, lng: 75.95, elevation: 550, population: 27000 },
];

export const alerts: Alert[] = [
  { id: "a1", type: "Low Pressure", zoneId: "z3", zoneName: "Vijapur Road", severity: "critical", time: "2026-02-09 10:15", status: "open", message: "Pressure dropped below 1.0 bar" },
  { id: "a2", type: "Leak Suspected", zoneId: "z8", zoneName: "Murarji Peth", severity: "high", time: "2026-02-09 09:45", status: "open", message: "Abnormal flow pattern detected" },
  { id: "a3", type: "Low Pressure", zoneId: "z12", zoneName: "Shelgi", severity: "critical", time: "2026-02-09 09:30", status: "acknowledged", message: "Pressure below threshold for 2 hours" },
  { id: "a4", type: "Flow Anomaly", zoneId: "z2", zoneName: "Akkalkot Road", severity: "medium", time: "2026-02-09 08:50", status: "open", message: "Flow rate inconsistency detected" },
  { id: "a5", type: "Sensor Offline", zoneId: "z5", zoneName: "Kumatha Naka", severity: "low", time: "2026-02-09 08:20", status: "resolved", message: "Pressure sensor temporarily offline" },
  { id: "a6", type: "Leak Suspected", zoneId: "z10", zoneName: "Degaon", severity: "high", time: "2026-02-09 07:15", status: "acknowledged", message: "Sudden pressure drop with flow spike" },
  { id: "a7", type: "High Pressure", zoneId: "z6", zoneName: "Budhwar Peth", severity: "medium", time: "2026-02-09 06:00", status: "resolved", message: "Pressure exceeded upper threshold" },
  { id: "a8", type: "Low Pressure", zoneId: "z8", zoneName: "Murarji Peth", severity: "critical", time: "2026-02-09 05:30", status: "open", message: "Critical low pressure in tail-end zone" },
];

export const leakSuspects: LeakSuspect[] = [
  { id: "l1", zoneId: "z8", zoneName: "Murarji Peth", confidence: 87, reason: "Sudden pressure drop of 1.8 bar with simultaneous flow spike of 40%. Pattern matches pipe burst signature.", detectedAt: "2026-02-09 09:45", pressureDrop: 1.8, flowSpike: 40 },
  { id: "l2", zoneId: "z3", zoneName: "Vijapur Road", confidence: 72, reason: "Gradual pressure decline over 3 hours with increasing flow. Consistent with underground leak.", detectedAt: "2026-02-09 08:00", pressureDrop: 1.1, flowSpike: 22 },
  { id: "l3", zoneId: "z10", zoneName: "Degaon", confidence: 65, reason: "Night-time flow anomaly detected. Flow rate 35% higher than expected during low-demand hours.", detectedAt: "2026-02-09 03:00", pressureDrop: 0.6, flowSpike: 35 },
  { id: "l4", zoneId: "z12", zoneName: "Shelgi", confidence: 54, reason: "Intermittent pressure fluctuations suggest possible valve malfunction or minor leak.", detectedAt: "2026-02-09 07:30", pressureDrop: 0.4, flowSpike: 15 },
];

export const systemLogs: SystemLog[] = [
  { id: "log1", timestamp: "2026-02-09 10:30:00", level: "info", message: "Data pipeline sync completed successfully", source: "Data Pipeline" },
  { id: "log2", timestamp: "2026-02-09 10:28:15", level: "warning", message: "Sensor Z2-P1 response time exceeded 5s threshold", source: "Sensor Network" },
  { id: "log3", timestamp: "2026-02-09 10:25:00", level: "error", message: "Failed to read sensor Z3-F2 — connection timeout", source: "Sensor Network" },
  { id: "log4", timestamp: "2026-02-09 10:20:00", level: "info", message: "Alert A3 acknowledged by operator", source: "Alert Engine" },
  { id: "log5", timestamp: "2026-02-09 10:15:00", level: "error", message: "Pressure threshold breach detected in Zone Z3", source: "Alert Engine" },
  { id: "log6", timestamp: "2026-02-09 10:10:00", level: "info", message: "Database backup completed", source: "Database" },
  { id: "log7", timestamp: "2026-02-09 09:45:00", level: "warning", message: "AI model detected anomaly pattern in Zone Z8", source: "AI Engine" },
  { id: "log8", timestamp: "2026-02-09 09:30:00", level: "info", message: "System health check passed — all services operational", source: "System Monitor" },
];

// Generate 24-hour pressure data for charts
export function generatePressureHistory(baseValue: number, variance: number = 0.5) {
  return Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    pressure: +(baseValue + (Math.random() - 0.5) * variance * 2).toFixed(2),
    flow: +(baseValue * 130 + (Math.random() - 0.5) * 80).toFixed(0),
  }));
}

export function generateSystemTrend() {
  return Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    avgPressure: +(2.4 + Math.sin(i / 4) * 0.6 + (Math.random() - 0.5) * 0.3).toFixed(2),
    totalFlow: +(3800 + Math.sin(i / 3) * 600 + (Math.random() - 0.5) * 200).toFixed(0),
  }));
}

export const waterLossData = {
  daily: Array.from({ length: 7 }, (_, i) => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const input = 4500 + Math.random() * 500;
    const output = input * (0.68 + Math.random() * 0.1);
    return { day: days[i], input: +input.toFixed(0), output: +output.toFixed(0), loss: +(input - output).toFixed(0) };
  }),
  zoneWise: zones.map(z => ({
    name: z.name,
    loss: +(5 + Math.random() * 30).toFixed(1),
  })),
  nrwPercentage: 28.4,
};

export const demandForecastData = {
  today: Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    actual: +(2000 + Math.sin((i - 6) / 3) * 1500 + Math.random() * 300).toFixed(0),
    predicted: +(2000 + Math.sin((i - 6) / 3) * 1500 + (Math.random() - 0.5) * 100).toFixed(0),
  })),
  tomorrow: Array.from({ length: 24 }, (_, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    predicted: +(2100 + Math.sin((i - 6) / 3) * 1600 + (Math.random() - 0.5) * 100).toFixed(0),
  })),
  peakHours: ["07:00 - 09:00", "18:00 - 21:00"],
  highRiskZones: ["Vijapur Road", "Murarji Peth", "Shelgi"],
};
