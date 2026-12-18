import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./hooks/useTranslation";
import LandingPage from "./pages/LandingPage";
import Index from "./pages/Index";
import ServiceDetail from "./pages/ServiceDetail";
import ServiceApplication from "./pages/ServiceApplication";
import AdminDashboard from "./pages/AdminDashboard";
import CreateService from "./pages/admin/CreateService";
import EditService from "./pages/admin/EditService";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import AdminLogin from "./pages/admin/AdminLogin";
import ApplicationSuccess from "./pages/ApplicationSuccess";
import { FloatingChat } from "./components/FloatingChat";

// Super Admin pages
import SuperAdminLogin from "./pages/superadmin/SuperAdminLogin";
import SuperAdminSetup from "./pages/superadmin/SuperAdminSetup";
import SuperAdminPanel from "./pages/superadmin/SuperAdminPanel";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Main landing homepage — no services listing */}
            <Route path="/" element={<LandingPage />} />
            {/* Unique shop page for each admin — shows their services */}
            <Route path="/shop/:tenantSlug" element={<Index />} />
            <Route path="/auth" element={<Auth />} />

            {/* Regular Admin routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/create-service" element={<CreateService />} />
            <Route path="/admin/edit-service/:serviceId" element={<EditService />} />

            {/* Super Admin dedicated routes */}
            <Route path="/super-admin/setup" element={<SuperAdminSetup />} />
            <Route path="/super-admin/login" element={<SuperAdminLogin />} />
            <Route path="/super-admin" element={<SuperAdminPanel />} />

            {/* Customer routes */}
            <Route path="/service/:serviceId" element={<ServiceDetail />} />
            <Route path="/apply/:serviceId" element={<ServiceApplication />} />
            <Route path="/success/:applicationId" element={<ApplicationSuccess />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <FloatingChat />
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
