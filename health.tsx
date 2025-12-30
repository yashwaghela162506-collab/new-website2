import { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Server,
  Database,
  Cpu,
  HardDrive,
  Wifi,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Activity,
  Clock,
  Zap,
} from "lucide-react";

type StatusType = "healthy" | "warning" | "error";

interface SystemMetric {
  name: string;
  status: StatusType;
  value: number;
  unit: string;
  description: string;
  icon: typeof Server;
}

interface ServiceStatus {
  name: string;
  status: StatusType;
  latency: number;
  uptime: string;
  lastChecked: string;
}

export default function AdminHealthPage() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const systemMetrics: SystemMetric[] = [
    {
      name: "CPU Usage",
      status: "healthy",
      value: 23,
      unit: "%",
      description: "Server processor utilization",
      icon: Cpu,
    },
    {
      name: "Memory Usage",
      status: "healthy",
      value: 45,
      unit: "%",
      description: "RAM consumption",
      icon: Server,
    },
    {
      name: "Disk Usage",
      status: "warning",
      value: 72,
      unit: "%",
      description: "Storage capacity used",
      icon: HardDrive,
    },
    {
      name: "Network I/O",
      status: "healthy",
      value: 156,
      unit: "MB/s",
      description: "Data transfer rate",
      icon: Wifi,
    },
  ];

  const services: ServiceStatus[] = [
    {
      name: "Web Server",
      status: "healthy",
      latency: 12,
      uptime: "99.99%",
      lastChecked: "Just now",
    },
    {
      name: "PostgreSQL Database",
      status: "healthy",
      latency: 8,
      uptime: "99.95%",
      lastChecked: "Just now",
    },
    {
      name: "OpenAI API",
      status: "healthy",
      latency: 245,
      uptime: "99.90%",
      lastChecked: "Just now",
    },
    {
      name: "Authentication Service",
      status: "healthy",
      latency: 15,
      uptime: "99.99%",
      lastChecked: "Just now",
    },
    {
      name: "File Storage",
      status: "healthy",
      latency: 35,
      uptime: "99.97%",
      lastChecked: "Just now",
    },
    {
      name: "Email Service",
      status: "warning",
      latency: 520,
      uptime: "98.50%",
      lastChecked: "Just now",
    },
  ];

  const getStatusIcon = (status: StatusType) => {
    switch (status) {
      case "healthy":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "error":
        return <XCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusBadge = (status: StatusType) => {
    switch (status) {
      case "healthy":
        return <Badge className="bg-green-500/10 text-green-500 border-green-500/20">Healthy</Badge>;
      case "warning":
        return <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Warning</Badge>;
      case "error":
        return <Badge className="bg-red-500/10 text-red-500 border-red-500/20">Error</Badge>;
    }
  };

  const getProgressColor = (value: number) => {
    if (value < 50) return "bg-green-500";
    if (value < 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setLastRefresh(new Date());
    }, 1500);
  };

  const overallHealth = services.every((s) => s.status === "healthy")
    ? "healthy"
    : services.some((s) => s.status === "error")
    ? "error"
    : "warning";

  const sidebarStyle: Record<string, string> = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background">
        <DashboardSidebar variant="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b bg-background/95 backdrop-blur sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">System Health</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor server and service status
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs text-muted-foreground">
                Last updated: {lastRefresh.toLocaleTimeString()}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                data-testid="button-refresh-health"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Card className="mb-6" data-testid="card-overall-status">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-3 rounded-lg ${
                        overallHealth === "healthy"
                          ? "bg-green-500/10"
                          : overallHealth === "warning"
                          ? "bg-yellow-500/10"
                          : "bg-red-500/10"
                      }`}
                    >
                      {overallHealth === "healthy" ? (
                        <CheckCircle2 className="h-8 w-8 text-green-500" />
                      ) : overallHealth === "warning" ? (
                        <AlertTriangle className="h-8 w-8 text-yellow-500" />
                      ) : (
                        <XCircle className="h-8 w-8 text-red-500" />
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-xl">
                        {overallHealth === "healthy"
                          ? "All Systems Operational"
                          : overallHealth === "warning"
                          ? "Minor Issues Detected"
                          : "Critical Issues"}
                      </CardTitle>
                      <CardDescription>
                        {services.filter((s) => s.status === "healthy").length} of{" "}
                        {services.length} services running normally
                      </CardDescription>
                    </div>
                  </div>
                  {getStatusBadge(overallHealth)}
                </div>
              </CardHeader>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
              {systemMetrics.map((metric) => (
                <Card key={metric.name} data-testid={`card-metric-${metric.name.toLowerCase().replace(/\s/g, "-")}`}>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {metric.name}
                    </CardTitle>
                    <metric.icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-2xl font-bold">{metric.value}</span>
                      <span className="text-sm text-muted-foreground">{metric.unit}</span>
                    </div>
                    <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`absolute top-0 left-0 h-full ${getProgressColor(metric.value)} transition-all`}
                        style={{ width: `${Math.min(metric.value, 100)}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {metric.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card data-testid="card-services-status">
              <CardHeader>
                <CardTitle>Service Status</CardTitle>
                <CardDescription>
                  Real-time status of all platform services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.name}
                      className="flex items-center justify-between gap-4 p-4 rounded-lg bg-muted/50"
                      data-testid={`service-${service.name.toLowerCase().replace(/\s/g, "-")}`}
                    >
                      <div className="flex items-center gap-3">
                        {getStatusIcon(service.status)}
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Last checked: {service.lastChecked}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Zap className="h-3 w-3 text-muted-foreground" />
                            <span>{service.latency}ms</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Latency</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1 text-sm">
                            <Activity className="h-3 w-3 text-muted-foreground" />
                            <span>{service.uptime}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Uptime</p>
                        </div>
                        {getStatusBadge(service.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2 mt-6">
              <Card data-testid="card-uptime-history">
                <CardHeader>
                  <CardTitle>Uptime History (30 Days)</CardTitle>
                  <CardDescription>
                    Service availability over the past month
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {services.slice(0, 4).map((service) => (
                      <div key={service.name} className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span>{service.name}</span>
                          <span className="text-muted-foreground">{service.uptime}</span>
                        </div>
                        <div className="flex gap-0.5">
                          {Array.from({ length: 30 }).map((_, i) => (
                            <div
                              key={i}
                              className={`h-6 flex-1 rounded-sm ${
                                Math.random() > 0.02 ? "bg-green-500" : "bg-red-500"
                              }`}
                              title={`Day ${i + 1}`}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card data-testid="card-recent-incidents">
                <CardHeader>
                  <CardTitle>Recent Incidents</CardTitle>
                  <CardDescription>
                    System events and issues
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        title: "Email Service Degraded",
                        description: "Increased latency on email delivery",
                        time: "2 hours ago",
                        status: "warning",
                      },
                      {
                        title: "Database Maintenance",
                        description: "Scheduled backup completed successfully",
                        time: "1 day ago",
                        status: "healthy",
                      },
                      {
                        title: "API Rate Limiting",
                        description: "Temporary rate limits applied",
                        time: "3 days ago",
                        status: "healthy",
                      },
                    ].map((incident, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-lg bg-muted/50"
                      >
                        {getStatusIcon(incident.status as StatusType)}
                        <div className="flex-1">
                          <p className="font-medium text-sm">{incident.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {incident.description}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {incident.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
