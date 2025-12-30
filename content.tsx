import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import {
  Globe,
  Save,
  Eye,
  Plus,
  Trash2,
  Layout,
  Megaphone,
  Loader2,
} from "lucide-react";

interface HeroContent {
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

interface Testimonial {
  id: number;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  content: string;
  rating: number;
  isPublished: boolean;
}

interface SeoSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

const defaultHero: HeroContent = {
  headline: "Innovating the Future of Automation & Intelligence",
  subheadline: "Asia Grace Limited is a Hong Kong-based technology company specializing in AI-driven automation, algorithmic research, and enterprise software development with over 15 years of global experience.",
  ctaPrimary: "Get Started",
  ctaSecondary: "Learn More",
};

const defaultSeo: SeoSettings = {
  metaTitle: "Asia Grace Limited - Enterprise AI Trading Solutions",
  metaDescription: "Leading provider of AI-powered trading systems, algorithmic research, and enterprise software development in Hong Kong.",
  keywords: "AI trading, algorithmic trading, quantitative trading, fintech, Hong Kong",
};

export default function AdminContentPage() {
  const { toast } = useToast();

  const { data: heroData, isLoading: heroLoading } = useQuery<HeroContent>({
    queryKey: ["/api/public/settings", "hero"],
    queryFn: async () => {
      const res = await fetch("/api/public/settings/hero");
      if (res.status === 404) return defaultHero;
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const { data: seoData, isLoading: seoLoading } = useQuery<SeoSettings>({
    queryKey: ["/api/public/settings", "seo"],
    queryFn: async () => {
      const res = await fetch("/api/public/settings/seo");
      if (res.status === 404) return defaultSeo;
      if (!res.ok) throw new Error("Failed to fetch");
      return res.json();
    },
  });

  const { data: testimonialsData, isLoading: testimonialsLoading } = useQuery<Testimonial[]>({
    queryKey: ["/api/admin/testimonials"],
  });

  const [hero, setHero] = useState<HeroContent>(defaultHero);
  const [seoSettings, setSeoSettings] = useState<SeoSettings>(defaultSeo);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    if (heroData) setHero(heroData);
  }, [heroData]);

  useEffect(() => {
    if (seoData) setSeoSettings(seoData);
  }, [seoData]);

  useEffect(() => {
    if (testimonialsData) setTestimonials(testimonialsData);
  }, [testimonialsData]);

  const saveHeroMutation = useMutation({
    mutationFn: async (data: HeroContent) => {
      const res = await apiRequest("PUT", "/api/admin/settings/hero", { value: data });
      if (!res.ok) throw new Error("Failed to save");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/public/settings"] });
      toast({ title: "Hero content saved", description: "Changes are now live on the website." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save hero content.", variant: "destructive" });
    },
  });

  const saveSeoMutation = useMutation({
    mutationFn: async (data: SeoSettings) => {
      const res = await apiRequest("PUT", "/api/admin/settings/seo", { value: data });
      if (!res.ok) throw new Error("Failed to save");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/public/settings"] });
      toast({ title: "SEO settings saved", description: "Changes are now live on the website." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save SEO settings.", variant: "destructive" });
    },
  });

  const createTestimonialMutation = useMutation({
    mutationFn: async (data: Partial<Testimonial>) => {
      const res = await apiRequest("POST", "/api/admin/testimonials", data);
      if (!res.ok) throw new Error("Failed to create");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/testimonials"] });
      toast({ title: "Testimonial added", description: "New testimonial has been created." });
    },
  });

  const updateTestimonialMutation = useMutation({
    mutationFn: async ({ id, ...data }: Partial<Testimonial> & { id: number }) => {
      const res = await apiRequest("PATCH", `/api/admin/testimonials/${id}`, data);
      if (!res.ok) throw new Error("Failed to update");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/testimonials"] });
    },
  });

  const deleteTestimonialMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/admin/testimonials/${id}`);
      if (!res.ok) throw new Error("Failed to delete");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/testimonials"] });
      toast({ title: "Testimonial deleted" });
    },
  });

  const handleAddTestimonial = () => {
    createTestimonialMutation.mutate({
      clientName: "New Client",
      clientRole: "Position",
      clientCompany: "Company",
      content: "Write testimonial content here...",
      rating: 5,
      isPublished: false,
    });
  };

  const sidebarStyle: Record<string, string> = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  };

  const isLoading = heroLoading || seoLoading || testimonialsLoading;

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background">
        <DashboardSidebar variant="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b bg-background/95 backdrop-blur sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">Website Content</h1>
                <p className="text-sm text-muted-foreground">
                  Manage landing page - changes update live immediately
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" onClick={() => window.open("/", "_blank")} data-testid="button-preview">
                <Eye className="h-4 w-4 mr-2" />
                Preview Site
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            {isLoading ? (
              <div className="space-y-6">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-48 w-full" />
              </div>
            ) : (
              <Tabs defaultValue="hero" className="space-y-6">
                <TabsList>
                  <TabsTrigger value="hero" data-testid="tab-hero">
                    <Layout className="h-4 w-4 mr-2" />
                    Hero Section
                  </TabsTrigger>
                  <TabsTrigger value="testimonials" data-testid="tab-testimonials">
                    <Megaphone className="h-4 w-4 mr-2" />
                    Testimonials
                  </TabsTrigger>
                  <TabsTrigger value="seo" data-testid="tab-seo">
                    <Globe className="h-4 w-4 mr-2" />
                    SEO
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="hero" className="space-y-6">
                  <Card data-testid="card-hero-content">
                    <CardHeader>
                      <CardTitle>Hero Section Content</CardTitle>
                      <CardDescription>
                        The main banner section displayed at the top of your landing page
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="headline">Headline</Label>
                        <Input
                          id="headline"
                          value={hero.headline}
                          onChange={(e) => setHero({ ...hero, headline: e.target.value })}
                          placeholder="Main headline text"
                          data-testid="input-headline"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subheadline">Subheadline</Label>
                        <Textarea
                          id="subheadline"
                          value={hero.subheadline}
                          onChange={(e) => setHero({ ...hero, subheadline: e.target.value })}
                          placeholder="Supporting text below the headline"
                          rows={3}
                          data-testid="input-subheadline"
                        />
                      </div>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="ctaPrimary">Primary Button Text</Label>
                          <Input
                            id="ctaPrimary"
                            value={hero.ctaPrimary}
                            onChange={(e) => setHero({ ...hero, ctaPrimary: e.target.value })}
                            placeholder="Get Started"
                            data-testid="input-cta-primary"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ctaSecondary">Secondary Button Text</Label>
                          <Input
                            id="ctaSecondary"
                            value={hero.ctaSecondary}
                            onChange={(e) => setHero({ ...hero, ctaSecondary: e.target.value })}
                            placeholder="Learn More"
                            data-testid="input-cta-secondary"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button onClick={() => saveHeroMutation.mutate(hero)} disabled={saveHeroMutation.isPending} data-testid="button-save-hero">
                          {saveHeroMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                          Save Hero Content
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="testimonials" className="space-y-6">
                  <Card data-testid="card-testimonials">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <CardTitle>Testimonials</CardTitle>
                          <CardDescription>
                            Customer reviews and success stories displayed on the website
                          </CardDescription>
                        </div>
                        <Button size="sm" variant="outline" onClick={handleAddTestimonial} disabled={createTestimonialMutation.isPending} data-testid="button-add-testimonial">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Testimonial
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {testimonials.length === 0 ? (
                          <p className="text-muted-foreground text-center py-8">No testimonials yet. Add your first one above.</p>
                        ) : (
                          testimonials.map((testimonial) => (
                            <div
                              key={testimonial.id}
                              className="p-4 rounded-lg border bg-card space-y-4"
                              data-testid={`testimonial-${testimonial.id}`}
                            >
                              <div className="flex items-center justify-between gap-4">
                                <div className="grid gap-4 md:grid-cols-3 flex-1">
                                  <Input
                                    value={testimonial.clientName}
                                    onChange={(e) => {
                                      setTestimonials(testimonials.map((t) =>
                                        t.id === testimonial.id ? { ...t, clientName: e.target.value } : t
                                      ));
                                    }}
                                    onBlur={() => updateTestimonialMutation.mutate({ id: testimonial.id, clientName: testimonial.clientName })}
                                    placeholder="Name"
                                  />
                                  <Input
                                    value={testimonial.clientRole}
                                    onChange={(e) => {
                                      setTestimonials(testimonials.map((t) =>
                                        t.id === testimonial.id ? { ...t, clientRole: e.target.value } : t
                                      ));
                                    }}
                                    onBlur={() => updateTestimonialMutation.mutate({ id: testimonial.id, clientRole: testimonial.clientRole })}
                                    placeholder="Role"
                                  />
                                  <Input
                                    value={testimonial.clientCompany}
                                    onChange={(e) => {
                                      setTestimonials(testimonials.map((t) =>
                                        t.id === testimonial.id ? { ...t, clientCompany: e.target.value } : t
                                      ));
                                    }}
                                    onBlur={() => updateTestimonialMutation.mutate({ id: testimonial.id, clientCompany: testimonial.clientCompany })}
                                    placeholder="Company"
                                  />
                                </div>
                                <div className="flex items-center gap-2">
                                  <Label className="text-xs text-muted-foreground">Published</Label>
                                  <Switch
                                    checked={testimonial.isPublished}
                                    onCheckedChange={(checked) => {
                                      setTestimonials(testimonials.map((t) =>
                                        t.id === testimonial.id ? { ...t, isPublished: checked } : t
                                      ));
                                      updateTestimonialMutation.mutate({ id: testimonial.id, isPublished: checked });
                                    }}
                                  />
                                </div>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="text-muted-foreground"
                                  onClick={() => deleteTestimonialMutation.mutate(testimonial.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                              <Textarea
                                value={testimonial.content}
                                onChange={(e) => {
                                  setTestimonials(testimonials.map((t) =>
                                    t.id === testimonial.id ? { ...t, content: e.target.value } : t
                                  ));
                                }}
                                onBlur={() => updateTestimonialMutation.mutate({ id: testimonial.id, content: testimonial.content })}
                                placeholder="Testimonial quote"
                                rows={2}
                              />
                            </div>
                          ))
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="seo" className="space-y-6">
                  <Card data-testid="card-seo">
                    <CardHeader>
                      <CardTitle>SEO Settings</CardTitle>
                      <CardDescription>
                        Optimize your website for search engines
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="metaTitle">Meta Title</Label>
                        <Input
                          id="metaTitle"
                          value={seoSettings.metaTitle}
                          onChange={(e) => setSeoSettings({ ...seoSettings, metaTitle: e.target.value })}
                          placeholder="Page title for search engines"
                          data-testid="input-meta-title"
                        />
                        <p className="text-xs text-muted-foreground">
                          {seoSettings.metaTitle.length}/60 characters
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="metaDescription">Meta Description</Label>
                        <Textarea
                          id="metaDescription"
                          value={seoSettings.metaDescription}
                          onChange={(e) => setSeoSettings({ ...seoSettings, metaDescription: e.target.value })}
                          placeholder="Brief description for search results"
                          rows={3}
                          data-testid="input-meta-description"
                        />
                        <p className="text-xs text-muted-foreground">
                          {seoSettings.metaDescription.length}/160 characters
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="keywords">Keywords</Label>
                        <Input
                          id="keywords"
                          value={seoSettings.keywords}
                          onChange={(e) => setSeoSettings({ ...seoSettings, keywords: e.target.value })}
                          placeholder="Comma-separated keywords"
                          data-testid="input-keywords"
                        />
                      </div>
                      <div className="flex justify-end pt-4">
                        <Button onClick={() => saveSeoMutation.mutate(seoSettings)} disabled={saveSeoMutation.isPending} data-testid="button-save-seo">
                          {saveSeoMutation.isPending ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                          Save SEO Settings
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
