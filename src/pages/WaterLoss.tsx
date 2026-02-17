import { waterLossData } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { Droplets } from "lucide-react";

const COLORS = [
  "hsl(185 70% 50%)", "hsl(142 71% 45%)", "hsl(38 92% 50%)", "hsl(0 72% 51%)",
  "hsl(260 60% 55%)", "hsl(200 70% 50%)", "hsl(30 80% 55%)", "hsl(330 65% 50%)",
  "hsl(170 60% 45%)", "hsl(50 80% 50%)", "hsl(280 55% 50%)", "hsl(10 70% 50%)",
];

const WaterLoss = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Droplets className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">Water Loss Analytics</h1>
        </div>
        <p className="text-xs text-muted-foreground">Non-Revenue Water analysis and loss tracking</p>
      </div>

      {/* NRW Big Number */}
      <div className="scada-card text-center py-6">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Non-Revenue Water (NRW)</p>
        <p className="text-5xl font-bold font-mono-data text-scada-amber">{waterLossData.nrwPercentage}%</p>
        <p className="text-xs text-muted-foreground mt-2">of total water input is lost before reaching consumers</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Input vs Output */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Input vs Output (Weekly)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={waterLossData.daily}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                  <XAxis dataKey="day" stroke="hsl(215 15% 55%)" fontSize={10} />
                  <YAxis stroke="hsl(215 15% 55%)" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                  <Legend />
                  <Bar dataKey="input" fill="hsl(185 70% 50%)" name="Input (m³)" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="output" fill="hsl(142 71% 45%)" name="Output (m³)" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Daily Loss Trend */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Daily Loss Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={waterLossData.daily}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 18%)" />
                  <XAxis dataKey="day" stroke="hsl(215 15% 55%)" fontSize={10} />
                  <YAxis stroke="hsl(215 15% 55%)" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
                  <Line type="monotone" dataKey="loss" stroke="hsl(0 72% 51%)" strokeWidth={2} dot name="Loss (m³)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone-wise Loss Pie */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Zone-wise Loss Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={waterLossData.zoneWise}
                  dataKey="loss"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  label={({ name, loss }) => `${name}: ${loss}%`}
                  labelLine
                  fontSize={9}
                >
                  {waterLossData.zoneWise.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "6px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WaterLoss;
