import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import {
  Brain,
  LineChart,
  Code2,
  Cog,
  Shield,
  Truck,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  features: string[];
}

const iconMap: Record<string, typeof Brain> = {
  "ai-trading": Brain,
  algorithmic: LineChart,
  development: Code2,
  consulting: Cog,
  analytics: Shield,
  sourcing: Truck,
};

const defaultServices: Service[] = [
  {
    id: "1",
    name: "AI Trading Systems & Automation",
    slug: "ai-trading-automation",
    description: "Advanced AI-powered research and simulation systems that enable clients to analyze, test, and optimize algorithmic models safely and effectively.",
    category: "Subscription",
    features: ["Research Tools", "Simulation", "Optimization"],
  },
  {
    id: "2",
    name: "Algorithmic Research & Development",
    slug: "algorithmic-research",
    description: "Custom algorithmic frameworks using data science, deep learning, and automation technologies tailored to specific business workflows.",
    category: "Enterprise",
    features: ["Deep Learning", "Data Science", "Custom AI"],
  },
  {
    id: "3",
    name: "Custom Software Development",
    slug: "software-development",
    description: "Bespoke technology development across industries from data analytics and trading infrastructure to end-to-end enterprise software systems.",
    category: "Fee-Based",
    features: ["Enterprise Apps", "Analytics", "Infrastructure"],
  },
  {
    id: "4",
    name: "Technology Consulting",
    slug: "technology-consulting",
    description: "Strategic consulting and hands-on implementation for organizations seeking to integrate AI, automation, or data analytics into operations.",
    category: "Consulting",
    features: ["Strategy", "Implementation", "Training"],
  },
  {
    id: "5",
    name: "AI Signal & Market Analysis",
    slug: "ai-signal-analysis",
    description: "Intelligent, non-executable AI signal and analytics platforms offering deep market insights and advanced research-grade analysis.",
    category: "Subscription",
    features: ["Market Insights", "Data Viz", "Analytics"],
  },
  {
    id: "6",
    name: "Sourcing & Procurement",
    slug: "sourcing-procurement",
    description: "Reliable supply chain and sourcing services leveraging longstanding partnerships across China, India, and Vietnam.",
    category: "Legacy",
    features: ["Supply Chain", "Logistics", "Partnerships"],
  },
];

function getIconForService(name: string): typeof Brain {
  const lowerName = name.toLowerCase();
  if (lowerName.includes("ai") || lowerName.includes("trading")) return Brain;
  if (lowerName.includes("algorithm")) return LineChart;
  if (lowerName.includes("software") || lowerName.includes("development")) return Code2;
  if (lowerName.includes("consult")) return Cog;
  if (lowerName.includes("signal") || lowerName.includes("analytics")) return Shield;
  if (lowerName.includes("sourcing") || lowerName.includes("procurement")) return Truck;
  return Brain;
}

export function Services() {
  const [, setLocation] = useLocation();
  
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/public/services"],
    queryFn: async () => {
      const res = await fetch("/api/public/services");
      if (!res.ok) return defaultServices;
      const data = await res.json();
      return data.length > 0 ? data : defaultServices;
    },
  });

  const displayServices = services || defaultServices;

  const handleLearnMore = (slug: string) => {
    setLocation(`/services/${slug}`);
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Our Services
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comprehensive Technology Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From AI-driven automation to enterprise software development, we
            deliver cutting-edge solutions that transform businesses.
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, index) => {
              const Icon = getIconForService(service.name);
              return (
                <Card
                  key={service.id}
                  className={`group hover-elevate transition-all duration-300 fade-in-delay-${Math.min(index, 3)}`}
                  data-testid={`card-service-${index}`}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="p-3 rounded-lg bg-accent/10 text-accent">
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {service.category}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold mt-4 group-hover:text-accent transition-colors">
                      {service.name}
                    </h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(service.features || []).map((feature) => (
                        <span
                          key={feature}
                          className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={() => handleLearnMore(service.slug)}
                      className="mt-4 flex items-center gap-1 text-sm font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity"
                      data-testid={`button-learn-more-${service.slug}`}
                    >
                      Learn more
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
