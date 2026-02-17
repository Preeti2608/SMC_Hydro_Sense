import { useState } from "react";
import { alerts as initialAlerts } from "@/data/mockData";
import type { Alert, AlertStatus } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const Alerts = () => {
  const { role } = useAuth();
  const [alertList, setAlertList] = useState<Alert[]>(initialAlerts);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sevFilter, setSevFilter] = useState<string>("all");

  const filtered = alertList.filter(a => {
    return (statusFilter === "all" || a.status === statusFilter) &&
           (sevFilter === "all" || a.severity === sevFilter);
  });

  const updateStatus = (id: string, status: AlertStatus) => {
    setAlertList(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast.success(`Alert ${id} marked as ${status}`);
  };

  const sevBadge = (s: string) => {
    const cls = s === "critical" ? "border-scada-red text-scada-red" :
      s === "high" ? "border-scada-amber text-scada-amber" :
      s === "medium" ? "border-primary text-primary" :
      "border-muted-foreground text-muted-foreground";
    return <Badge variant="outline" className={`text-[10px] ${cls}`}>{s.toUpperCase()}</Badge>;
  };

  const statusBadge = (s: string) => {
    const cls = s === "open" ? "bg-scada-red/20 text-scada-red border-scada-red/30" :
      s === "acknowledged" ? "bg-scada-amber/20 text-scada-amber border-scada-amber/30" :
      "bg-scada-green/20 text-scada-green border-scada-green/30";
    return <Badge variant="outline" className={`text-[10px] ${cls}`}>{s.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Alerts & Incidents</h1>
        <p className="text-xs text-muted-foreground">Manage and track all system alerts</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex gap-1">
          <span className="text-xs text-muted-foreground self-center mr-1">Status:</span>
          {["all", "open", "acknowledged", "resolved"].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-2 py-1 rounded text-[10px] transition-colors ${statusFilter === s ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary text-muted-foreground"}`}>
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-1">
          <span className="text-xs text-muted-foreground self-center mr-1">Severity:</span>
          {["all", "critical", "high", "medium", "low"].map(s => (
            <button key={s} onClick={() => setSevFilter(s)}
              className={`px-2 py-1 rounded text-[10px] transition-colors ${sevFilter === s ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary text-muted-foreground"}`}>
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="scada-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground text-[10px] uppercase">Type</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Zone</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Severity</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Time</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Status</TableHead>
              {role === "admin" && <TableHead className="text-muted-foreground text-[10px] uppercase">Actions</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map(a => (
              <TableRow key={a.id} className="border-border">
                <TableCell className="text-sm">{a.type}</TableCell>
                <TableCell className="text-sm">{a.zoneName}</TableCell>
                <TableCell>{sevBadge(a.severity)}</TableCell>
                <TableCell className="text-xs font-mono-data text-muted-foreground">{a.time}</TableCell>
                <TableCell>{statusBadge(a.status)}</TableCell>
                {role === "admin" && (
                  <TableCell>
                    <div className="flex gap-1">
                      {a.status === "open" && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-scada-amber text-scada-amber hover:bg-scada-amber/10"
                          onClick={() => updateStatus(a.id, "acknowledged")}>Acknowledge</Button>
                      )}
                      {a.status !== "resolved" && (
                        <Button size="sm" variant="outline" className="text-[10px] h-6 px-2 border-scada-green text-scada-green hover:bg-scada-green/10"
                          onClick={() => updateStatus(a.id, "resolved")}>Resolve</Button>
                      )}
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Alerts;
