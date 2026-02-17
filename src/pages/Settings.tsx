import { useState } from "react";
import { zones } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Settings as SettingsIcon, Save } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [pressureMin, setPressureMin] = useState(1.5);
  const [pressureMax, setPressureMax] = useState(4.5);
  const [flowMin, setFlowMin] = useState(100);
  const [flowMax, setFlowMax] = useState(600);

  if (role !== "admin") {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-muted-foreground">Admin access required</p>
        <Button variant="outline" onClick={() => navigate("/dashboard")}>Back to Dashboard</Button>
      </div>
    );
  }

  const handleSave = () => {
    toast.success("Settings saved successfully");
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <SettingsIcon className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">Settings & Configuration</h1>
        </div>
        <p className="text-xs text-muted-foreground">Configure thresholds, alert rules, and zone metadata</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Pressure Thresholds */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Pressure Thresholds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">Min Pressure (bar): <span className="font-mono-data text-foreground">{pressureMin}</span></Label>
              <Slider value={[pressureMin]} onValueChange={([v]) => setPressureMin(v)} min={0} max={3} step={0.1} className="mt-2" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Max Pressure (bar): <span className="font-mono-data text-foreground">{pressureMax}</span></Label>
              <Slider value={[pressureMax]} onValueChange={([v]) => setPressureMax(v)} min={3} max={6} step={0.1} className="mt-2" />
            </div>
          </CardContent>
        </Card>

        {/* Flow Thresholds */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Flow Rate Thresholds</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">Min Flow (m³/h): <span className="font-mono-data text-foreground">{flowMin}</span></Label>
              <Slider value={[flowMin]} onValueChange={([v]) => setFlowMin(v)} min={0} max={300} step={10} className="mt-2" />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Max Flow (m³/h): <span className="font-mono-data text-foreground">{flowMax}</span></Label>
              <Slider value={[flowMax]} onValueChange={([v]) => setFlowMax(v)} min={300} max={1000} step={10} className="mt-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Zone Metadata */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm">Zone Metadata</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3">
            {zones.slice(0, 4).map(z => (
              <div key={z.id} className="grid grid-cols-4 gap-3 items-center p-2 rounded bg-background border border-border">
                <Input defaultValue={z.name} className="bg-card border-border text-xs" />
                <Input defaultValue={z.elevation.toString()} className="bg-card border-border text-xs" placeholder="Elevation" />
                <Input defaultValue={z.population.toString()} className="bg-card border-border text-xs" placeholder="Population" />
                <span className="text-xs text-muted-foreground">ID: {z.id}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Button onClick={handleSave} className="gap-2">
        <Save className="h-4 w-4" />
        Save Configuration
      </Button>
    </div>
  );
};

export default Settings;
