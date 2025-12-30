import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/Screenshot_2025-12-02_113910_1766586901870.png";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-hero">
      <div className="network-bg opacity-30" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <div className="relative z-10 text-center max-w-md">
        <Link href="/" className="inline-block mb-8">
          <img src={logoImage} alt="Asia Grace" className="h-16 w-auto mx-auto" />
        </Link>

        <h1 className="text-8xl font-bold text-gradient mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" onClick={() => window.history.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}
