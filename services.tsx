import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { 
  Coins, Copy, Zap, TrendingUp, LineChart, Calculator, Code, Plug, 
  Check, Loader2, ArrowRight, Sparkles, Shield, Clock, Calendar, CreditCard
} from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { AIChat } from "@/components/ai-chat";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Service, Subscription } from "@shared/schema";
import { TermsAcceptanceCheckbox } from "@/components/terms-acceptance-checkbox";

const iconMap: Record<string, any> = {
  Coins, Copy, Zap, TrendingUp, LineChart, Calculator, Code, Plug
};

const categoryLabels: Record<string, string> = {
  auto_trading: "Auto Trading",
  copy_trading: "Copy Trading",
  signal_system: "Signal System",
  option_analysis: "Options Analysis",
  quantitative: "Quantitative",
  it_development: "IT Development",
};

const brokerLabels: Record<string, string> = {
  mt5: "MetaTrader 5",
  cqg: "CQG",
  interactive_brokers: "Interactive Brokers",
  custom: "Custom Integration",
};

const statusConfig: Record<string, { label: string; color: string }> = {
  active: { label: "Active", color: "bg-green-500/20 text-green-500 border-green-500/30" },
  pending: { label: "Pending Approval", color: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30" },
  cancelled: { label: "Cancelled", color: "bg-red-500/20 text-red-500 border-red-500/30" },
  expired: { label: "Expired", color: "bg-gray-500/20 text-gray-500 border-gray-500/30" },
  suspended: { label: "Suspended", color: "bg-orange-500/20 text-orange-500 border-orange-500/30" },
};

const requestSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Please provide more details (at least 20 characters)"),
  preferredBroker: z.string().optional(),
  budgetRange: z.string().optional(),
});

type RequestForm = z.infer<typeof requestSchema>;

