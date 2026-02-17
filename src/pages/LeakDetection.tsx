import { leakSuspects } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Search, TrendingDown, Activity } from "lucide-react";

const LeakDetection = () => {
  const confidenceColor = (c: number) =>
    c >= 80 ? "text-scada-red" : c >= 60 ? "text-scada-amber" : "text-muted-foreground";
  const confidenceLabel = (c: number) =>
    c >= 80 ? "High" : c >= 60 ? "Medium" : "Low";

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Search className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">AI Leak Detection</h1>
        </div>
        <p className="text-xs text-muted-foreground">AI-powered analysis of pressure and flow patterns to detect suspected leaks</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {leakSuspects.map((leak) => (
          <Card key={leak.id} className="bg-card border-border hover:border-primary/30 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm">{leak.zoneName}</CardTitle>
                <Badge variant="outline" className={`text-[10px] ${
                  leak.confidence >= 80 ? "border-scada-red text-scada-red" :
                  leak.confidence >= 60 ? "border-scada-amber text-scada-amber" :
                  "border-muted-foreground text-muted-foreground"
                }`}>
                  {confidenceLabel(leak.confidence)} Confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Confidence Bar */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Detection Confidence</span>
                  <span className={`font-mono-data font-bold ${confidenceColor(leak.confidence)}`}>{leak.confidence}%</span>
                </div>
                <Progress
                  value={leak.confidence}
                  className="h-2 bg-secondary"
                />
              </div>

              {/* Indicators */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-2 rounded bg-background border border-border">
                  <TrendingDown className="h-4 w-4 text-scada-red" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Pressure Drop</p>
                    <p className="text-sm font-mono-data font-bold text-scada-red">{leak.pressureDrop} bar</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-background border border-border">
                  <Activity className="h-4 w-4 text-scada-amber" />
                  <div>
                    <p className="text-[10px] text-muted-foreground">Flow Spike</p>
                    <p className="text-sm font-mono-data font-bold text-scada-amber">+{leak.flowSpike}%</p>
                  </div>
                </div>
              </div>

              {/* Reason */}
              <div className="p-2 rounded bg-background border border-border">
                <p className="text-[10px] text-muted-foreground mb-1">AI Analysis</p>
                <p className="text-xs text-foreground leading-relaxed">{leak.reason}</p>
              </div>

              <p className="text-[10px] text-muted-foreground font-mono-data">Detected: {leak.detectedAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default LeakDetection;
