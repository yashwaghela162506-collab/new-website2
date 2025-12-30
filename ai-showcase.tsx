import { Bot, Sparkles, Zap, Shield, Clock, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const capabilities = [
  {
    icon: Bot,
    title: "AI Virtual Assistant",
    description: "Context-aware conversations trained on company services and policies",
  },
  {
    icon: Sparkles,
    title: "Smart Lead Capture",
    description: "Intelligent qualification and routing of potential clients",
  },
  {
    icon: Zap,
    title: "Automated Workflows",
    description: "End-to-end automation of business processes and communications",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and compliance-ready architecture",
  },
  {
    icon: Clock,
    title: "Real-time Analytics",
    description: "Live dashboards and insights for data-driven decisions",
  },
  {
    icon: Globe,
    title: "Global Scalability",
    description: "Cloud-native infrastructure ready for worldwide deployment",
  },
];

export function AIShowcase() {
  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <Badge variant="outline" className="mb-4">
              AI-Powered Platform
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Artificial Intelligence at the{" "}
              <span className="text-gradient">Core</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our platform integrates advanced AI capabilities throughout every
              layer, from customer-facing chat assistants to backend automation
              and analytics engines.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {capabilities.slice(0, 4).map((cap) => (
                <div
                  key={cap.title}
                  className="flex items-start gap-3 p-4 rounded-lg bg-background hover-elevate"
                >
                  <div className="p-2 rounded-md bg-accent/10">
                    <cap.icon className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">{cap.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-card to-background rounded-2xl border border-border p-8">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold">AG Assistant</h4>
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%]">
                    <p className="text-sm">
                      Tell me about your AI trading systems
                    </p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-muted px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%]">
                    <p className="text-sm">
                      Our AI trading systems are research and simulation
                      platforms designed for safe algorithmic model testing.
                      They include advanced analytics, backtesting, and
                      optimization tools for professional traders.
                    </p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-primary text-primary-foreground px-4 py-2 rounded-2xl rounded-br-sm max-w-[80%]">
                    <p className="text-sm">Can I schedule a demo?</p>
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-muted px-4 py-2 rounded-2xl rounded-bl-sm max-w-[80%]">
                    <p className="text-sm">
                      Absolutely! I can connect you with our sales team. Would
                      you prefer a call or video demonstration?
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Sparkles className="h-4 w-4 text-accent" />
                  Powered by advanced AI language models
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.slice(4).map((cap) => (
            <div
              key={cap.title}
              className="flex items-start gap-4 p-6 rounded-xl bg-background border border-border hover-elevate"
            >
              <div className="p-3 rounded-lg bg-accent/10">
                <cap.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">{cap.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
