import { useLocation } from "wouter";
import { ArrowRight, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  const [, setLocation] = useLocation();

  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden gradient-hero">
      <div className="network-bg opacity-50" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Transform Your Business with{" "}
          <span className="text-gradient">AI & Automation</span>?
        </h2>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join over 100 enterprise clients who trust Asia Grace Limited to
          power their digital transformation. Get started today with a
          personalized consultation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            onClick={() => setLocation("/register")}
            className="text-base pulse-glow"
            data-testid="button-cta-start"
          >
            Start Free Trial
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base bg-white/5 border-white/20 text-white hover:bg-white/10"
            data-testid="button-cta-demo"
          >
            <Calendar className="mr-2 h-5 w-5" />
            Schedule Demo
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base bg-white/5 border-white/20 text-white hover:bg-white/10"
            data-testid="button-cta-contact"
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            Contact Sales
          </Button>
        </div>

        <div className="flex items-center justify-center gap-8 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            14-day free trial
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            Cancel anytime
          </div>
        </div>
      </div>
    </section>
  );
}
