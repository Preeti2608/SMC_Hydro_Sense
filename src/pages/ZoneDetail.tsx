import { useParams, useNavigate } from "react-router-dom";
import { zones, alerts, generatePressureHistory } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Gauge, Droplets, MapPin, Users } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { useMemo } from "react";

const ZoneDetail = () => {
  const { zoneId } = useParams();
  const navigate = useNavigate();
  const zone = zones.find(z => z.id === zoneId);
  const zoneAlerts = alerts.filter(a => a.zoneId === zoneId);
  const pressureData = useMemo(() => generatePressureHistory(zone?.pressure || 2.5), [zoneId]);

  if (!zone) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-muted-foreground">Zone not found</p>
        <Button variant="outline" onClick={() => navigate("/zones")}>Back to Zones</Button>
      </div>
    );
  }

  const statusColor = zone.status === "normal" ? "text-scada-green" : zone.status === "warning" ? "text-scada-amber" : "text-scada-red";
  const gaugePercent = Math.min((zone.pressure / 5) * 100, 100);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/zones")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">{zone.name}</h1>
          <p className="text-xs text-muted-foreground">Zone ID: {zone.id} • Elevation: {zone.elevation}m</p>
        </div>
        <Badge variant="outline" className={`ml-auto text-xs ${statusColor} border-current`}>
          {zone.status.toUpperCase()}
        </Badge>
      </div>

      {/* Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: Gauge, label: "Pressure", value: `${zone.pressure} bar`, color: statusColor },
          { icon: Droplets, label: "Flow Rate", value: `${zone.flowRate} m³/h`, color: "text-primary" },
          { icon: MapPin, label: "Elevation", value: `${zone.elevation}m`, color: "text-muted-foreground" },
          { icon: Users, label: "Population", value: zone.population.toLocaleString(), color: "text-muted-foreground" },
        ].map(s => (
          <div key={s.label} className="scada-card">
            <div className="flex items-center gap-2 mb-1">
              <s.icon className={`h-4 w-4 ${s.color}`} />
              <span className="text-[10px] text-muted-foreground uppercase">{s.label}</span>
            </div>
            <p className={`text-xl font-bold font-mono-data ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Pressure Gauge + Status */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Pressure Gauge</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <svg viewBox="0 0 200 120" className="w-48 h-28">
              {/* Background arc */}
              <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="hsl(220 15% 18%)" strokeWidth="12" strokeLinecap="round" />
              {/* Value arc */}
              <path
                d="M 20 100 A 80 80 0 0 1 180 100"
                fill="none"
                stroke={zone.status === "normal" ? "hsl(142 71% 45%)" : zone.status === "warning" ? "hsl(38 92% 50%)" : "hsl(0 72% 51%)"}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={`${gaugePercent * 2.51} 251`}
              />
              <text x="100" y="85" textAnchor="middle" fill="hsl(200 20% 90%)" fontSize="28" fontFamily="monospace" fontWeight="bold">
                {zone.pressure}
              </text>
              <text x="100" y="105" textAnchor="middle" fill="hsl(215 15% 55%)" fontSize="12">bar</text>
            </svg>
            <p className={`text-sm font-medium mt-2 ${statusColor}`}>
              {zone.status === "normal" ? "Pressure stable" : zone.status === "warning" ? "Pressure below optimal" : "Critical — immediate attention required"}
            </p>
          </CardContent>
        </Card>

        {/* 24h Pressure Chart */}
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">24-Hour Pressure Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pressureData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                  <XAxis dataKey="hour" stroke="hsl(215 15% 55%)" fontSize={9} />
                  <YAxis stroke="hsl(215 15% 55%)" fontSize={9} domain={[0, 5]} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                  <Area type="monotone" dataKey="pressure" stroke="hsl(185 70% 50%)" fill="hsl(185 70% 50% / 0.1)" strokeWidth={2} name="Pressure (bar)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Flow Trend */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Flow Rate Trend (24h)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pressureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                <XAxis dataKey="hour" stroke="hsl(215 15% 55%)" fontSize={9} />
                <YAxis stroke="hsl(215 15% 55%)" fontSize={9} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                <Line type="monotone" dataKey="flow" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={false} name="Flow (m³/h)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Zone Alert History */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Alert History</CardTitle>
        </CardHeader>
        <CardContent>
          {zoneAlerts.length === 0 ? (
            <p className="text-sm text-muted-foreground">No alerts recorded for this zone</p>
          ) : (
            <div className="space-y-2">
              {zoneAlerts.map(a => (
                <div key={a.id} className="flex items-center justify-between p-2 rounded bg-background border border-border">
                  <div>
                    <p className="text-xs font-medium">{a.type}</p>
                    <p className="text-[10px] text-muted-foreground">{a.message}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className={`text-[10px] ${
                      a.status === "open" ? "border-scada-red text-scada-red" :
                      a.status === "acknowledged" ? "border-scada-amber text-scada-amber" :
                      "border-scada-green text-scada-green"
                    }`}>{a.status}</Badge>
                    <p className="text-[10px] text-muted-foreground font-mono-data mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ZoneDetail;