export default function ServicesPage() {
  const { toast } = useToast();
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showSubscribeDialog, setShowSubscribeDialog] = useState(false);
  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [selectedBroker, setSelectedBroker] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("browse");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const { data: services = [], isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const { data: subscriptions = [], isLoading: subsLoading } = useQuery<Subscription[]>({
    queryKey: ["/api/subscriptions"],
  });

  const form = useForm<RequestForm>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      title: "",
      description: "",
      preferredBroker: "",
      budgetRange: "",
    },
  });

  const subscribeMutation = useMutation({
    mutationFn: async (data: { serviceId: string; brokerType: string }) => {
      return apiRequest("POST", "/api/subscriptions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/subscriptions"] });
      toast({
        title: "Subscription Request Sent",
        description: "Our team will review your request and contact you shortly.",
      });
      setShowSubscribeDialog(false);
      setSelectedService(null);
      setActiveTab("subscriptions");
      setTermsAccepted(false);
      setSelectedBroker("");
    },
    onError: () => {
      toast({
        title: "Failed to subscribe",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const requestMutation = useMutation({
    mutationFn: async (data: RequestForm & { serviceId?: string }) => {
      return apiRequest("POST", "/api/service-requests", {
        ...data,
        requestType: "it_development",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/service-requests"] });
      toast({
        title: "Request Submitted",
        description: "We'll review your requirements and send you a quotation.",
      });
      setShowRequestDialog(false);
      setSelectedService(null);
      form.reset();
    },
    onError: () => {
      toast({
        title: "Failed to submit request",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubscribe = (service: Service) => {
    setSelectedService(service);
    if (service.isCustomPricing) {
      form.setValue("title", `Quote Request: ${service.name}`);
      setShowRequestDialog(true);
    } else {
      setShowSubscribeDialog(true);
    }
  };

  const confirmSubscription = () => {
    if (!selectedService || !selectedBroker) return;
    subscribeMutation.mutate({
      serviceId: selectedService.id,
      brokerType: selectedBroker,
    });
  };

  const submitRequest = (data: RequestForm) => {
    requestMutation.mutate({
      ...data,
      serviceId: selectedService?.id,
    });
  };

  const isSubscribed = (serviceId: string) => {
    return subscriptions.some((sub: any) => sub.serviceId === serviceId && sub.status !== "cancelled");
  };

  const getSubscription = (serviceId: string) => {
    return subscriptions.find((sub: any) => sub.serviceId === serviceId && sub.status !== "cancelled");
  };

  const getServiceById = (serviceId: string) => {
    return services.find(s => s.id === serviceId);
  };

  const getIcon = (iconName: string | null) => {
    const Icon = iconName ? iconMap[iconName] : Sparkles;
    return Icon || Sparkles;
  };

  const tradingServices = services.filter(s => s.category !== "it_development");
  const devServices = services.filter(s => s.category === "it_development");
  const activeSubscriptions = subscriptions.filter(s => s.status !== "cancelled");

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
                <h1 className="text-xl font-semibold">Services</h1>
                <p className="text-sm text-muted-foreground">
                  Browse and manage your trading service subscriptions
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 overflow-auto p-6 bg-background">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="browse" data-testid="tab-browse-services">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Browse Services
                </TabsTrigger>
                <TabsTrigger value="subscriptions" data-testid="tab-my-subscriptions">
                  <CreditCard className="mr-2 h-4 w-4" />
                  My Subscriptions ({activeSubscriptions.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="browse" className="space-y-8">
                {isLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-accent" />
                  </div>
                ) : services.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <Sparkles className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No Services Available</h3>
                      <p className="text-muted-foreground">
                        Our team is preparing the service catalog. Please check back soon.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <>
                    <div>
                      <h2 className="text-lg font-semibold mb-1" data-testid="text-trading-services-title">Trading Services</h2>
                      <p className="text-sm text-muted-foreground mb-4">Subscribe to our professional trading systems and signal services</p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {tradingServices.map((service) => {
                        const Icon = getIcon(service.icon);
                        const subscribed = isSubscribed(service.id);
                        const subscription = getSubscription(service.id);
                        
                        return (
                          <Card key={service.id} className="flex flex-col" data-testid={`card-service-${service.slug}`}>
                            <CardHeader className="pb-3">
                              <div className="flex items-center justify-between gap-2">
                                <div className="p-2 rounded-md bg-accent/10">
                                  <Icon className="h-5 w-5 text-accent" />
                                </div>
                                <Badge variant="secondary" className="text-xs">
                                  {categoryLabels[service.category] || service.category}
                                </Badge>
                              </div>
                              <CardTitle className="text-lg mt-3">{service.name}</CardTitle>
                              <CardDescription className="line-clamp-2">
                                {service.shortDescription}
                              </CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                              <ul className="space-y-2">
                                {(service.features as string[] || []).slice(0, 3).map((feature, i) => (
                                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <Check className="h-4 w-4 text-green-500 shrink-0" />
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                              
                              <div className="flex flex-wrap gap-1">
                                {(service.supportedBrokers as string[] || []).map((broker) => (
                                  <Badge key={broker} variant="outline" className="text-xs">
                                    {brokerLabels[broker] || broker}
                                  </Badge>
                                ))}
                              </div>
                            </CardContent>
                            <CardFooter className="flex items-center justify-between gap-2 pt-4 border-t">
                              <div>
                                {service.isCustomPricing ? (
                                  <span className="text-sm font-medium text-muted-foreground">Custom Quote</span>
                                ) : (
                                  <>
                                    <span className="text-2xl font-bold">${service.monthlyPrice}</span>
                                    <span className="text-sm text-muted-foreground">/month</span>
                                  </>
                                )}
                              </div>
                              {subscribed ? (
                                <Badge variant="outline" className={statusConfig[subscription?.status || "active"]?.color}>
                                  {statusConfig[subscription?.status || "active"]?.label}
                                </Badge>
                              ) : (
                                <Button 
                                  onClick={() => handleSubscribe(service)}
                                  data-testid={`button-subscribe-${service.slug}`}
                                >
                                  {service.isCustomPricing ? "Request Quote" : "Subscribe"}
                                  <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                              )}
                            </CardFooter>
                          </Card>
                        );
                      })}
                    </div>

                    {devServices.length > 0 && (
                      <div className="pt-8 border-t">
                        <h2 className="text-lg font-semibold mb-1">Custom Development</h2>
                        <p className="text-sm text-muted-foreground mb-6">
                          Need something tailored to your specific requirements? Our team can build custom solutions.
                        </p>

                        <div className="grid gap-4 md:grid-cols-2">
                          {devServices.map((service) => {
                            const Icon = getIcon(service.icon);
                            
                            return (
                              <Card key={service.id} data-testid={`card-service-${service.slug}`}>
                                <CardHeader>
                                  <div className="flex items-center gap-3">
                                    <div className="p-3 rounded-md bg-accent/10">
                                      <Icon className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                      <CardTitle className="text-lg">{service.name}</CardTitle>
                                      <CardDescription>{service.shortDescription}</CardDescription>
                                    </div>
                                  </div>
                                </CardHeader>
                                <CardContent>
                                  <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                                  <ul className="grid grid-cols-2 gap-2">
                                    {(service.features as string[] || []).map((feature, i) => (
                                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Check className="h-4 w-4 text-green-500 shrink-0" />
                                        {feature}
                                      </li>
                                    ))}
                                  </ul>
                                </CardContent>
                                <CardFooter>
                                  <Button 
                                    onClick={() => handleSubscribe(service)} 
                                    className="w-full"
                                    data-testid={`button-request-${service.slug}`}
                                  >
                                    Request Quotation
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                  </Button>
                                </CardFooter>
                              </Card>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <Card className="bg-gradient-to-r from-accent/10 to-transparent border-accent/30">
                      <CardContent className="flex flex-col md:flex-row items-center justify-between gap-6 py-8">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-full bg-accent/20">
                            <Shield className="h-8 w-8 text-accent" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">Enterprise Support</h3>
                            <p className="text-sm text-muted-foreground">
                              All subscriptions include 24/7 technical support and dedicated account management
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-full bg-accent/20">
                            <Clock className="h-8 w-8 text-accent" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">Quick Setup</h3>
                            <p className="text-sm text-muted-foreground">
                              Get started within 24-48 hours after subscription approval
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </TabsContent>

              <TabsContent value="subscriptions" className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold mb-1">My Subscriptions</h2>
                  <p className="text-sm text-muted-foreground">Manage your active service subscriptions</p>
                </div>

                {subsLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <Loader2 className="h-8 w-8 animate-spin text-accent" />
                  </div>
                ) : activeSubscriptions.length === 0 ? (
                  <Card className="text-center py-12">
                    <CardContent>
                      <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">No Active Subscriptions</h3>
                      <p className="text-muted-foreground mb-4">
                        You haven't subscribed to any services yet. Browse our catalog to get started.
                      </p>
                      <Button onClick={() => setActiveTab("browse")} data-testid="button-browse-services">
                        Browse Services
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {activeSubscriptions.map((sub) => {
                      const service = getServiceById(sub.serviceId);
                      const Icon = service ? getIcon(service.icon) : Sparkles;
                      const statusInfo = statusConfig[sub.status] || statusConfig.pending;

                      return (
                        <Card key={sub.id} data-testid={`card-subscription-${sub.id}`}>
                          <CardContent className="flex items-center justify-between gap-4 py-6">
                            <div className="flex items-center gap-4">
                              <div className="p-3 rounded-md bg-accent/10">
                                <Icon className="h-6 w-6 text-accent" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{service?.name || "Unknown Service"}</h3>
                                <p className="text-sm text-muted-foreground">
                                  {service?.shortDescription}
                                </p>
                                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground flex-wrap">
                                  <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    Started: {sub.startDate ? format(new Date(sub.startDate), "MMM d, yyyy") : "Pending"}
                                  </span>
                                  {sub.endDate && (
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-4 w-4" />
                                      Ends: {format(new Date(sub.endDate), "MMM d, yyyy")}
                                    </span>
                                  )}
                                  {sub.brokerType && (
                                    <Badge variant="outline" className="text-xs">
                                      {brokerLabels[sub.brokerType] || sub.brokerType}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className={statusInfo.color}>
                                {statusInfo.label}
                              </Badge>
                              <div className="mt-2 text-lg font-bold">
                                ${sub.monthlyFee}/mo
                              </div>
                              {sub.status === "active" && sub.nextBillingDate && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  Next billing: {format(new Date(sub.nextBillingDate), "MMM d, yyyy")}
                                </p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
      <AIChat />

      <Dialog open={showSubscribeDialog} onOpenChange={setShowSubscribeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Subscribe to {selectedService?.name}</DialogTitle>
            <DialogDescription>
              Select your preferred broker platform to get started
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Monthly Fee</span>
                <span className="text-2xl font-bold">${selectedService?.monthlyPrice}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Billed monthly. Cancel anytime with 30 days notice.
              </p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Select Broker Platform</label>
              <Select value={selectedBroker} onValueChange={setSelectedBroker}>
                <SelectTrigger data-testid="select-broker">
                  <SelectValue placeholder="Choose a broker..." />
                </SelectTrigger>
                <SelectContent>
                  {(selectedService?.supportedBrokers as string[] || []).map((broker) => (
                    <SelectItem key={broker} value={broker}>
                      {brokerLabels[broker] || broker}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <TermsAcceptanceCheckbox
              checked={termsAccepted}
              onCheckedChange={setTermsAccepted}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => {
              setShowSubscribeDialog(false);
              setTermsAccepted(false);
              setSelectedBroker("");
            }}>
              Cancel
            </Button>
            <Button 
              onClick={confirmSubscription}
              disabled={!selectedBroker || !termsAccepted || subscribeMutation.isPending}
              data-testid="button-confirm-subscribe"
            >
              {subscribeMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Request Subscription
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Request Quotation</DialogTitle>
            <DialogDescription>
              Tell us about your requirements and we'll prepare a custom quote
            </DialogDescription>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(submitRequest)} className="space-y-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Brief title for your project" {...field} data-testid="input-request-title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe your requirements in detail..." 
                        className="min-h-[120px]"
                        {...field}
                        data-testid="input-request-description"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="preferredBroker"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Broker</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-preferred-broker">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="mt5">MetaTrader 5</SelectItem>
                          <SelectItem value="cqg">CQG</SelectItem>
                          <SelectItem value="interactive_brokers">Interactive Brokers</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="budgetRange"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget Range</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-budget">
                            <SelectValue placeholder="Select..." />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="under_5k">Under $5,000</SelectItem>
                          <SelectItem value="5k_15k">$5,000 - $15,000</SelectItem>
                          <SelectItem value="15k_50k">$15,000 - $50,000</SelectItem>
                          <SelectItem value="50k_plus">$50,000+</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex gap-3 justify-end pt-4">
                <Button type="button" variant="outline" onClick={() => setShowRequestDialog(false)}>
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  disabled={requestMutation.isPending}
                  data-testid="button-submit-request"
                >
                  {requestMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Submit Request
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}
