import { zones, alerts, generateSystemTrend } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, AlertTriangle, Droplets, Activity, Gauge, TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
//added
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";


const Dashboard = () => {
  const navigate = useNavigate();
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) {
      navigate("/");
    }
  });

  return () => unsubscribe();
}, [navigate]);

  const systemTrend = useMemo(() => generateSystemTrend(), []);

  const totalZones = zones.length;
  const lowPressureZones = zones.filter(z => z.status !== "normal").length;
  const activeAlerts = alerts.filter(a => a.status !== "resolved").length;
  const waterLoss = 28.4;
  const totalFlow = zones.reduce((sum, z) => sum + z.flowRate, 0);

  const summaryCards = [
    { label: "Total Zones", value: totalZones, icon: MapPin, color: "text-primary" },
    { label: "Low Pressure Zones", value: lowPressureZones, icon: AlertTriangle, color: "text-scada-amber" },
    { label: "Active Alerts", value: activeAlerts, icon: Activity, color: "text-scada-red" },
    { label: "Water Loss", value: `${waterLoss}%`, icon: Droplets, color: "text-scada-amber" },
    { label: "System Status", value: activeAlerts > 5 ? "Warning" : "Normal", icon: Gauge, color: activeAlerts > 5 ? "text-scada-amber" : "text-scada-green" },
    { label: "Total Flow", value: `${totalFlow} m³/h`, icon: TrendingUp, color: "text-primary" },
  ];

  const statusColor = (s: string) =>
    s === "normal" ? "bg-scada-green" : s === "warning" ? "bg-scada-amber" : "bg-scada-red";
  const statusGlow = (s: string) =>
    s === "normal" ? "glow-green" : s === "warning" ? "glow-amber" : "glow-red";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold">System Dashboard</h1>
        <p className="text-xs text-muted-foreground">Real-time overview of Solapur water distribution network</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {summaryCards.map((c) => (
          <div key={c.label} className="scada-card">
            <div className="flex items-center gap-2 mb-2">
              <c.icon className={`h-4 w-4 ${c.color}`} />
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{c.label}</span>
            </div>
            <p className={`text-2xl font-bold font-mono-data ${c.color}`}>{c.value}</p>
          </div>
        ))}
      </div>

      {/* Map + Chart Row */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* City Zone Map */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Zone Map — Solapur City</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full h-[320px] bg-background rounded-md border border-border overflow-hidden">
              {/* Simple SVG-based map representation */}
              <svg viewBox="0 0 400 300" className="w-full h-full">
                {/* Grid lines */}
                {Array.from({ length: 10 }, (_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 30} x2="400" y2={i * 30} stroke="hsl(220 15% 15%)" strokeWidth="0.5" />
                ))}
                {Array.from({ length: 14 }, (_, i) => (
                  <line key={`v${i}`} x1={i * 30} y1="0" x2={i * 30} y2="300" stroke="hsl(220 15% 15%)" strokeWidth="0.5" />
                ))}
                {/* Zone markers */}
                {zones.map((z, i) => {
                  const x = 50 + (i % 4) * 85 + (i > 7 ? 20 : 0);
                  const y = 50 + Math.floor(i / 4) * 80;
                  const fill = z.status === "normal" ? "hsl(142 71% 45%)" : z.status === "warning" ? "hsl(38 92% 50%)" : "hsl(0 72% 51%)";
                  return (
                    <g key={z.id} onClick={() => navigate(`/zones/${z.id}`)} className="cursor-pointer">
                      <circle cx={x} cy={y} r="14" fill={fill} opacity="0.2" />
                      <circle cx={x} cy={y} r="8" fill={fill} opacity="0.6" className={z.status === "critical" ? "animate-pulse-glow" : ""} />
                      <circle cx={x} cy={y} r="4" fill={fill} />
                      <text x={x} y={y + 24} textAnchor="middle" fill="hsl(200 20% 70%)" fontSize="8" fontFamily="sans-serif">
                        {z.name.length > 12 ? z.name.slice(0, 12) + "…" : z.name}
                      </text>
                      <text x={x} y={y + 34} textAnchor="middle" fill={fill} fontSize="7" fontFamily="monospace">
                        {z.pressure} bar
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </CardContent>
        </Card>

        {/* System Pressure Trend */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">System Pressure Trend (24h)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={systemTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                  <XAxis dataKey="hour" stroke="hsl(215 15% 55%)" fontSize={10} />
                  <YAxis stroke="hsl(215 15% 55%)" fontSize={10} />
                  <Tooltip
                    contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }}
                    labelStyle={{ color: "hsl(200 20% 90%)" }}
                  />
                  <Line type="monotone" dataKey="avgPressure" stroke="hsl(185 70% 50%)" strokeWidth={2} dot={false} name="Avg Pressure (bar)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts Ticker */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Recent Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {alerts.filter(a => a.status !== "resolved").slice(0, 5).map((a) => (
              <div key={a.id} className="flex items-center justify-between p-2 rounded bg-background border border-border">
                <div className="flex items-center gap-3">
                  <div className={`status-dot ${a.severity === "critical" ? "status-critical" : a.severity === "high" ? "status-warning" : "status-normal"}`} />
                  <div>
                    <p className="text-xs font-medium">{a.type} — {a.zoneName}</p>
                    <p className="text-[10px] text-muted-foreground">{a.message}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className={`text-[10px] ${
                    a.severity === "critical" ? "border-scada-red text-scada-red" :
                    a.severity === "high" ? "border-scada-amber text-scada-amber" :
                    "border-muted-foreground text-muted-foreground"
                  }`}>
                    {a.severity}
                  </Badge>
                  <p className="text-[10px] text-muted-foreground mt-0.5 font-mono-data">{a.time.split(" ")[1]}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
