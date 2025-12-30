import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { AIChat } from "@/components/ai-chat";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { 
  Loader2, FileQuestion, Clock, CheckCircle, XCircle, DollarSign, MessageSquare
} from "lucide-react";
import type { ServiceRequest, User } from "@shared/schema";
import { format } from "date-fns";

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: "Pending Review", color: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30", icon: Clock },
  under_review: { label: "Under Review", color: "bg-blue-500/20 text-blue-500 border-blue-500/30", icon: FileQuestion },
  quoted: { label: "Quoted", color: "bg-purple-500/20 text-purple-500 border-purple-500/30", icon: DollarSign },
  accepted: { label: "Accepted", color: "bg-green-500/20 text-green-500 border-green-500/30", icon: CheckCircle },
  rejected: { label: "Rejected", color: "bg-red-500/20 text-red-500 border-red-500/30", icon: XCircle },
  completed: { label: "Completed", color: "bg-gray-500/20 text-gray-500 border-gray-500/30", icon: CheckCircle },
};

export default function AdminRequestsPage() {
  const { toast } = useToast();
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);

  const { data: requests = [], isLoading } = useQuery<ServiceRequest[]>({
    queryKey: ["/api/admin/service-requests"],
  });

  const { data: users = [] } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<ServiceRequest> }) => {
      return apiRequest("PATCH", `/api/admin/service-requests/${id}`, updates);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/service-requests"] });
      toast({
        title: "Request Updated",
        description: "The request has been updated.",
      });
      setSelectedRequest(null);
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update request.",
        variant: "destructive",
      });
    },
  });

  const getUser = (userId: string) => users.find(u => u.id === userId);

  const pendingCount = requests.filter(r => r.status === "pending").length;
  const reviewCount = requests.filter(r => r.status === "under_review").length;
  const quotedCount = requests.filter(r => r.status === "quoted").length;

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
                <h1 className="text-xl font-semibold">Service Requests</h1>
                <p className="text-sm text-muted-foreground">Manage IT development and custom service requests</p>
              </div>
            </div>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-4">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
                    <FileQuestion className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{requests.length}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Pending</CardTitle>
                    <Clock className="h-4 w-4 text-yellow-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-yellow-500">{pendingCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Under Review</CardTitle>
                    <MessageSquare className="h-4 w-4 text-blue-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-500">{reviewCount}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                    <CardTitle className="text-sm font-medium">Quoted</CardTitle>
                    <DollarSign className="h-4 w-4 text-purple-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-purple-500">{quotedCount}</div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>All Requests</CardTitle>
                  <CardDescription>Review and provide quotations for client requests</CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : requests.length === 0 ? (
                    <div className="text-center py-12">
                      <FileQuestion className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium">No Requests Yet</h3>
                      <p className="text-muted-foreground">
                        Client requests for custom development will appear here
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {requests.map((req) => {
                        const user = getUser(req.userId);
                        const statusInfo = statusConfig[req.status] || statusConfig.pending;
                        const StatusIcon = statusInfo.icon;

                        return (
                          <div
                            key={req.id}
                            className="p-4 border rounded-lg cursor-pointer hover-elevate"
                            onClick={() => setSelectedRequest(req)}
                            data-testid={`row-request-${req.id}`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-1 flex-wrap">
                                  <span className="font-medium">{req.title}</span>
                                  <Badge variant="outline" className={statusInfo.color}>
                                    <StatusIcon className="mr-1 h-3 w-3" />
                                    {statusInfo.label}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                  {req.description}
                                </p>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                                  <span>From: {user?.displayName || user?.email || "Unknown"}</span>
                                  <span>Type: {req.requestType}</span>
                                  {req.preferredBroker && <span>Broker: {req.preferredBroker}</span>}
                                  {req.budgetRange && <span>Budget: {req.budgetRange}</span>}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-xs text-muted-foreground">
                                  {format(new Date(req.createdAt), "MMM d, yyyy")}
                                </div>
                                {req.quotedAmount && (
                                  <div className="font-medium text-accent mt-1">
                                    ${req.quotedAmount.toLocaleString()}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
      <AIChat />
      <Dialog open={!!selectedRequest} onOpenChange={(open) => !open && setSelectedRequest(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Request Details</DialogTitle>
            <DialogDescription>Review and respond to this request</DialogDescription>
          </DialogHeader>
          {selectedRequest && (
            <RequestDetailsForm
              request={selectedRequest}
              user={getUser(selectedRequest.userId)}
              onSave={(updates) => updateMutation.mutate({ id: selectedRequest.id, updates })}
              isPending={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}

function RequestDetailsForm({ 
  request, 
  user,
  onSave, 
  isPending 
}: { 
  request: ServiceRequest;
  user?: User;
  onSave: (updates: Partial<ServiceRequest>) => void;
  isPending: boolean;
}) {
  const [status, setStatus] = useState(request.status);
  const [quotedAmount, setQuotedAmount] = useState(request.quotedAmount?.toString() || "");
  const [quotedDetails, setQuotedDetails] = useState(request.quotedDetails || "");
  const [adminNotes, setAdminNotes] = useState(request.adminNotes || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      status,
      quotedAmount: quotedAmount ? parseFloat(quotedAmount) : null,
      quotedDetails: quotedDetails || null,
      adminNotes: adminNotes || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
        <div>
          <Label className="text-muted-foreground">Client</Label>
          <p className="font-medium">{user?.displayName || "Unknown"}</p>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>
        <div>
          <Label className="text-muted-foreground">Request Type</Label>
          <p className="font-medium">{request.requestType}</p>
        </div>
        <div>
          <Label className="text-muted-foreground">Preferred Broker</Label>
          <p className="font-medium">{request.preferredBroker || "Not specified"}</p>
        </div>
        <div>
          <Label className="text-muted-foreground">Budget Range</Label>
          <p className="font-medium">{request.budgetRange || "Not specified"}</p>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Request Title</Label>
        <p className="font-medium">{request.title}</p>
      </div>

      <div className="space-y-2">
        <Label>Description</Label>
        <p className="text-sm text-muted-foreground whitespace-pre-wrap">{request.description}</p>
      </div>

      <div className="border-t pt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger data-testid="select-request-status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending Review</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="quoted">Quoted</SelectItem>
              <SelectItem value="accepted">Accepted</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="quotedAmount">Quoted Amount ($)</Label>
            <Input 
              id="quotedAmount" 
              type="number"
              value={quotedAmount} 
              onChange={(e) => setQuotedAmount(e.target.value)}
              placeholder="Enter quote amount"
              data-testid="input-quoted-amount"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="quotedDetails">Quote Details / Response to Client</Label>
          <Textarea 
            id="quotedDetails" 
            value={quotedDetails} 
            onChange={(e) => setQuotedDetails(e.target.value)}
            placeholder="Enter details about the quote, timeline, deliverables..."
            className="min-h-[100px]"
            data-testid="input-quoted-details"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="adminNotes">Internal Notes (not visible to client)</Label>
          <Textarea 
            id="adminNotes" 
            value={adminNotes} 
            onChange={(e) => setAdminNotes(e.target.value)}
            placeholder="Internal notes for the team..."
            className="min-h-[80px]"
            data-testid="input-admin-notes"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button type="submit" disabled={isPending} data-testid="button-save-request">
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Changes
        </Button>
      </div>
    </form>
  );
}
