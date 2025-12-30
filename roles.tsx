import { useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  Users,
  Settings,
  Eye,
  Edit,
  Trash2,
  Plus,
  Check,
  X,
  Crown,
  Briefcase,
  DollarSign,
  Cog,
  Headphones,
  Code,
  User,
  Building,
} from "lucide-react";

interface Role {
  id: string;
  name: string;
  displayName: string;
  description: string;
  icon: typeof Shield;
  color: string;
  userCount: number;
  permissions: string[];
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

const roles: Role[] = [
  {
    id: "super_admin",
    name: "super_admin",
    displayName: "Super Admin",
    description: "Full access to all system features and settings",
    icon: Crown,
    color: "text-purple-500",
    userCount: 1,
    permissions: ["all"],
  },
  {
    id: "director",
    name: "director",
    displayName: "Director",
    description: "Executive access with financial and strategic oversight",
    icon: Briefcase,
    color: "text-blue-500",
    userCount: 2,
    permissions: ["users.view", "users.manage", "services.view", "services.manage", "subscriptions.view", "subscriptions.manage", "analytics.view", "reports.view", "settings.view"],
  },
  {
    id: "finance_admin",
    name: "finance_admin",
    displayName: "Finance Admin",
    description: "Manage billing, subscriptions, and financial reports",
    icon: DollarSign,
    color: "text-green-500",
    userCount: 1,
    permissions: ["subscriptions.view", "subscriptions.manage", "analytics.view", "reports.view", "billing.manage"],
  },
  {
    id: "operations_admin",
    name: "operations_admin",
    displayName: "Operations Admin",
    description: "Oversee day-to-day operations and service delivery",
    icon: Cog,
    color: "text-orange-500",
    userCount: 2,
    permissions: ["services.view", "services.manage", "requests.view", "requests.manage", "logs.view"],
  },
  {
    id: "support_admin",
    name: "support_admin",
    displayName: "Support Admin",
    description: "Handle customer inquiries and support tickets",
    icon: Headphones,
    color: "text-cyan-500",
    userCount: 3,
    permissions: ["users.view", "requests.view", "requests.manage", "logs.view"],
  },
  {
    id: "technical_admin",
    name: "technical_admin",
    displayName: "Technical Admin",
    description: "Manage technical infrastructure and integrations",
    icon: Code,
    color: "text-red-500",
    userCount: 2,
    permissions: ["services.view", "services.manage", "ai.manage", "logs.view", "health.view", "features.manage"],
  },
  {
    id: "staff",
    name: "staff",
    displayName: "Staff",
    description: "Basic staff access with limited permissions",
    icon: User,
    color: "text-gray-500",
    userCount: 5,
    permissions: ["users.view", "services.view", "requests.view"],
  },
  {
    id: "client",
    name: "client",
    displayName: "Client",
    description: "Customer portal access only",
    icon: Building,
    color: "text-indigo-500",
    userCount: 45,
    permissions: ["portal.access", "services.subscribe", "api.access"],
  },
];

const permissionCategories = [
  {
    name: "Users",
    permissions: [
      { id: "users.view", name: "View Users", description: "View user list and profiles" },
      { id: "users.manage", name: "Manage Users", description: "Create, edit, and delete users" },
      { id: "users.roles", name: "Assign Roles", description: "Change user roles and permissions" },
    ],
  },
  {
    name: "Services",
    permissions: [
      { id: "services.view", name: "View Services", description: "View available services" },
      { id: "services.manage", name: "Manage Services", description: "Create, edit, and delete services" },
      { id: "services.subscribe", name: "Subscribe", description: "Subscribe to services" },
    ],
  },
  {
    name: "Subscriptions",
    permissions: [
      { id: "subscriptions.view", name: "View Subscriptions", description: "View all subscriptions" },
      { id: "subscriptions.manage", name: "Manage Subscriptions", description: "Modify subscription status" },
      { id: "billing.manage", name: "Manage Billing", description: "Handle payments and invoices" },
    ],
  },
  {
    name: "Requests",
    permissions: [
      { id: "requests.view", name: "View Requests", description: "View service requests" },
      { id: "requests.manage", name: "Manage Requests", description: "Approve or reject requests" },
    ],
  },
  {
    name: "Analytics & Reports",
    permissions: [
      { id: "analytics.view", name: "View Analytics", description: "Access analytics dashboard" },
      { id: "reports.view", name: "View Reports", description: "Generate and view reports" },
    ],
  },
  {
    name: "System",
    permissions: [
      { id: "logs.view", name: "View Logs", description: "Access system logs" },
      { id: "health.view", name: "View Health", description: "Monitor system health" },
      { id: "features.manage", name: "Manage Features", description: "Toggle feature flags" },
      { id: "ai.manage", name: "Manage AI", description: "Configure AI settings" },
      { id: "settings.view", name: "View Settings", description: "Access company settings" },
    ],
  },
  {
    name: "Portal",
    permissions: [
      { id: "portal.access", name: "Portal Access", description: "Access client portal" },
      { id: "api.access", name: "API Access", description: "Use API endpoints" },
    ],
  },
];

export default function AdminRolesPage() {
  const [selectedRole, setSelectedRole] = useState<Role>(roles[0]);

  const hasPermission = (rolePerms: string[], permId: string) => {
    return rolePerms.includes("all") || rolePerms.includes(permId);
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
                <h1 className="text-xl font-semibold">Roles & Permissions</h1>
                <p className="text-sm text-muted-foreground">
                  Manage user roles and access control
                </p>
              </div>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 overflow-y-auto p-6">
            <Tabs defaultValue="roles" className="space-y-6">
              <TabsList>
                <TabsTrigger value="roles" data-testid="tab-roles">
                  <Shield className="h-4 w-4 mr-2" />
                  Roles
                </TabsTrigger>
                <TabsTrigger value="permissions" data-testid="tab-permissions">
                  <Settings className="h-4 w-4 mr-2" />
                  Permission Matrix
                </TabsTrigger>
              </TabsList>

              <TabsContent value="roles" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {roles.map((role) => (
                    <Card
                      key={role.id}
                      className={`cursor-pointer transition-all ${
                        selectedRole.id === role.id ? "ring-2 ring-accent" : ""
                      }`}
                      onClick={() => setSelectedRole(role)}
                      data-testid={`card-role-${role.id}`}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between gap-2">
                          <role.icon className={`h-5 w-5 ${role.color}`} />
                          <Badge variant="secondary" className="text-xs">
                            {role.userCount} users
                          </Badge>
                        </div>
                        <CardTitle className="text-base">{role.displayName}</CardTitle>
                        <CardDescription className="text-xs line-clamp-2">
                          {role.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>

                <Card data-testid="card-role-details">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <selectedRole.icon className={`h-6 w-6 ${selectedRole.color}`} />
                        <div>
                          <CardTitle>{selectedRole.displayName}</CardTitle>
                          <CardDescription>{selectedRole.description}</CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline">{selectedRole.name}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {permissionCategories.map((category) => (
                        <div key={category.name}>
                          <h4 className="font-medium mb-3 text-sm text-muted-foreground">
                            {category.name}
                          </h4>
                          <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-3">
                            {category.permissions.map((perm) => (
                              <div
                                key={perm.id}
                                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-muted/50"
                              >
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-medium truncate">
                                    {perm.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground truncate">
                                    {perm.description}
                                  </p>
                                </div>
                                <div className="flex items-center gap-2">
                                  {hasPermission(selectedRole.permissions, perm.id) ? (
                                    <Check className="h-4 w-4 text-green-500" />
                                  ) : (
                                    <X className="h-4 w-4 text-muted-foreground/50" />
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="permissions" className="space-y-6">
                <Card data-testid="card-permission-matrix">
                  <CardHeader>
                    <CardTitle>Permission Matrix</CardTitle>
                    <CardDescription>
                      Overview of all role permissions
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium">Permission</th>
                            {roles.slice(0, 7).map((role) => (
                              <th
                                key={role.id}
                                className="text-center py-3 px-2 font-medium"
                              >
                                <div className="flex flex-col items-center gap-1">
                                  <role.icon className={`h-4 w-4 ${role.color}`} />
                                  <span className="text-xs">{role.displayName.split(" ")[0]}</span>
                                </div>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {permissionCategories.map((category) => (
                            <>
                              <tr key={category.name} className="bg-muted/30">
                                <td
                                  colSpan={8}
                                  className="py-2 px-4 font-medium text-muted-foreground"
                                >
                                  {category.name}
                                </td>
                              </tr>
                              {category.permissions.map((perm) => (
                                <tr key={perm.id} className="border-b">
                                  <td className="py-2 px-4">{perm.name}</td>
                                  {roles.slice(0, 7).map((role) => (
                                    <td key={role.id} className="text-center py-2 px-2">
                                      {hasPermission(role.permissions, perm.id) ? (
                                        <Check className="h-4 w-4 text-green-500 mx-auto" />
                                      ) : (
                                        <X className="h-4 w-4 text-muted-foreground/30 mx-auto" />
                                      )}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </>
                          ))}
                        </tbody>
                      </table>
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
