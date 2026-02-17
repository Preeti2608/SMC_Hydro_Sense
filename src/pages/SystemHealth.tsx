import { systemLogs } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Activity, Database, Wifi, Cpu, Clock } from "lucide-react";

const services = [
  { name: "Data Pipeline", status: "online", icon: Activity, uptime: "99.7%" },
  { name: "Database", status: "online", icon: Database, uptime: "99.9%" },
  { name: "Sensor Network", status: "degraded", icon: Wifi, uptime: "97.2%" },
  { name: "AI Engine", status: "online", icon: Cpu, uptime: "99.5%" },
];

const SystemHealth = () => {
  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">System Health & Logs</h1>
        </div>
        <p className="text-xs text-muted-foreground">Monitor backend services and view system logs</p>
      </div>

      {/* Service Status */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {services.map(s => (
          <div key={s.name} className="scada-card">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs">{s.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`status-dot ${s.status === "online" ? "status-normal" : "status-warning"}`} />
              <span className={`text-sm font-bold ${s.status === "online" ? "text-scada-green" : "text-scada-amber"}`}>
                {s.status.toUpperCase()}
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 font-mono-data">Uptime: {s.uptime}</p>
          </div>
        ))}
      </div>

      {/* Last Data & Uptime */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="scada-card flex items-center gap-3">
          <Clock className="h-5 w-5 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Last Data Received</p>
            <p className="text-sm font-mono-data">2026-02-09 10:30:00</p>
          </div>
        </div>
        <div className="scada-card flex items-center gap-3">
          <Activity className="h-5 w-5 text-scada-green" />
          <div>
            <p className="text-xs text-muted-foreground">System Uptime</p>
            <p className="text-sm font-mono-data text-scada-green">14 days, 7 hours, 23 minutes</p>
          </div>
        </div>
      </div>

      {/* Logs */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">System Logs</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground text-[10px] uppercase">Timestamp</TableHead>
                <TableHead className="text-muted-foreground text-[10px] uppercase">Level</TableHead>
                <TableHead className="text-muted-foreground text-[10px] uppercase">Source</TableHead>
                <TableHead className="text-muted-foreground text-[10px] uppercase">Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {systemLogs.map(log => (
                <TableRow key={log.id} className="border-border">
                  <TableCell className="text-xs font-mono-data text-muted-foreground">{log.timestamp}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`text-[10px] ${
                      log.level === "error" ? "border-scada-red text-scada-red" :
                      log.level === "warning" ? "border-scada-amber text-scada-amber" :
                      "border-scada-green text-scada-green"
                    }`}>{log.level.toUpperCase()}</Badge>
                  </TableCell>
                  <TableCell className="text-xs">{log.source}</TableCell>
                  <TableCell className="text-xs">{log.message}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemHealth;
