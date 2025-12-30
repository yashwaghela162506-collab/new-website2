import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ChevronRight, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/Screenshot_2025-12-02_113910_1766586901870.png";

interface HeroContent {
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

const defaultHero: HeroContent = {
  headline: "Innovating the Future of Automation & Intelligence",
  subheadline: "Asia Grace Limited is a Hong Kong-based technology company specializing in AI-driven automation, algorithmic research, and enterprise software development with over 15 years of global experience.",
  ctaPrimary: "Get Started",
  ctaSecondary: "Learn More",
};

export function Hero() {
  const [, setLocation] = useLocation();
  const [isMuted, setIsMuted] = useState(true);
  const [hasGreeted, setHasGreeted] = useState(false);

  const { data: heroContent } = useQuery<HeroContent>({
    queryKey: ["/api/public/settings", "hero"],
    queryFn: async () => {
      const res = await fetch("/api/public/settings/hero");
      if (res.status === 404) return defaultHero;
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const hero = heroContent || defaultHero;

  useEffect(() => {
    if (!hasGreeted && !isMuted) {
      const utterance = new SpeechSynthesisUtterance(
        "Welcome to Asia Grace Limited. How may we assist you today?"
      );
      utterance.rate = 0.9;
      utterance.pitch = 1.1;
      utterance.volume = 0.8;
      
      const voices = speechSynthesis.getVoices();
      const femaleVoice = voices.find(
        (v) =>
          v.name.includes("Female") ||
          v.name.includes("Samantha") ||
          v.name.includes("Victoria") ||
          v.name.includes("Karen")
      );
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      speechSynthesis.speak(utterance);
      setHasGreeted(true);
    }
  }, [isMuted, hasGreeted]);

  const toggleMute = () => {
    if (!isMuted) {
      speechSynthesis.cancel();
    }
    setIsMuted(!isMuted);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-hero">
      <div className="network-bg" />
      
      <div className="absolute inset-0 gradient-mesh opacity-60" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-accent">
                AI-Powered Innovation
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {hero.headline.includes("Automation") ? (
                <>
                  Innovating the Future of{" "}
                  <span className="text-gradient">Automation</span> &{" "}
                  <span className="text-gradient">Intelligence</span>
                </>
              ) : (
                <span className="text-gradient">{hero.headline}</span>
              )}
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {hero.subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => setLocation("/register")}
                className="text-base pulse-glow"
                data-testid="button-hero-get-started"
              >
                {hero.ctaPrimary}
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-white/5 border-white/20 text-white hover:bg-white/10"
                onClick={() => {
                  const element = document.querySelector("#services");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                data-testid="button-hero-learn-more"
              >
                <Play className="mr-2 h-5 w-5" />
                {hero.ctaSecondary}
              </Button>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">15+</div>
                <div className="text-sm text-gray-400">Years Experience</div>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white">100+</div>
                <div className="text-sm text-gray-400">Global Clients</div>
              </div>
              <div className="h-12 w-px bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white">24/7</div>
                <div className="text-sm text-gray-400">Support</div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end fade-in-delay-1">
            <div className="relative">
              <div className="absolute -inset-12 opacity-60">
                <div className="absolute top-0 left-0 w-20 h-20">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                    <defs>
                      <linearGradient id="cornerGold1" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#F5D799" />
                        <stop offset="50%" stopColor="#D4A853" />
                        <stop offset="100%" stopColor="#B8860B" />
                      </linearGradient>
                      <filter id="goldGlow1">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                      </filter>
                    </defs>
                    <path d="M2 40 L2 8 Q2 2 8 2 L40 2" stroke="url(#cornerGold1)" strokeWidth="2" fill="none" filter="url(#goldGlow1)" />
                    <circle cx="8" cy="8" r="3" fill="#F5D799" filter="url(#goldGlow1)" className="animate-pulse" />
                    <circle cx="40" cy="2" r="2" fill="#D4A853" opacity="0.8" />
                    <circle cx="2" cy="40" r="2" fill="#D4A853" opacity="0.8" />
                    <line x1="14" y1="8" x2="28" y2="8" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="8" y1="14" x2="8" y2="28" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <circle cx="28" cy="8" r="1.5" fill="#D4A853" opacity="0.7" />
                    <circle cx="8" cy="28" r="1.5" fill="#D4A853" opacity="0.7" />
                  </svg>
                </div>
                
                <div className="absolute top-0 right-0 w-20 h-20">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                    <path d="M78 40 L78 8 Q78 2 72 2 L40 2" stroke="url(#cornerGold1)" strokeWidth="2" fill="none" filter="url(#goldGlow1)" />
                    <circle cx="72" cy="8" r="3" fill="#F5D799" filter="url(#goldGlow1)" className="animate-pulse" style={{animationDelay: '0.5s'}} />
                    <circle cx="40" cy="2" r="2" fill="#D4A853" opacity="0.8" />
                    <circle cx="78" cy="40" r="2" fill="#D4A853" opacity="0.8" />
                    <line x1="66" y1="8" x2="52" y2="8" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="72" y1="14" x2="72" y2="28" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <circle cx="52" cy="8" r="1.5" fill="#D4A853" opacity="0.7" />
                    <circle cx="72" cy="28" r="1.5" fill="#D4A853" opacity="0.7" />
                  </svg>
                </div>
                
                <div className="absolute bottom-0 left-0 w-20 h-20">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                    <path d="M2 40 L2 72 Q2 78 8 78 L40 78" stroke="url(#cornerGold1)" strokeWidth="2" fill="none" filter="url(#goldGlow1)" />
                    <circle cx="8" cy="72" r="3" fill="#F5D799" filter="url(#goldGlow1)" className="animate-pulse" style={{animationDelay: '1s'}} />
                    <circle cx="40" cy="78" r="2" fill="#D4A853" opacity="0.8" />
                    <circle cx="2" cy="40" r="2" fill="#D4A853" opacity="0.8" />
                    <line x1="14" y1="72" x2="28" y2="72" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="8" y1="66" x2="8" y2="52" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <circle cx="28" cy="72" r="1.5" fill="#D4A853" opacity="0.7" />
                    <circle cx="8" cy="52" r="1.5" fill="#D4A853" opacity="0.7" />
                  </svg>
                </div>
                
                <div className="absolute bottom-0 right-0 w-20 h-20">
                  <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                    <path d="M78 40 L78 72 Q78 78 72 78 L40 78" stroke="url(#cornerGold1)" strokeWidth="2" fill="none" filter="url(#goldGlow1)" />
                    <circle cx="72" cy="72" r="3" fill="#F5D799" filter="url(#goldGlow1)" className="animate-pulse" style={{animationDelay: '1.5s'}} />
                    <circle cx="40" cy="78" r="2" fill="#D4A853" opacity="0.8" />
                    <circle cx="78" cy="40" r="2" fill="#D4A853" opacity="0.8" />
                    <line x1="66" y1="72" x2="52" y2="72" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <line x1="72" y1="66" x2="72" y2="52" stroke="#D4A853" strokeWidth="0.5" strokeDasharray="3 3" opacity="0.6" />
                    <circle cx="52" cy="72" r="1.5" fill="#D4A853" opacity="0.7" />
                    <circle cx="72" cy="52" r="1.5" fill="#D4A853" opacity="0.7" />
                  </svg>
                </div>
              </div>
              
              <div className="absolute -inset-6 rounded-lg" style={{
                background: 'radial-gradient(ellipse at center, rgba(212, 168, 83, 0.15) 0%, transparent 70%)'
              }} />
              
              <img
                src={logoImage}
                alt="Asia Grace Limited - AG Logo"
                className="relative w-80 md:w-96 lg:w-[26rem] h-auto"
                style={{
                  filter: 'drop-shadow(0 0 30px rgba(212, 168, 83, 0.3))'
                }}
                data-testid="img-hero-logo"
              />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={toggleMute}
        className="fixed bottom-24 right-6 z-50 p-3 rounded-full bg-accent/20 border border-accent/30 backdrop-blur-md hover:bg-accent/30 transition-colors"
        data-testid="button-voice-toggle"
        title={isMuted ? "Enable voice greeting" : "Mute voice greeting"}
      >
        {isMuted ? (
          <VolumeX className="h-5 w-5 text-accent" />
        ) : (
          <Volume2 className="h-5 w-5 text-accent" />
        )}
      </button>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
