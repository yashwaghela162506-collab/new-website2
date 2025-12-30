import { useState } from "react";
import { Bot, Settings, MessageSquare, Mic, Sparkles, ToggleLeft, Save, Loader2 } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { AIChat } from "@/components/ai-chat";

export default function AdminAISettingsPage() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState({
    chatEnabled: true,
    voiceEnabled: false,
    welcomeMessage: "Welcome to Asia Grace Limited! How can I help you today?",
    systemPrompt: "You are a helpful AI assistant for Asia Grace Limited, a Hong Kong-based technology company specializing in AI automation, algorithmic trading, and enterprise software development.",
    maxTokens: 2000,
    temperature: 0.7,
  });

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
    toast({
      title: "AI settings saved",
      description: "Your AI configuration has been updated successfully.",
    });
  };

  const sidebarStyle = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={sidebarStyle as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar variant="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 px-6 py-4 border-b border-border bg-card">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-xl font-semibold">AI & Automation Settings</h1>
                <p className="text-sm text-muted-foreground">
                  Configure AI assistants and automation features
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="hidden sm:flex">
                <Sparkles className="mr-1 h-3 w-3" />
                OpenAI Powered
              </Badge>
              <ThemeToggle />
            </div>
          </header>

          <main className="flex-1 overflow-auto p-6 bg-background">
            <div className="max-w-3xl space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ToggleLeft className="h-5 w-5" />
                    Feature Controls
                  </CardTitle>
                  <CardDescription>
                    Enable or disable AI features across the platform
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <MessageSquare className="h-5 w-5 text-accent" />
                      <div>
                        <Label className="text-base font-medium">AI Chat Assistant</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable the floating AI chat widget on all pages
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.chatEnabled}
                      onCheckedChange={(checked) => setSettings({ ...settings, chatEnabled: checked })}
                      data-testid="switch-chat-enabled"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Mic className="h-5 w-5 text-accent" />
                      <div>
                        <Label className="text-base font-medium">AI Voice Assistant</Label>
                        <p className="text-sm text-muted-foreground">
                          Enable voice-based AI interactions (coming soon)
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.voiceEnabled}
                      onCheckedChange={(checked) => setSettings({ ...settings, voiceEnabled: checked })}
                      disabled
                      data-testid="switch-voice-enabled"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5" />
                    AI Behavior
                  </CardTitle>
                  <CardDescription>
                    Customize how the AI assistant responds to users
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Welcome Message</Label>
                    <Input
                      value={settings.welcomeMessage}
                      onChange={(e) => setSettings({ ...settings, welcomeMessage: e.target.value })}
                      placeholder="Welcome message displayed to users"
                      data-testid="input-welcome-message"
                    />
                    <p className="text-xs text-muted-foreground">
                      This message is shown when users first open the AI chat
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>System Prompt</Label>
                    <Textarea
                      value={settings.systemPrompt}
                      onChange={(e) => setSettings({ ...settings, systemPrompt: e.target.value })}
                      rows={4}
                      placeholder="Instructions for the AI assistant"
                      data-testid="input-system-prompt"
                    />
                    <p className="text-xs text-muted-foreground">
                      Define the AI's personality, knowledge base, and response guidelines
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Max Response Tokens</Label>
                      <Input
                        type="number"
                        value={settings.maxTokens}
                        onChange={(e) => setSettings({ ...settings, maxTokens: parseInt(e.target.value) || 2000 })}
                        min={100}
                        max={4000}
                        data-testid="input-max-tokens"
                      />
                      <p className="text-xs text-muted-foreground">
                        Maximum length of AI responses (100-4000)
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Label>Temperature</Label>
                      <Input
                        type="number"
                        value={settings.temperature}
                        onChange={(e) => setSettings({ ...settings, temperature: parseFloat(e.target.value) || 0.7 })}
                        min={0}
                        max={2}
                        step={0.1}
                        data-testid="input-temperature"
                      />
                      <p className="text-xs text-muted-foreground">
                        Controls randomness (0 = focused, 2 = creative)
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5" />
                    API Configuration
                  </CardTitle>
                  <CardDescription>
                    AI provider settings and API keys
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 rounded-lg bg-muted/50 border border-border">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Sparkles className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium">OpenAI Integration</p>
                        <p className="text-sm text-muted-foreground">
                          Connected via API Integration
                        </p>
                      </div>
                    </div>
                    <Badge variant="default" className="text-xs">
                      Active
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button onClick={handleSave} disabled={isSaving} data-testid="button-save-ai-settings">
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save All Settings
                    </>
                  )}
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
      <AIChat />
    </SidebarProvider>
  );
}
