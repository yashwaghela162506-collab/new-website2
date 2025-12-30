import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, RefreshCw, Filter, AlertCircle, CheckCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { queryClient } from "@/lib/queryClient";
import type { RequestLog } from "@shared/schema";

const getStatusColor = (status: number) => {
  if (status < 300) return "text-green-500";
  if (status < 400) return "text-blue-500";
  if (status < 500) return "text-yellow-500";
  return "text-red-500";
};

const getStatusBadge = (status: number) => {
  if (status < 300) return "default";
  if (status < 400) return "secondary";
  if (status < 500) return "outline";
  return "destructive";
};

export default function AdminLogsPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [methodFilter, setMethodFilter] = useState<string>("all");

  const { data: logs, isLoading, isFetching } = useQuery<RequestLog[]>({
    queryKey: ["/api/admin/logs"],
    refetchInterval: 30000,
  });

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/admin/logs"] });
  };

  const filteredLogs = logs?.filter((log) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "success" && log.statusCode && log.statusCode < 400) ||
      (statusFilter === "error" && log.statusCode && log.statusCode >= 400);
    const matchesMethod =
      methodFilter === "all" || log.method === methodFilter;
    return matchesStatus && matchesMethod;
  });

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar variant="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">Request Logs</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor API requests and system activity
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                variant="outline"
                size="icon"
                onClick={handleRefresh}
                disabled={isFetching}
                data-testid="button-refresh-logs"
              >
                <RefreshCw
                  className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`}
                />
              </Button>
            </div>
          </header>

          <div className="flex items-center gap-4 px-6 py-3 border-b border-border bg-card/50">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filters:</span>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]" data-testid="select-status-filter">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select value={methodFilter} onValueChange={setMethodFilter}>
              <SelectTrigger className="w-[120px]" data-testid="select-method-filter">
                <SelectValue placeholder="Method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Methods</SelectItem>
                <SelectItem value="GET">GET</SelectItem>
                <SelectItem value="POST">POST</SelectItem>
                <SelectItem value="PUT">PUT</SelectItem>
                <SelectItem value="PATCH">PATCH</SelectItem>
                <SelectItem value="DELETE">DELETE</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex-1" />
            <Badge variant="outline" className="hidden sm:flex">
              <span className="w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
              Live updates every 30s
            </Badge>
          </div>

          <main className="flex-1 overflow-hidden bg-background">
            <ScrollArea className="h-full">
              <div className="p-6 space-y-2">
                {isLoading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <Card key={i}>
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <Skeleton className="h-6 w-16" />
                          <Skeleton className="h-4 w-48 flex-1" />
                          <Skeleton className="h-6 w-12" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : filteredLogs && filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <Card
                      key={log.id}
                      className="hover-elevate"
                      data-testid={`card-log-${log.id}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <Badge
                            variant="outline"
                            className={`font-mono text-xs ${
                              log.method === "GET"
                                ? "border-green-500/30 text-green-500"
                                : log.method === "POST"
                                ? "border-blue-500/30 text-blue-500"
                                : log.method === "DELETE"
                                ? "border-red-500/30 text-red-500"
                                : "border-yellow-500/30 text-yellow-500"
                            }`}
                          >
                            {log.method}
                          </Badge>
                          <span className="font-mono text-sm flex-1 truncate">
                            {log.route}
                          </span>
                          <Badge variant={getStatusBadge(log.statusCode || 0)}>
                            {log.statusCode}
                          </Badge>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            <span className="text-xs font-mono">
                              {log.latencyMs}ms
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground min-w-[100px] text-right">
                            {format(
                              new Date(log.createdAt),
                              "HH:mm:ss"
                            )}
                          </span>
                        </div>
                        {log.errorStack && (
                          <div className="mt-3 p-3 bg-destructive/10 rounded-md">
                            <div className="flex items-center gap-2 text-destructive text-sm mb-1">
                              <AlertCircle className="h-4 w-4" />
                              <span className="font-medium">Error</span>
                            </div>
                            <pre className="text-xs text-destructive/80 font-mono whitespace-pre-wrap">
                              {log.errorStack}
                            </pre>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <Card className="max-w-lg mx-auto">
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="p-4 rounded-full bg-accent/10 mb-4">
                        <Activity className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No Logs Found</h3>
                      <p className="text-muted-foreground">
                        {statusFilter !== "all" || methodFilter !== "all"
                          ? "Try adjusting your filters"
                          : "Request logs will appear here as API calls are made"}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </ScrollArea>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
