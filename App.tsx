import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/lib/theme";
import { AuthProvider, useAuth } from "@/lib/auth";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Login from "@/pages/login";
import Register from "@/pages/register";
import AdminLogin from "@/pages/admin-login";
import DashboardOverview from "@/pages/dashboard/index";
import ApiKeysPage from "@/pages/dashboard/api-keys";
import ServicesPage from "@/pages/dashboard/services";
import AIAssistantPage from "@/pages/dashboard/ai-assistant";
import AdminDashboard from "@/pages/admin/index";
import AdminUsersPage from "@/pages/admin/users";
import AdminServicesPage from "@/pages/admin/services";
import AdminSubscriptionsPage from "@/pages/admin/subscriptions";
import AdminRequestsPage from "@/pages/admin/requests";
import AdminFeaturesPage from "@/pages/admin/features";
import AdminLogsPage from "@/pages/admin/logs";
import AdminCompanyPage from "@/pages/admin/company";
import AdminAISettingsPage from "@/pages/admin/ai-settings";
import AdminAnalyticsPage from "@/pages/admin/analytics";
import AdminHealthPage from "@/pages/admin/health";
import AdminRolesPage from "@/pages/admin/roles";
import AdminContentPage from "@/pages/admin/content";
import AdminBrandingPage from "@/pages/admin/branding";
import ServiceDetailPage from "@/pages/service-detail";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfService from "@/pages/terms-of-service";
import Compliance from "@/pages/compliance";

const ADMIN_ROLES = ["super_admin", "director", "finance_admin", "operations_admin", "support_admin", "technical_admin", "staff"];

const CLIENT_ROLES = ["client"];

function ProtectedRoute({
  children,
  allowedRoles,
  redirectTo,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
  redirectTo?: string;
}) {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Redirect to="/login" />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    if (ADMIN_ROLES.includes(user.role)) {
      return <Redirect to="/admin" />;
    }
    return <Redirect to={redirectTo || "/dashboard"} />;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services/:slug" component={ServiceDetailPage} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/compliance" component={Compliance} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/admin-login" component={AdminLogin} />
      
      <Route path="/dashboard">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <DashboardOverview />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/api-keys">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <ApiKeysPage />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/services">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <ServicesPage />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/ai-assistant">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <AIAssistantPage />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/subscriptions">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <ServicesPage />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/documents">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <DashboardOverview />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/usage">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <DashboardOverview />
        </ProtectedRoute>
      </Route>
      <Route path="/dashboard/settings">
        <ProtectedRoute allowedRoles={CLIENT_ROLES} redirectTo="/admin">
          <DashboardOverview />
        </ProtectedRoute>
      </Route>
      
      <Route path="/admin">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminDashboard />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/users">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminUsersPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/services">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminServicesPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/subscriptions">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminSubscriptionsPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/requests">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminRequestsPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/features">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminFeaturesPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/logs">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminLogsPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/analytics">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminAnalyticsPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/health">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminHealthPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/roles">
        <ProtectedRoute allowedRoles={["super_admin", "director"]}>
          <AdminRolesPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/company">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminCompanyPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/content">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminContentPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/branding">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminBrandingPage />
        </ProtectedRoute>
      </Route>
      <Route path="/admin/ai-settings">
        <ProtectedRoute allowedRoles={ADMIN_ROLES}>
          <AdminAISettingsPage />
        </ProtectedRoute>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
