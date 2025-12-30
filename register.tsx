import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, ArrowLeft, Check, Mail, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/lib/auth";
import { registerSchema, type RegisterInput } from "@shared/schema";
import logoImage from "@assets/Screenshot_2025-12-02_113910_1766586901870.png";

const benefits = [
  "Access to AI-powered platform",
  "Usage analytics dashboard",
  "API key management",
  "24/7 customer support",
];

type Step = "details" | "otp";

export default function Register() {
  const [, setLocation] = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState<Step>("details");
  const [otpCode, setOtpCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const { refreshUser } = useAuth();
  const { toast } = useToast();

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      displayName: "",
    },
  });

  const sendOtp = async () => {
    const email = form.getValues("email");
    const isValid = await form.trigger(["email", "password", "displayName"]);
    
    if (!isValid) return;

    setIsSendingOtp(true);
    try {
      await apiRequest("POST", "/api/auth/send-otp", { email, type: "signup" });
      toast({
        title: "OTP Sent",
        description: "Please check your email for the verification code.",
      });
      setStep("otp");
    } catch (error) {
      toast({
        title: "Failed to send OTP",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsSendingOtp(false);
    }
  };

  const onSubmit = async () => {
    if (otpCode.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter the 6-digit code from your email",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const data = form.getValues();
      const res = await apiRequest("POST", "/api/auth/register-with-otp", {
        ...data,
        otpCode,
      });
      
      await refreshUser();
      toast({
        title: "Account created!",
        description: "Welcome to Asia Grace. Your account is ready.",
      });
      setLocation("/dashboard");
    } catch (error) {
      toast({
        title: "Registration failed",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 gradient-hero">
      <div className="network-bg opacity-30" />
      <div className="absolute inset-0 gradient-mesh opacity-40" />

      <div className="relative z-10 w-full max-w-4xl grid lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block text-white">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <img src={logoImage} alt="Asia Grace" className="h-20 w-auto mb-8" />
          
          <h1 className="text-3xl font-bold mb-4">
            Start Your AI Journey Today
          </h1>
          <p className="text-gray-300 mb-8 leading-relaxed">
            Join over 100 enterprise clients who trust Asia Grace Limited to
            power their digital transformation with cutting-edge AI solutions.
          </p>

          <ul className="space-y-4">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center">
                  <Check className="h-4 w-4 text-accent" />
                </div>
                <span className="text-gray-300">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Link href="/" className="lg:hidden inline-flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <Card className="border-border/50 bg-card/95 backdrop-blur-sm">
            <CardHeader className="text-center pb-2">
              <Link href="/" className="lg:hidden inline-block mx-auto mb-4">
                <img src={logoImage} alt="Asia Grace" className="h-12 w-auto" />
              </Link>
              <CardTitle className="text-2xl">
                {step === "details" ? "Create an account" : "Verify your email"}
              </CardTitle>
              <CardDescription>
                {step === "details" 
                  ? "Get started with Asia Grace in seconds" 
                  : `Enter the 6-digit code sent to ${form.getValues("email")}`}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === "details" ? (
                <Form {...form}>
                  <form className="space-y-4">
                    <FormField
                      control={form.control}
                      name="displayName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="John Doe"
                              {...field}
                              data-testid="input-display-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@example.com"
                              {...field}
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type={showPassword ? "text" : "password"}
                                placeholder="Create a password"
                                {...field}
                                data-testid="input-password"
                              />
                              <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                              >
                                {showPassword ? (
                                  <EyeOff className="h-4 w-4" />
                                ) : (
                                  <Eye className="h-4 w-4" />
                                )}
                              </button>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="button"
                      className="w-full"
                      disabled={isSendingOtp}
                      onClick={sendOtp}
                      data-testid="button-send-otp"
                    >
                      {isSendingOtp ? (
                        <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      ) : (
                        <Mail className="h-4 w-4 mr-2" />
                      )}
                      Send Verification Code
                    </Button>
                  </form>
                </Form>
              ) : (
                <div className="space-y-6">
                  <div className="flex justify-center">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <Shield className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={otpCode}
                      onChange={setOtpCode}
                      data-testid="input-otp"
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>

                  <Button
                    className="w-full"
                    disabled={isLoading || otpCode.length !== 6}
                    onClick={onSubmit}
                    data-testid="button-verify-register"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <Check className="h-4 w-4 mr-2" />
                    )}
                    Verify & Create Account
                  </Button>

                  <div className="text-center space-y-2">
                    <button
                      type="button"
                      onClick={() => setStep("details")}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Change email address
                    </button>
                    <p className="text-sm text-muted-foreground">
                      Didn't receive the code?{" "}
                      <button
                        type="button"
                        onClick={sendOtp}
                        disabled={isSendingOtp}
                        className="text-accent hover:underline"
                      >
                        Resend
                      </button>
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <p className="text-sm text-center text-muted-foreground">
                Already have an account?{" "}
                <Link href="/login" className="text-accent hover:underline">
                  Sign in
                </Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
