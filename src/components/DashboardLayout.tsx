import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, Clock } from "lucide-react";
import { useEffect, useState } from "react";

export function DashboardLayout() {
  const { username, role, logout } = useAuth();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          {/* Top Bar */}
          <header className="h-12 border-b border-border bg-card flex items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <SidebarTrigger>
                <Menu className="h-4 w-4" />
              </SidebarTrigger>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                Solapur Municipal Corporation — Smart Water Monitoring
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono-data">
                <Clock className="h-3 w-3" />
                {time.toLocaleTimeString()}
              </div>
              <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
                {role.toUpperCase()}
              </Badge>
              <span className="text-xs text-muted-foreground">{username}</span>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={logout}>
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          </header>
          {/* Page Content */}
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
