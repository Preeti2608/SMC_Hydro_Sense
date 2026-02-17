import { demandForecastData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Brain, Clock, AlertTriangle } from "lucide-react";

const DemandForecast = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">Demand Forecasting</h1>
          <Badge className="bg-primary/20 text-primary border border-primary/30 text-[10px]">🤖 AI-Based</Badge>
        </div>
        <p className="text-xs text-muted-foreground">AI-powered demand prediction and peak hour analysis</p>
      </div>

      {/* Peak Hours & High Risk */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="scada-card">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-scada-amber" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Peak Demand Hours</span>
          </div>
          <div className="space-y-2">
            {demandForecastData.peakHours.map((h, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded bg-background border border-border">
                <div className="status-dot status-warning" />
                <span className="text-sm font-mono-data">{h}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="scada-card">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="h-4 w-4 text-scada-red" />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">High-Risk Zones</span>
          </div>
          <div className="space-y-2">
            {demandForecastData.highRiskZones.map((z, i) => (
              <div key={i} className="flex items-center gap-2 p-2 rounded bg-background border border-border">
                <div className="status-dot status-critical" />
                <span className="text-sm">{z}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Today Actual vs Predicted */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Today — Actual vs Predicted Demand</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandForecastData.today}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                <XAxis dataKey="hour" stroke="hsl(215 15% 55%)" fontSize={9} />
                <YAxis stroke="hsl(215 15% 55%)" fontSize={9} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                <Legend />
                <Line type="monotone" dataKey="actual" stroke="hsl(185 70% 50%)" strokeWidth={2} dot={false} name="Actual (m³/h)" />
                <Line type="monotone" dataKey="predicted" stroke="hsl(38 92% 50%)" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Predicted (m³/h)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Tomorrow Forecast */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Tomorrow — Forecasted Demand</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandForecastData.tomorrow}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                <XAxis dataKey="hour" stroke="hsl(215 15% 55%)" fontSize={9} />
                <YAxis stroke="hsl(215 15% 55%)" fontSize={9} />
                <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                <Line type="monotone" dataKey="predicted" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={false} name="Forecast (m³/h)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DemandForecast;
