import { useState } from "react";
import { zones, alerts } from "@/data/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Download } from "lucide-react";
import { toast } from "sonner";

type ReportType = "daily" | "zone" | "alert";

const Reports = () => {
  const [reportType, setReportType] = useState<ReportType>("daily");

  const exportCSV = () => {
    let csv = "";
    if (reportType === "daily") {
      csv = "Zone,Pressure,Flow Rate,Status,Last Updated\n" +
        zones.map(z => `${z.name},${z.pressure},${z.flowRate},${z.status},${z.lastUpdated}`).join("\n");
    } else if (reportType === "zone") {
      csv = "Zone,Elevation,Population,Pressure,Flow Rate,Status\n" +
        zones.map(z => `${z.name},${z.elevation},${z.population},${z.pressure},${z.flowRate},${z.status}`).join("\n");
    } else {
      csv = "Type,Zone,Severity,Time,Status,Message\n" +
        alerts.map(a => `${a.type},${a.zoneName},${a.severity},${a.time},${a.status},"${a.message}"`).join("\n");
    }
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `smc_${reportType}_report.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Report exported successfully");
  };

  const previewData = reportType === "alert" ? alerts : zones;

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-bold">Reports & Exports</h1>
        </div>
        <p className="text-xs text-muted-foreground">Generate and export system reports</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <span className="text-xs text-muted-foreground">Report Type:</span>
        {([["daily", "Daily Summary"], ["zone", "Zone-wise"], ["alert", "Alert Report"]] as const).map(([val, label]) => (
          <button
            key={val}
            onClick={() => setReportType(val)}
            className={`px-3 py-1.5 rounded text-xs transition-colors ${
              reportType === val ? "bg-primary/20 text-primary border border-primary/30" : "bg-secondary text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
        <Button onClick={exportCSV} size="sm" className="ml-auto gap-2">
          <Download className="h-3.5 w-3.5" />
          Export CSV
        </Button>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Preview — {reportType === "daily" ? "Daily Summary" : reportType === "zone" ? "Zone-wise" : "Alerts"}</CardTitle>
        </CardHeader>
        <CardContent>
          {reportType === "alert" ? (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Type</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Zone</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Severity</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Time</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {alerts.map(a => (
                  <TableRow key={a.id} className="border-border">
                    <TableCell className="text-xs">{a.type}</TableCell>
                    <TableCell className="text-xs">{a.zoneName}</TableCell>
                    <TableCell className="text-xs">{a.severity}</TableCell>
                    <TableCell className="text-xs font-mono-data">{a.time}</TableCell>
                    <TableCell className="text-xs">{a.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Zone</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Pressure</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Flow Rate</TableHead>
                  <TableHead className="text-muted-foreground text-[10px] uppercase">Status</TableHead>
                  {reportType === "zone" && <TableHead className="text-muted-foreground text-[10px] uppercase">Elevation</TableHead>}
                  {reportType === "zone" && <TableHead className="text-muted-foreground text-[10px] uppercase">Population</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {zones.map(z => (
                  <TableRow key={z.id} className="border-border">
                    <TableCell className="text-xs">{z.name}</TableCell>
                    <TableCell className="text-xs font-mono-data">{z.pressure} bar</TableCell>
                    <TableCell className="text-xs font-mono-data">{z.flowRate} m³/h</TableCell>
                    <TableCell className="text-xs">{z.status}</TableCell>
                    {reportType === "zone" && <TableCell className="text-xs font-mono-data">{z.elevation}m</TableCell>}
                    {reportType === "zone" && <TableCell className="text-xs font-mono-data">{z.population.toLocaleString()}</TableCell>}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;
