import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Palette,
  Image,
  Type,
  Save,
  Upload,
  RefreshCw,
  Sun,
  Moon,
  Check,
} from "lucide-react";

interface ColorScheme {
  primary: string;
  accent: string;
  background: string;
  foreground: string;
  muted: string;
  card: string;
}

interface Typography {
  headingFont: string;
  bodyFont: string;
  baseSize: string;
}

export default function AdminBrandingPage() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const [lightColors, setLightColors] = useState<ColorScheme>({
    primary: "#0f172a",
    accent: "#3b82f6",
    background: "#ffffff",
    foreground: "#0f172a",
    muted: "#f1f5f9",
    card: "#ffffff",
  });

  const [darkColors, setDarkColors] = useState<ColorScheme>({
    primary: "#f8fafc",
    accent: "#60a5fa",
    background: "#0f172a",
    foreground: "#f8fafc",
    muted: "#1e293b",
    card: "#1e293b",
  });

  const [typography, setTypography] = useState<Typography>({
    headingFont: "Inter",
    bodyFont: "Inter",
    baseSize: "16",
  });

  const [logos, setLogos] = useState({
    primary: "/logo.png",
    dark: "/logo-dark.png",
    favicon: "/favicon.ico",
  });

  const presetThemes = [
    { name: "Default Blue", accent: "#3b82f6" },
    { name: "Emerald Green", accent: "#10b981" },
    { name: "Royal Purple", accent: "#8b5cf6" },
    { name: "Sunset Orange", accent: "#f97316" },
    { name: "Rose Pink", accent: "#f43f5e" },
    { name: "Slate Gray", accent: "#64748b" },
  ];

  const fontOptions = [
    "Inter",
    "Roboto",
    "Open Sans",
    "Lato",
    "Poppins",
    "Montserrat",
    "Source Sans Pro",
    "Nunito",
  ];

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsSaving(false);
    toast({
      title: "Branding saved",
      description: "Your branding settings have been updated successfully.",
    });
  };

  const sidebarStyle: Record<string, string> = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background">
        <DashboardSidebar variant="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b bg-background/95 backdrop-blur sticky top-0 z-50">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">Branding</h1>
                <p className="text-sm text-muted-foreground">
                  Customize colors, typography, and logos
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                data-testid="button-reset"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Reset
              </Button>
              <Button size="sm" onClick={handleSave} disabled={isSaving} data-testid="button-save">
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Tabs defaultValue="colors" className="space-y-6">
              <TabsList>
                <TabsTrigger value="colors" data-testid="tab-colors">
                  <Palette className="h-4 w-4 mr-2" />
                  Colors
                </TabsTrigger>
                <TabsTrigger value="typography" data-testid="tab-typography">
                  <Type className="h-4 w-4 mr-2" />
                  Typography
                </TabsTrigger>
                <TabsTrigger value="logos" data-testid="tab-logos">
                  <Image className="h-4 w-4 mr-2" />
                  Logos
                </TabsTrigger>
              </TabsList>

              <TabsContent value="colors" className="space-y-6">
                <Card data-testid="card-presets">
                  <CardHeader>
                    <CardTitle>Color Presets</CardTitle>
                    <CardDescription>
                      Quick-select from predefined color schemes
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-3 grid-cols-3 md:grid-cols-6">
                      {presetThemes.map((theme) => (
                        <button
                          key={theme.name}
                          className={`flex flex-col items-center gap-2 p-4 rounded-lg border transition-all hover-elevate ${
                            lightColors.accent === theme.accent
                              ? "ring-2 ring-accent"
                              : ""
                          }`}
                          onClick={() => {
                            setLightColors({ ...lightColors, accent: theme.accent });
                            setDarkColors({ ...darkColors, accent: theme.accent });
                          }}
                          data-testid={`preset-${theme.name.toLowerCase().replace(/\s/g, "-")}`}
                        >
                          <div
                            className="w-10 h-10 rounded-full"
                            style={{ backgroundColor: theme.accent }}
                          />
                          <span className="text-xs font-medium">{theme.name}</span>
                          {lightColors.accent === theme.accent && (
                            <Check className="h-3 w-3 text-accent" />
                          )}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card data-testid="card-light-mode">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Sun className="h-5 w-5" />
                        <CardTitle>Light Mode</CardTitle>
                      </div>
                      <CardDescription>
                        Colors for light theme
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(lightColors).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-4">
                          <div
                            className="w-10 h-10 rounded-md border"
                            style={{ backgroundColor: value }}
                          />
                          <div className="flex-1">
                            <Label className="capitalize">{key}</Label>
                            <Input
                              type="text"
                              value={value}
                              onChange={(e) =>
                                setLightColors({ ...lightColors, [key]: e.target.value })
                              }
                              className="mt-1"
                            />
                          </div>
                          <input
                            type="color"
                            value={value}
                            onChange={(e) =>
                              setLightColors({ ...lightColors, [key]: e.target.value })
                            }
                            className="w-10 h-10 rounded cursor-pointer"
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card data-testid="card-dark-mode">
                    <CardHeader>
                      <div className="flex items-center gap-2">
                        <Moon className="h-5 w-5" />
                        <CardTitle>Dark Mode</CardTitle>
                      </div>
                      <CardDescription>
                        Colors for dark theme
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {Object.entries(darkColors).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-4">
                          <div
                            className="w-10 h-10 rounded-md border"
                            style={{ backgroundColor: value }}
                          />
                          <div className="flex-1">
                            <Label className="capitalize">{key}</Label>
                            <Input
                              type="text"
                              value={value}
                              onChange={(e) =>
                                setDarkColors({ ...darkColors, [key]: e.target.value })
                              }
                              className="mt-1"
                            />
                          </div>
                          <input
                            type="color"
                            value={value}
                            onChange={(e) =>
                              setDarkColors({ ...darkColors, [key]: e.target.value })
                            }
                            className="w-10 h-10 rounded cursor-pointer"
                          />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="typography" className="space-y-6">
                <Card data-testid="card-typography">
                  <CardHeader>
                    <CardTitle>Typography Settings</CardTitle>
                    <CardDescription>
                      Configure fonts and text sizing
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="headingFont">Heading Font</Label>
                        <select
                          id="headingFont"
                          value={typography.headingFont}
                          onChange={(e) =>
                            setTypography({ ...typography, headingFont: e.target.value })
                          }
                          className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
                          data-testid="select-heading-font"
                        >
                          {fontOptions.map((font) => (
                            <option key={font} value={font}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="bodyFont">Body Font</Label>
                        <select
                          id="bodyFont"
                          value={typography.bodyFont}
                          onChange={(e) =>
                            setTypography({ ...typography, bodyFont: e.target.value })
                          }
                          className="w-full h-9 rounded-md border border-input bg-background px-3 py-1 text-sm"
                          data-testid="select-body-font"
                        >
                          {fontOptions.map((font) => (
                            <option key={font} value={font}>
                              {font}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="baseSize">Base Font Size (px)</Label>
                      <Input
                        id="baseSize"
                        type="number"
                        min="12"
                        max="20"
                        value={typography.baseSize}
                        onChange={(e) =>
                          setTypography({ ...typography, baseSize: e.target.value })
                        }
                        className="w-32"
                        data-testid="input-base-size"
                      />
                    </div>

                    <div className="p-6 rounded-lg bg-muted/50">
                      <h3
                        className="text-2xl font-bold mb-2"
                        style={{ fontFamily: typography.headingFont }}
                      >
                        Typography Preview
                      </h3>
                      <p
                        className="text-muted-foreground"
                        style={{
                          fontFamily: typography.bodyFont,
                          fontSize: `${typography.baseSize}px`,
                        }}
                      >
                        This is a preview of how your typography settings will appear
                        across the website. The heading uses {typography.headingFont}{" "}
                        and the body text uses {typography.bodyFont} at{" "}
                        {typography.baseSize}px.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="logos" className="space-y-6">
                <Card data-testid="card-logos">
                  <CardHeader>
                    <CardTitle>Logo Assets</CardTitle>
                    <CardDescription>
                      Upload and manage your brand logos
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-6 md:grid-cols-3">
                      <div className="space-y-4">
                        <Label>Primary Logo</Label>
                        <div className="flex flex-col items-center gap-4 p-6 rounded-lg border-2 border-dashed">
                          <div className="w-32 h-32 rounded-lg bg-muted flex items-center justify-center">
                            <Image className="h-12 w-12 text-muted-foreground" />
                          </div>
                          <Button variant="outline" size="sm" data-testid="button-upload-primary">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                          </Button>
                          <p className="text-xs text-muted-foreground text-center">
                            PNG or SVG, max 2MB
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>Dark Mode Logo</Label>
                        <div className="flex flex-col items-center gap-4 p-6 rounded-lg border-2 border-dashed">
                          <div className="w-32 h-32 rounded-lg bg-slate-800 flex items-center justify-center">
                            <Image className="h-12 w-12 text-slate-400" />
                          </div>
                          <Button variant="outline" size="sm" data-testid="button-upload-dark">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                          </Button>
                          <p className="text-xs text-muted-foreground text-center">
                            PNG or SVG, max 2MB
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <Label>Favicon</Label>
                        <div className="flex flex-col items-center gap-4 p-6 rounded-lg border-2 border-dashed">
                          <div className="w-32 h-32 rounded-lg bg-muted flex items-center justify-center">
                            <div className="w-8 h-8 rounded bg-accent/20 flex items-center justify-center">
                              <Image className="h-4 w-4 text-accent" />
                            </div>
                          </div>
                          <Button variant="outline" size="sm" data-testid="button-upload-favicon">
                            <Upload className="h-4 w-4 mr-2" />
                            Upload
                          </Button>
                          <p className="text-xs text-muted-foreground text-center">
                            ICO or PNG, 32x32px
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
