import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/lib/auth";
import logoImage from "@assets/Screenshot_2025-12-02_113910_1766586901870.png";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#solutions", label: "Solutions" },
  { href: "#contact", label: "Contact" },
];

const isAdminRole = (role: string) => {
  return ["super_admin", "director", "finance_admin", "operations_admin", "support_admin", "technical_admin", "staff"].includes(role);
};

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getDashboardPath = () => {
    if (!user) return "/login";
    if (isAdminRole(user.role)) {
      return "/admin";
    }
    return "/dashboard";
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass-dark shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link
            href="/"
            className="flex items-center gap-3"
            data-testid="link-home"
          >
            <img
              src={logoImage}
              alt="Asia Grace Limited"
              className="h-10 md:h-12 w-auto"
            />
            <div className="hidden sm:block">
              <span className="text-lg font-semibold text-white">
                Asia Grace
              </span>
              <span className="text-xs text-muted-foreground block -mt-1">
                Limited
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors rounded-md hover-elevate"
                data-testid={`link-nav-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => setLocation("/admin-login")}
              className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-colors rounded-md hover-elevate"
              data-testid="link-nav-admin"
            >
              Admin
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <Button
                onClick={() => setLocation(getDashboardPath())}
                className="hidden sm:flex"
                data-testid="button-dashboard"
              >
                Dashboard
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => setLocation("/login")}
                  className="text-gray-300 hover:text-white"
                  data-testid="button-login"
                >
                  Sign In
                </Button>
                <Button
                  onClick={() => setLocation("/register")}
                  data-testid="button-register"
                >
                  Get Started
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md transition-colors"
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 border-t border-white/10 space-y-2">
              {isAuthenticated ? (
                <Button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setLocation(getDashboardPath());
                  }}
                  className="w-full"
                  data-testid="button-mobile-dashboard"
                >
                  Dashboard
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setLocation("/login");
                    }}
                    className="w-full"
                    data-testid="button-mobile-login"
                  >
                    Sign In
                  </Button>
                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setLocation("/register");
                    }}
                    className="w-full"
                    data-testid="button-mobile-register"
                  >
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
