import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { 
  ArrowLeft, CheckCircle, Zap, Shield, Clock, DollarSign, 
  Loader2, AlertCircle, TrendingUp, Users, Award
} from "lucide-react";
import type { Service } from "@shared/schema";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const categoryLabels: Record<string, string> = {
  auto_trading: "Automated Trading",
  copy_trading: "Copy Trading",
  signal_system: "Signal System",
  option_analysis: "Options Analysis",
  quantitative: "Quantitative Trading",
  it_development: "IT Development",
};

const categoryDescriptions: Record<string, string> = {
  auto_trading: "Fully automated trading solutions that execute trades on your behalf with precision and speed.",
  copy_trading: "Mirror successful trading strategies and replicate trades across multiple accounts.",
  signal_system: "AI-powered signals and alerts for informed trading decisions.",
  option_analysis: "Advanced options analytics with Greeks calculations and strategy optimization.",
  quantitative: "Data-driven systematic trading approaches using statistical models.",
  it_development: "Custom software development tailored to your business needs.",
};

const brokerLabels: Record<string, string> = {
  mt5: "MetaTrader 5",
  cqg: "CQG",
  interactive_brokers: "Interactive Brokers",
  custom: "Custom Integration",
};

export default function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const { data: services = [], isLoading, error } = useQuery<Service[]>({
    queryKey: ["/api/public/services"],
  });

  const service = services.find(s => s.slug === slug);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8">
          <AlertCircle className="h-16 w-16 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Service Not Found</h1>
          <p className="text-muted-foreground text-center max-w-md">
            The service you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => setLocation("/")} data-testid="button-back-home">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <section className="relative py-20 gradient-hero overflow-hidden">
        <div className="network-bg opacity-50" />
        <div className="absolute inset-0 gradient-mesh opacity-40" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            className="mb-6 text-white/80 hover:text-white hover:bg-white/10"
            onClick={() => setLocation("/")}
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services
          </Button>
          
          <div className="flex flex-wrap items-start gap-4 mb-6">
            <Badge className="bg-accent/20 text-accent border-accent/30">
              {categoryLabels[service.category] || service.category}
            </Badge>
            {service.isCustomPricing ? (
              <Badge variant="outline" className="border-white/30 text-white/80">
                Custom Pricing
              </Badge>
            ) : (
              <Badge variant="outline" className="border-white/30 text-white/80">
                ${service.monthlyPrice}/month
              </Badge>
            )}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {service.name}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mb-8">
            {service.shortDescription}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              onClick={() => setLocation("/register")}
              className="pulse-glow"
              data-testid="button-get-started"
            >
              Get Started Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/5 border-white/20 text-white hover:bg-white/10"
              onClick={() => setLocation("/login")}
              data-testid="button-login"
            >
              Sign In to Subscribe
            </Button>
          </div>
        </div>
      </section>

      <main className="flex-1 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-accent" />
                    About This Service
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {categoryDescriptions[service.category]}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Key Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(service.features || []).map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                        data-testid={`feature-${index}`}
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-500" />
                    Supported Brokers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {(service.supportedBrokers || []).map((broker, index) => (
                      <Badge 
                        key={index} 
                        variant="secondary"
                        data-testid={`broker-${index}`}
                      >
                        {brokerLabels[broker] || broker}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Why Choose This Service
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                        <Clock className="h-6 w-6 text-accent" />
                      </div>
                      <h4 className="font-medium mb-1">24/7 Operation</h4>
                      <p className="text-sm text-muted-foreground">
                        Runs continuously to capture every opportunity
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                        <Users className="h-6 w-6 text-accent" />
                      </div>
                      <h4 className="font-medium mb-1">Expert Support</h4>
                      <p className="text-sm text-muted-foreground">
                        Dedicated team to help you succeed
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                        <Award className="h-6 w-6 text-accent" />
                      </div>
                      <h4 className="font-medium mb-1">Proven Results</h4>
                      <p className="text-sm text-muted-foreground">
                        Trusted by 100+ enterprise clients
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-accent" />
                    Pricing
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {service.isCustomPricing ? (
                    <div className="text-center py-4">
                      <div className="text-2xl font-bold mb-2">Custom Quote</div>
                      <p className="text-sm text-muted-foreground mb-6">
                        Pricing tailored to your specific requirements
                      </p>
                      <Button 
                        className="w-full" 
                        onClick={() => setLocation("/register")}
                        data-testid="button-request-quote"
                      >
                        Request Quote
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <div className="text-4xl font-bold mb-1">
                        ${service.monthlyPrice}
                      </div>
                      <div className="text-sm text-muted-foreground mb-6">
                        per month
                      </div>
                      <Button 
                        className="w-full mb-3" 
                        onClick={() => setLocation("/register")}
                        data-testid="button-subscribe"
                      >
                        Subscribe Now
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        Cancel anytime. No long-term commitment.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Our team is ready to answer your questions and help you get started.
                  </p>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setLocation("/register")}
                    data-testid="button-contact"
                  >
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
