import { useQuery } from "@tanstack/react-query";
import { Key, FileText, Activity, DollarSign, TrendingUp, Clock } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { StatsCard, StatsGrid } from "@/components/dashboard/stats-cards";
import { UsageChart } from "@/components/dashboard/usage-chart";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/lib/auth";
import { AIChat } from "@/components/ai-chat";

const mockChartData = [
  { date: "Jan", value: 120 },
  { date: "Feb", value: 180 },
  { date: "Mar", value: 240 },
  { date: "Apr", value: 320 },
  { date: "May", value: 280 },
  { date: "Jun", value: 410 },
  { date: "Jul", value: 520 },
];

const recentActivity = [
  { id: 1, action: "API Key Created", time: "2 hours ago", type: "success" },
  { id: 2, action: "Document Uploaded", time: "5 hours ago", type: "info" },
  { id: 3, action: "Query Processed", time: "1 day ago", type: "default" },
  { id: 4, action: "Subscription Renewed", time: "3 days ago", type: "success" },
];

export default function DashboardOverview() {
  const { user } = useAuth();

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar variant="client" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                  Welcome back, {user?.displayName || "User"}
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 overflow-auto p-6 bg-background">
            <StatsGrid>
              <StatsCard
                title="API Keys"
                value={stats?.apiKeys || 2}
                description="Active keys"
                icon={Key}
                isLoading={isLoading}
              />
              <StatsCard
                title="Documents"
                value={stats?.documents || 5}
                description="Total uploaded"
                icon={FileText}
                isLoading={isLoading}
              />
              <StatsCard
                title="API Requests"
                value={stats?.requests || "1,234"}
                description="This month"
                icon={Activity}
                trend={{ value: 12, isPositive: true }}
                isLoading={isLoading}
              />
              <StatsCard
                title="Usage Cost"
                value={stats?.cost || "$24.50"}
                description="Current billing cycle"
                icon={DollarSign}
                isLoading={isLoading}
              />
            </StatsGrid>

            <div className="grid lg:grid-cols-2 gap-6 mt-6">
              <UsageChart
                title="API Requests"
                description="Monthly request volume"
                data={mockChartData}
                badge="Last 7 months"
              />

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle className="text-base">Recent Activity</CardTitle>
                  <Badge variant="outline">
                    <Clock className="mr-1 h-3 w-3" />
                    Live
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentActivity.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              item.type === "success"
                                ? "bg-green-500"
                                : item.type === "info"
                                ? "bg-blue-500"
                                : "bg-gray-500"
                            }`}
                          />
                          <span className="text-sm font-medium">
                            {item.action}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mt-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-base">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <a
                      href="/dashboard/api-keys"
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover-elevate"
                    >
                      <div className="p-3 rounded-lg bg-accent/10">
                        <Key className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-medium">Create API Key</h4>
                        <p className="text-sm text-muted-foreground">
                          Generate a new API key
                        </p>
                      </div>
                    </a>
                    <a
                      href="/dashboard/documents"
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover-elevate"
                    >
                      <div className="p-3 rounded-lg bg-accent/10">
                        <FileText className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-medium">Upload Document</h4>
                        <p className="text-sm text-muted-foreground">
                          Add a new document for Q&A
                        </p>
                      </div>
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Usage Trend</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                      <TrendingUp className="h-8 w-8 text-accent" />
                    </div>
                    <p className="text-2xl font-bold">+23%</p>
                    <p className="text-sm text-muted-foreground">
                      vs last month
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
      <AIChat />
    </SidebarProvider>
  );
}
