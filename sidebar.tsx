import { useLocation, Link } from "wouter";
import {
  LayoutDashboard,
  Key,
  FileText,
  BarChart3,
  Settings,
  LogOut,
  Users,
  ToggleLeft,
  Activity,
  Server,
  Shield,
  HelpCircle,
  Sparkles,
  CreditCard,
  FileQuestion,
  Building2,
  Globe,
  DollarSign,
  Bot,
  HeartPulse,
  Palette,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import logoImage from "@assets/Screenshot_2025-12-02_113910_1766586901870.png";

const clientMenuItems = [
  { title: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { title: "AI Assistant", icon: Bot, href: "/dashboard/ai-assistant" },
  { title: "Services", icon: Sparkles, href: "/dashboard/services" },
  { title: "API Keys", icon: Key, href: "/dashboard/api-keys" },
  { title: "Documents", icon: FileText, href: "/dashboard/documents" },
  { title: "Usage", icon: BarChart3, href: "/dashboard/usage" },
  { title: "Settings", icon: Settings, href: "/dashboard/settings" },
];

const adminMenuItems = [
  { title: "Dashboard", icon: LayoutDashboard, href: "/admin" },
  { title: "Users & Clients", icon: Users, href: "/admin/users" },
  { title: "Services", icon: Sparkles, href: "/admin/services" },
  { title: "Subscriptions", icon: CreditCard, href: "/admin/subscriptions" },
  { title: "Requests", icon: FileQuestion, href: "/admin/requests" },
];

const adminOperationsItems = [
  { title: "Company Settings", icon: Building2, href: "/admin/company" },
  { title: "Website Content", icon: Globe, href: "/admin/content" },
  { title: "Branding", icon: Palette, href: "/admin/branding" },
];

const adminSystemItems = [
  { title: "Feature Flags", icon: ToggleLeft, href: "/admin/features" },
  { title: "Request Logs", icon: Activity, href: "/admin/logs" },
  { title: "Analytics", icon: BarChart3, href: "/admin/analytics" },
  { title: "System Health", icon: HeartPulse, href: "/admin/health" },
];

const adminAIItems = [
  { title: "AI Settings", icon: Bot, href: "/admin/ai-settings" },
];

interface DashboardSidebarProps {
  variant: "client" | "admin";
}

export function DashboardSidebar({ variant }: DashboardSidebarProps) {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const menuItems = variant === "admin" ? adminMenuItems : clientMenuItems;
  const basePath = variant === "admin" ? "/admin" : "/dashboard";

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <Link href="/" className="flex items-center gap-3">
          <img src={logoImage} alt="Asia Grace" className="h-10 w-auto" />
          <div>
            <span className="font-semibold text-sidebar-foreground">
              Asia Grace
            </span>
            <span className="text-xs text-sidebar-foreground/60 block">
              {variant === "admin" ? "Admin Console" : "Client Portal"}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {variant === "admin" ? "Administration" : "Menu"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href}
                    data-testid={`link-${item.title.toLowerCase().replace(" ", "-")}`}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {variant === "admin" && (
          <>
            <SidebarGroup>
              <SidebarGroupLabel>Company & Website</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {adminOperationsItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.href}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>AI & Automation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {adminAIItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.href}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>System</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {adminSystemItems.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.href}
                        data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Security</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={location === "/admin/roles"}
                      data-testid="link-roles-permissions"
                    >
                      <Link href="/admin/roles">
                        <Shield className="h-4 w-4" />
                        <span>Roles & Permissions</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href="mailto:support@asiagraceltd.com">
                    <HelpCircle className="h-4 w-4" />
                    <span>Help & Support</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src={user?.avatarUrl || ""} />
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground">
              {user?.displayName?.charAt(0).toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-sidebar-foreground">
              {user?.displayName || "User"}
            </p>
            <p className="text-xs text-sidebar-foreground/60 truncate">
              {user?.email || ""}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground/80 hover:text-sidebar-foreground"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
