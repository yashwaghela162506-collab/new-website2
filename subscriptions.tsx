import { useQuery, useMutation } from "@tanstack/react-query";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { AIChat } from "@/components/ai-chat";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Loader2, CreditCard, DollarSign, CheckCircle, Clock, XCircle
} from "lucide-react";
import type { Subscription, Service, User } from "@shared/schema";

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  active: { label: "Active", color: "bg-green-500/20 text-green-500 border-green-500/30", icon: CheckCircle },
  pending: { label: "Pending", color: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30", icon: Clock },
  cancelled: { label: "Cancelled", color: "bg-red-500/20 text-red-500 border-red-500/30", icon: XCircle },
  expired: { label: "Expired", color: "bg-gray-500/20 text-gray-500 border-gray-500/30", icon: XCircle },
  suspended: { label: "Suspended", color: "bg-orange-500/20 text-orange-500 border-orange-500/30", icon: Clock },
};

const brokerLabels: Record<string, string> = {
  mt5: "MetaTrader 5",
  cqg: "CQG",
  interactive_brokers: "Interactive Brokers",
  custom: "Custom",
};

export default function AdminSubscriptionsPage() {
  const { toast } = useToast();

  const { data: subscriptions = [], isLoading: subsLoading } = useQuery<Subscription[]>({
    queryKey: ["/api/admin/subscriptions"],
  });

  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["/api/admin/services"],
  });

  const { data: users = [] } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest("PATCH", `/api/admin/subscriptions/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/subscriptions"] });
      toast({
        title: "Subscription Updated",
        description: "Status has been changed.",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update subscription.",
        variant: "destructive",
      });
    },
  });

  const getUser = (userId: string) => users.find(u => u.id === userId);
  const getService = (serviceId: string) => services.find(s => s.id === serviceId);

  const activeCount = subscriptions.filter(s => s.status === "active").length;
  const pendingCount = subscriptions.filter(s => s.status === "pending").length;
  const totalMRR = subscriptions
    .filter(s => s.status === "active")
    .reduce((sum, s) => sum + (s.monthlyFee || 0), 0);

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
                <h1 className="text-xl font-semibold">Subscriptions</h1>
                <p className="text-sm text-muted-foreground">Manage client subscriptions and billing</p>
              </div>
            </div>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Total Subscriptions</CardTitle>
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{subscriptions.length}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Active</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-500">{activeCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Approval</CardTitle>
                    <Clock className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-500">{pendingCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
                    <DollarSign className="h-4 w-4 text-accent" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-accent">${totalMRR.toLocaleString()}</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>All Subscriptions</CardTitle>
                  <CardDescription>Review and manage client subscriptions</CardDescription>
                </CardHeader>
                <CardContent>
                  {subsLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : subscriptions.length === 0 ? (
                    <div className="text-center py-12">
                      <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium">No Subscriptions Yet</h3>
                      <p className="text-muted-foreground">
                        Client subscriptions will appear here when they subscribe to services
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b text-left">
                            <th className="pb-3 font-medium">Client</th>
                            <th className="pb-3 font-medium">Service</th>
                            <th className="pb-3 font-medium">Broker</th>
                            <th className="pb-3 font-medium">Monthly Fee</th>
                            <th className="pb-3 font-medium">Status</th>
                            <th className="pb-3 font-medium">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {subscriptions.map((sub) => {
                            const user = getUser(sub.userId);
                            const service = getService(sub.serviceId);
                            const statusInfo = statusConfig[sub.status] || statusConfig.pending;
                            const StatusIcon = statusInfo.icon;

                            return (
                              <tr 
                                key={sub.id} 
                                className="border-b last:border-0"
                                data-testid={`row-subscription-${sub.id}`}
                              >
                                <td className="py-4">
                                  <div className="font-medium">{user?.displayName || "Unknown"}</div>
                                  <div className="text-sm text-muted-foreground">{user?.email}</div>
                                </td>
                                <td className="py-4">
                                  <div className="font-medium">{service?.name || "Unknown Service"}</div>
                                </td>
                                <td className="py-4">
                                  <Badge variant="outline">
                                    {brokerLabels[sub.brokerType || ""] || sub.brokerType || "N/A"}
                                  </Badge>
                                </td>
                                <td className="py-4">
                                  <span className="font-medium">${sub.monthlyFee}/mo</span>
                                </td>
                                <td className="py-4">
                                  <Badge variant="outline" className={statusInfo.color}>
                                    <StatusIcon className="mr-1 h-3 w-3" />
                                    {statusInfo.label}
                                  </Badge>
                                </td>
                                <td className="py-4">
                                  <Select
                                    value={sub.status}
                                    onValueChange={(status) => updateMutation.mutate({ id: sub.id, status })}
                                  >
                                    <SelectTrigger className="w-32" data-testid={`select-status-${sub.id}`}>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="active">Activate</SelectItem>
                                      <SelectItem value="suspended">Suspend</SelectItem>
                                      <SelectItem value="cancelled">Cancel</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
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
