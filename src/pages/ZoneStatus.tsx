import { zones } from "@/data/mockData";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";

const ZoneStatus = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = zones.filter(z => {
    const matchesSearch = z.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || z.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusBadge = (s: string) => {
    const cls = s === "normal"
      ? "bg-scada-green/20 text-scada-green border-scada-green/30"
      : s === "warning"
      ? "bg-scada-amber/20 text-scada-amber border-scada-amber/30"
      : "bg-scada-red/20 text-scada-red border-scada-red/30";
    return <Badge variant="outline" className={`text-[10px] ${cls}`}>{s.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold">Zone Status</h1>
        <p className="text-xs text-muted-foreground">Real-time pressure and flow across all distribution zones</p>
      </div>

      <div className="flex gap-3 items-center">
        <Input
          placeholder="Search zones..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs bg-background border-border"
        />
        <div className="flex gap-1">
          {["all", "normal", "warning", "critical"].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1 rounded text-xs transition-colors ${
                statusFilter === s
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="scada-card">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground text-[10px] uppercase">Zone</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Pressure (bar)</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Flow Rate (m³/h)</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Status</TableHead>
              <TableHead className="text-muted-foreground text-[10px] uppercase">Last Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((z) => (
              <TableRow
                key={z.id}
                className="border-border cursor-pointer hover:bg-accent/50 transition-colors"
                onClick={() => navigate(`/zones/${z.id}`)}
              >
                <TableCell className="font-medium text-sm">{z.name}</TableCell>
                <TableCell className="font-mono-data text-sm">{z.pressure}</TableCell>
                <TableCell className="font-mono-data text-sm">{z.flowRate}</TableCell>
                <TableCell>{statusBadge(z.status)}</TableCell>
                <TableCell className="text-xs text-muted-foreground font-mono-data">{z.lastUpdated}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ZoneStatus;
