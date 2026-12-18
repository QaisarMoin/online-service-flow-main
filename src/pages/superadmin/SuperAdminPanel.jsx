import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { DashboardShell } from "@/components/DashboardShell";
import {
  ShieldCheck, Users, UserPlus, Trash2, ExternalLink,
  X, Globe, Store, ToggleLeft, ToggleRight, Calendar, LayoutDashboard,
  FileText, TrendingUp, UserCheck, PhoneCall
} from "lucide-react";

export default function SuperAdminPanel() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState("overview");

  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  if (currentUser.role !== "super_admin") {
    navigate("/super-admin/login");
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/super-admin/login");
  };

  // ── Queries ──────────────────────────────────────────
  const { data: admins = [], isLoading: loadingAdmins } = useQuery({
    queryKey: ["admins"],
    queryFn: () => api.get("/users/admins"),
  });

  const { data: tenants = [], isLoading: loadingTenants } = useQuery({
    queryKey: ["tenants"],
    queryFn: () => api.get("/tenants"),
  });

  const { data: leads = [], isLoading: loadingLeads } = useQuery({
    queryKey: ["leads"],
    queryFn: () => api.get("/leads"),
  });

  const updateLeadStatusMutation = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/leads/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries(["leads"]);
      toast({ title: "Lead Updated", description: "Lead status updated successfully." });
    },
  });

  // ── Create Admin ─────────────────────────────────────
  const [showForm, setShowForm] = useState(false);
  const [adminForm, setAdminForm] = useState({ name: "", email: "", password: "", shopName: "", phone: "" });

  const createAdminMutation = useMutation({
    mutationFn: (data) => api.post("/users/admin", data),
    onSuccess: () => {
      queryClient.invalidateQueries(["admins"]);
      queryClient.invalidateQueries(["tenants"]);
      setShowForm(false);
      setAdminForm({ name: "", email: "", password: "", shopName: "", phone: "" });
      toast({ title: "Admin Created!", description: "New shop owner account and shop created successfully." });
    },
    onError: (err) => toast({ variant: "destructive", title: "Error", description: err.message }),
  });

  const deleteAdminMutation = useMutation({
    mutationFn: (id) => api.delete(`/users/admin/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["admins"]);
      queryClient.invalidateQueries(["tenants"]);
      toast({ title: "Deleted", description: "Admin and their shop removed." });
    },
    onError: (err) => toast({ variant: "destructive", title: "Error", description: err.message }),
  });

  // ── Toggle Tenant ─────────────────────────────────────
  const toggleTenantMutation = useMutation({
    mutationFn: ({ id, isActive }) => api.patch(`/tenants/${id}`, { isActive }),
    onSuccess: () => { queryClient.invalidateQueries(["tenants"]); queryClient.invalidateQueries(["admins"]); },
  });

  // ── Edit Subscription ─────────────────────────────────
  const [editingTenant, setEditingTenant] = useState(null);
  const [durationPreset, setDurationPreset] = useState("1_month");
  const [startFrom, setStartFrom] = useState("today");
  const [subForm, setSubForm] = useState({
    subscriptionPlan: "Basic",
    subscriptionStatus: "active",
    subscriptionExpiresAt: "",
    lastPaymentAmount: "500",
    lastPaymentMethod: "UPI",
    lastPaymentDate: new Date().toISOString().split("T")[0]
  });

  const calculateExpiry = (preset, startOpt, currentExp) => {
    let baseDate = new Date();
    if (startOpt === "extend" && currentExp) {
      const expDate = new Date(currentExp);
      if (expDate > new Date()) {
        baseDate = expDate;
      }
    }

    if (preset === "1_month") {
      baseDate.setMonth(baseDate.getMonth() + 1);
    } else if (preset === "3_months") {
      baseDate.setMonth(baseDate.getMonth() + 3);
    } else if (preset === "6_months") {
      baseDate.setMonth(baseDate.getMonth() + 6);
    } else if (preset === "1_year") {
      baseDate.setFullYear(baseDate.getFullYear() + 1);
    } else {
      return subForm.subscriptionExpiresAt;
    }
    return baseDate.toISOString().split("T")[0];
  };

  const updateSubMutation = useMutation({
    mutationFn: ({ id, data }) => api.patch(`/tenants/${id}/subscription`, data),
    onSuccess: () => {
      queryClient.invalidateQueries(["tenants"]);
      setEditingTenant(null);
      toast({ title: "Subscription Updated", description: "The shop's subscription was successfully activated." });
    },
    onError: (err) => toast({ variant: "destructive", title: "Error", description: err.message }),
  });

  const openEditSub = (t) => {
    setEditingTenant(t);
    const expDateStr = t.settings?.subscriptionExpiresAt
      ? new Date(t.settings.subscriptionExpiresAt).toISOString().split("T")[0]
      : "";
    
    setDurationPreset("1_month");
    setStartFrom("today");
    
    const initialExpiry = calculateExpiry("1_month", "today", expDateStr);

    setSubForm({
      subscriptionPlan: t.settings?.subscriptionPlan || "Basic",
      subscriptionStatus: t.settings?.subscriptionStatus || "active",
      subscriptionExpiresAt: initialExpiry,
      lastPaymentAmount: t.settings?.lastPaymentAmount || "500",
      lastPaymentMethod: t.settings?.lastPaymentMethod || "UPI",
      lastPaymentDate: new Date().toISOString().split("T")[0]
    });
  };

  const handlePresetOrStartChange = (preset, startOpt) => {
    setDurationPreset(preset);
    setStartFrom(startOpt);
    const expDateStr = editingTenant?.settings?.subscriptionExpiresAt
      ? new Date(editingTenant.settings.subscriptionExpiresAt).toISOString().split("T")[0]
      : "";
    const newExpiry = calculateExpiry(preset, startOpt, expDateStr);
    setSubForm(p => ({
      ...p,
      subscriptionExpiresAt: newExpiry
    }));
  };

  const stats = {
    totalAdmins: admins.length,
    activeShops: tenants.filter(t => t.isActive).length,
    totalShops: tenants.length,
    totalCustomers: tenants.reduce((sum, t) => sum + (t.stats?.customers || 0), 0),
    totalRequests: tenants.reduce((sum, t) => sum + (t.stats?.requests || 0), 0),
    totalRevenue: tenants.reduce((sum, t) => sum + (t.stats?.revenue || 0), 0),
  };

  const navItems = [
    {
      id: "overview",
      label: "Platform Overview",
      description: "Monitor all shops, customers, requests, and revenue across Online Kendra",
      icon: LayoutDashboard,
    },
    {
      id: "shops",
      label: "Manage Shops",
      description: "Enable/disable shops, view shop URLs, and manage subscriptions",
      icon: Store,
      badge: tenants.length,
    },
    {
      id: "admins",
      label: "Manage Admins",
      description: "Register and manage shop owner admin accounts",
      icon: Users,
      badge: admins.length,
    },
    {
      id: "leads",
      label: "Shop Leads",
      description: "Inquiries from MP Online & Cyber Cafe owners requesting a shop",
      icon: PhoneCall,
      badge: leads.filter(l => l.status === "new").length,
    },
  ];

  const secondaryLinks = [
    {
      label: "Public Home",
      to: "/",
      icon: Globe,
    },
  ];

  return (
    <DashboardShell
      theme="dark"
      brandTitle="Super Admin Panel"
      brandSubtitle="Platform Controller"
      brandIcon={ShieldCheck}
      roleLabel="Super Admin"
      navItems={navItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}
      secondaryLinks={secondaryLinks}
      user={currentUser}
      onLogout={handleLogout}
      headerActions={
        <Button
          onClick={() => {
            setActiveTab("admins");
            setShowForm(true);
          }}
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold h-9 px-3.5 shadow-lg"
        >
          <UserPlus className="w-3.5 h-3.5 mr-1.5" />
          New Shop Admin
        </Button>
      }
    >
      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {[
          { label: "Total Shops", value: stats.totalShops, icon: Globe, color: "from-violet-500 to-purple-500" },
          { label: "Active Shops", value: stats.activeShops, icon: Store, color: "from-emerald-500 to-teal-500" },
          { label: "Shop Admins", value: stats.totalAdmins, icon: Users, color: "from-blue-500 to-indigo-500" },
          { label: "Customers", value: stats.totalCustomers, icon: UserCheck, color: "from-cyan-500 to-blue-500" },
          { label: "Total Requests", value: stats.totalRequests, icon: FileText, color: "from-amber-500 to-orange-500" },
          { label: "Platform Revenue", value: `₹${stats.totalRevenue}`, icon: TrendingUp, color: "from-pink-500 to-rose-500" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-3.5">
            <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-xl font-extrabold text-white truncate">{value}</div>
              <div className="text-[11px] text-white/50 font-semibold truncate">{label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs controlled by Sidebar */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">

          {/* ── PLATFORM OVERVIEW TAB ── */}
          <TabsContent value="overview" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-white font-bold text-lg">Live Shop Monitoring</h2>
                <p className="text-white/45 text-xs">Real-time overview of every shop registered on the platform</p>
              </div>
              <Button
                onClick={() => setActiveTab("shops")}
                variant="outline"
                className="bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl text-xs h-9 px-4"
              >
                Manage All Shops
              </Button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-bold text-white/40 uppercase tracking-wider">
                    <th className="py-4 px-5">Shop & URL</th>
                    <th className="py-4 px-5">Admin Owner</th>
                    <th className="py-4 px-5">Services</th>
                    <th className="py-4 px-5">Customers</th>
                    <th className="py-4 px-5">Requests (Pending)</th>
                    <th className="py-4 px-5">Revenue</th>
                    <th className="py-4 px-5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loadingTenants ? (
                    <tr><td colSpan="7" className="text-center py-10 text-white/30 text-sm">Loading shops...</td></tr>
                  ) : tenants.length === 0 ? (
                    <tr><td colSpan="7" className="text-center py-10 text-white/30 text-sm">No shops registered yet. Create an Admin to launch a shop.</td></tr>
                  ) : tenants.map((shop) => (
                    <tr key={shop._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-white text-sm">{shop.name}</div>
                        <a
                          href={`/shop/${shop.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-indigo-400 font-mono hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                          /shop/{shop.slug} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </td>
                      <td className="py-4 px-5">
                        <div className="text-xs font-semibold text-white/80">{shop.owner?.name || "—"}</div>
                        <div className="text-[10px] text-white/40 font-mono">{shop.owner?.email || "—"}</div>
                      </td>
                      <td className="py-4 px-5 text-xs font-bold text-white/80">{shop.stats?.services ?? 0}</td>
                      <td className="py-4 px-5 text-xs font-bold text-cyan-300">{shop.stats?.customers ?? 0}</td>
                      <td className="py-4 px-5 text-xs font-bold text-white/80">
                        {shop.stats?.requests ?? 0}
                        {(shop.stats?.pendingRequests || 0) > 0 && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[10px]">
                            {shop.stats.pendingRequests} pending
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-5 text-xs font-extrabold text-emerald-400">₹{shop.stats?.revenue ?? 0}</td>
                      <td className="py-4 px-5">
                        <Badge className={`text-[10px] font-bold border-none rounded-lg px-2 py-0.5 ${
                          shop.isActive && shop.settings?.subscriptionStatus === "active"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                        }`}>
                          {!shop.isActive ? "Disabled" : (shop.settings?.subscriptionStatus || "active")}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* ── MANAGE ADMINS TAB ── */}
          <TabsContent value="admins" className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-white font-bold text-lg">Shop Owner Accounts</h2>
              <Button
                onClick={() => setShowForm(!showForm)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold h-9 px-4 shadow-lg"
              >
                {showForm ? <><X className="w-3.5 h-3.5 mr-1.5" />Cancel</> : <><UserPlus className="w-3.5 h-3.5 mr-1.5" />New Admin</>}
              </Button>
            </div>

            {/* Create form */}
            {showForm && (
              <Card className="bg-white/5 border border-white/10 rounded-2xl">
                <CardHeader className="pb-4">
                  <CardTitle className="text-white text-base font-bold flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-indigo-400" /> Create Admin Account
                  </CardTitle>
                  <CardDescription className="text-white/40 text-xs">
                    A shop and 2 sample services will be created automatically.
                  </CardDescription>
                </CardHeader>
                <form onSubmit={(e) => { e.preventDefault(); createAdminMutation.mutate(adminForm); }}>
                  <CardContent className="grid sm:grid-cols-2 gap-4">
                    {[
                      { key: "name", label: "Owner Full Name *", placeholder: "e.g. Ramesh Kumar" },
                      { key: "shopName", label: "Shop Name *", placeholder: "e.g. Jabalpur Digital Services" },
                      { key: "email", label: "Email Address *", placeholder: "admin@example.com", type: "email" },
                      { key: "password", label: "Password *", placeholder: "Strong password", type: "password" },
                      { key: "phone", label: "Phone (Optional)", placeholder: "9876543210" },
                    ].map(({ key, label, placeholder, type = "text" }) => (
                      <div key={key} className="space-y-1.5">
                        <Label className="text-xs font-semibold text-white/60">{label}</Label>
                        <Input
                          type={type}
                          value={adminForm[key]}
                          onChange={(e) => setAdminForm(p => ({ ...p, [key]: e.target.value }))}
                          placeholder={placeholder}
                          required={label.includes("*")}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/20 rounded-xl h-10 text-sm focus-visible:ring-indigo-500/40"
                        />
                      </div>
                    ))}
                  </CardContent>
                  <CardFooter className="pt-0 px-6 pb-6">
                    <Button type="submit" disabled={createAdminMutation.isPending}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-10 px-6 text-xs font-semibold">
                      {createAdminMutation.isPending ? "Creating..." : "Create Admin & Shop"}
                    </Button>
                  </CardFooter>
                </form>
              </Card>
            )}

            {/* Admins table */}
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-bold text-white/40 uppercase tracking-wider">
                    <th className="py-4 px-6">Admin / Owner</th>
                    <th className="py-4 px-6">Shop</th>
                    <th className="py-4 px-6">Shop URL</th>
                    <th className="py-4 px-6">Status</th>
                    <th className="py-4 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loadingAdmins ? (
                    <tr><td colSpan="5" className="text-center py-10 text-white/30 text-sm">Loading...</td></tr>
                  ) : admins.length === 0 ? (
                    <tr><td colSpan="5" className="text-center py-10 text-white/30 text-sm">No admins yet. Create one above.</td></tr>
                  ) : admins.map((adm) => (
                    <tr key={adm._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-bold text-white text-sm">{adm.name}</div>
                        <div className="text-[10px] text-white/40 font-mono mt-0.5">{adm.email}</div>
                        {adm.phone && <div className="text-[10px] text-white/30 mt-0.5">{adm.phone}</div>}
                      </td>
                      <td className="py-4 px-6 text-sm text-white/70">{adm.tenant?.name || "—"}</td>
                      <td className="py-4 px-6">
                        {adm.tenant?.slug ? (
                          <a href={`/shop/${adm.tenant.slug}`} target="_blank" rel="noopener noreferrer"
                            className="text-[10px] text-indigo-400 font-mono hover:text-indigo-300 hover:underline flex items-center gap-1">
                            /shop/{adm.tenant.slug} <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : "—"}
                      </td>
                      <td className="py-4 px-6">
                        <Badge className={`text-[10px] font-bold border-none rounded-lg px-2 py-0.5 ${adm.tenant?.isActive !== false ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"}`}>
                          {adm.tenant?.isActive !== false ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Button size="sm" variant="ghost"
                          onClick={() => { if (confirm(`Delete "${adm.name}" and their shop? This cannot be undone.`)) deleteAdminMutation.mutate(adm._id); }}
                          className="text-red-400 hover:text-white hover:bg-red-600 rounded-lg h-8 px-3 text-xs">
                          <Trash2 className="w-3.5 h-3.5 mr-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          {/* ── MANAGE SHOPS TAB ── */}
          <TabsContent value="shops" className="space-y-5">
            <h2 className="text-white font-bold text-lg">All Shops & Subscriptions</h2>
            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-bold text-white/40 uppercase tracking-wider">
                    <th className="py-4 px-5">Shop</th>
                    <th className="py-4 px-5">Owner</th>
                    <th className="py-4 px-5">Users / Req</th>
                    <th className="py-4 px-5">Plan</th>
                    <th className="py-4 px-5">Expires</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loadingTenants ? (
                    <tr><td colSpan="7" className="text-center py-10 text-white/30 text-sm">Loading...</td></tr>
                  ) : tenants.length === 0 ? (
                    <tr><td colSpan="7" className="text-center py-10 text-white/30 text-sm">No shops yet.</td></tr>
                  ) : tenants.map((shop) => (
                    <tr key={shop._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-white text-sm">{shop.name}</div>
                        <a href={`/shop/${shop.slug}`} target="_blank" rel="noopener noreferrer"
                          className="text-[10px] text-indigo-400 font-mono hover:underline inline-flex items-center gap-1 mt-0.5">
                          /shop/{shop.slug} <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </td>
                      <td className="py-4 px-5">
                        <div className="text-sm text-white/70">{shop.owner?.name || "—"}</div>
                        <div className="text-[10px] text-white/40">{shop.owner?.email}</div>
                      </td>
                      <td className="py-4 px-5 text-xs text-white/70">
                        <div>{shop.stats?.customers ?? 0} users · {shop.stats?.requests ?? 0} req</div>
                        <div className="text-[10px] text-emerald-400 font-semibold">₹{shop.stats?.revenue ?? 0} rev</div>
                      </td>
                      <td className="py-4 px-5">
                        <Badge className="bg-indigo-500/20 text-indigo-300 text-[10px] border-none rounded-lg px-2 py-0.5">
                          {shop.settings?.subscriptionPlan || "Trial"}
                        </Badge>
                      </td>
                      <td className="py-4 px-5 text-xs text-white/50">
                        {shop.settings?.subscriptionExpiresAt
                          ? new Date(shop.settings.subscriptionExpiresAt).toLocaleDateString()
                          : "Never"}
                      </td>
                      <td className="py-4 px-5">
                        <Badge className={`text-[10px] font-bold border-none rounded-lg px-2 py-0.5 ${
                          shop.isActive && shop.settings?.subscriptionStatus === "active"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-red-500/20 text-red-400"
                        }`}>
                          {!shop.isActive ? "Disabled" : (shop.settings?.subscriptionStatus || "active")}
                        </Badge>
                      </td>
                      <td className="py-4 px-5 text-right space-x-2">
                        <Button size="sm" variant="ghost" onClick={() => openEditSub(shop)}
                          className="text-indigo-400 hover:text-white hover:bg-indigo-600 rounded-lg h-8 px-3 text-xs">
                          <Calendar className="w-3.5 h-3.5 mr-1" /> Edit Sub
                        </Button>
                        <Button size="sm" variant="ghost"
                          onClick={() => toggleTenantMutation.mutate({ id: shop._id, isActive: !shop.isActive })}
                          className={`rounded-lg h-8 px-3 text-xs ${shop.isActive ? "text-red-400 hover:text-white hover:bg-red-600" : "text-emerald-400 hover:text-white hover:bg-emerald-600"}`}>
                          {shop.isActive ? <><ToggleLeft className="w-3.5 h-3.5 mr-1" />Disable</> : <><ToggleRight className="w-3.5 h-3.5 mr-1" />Enable</>}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Edit Subscription Modal */}
            {editingTenant && (
              <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <Card className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                  <CardHeader className="pb-4 border-b border-white/5">
                    <CardTitle className="text-white text-base font-bold flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-indigo-400" />
                      Activate Shop Subscription
                    </CardTitle>
                    <CardDescription className="text-white/40 text-xs">
                      Update plan, period, and payment details for <span className="text-white/80 font-bold">{editingTenant.name}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 pt-4 max-h-[70vh] overflow-y-auto">
                    {/* Plan & Status */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-white/60">Plan *</Label>
                        <select value={subForm.subscriptionPlan}
                          onChange={(e) => setSubForm(p => ({ ...p, subscriptionPlan: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 text-white rounded-xl h-10 px-3 text-xs focus:ring-1 focus:ring-indigo-500">
                          {["Basic", "Pro", "Enterprise", "Trial"].map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-white/60">Status *</Label>
                        <select value={subForm.subscriptionStatus}
                          onChange={(e) => setSubForm(p => ({ ...p, subscriptionStatus: e.target.value }))}
                          className="w-full bg-white/5 border border-white/10 text-white rounded-xl h-10 px-3 text-xs focus:ring-1 focus:ring-indigo-500">
                          {["active", "inactive", "expired"].map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>

                    {/* Preset Durations */}
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-white/60">Subscription Duration</Label>
                      <div className="grid grid-cols-5 gap-1.5">
                        {[
                          { value: "1_month", label: "1 Mo" },
                          { value: "3_months", label: "3 Mo" },
                          { value: "6_months", label: "6 Mo" },
                          { value: "1_year", label: "1 Yr" },
                          { value: "custom", label: "Custom" },
                        ].map(preset => (
                          <Button
                            key={preset.value}
                            type="button"
                            onClick={() => handlePresetOrStartChange(preset.value, startFrom)}
                            className={`h-9 text-xs rounded-xl font-bold border ${
                              durationPreset === preset.value
                                ? "bg-indigo-600 border-indigo-500 text-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white"
                            }`}
                          >
                            {preset.label}
                          </Button>
                        ))}
                      </div>
                    </div>

                    {/* Expiry calculation settings */}
                    {durationPreset !== "custom" && (
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-white/60">Calculate Expiry From</Label>
                        <div className="flex gap-4">
                          <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                            <input
                              type="radio"
                              name="startFrom"
                              checked={startFrom === "today"}
                              onChange={() => handlePresetOrStartChange(durationPreset, "today")}
                              className="accent-indigo-500"
                            />
                            Today
                          </label>
                          <label className="flex items-center gap-2 text-xs text-white/70 cursor-pointer">
                            <input
                              type="radio"
                              name="startFrom"
                              checked={startFrom === "extend"}
                              onChange={() => handlePresetOrStartChange(durationPreset, "extend")}
                              className="accent-indigo-500"
                            />
                            Extend Expiry (if future)
                          </label>
                        </div>
                      </div>
                    )}

                    {/* Expiry Date Datepicker */}
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-white/60">
                        {durationPreset === "custom" ? "Select Expiry Date *" : "Calculated Expiry Date"}
                      </Label>
                      <Input
                        type="date"
                        value={subForm.subscriptionExpiresAt}
                        onChange={(e) => setSubForm(p => ({ ...p, subscriptionExpiresAt: e.target.value }))}
                        disabled={durationPreset !== "custom"}
                        className="bg-white/5 border-white/10 text-white disabled:opacity-60 rounded-xl h-10 text-xs"
                      />
                    </div>

                    {/* Payment Logging Section */}
                    <div className="border-t border-white/5 pt-4 space-y-3">
                      <h4 className="text-xs font-bold text-indigo-400 tracking-wider uppercase">Log Payment Details</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-white/60">Amount Paid (₹) *</Label>
                          <Input
                            type="number"
                            value={subForm.lastPaymentAmount}
                            onChange={(e) => setSubForm(p => ({ ...p, lastPaymentAmount: e.target.value }))}
                            placeholder="e.g. 500"
                            required
                            className="bg-white/5 border-white/10 text-white rounded-xl h-10 text-xs"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-white/60">Payment Method *</Label>
                          <select value={subForm.lastPaymentMethod}
                            onChange={(e) => setSubForm(p => ({ ...p, lastPaymentMethod: e.target.value }))}
                            className="w-full bg-white/5 border border-white/10 text-white rounded-xl h-10 px-3 text-xs focus:ring-1 focus:ring-indigo-500">
                            {["UPI", "Cash", "Bank Transfer", "Card", "Free Promotion"].map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs font-semibold text-white/60">Payment Date *</Label>
                        <Input
                          type="date"
                          value={subForm.lastPaymentDate}
                          onChange={(e) => setSubForm(p => ({ ...p, lastPaymentDate: e.target.value }))}
                          required
                          className="bg-white/5 border-white/10 text-white rounded-xl h-10 text-xs"
                        />
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-3 pt-3 pb-6 border-t border-white/5 bg-slate-950/40 px-6">
                    <Button onClick={() => setEditingTenant(null)} variant="ghost"
                      className="flex-1 text-white/50 hover:text-white hover:bg-white/10 rounded-xl h-10 text-xs">
                      Cancel
                    </Button>
                    <Button
                      onClick={() => updateSubMutation.mutate({
                        id: editingTenant._id,
                        data: {
                          subscriptionPlan: subForm.subscriptionPlan,
                          subscriptionStatus: subForm.subscriptionStatus,
                          subscriptionExpiresAt: subForm.subscriptionExpiresAt ? new Date(subForm.subscriptionExpiresAt) : undefined,
                          lastPaymentAmount: parseFloat(subForm.lastPaymentAmount) || 0,
                          lastPaymentMethod: subForm.lastPaymentMethod,
                          lastPaymentDate: new Date(subForm.lastPaymentDate)
                        }
                      })}
                      disabled={updateSubMutation.isPending}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-10 text-xs font-bold shadow-lg">
                      {updateSubMutation.isPending ? "Activating..." : "Confirm & Activate"}
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* ── SHOP LEADS TAB ── */}
          <TabsContent value="leads" className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-white font-bold text-lg">MP Online & Cyber Cafe Inquiries</h2>
                <p className="text-white/45 text-xs">Shop owners who submitted the landing page lead form</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-bold text-white/40 uppercase tracking-wider">
                    <th className="py-4 px-5">Owner & Phone</th>
                    <th className="py-4 px-5">Shop / Center</th>
                    <th className="py-4 px-5">City</th>
                    <th className="py-4 px-5">Date</th>
                    <th className="py-4 px-5">Status</th>
                    <th className="py-4 px-5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loadingLeads ? (
                    <tr><td colSpan="6" className="text-center py-10 text-white/30 text-sm">Loading leads...</td></tr>
                  ) : leads.length === 0 ? (
                    <tr><td colSpan="6" className="text-center py-10 text-white/30 text-sm">No inquiries yet.</td></tr>
                  ) : leads.map((lead) => (
                    <tr key={lead._id} className="hover:bg-white/5 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-white text-sm">{lead.name}</div>
                        <a href={`tel:${lead.phone}`} className="text-[11px] text-indigo-300 font-mono hover:underline">
                          {lead.phone}
                        </a>
                      </td>
                      <td className="py-4 px-5 text-sm text-white/80 font-semibold">{lead.shopName}</td>
                      <td className="py-4 px-5 text-xs text-white/60">{lead.city || "—"}</td>
                      <td className="py-4 px-5 text-xs text-white/50">
                        {new Date(lead.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-5">
                        <Badge className={`text-[10px] font-bold border-none rounded-lg px-2 py-0.5 ${
                          lead.status === "converted"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : lead.status === "contacted"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-blue-500/20 text-blue-300"
                        }`}>
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatusMutation.mutate({ id: lead._id, status: e.target.value })}
                          className="bg-slate-800 border border-white/15 text-white rounded-lg h-8 px-2 text-xs"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="converted">Converted</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
    </DashboardShell>
  );
}
