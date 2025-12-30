import { CheckCircle2, Award, Users, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stats = [
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "100+", label: "Enterprise Clients", icon: Users },
  { value: "50+", label: "Countries Served", icon: Globe },
  { value: "99.9%", label: "System Uptime", icon: CheckCircle2 },
];

const features = [
  "Hong Kong-registered technology company",
  "15+ years of international experience",
  "Proven expertise in AI and automation",
  "100% customizable solutions",
  "Ethical, transparent operations",
  "Strong Asian partnerships",
  "Secure, scalable infrastructure",
  "24/7 enterprise support",
];

export function Trust() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4">
            Why Choose Us
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Trusted by Enterprises Worldwide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            With over 15 years of experience in AI, automation, and enterprise
            software, we deliver solutions that drive real business results.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-card border border-border"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-4">
                <stat.icon className="h-6 w-6 text-accent" />
              </div>
              <div className="text-4xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Enterprise-Grade Quality & Security
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Asia Grace Limited operates at the highest professional and
              technological standards. Our solutions are built with security,
              scalability, and compliance at their core.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-accent/5 via-primary/5 to-accent/5 rounded-3xl blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <div className="text-5xl font-bold text-gradient mb-2">A+</div>
                <div className="text-sm text-muted-foreground">
                  Security Rating
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <div className="text-5xl font-bold text-gradient mb-2">ISO</div>
                <div className="text-sm text-muted-foreground">
                  Certified Ready
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <div className="text-5xl font-bold text-gradient mb-2">
                  SOC2
                </div>
                <div className="text-sm text-muted-foreground">
                  Compliant
                </div>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 text-center">
                <div className="text-5xl font-bold text-gradient mb-2">
                  GDPR
                </div>
                <div className="text-sm text-muted-foreground">
                  Ready
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
