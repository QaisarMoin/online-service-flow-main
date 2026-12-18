import { useState, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import {
  Search,
  FileText,
  Users,
  Clock,
  CheckCircle,
  TrendingUp,
  Eye,
  Download,
  Plus,
  Edit,
  Trash2,
  MessageSquare,
  Send,
  Globe,
  Copy,
  Check,
  Settings,
  Calendar,
  AlertCircle,
  ExternalLink,
  Laptop,
  UserPlus,
  ShieldCheck,
  X,
  Store,
  Building2,
  Languages,
  ArrowLeft
} from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { DashboardShell } from "@/components/DashboardShell";
import { useTranslation } from "@/hooks/useTranslation";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { RequestDetailModal } from "@/components/RequestDetailModal";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("requests");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { language, setLanguage } = useTranslation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/admin/login");
  };

  // Authentication check — Shop Admin portal only
  const [currentUser, setCurrentUser] = useState(() => JSON.parse(localStorage.getItem("user") || "{}"));
  useEffect(() => {
    if (currentUser.role === "super_admin") {
      navigate("/super-admin");
      return;
    }
    if (currentUser.role !== "admin") {
      navigate("/admin/login");
    }
  }, [navigate, currentUser]);

  // Query to get the latest user profile and ensure tenant is updated
  const { data: updatedProfile } = useQuery({
    queryKey: ["userProfile"],
    queryFn: () => api.get("/users/profile"),
    enabled: !!localStorage.getItem("token"),
  });

  // Sync updated profile to currentUser state and localStorage
  useEffect(() => {
    if (updatedProfile) {
      const mergedUser = {
        ...currentUser,
        role: updatedProfile.role,
        tenant: updatedProfile.tenant,
        name: updatedProfile.name,
        email: updatedProfile.email,
      };
      if (JSON.stringify(mergedUser) !== JSON.stringify(currentUser)) {
        setCurrentUser(mergedUser);
        localStorage.setItem("user", JSON.stringify(mergedUser));
      }
    }
  }, [updatedProfile, currentUser]);

  const isAdmin = currentUser.role === "admin";
  const tenantId = currentUser.tenant;

  // React Query queries
  const { data: requests = [], isLoading: isLoadingRequests } = useQuery({
    queryKey: ["applications"],
    queryFn: () => api.get("/applications"),
    enabled: isAdmin,
  });

  const { data: services = [], isLoading: isLoadingServices } = useQuery({
    queryKey: ["services", tenantId],
    queryFn: () => api.get(tenantId && tenantId !== "undefined" && tenantId !== "null" ? `/services?tenantId=${tenantId}` : "/services"),
    enabled: isAdmin,
  });

  // Query to get own tenant details (for admin)
  const { data: myTenant, isLoading: isLoadingMyTenant } = useQuery({
    queryKey: ["myTenant", tenantId],
    queryFn: () => api.get(`/tenants/${tenantId}`),
    enabled: !!tenantId && tenantId !== "undefined" && tenantId !== "null" && isAdmin,
  });

  // Branding Customization Form State
  const [brandForm, setBrandForm] = useState({
    name: "",
    description: "",
    logo: "",
    primaryColor: "#3b82f6",
    fontFamily: "Inter",
    navbarBg: "#ffffff",
    navbarText: "#1e293b",
    footerBg: "#f8fafc",
    footerText: "",
    footerTextColor: "#64748b",
  });

  // Sync brandForm with loaded tenant details
  useEffect(() => {
    if (myTenant) {
      setBrandForm({
        name: myTenant.name || "",
        description: myTenant.description || "",
        logo: myTenant.logo || "",
        primaryColor: myTenant.settings?.primaryColor || "#3b82f6",
        fontFamily: myTenant.settings?.fontFamily || "Inter",
        navbarBg: myTenant.settings?.navbarBg || "#ffffff",
        navbarText: myTenant.settings?.navbarText || "#1e293b",
        footerBg: myTenant.settings?.footerBg || "#f8fafc",
        footerText: myTenant.settings?.footerText || `© ${new Date().getFullYear()} ${myTenant.name}. All rights reserved.`,
        footerTextColor: myTenant.settings?.footerTextColor || "#64748b",
      });
    }
  }, [myTenant]);

  const [copiedLink, setCopiedLink] = useState(false);
  const handleCopyLink = () => {
    if (!myTenant?.slug) return;
    const url = `${window.location.protocol}//${window.location.host}/shop/${myTenant.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    toast({ title: "Link Copied!", description: "Public URL copied to clipboard." });
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setBrandForm(prev => ({ ...prev, logo: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  // Branding update mutation
  const updateTenantMutation = useMutation({
    mutationFn: (updatedData) => api.patch(`/tenants/${tenantId}`, updatedData),
    onSuccess: () => {
      queryClient.invalidateQueries(["myTenant", tenantId]);
      toast({ title: "Styling Updated", description: "Your custom shop branding has been saved." });
    },
    onError: (err) => {
      toast({ variant: "destructive", title: "Error", description: err.message });
    }
  });

  const handleSaveBranding = (e) => {
    e.preventDefault();
    updateTenantMutation.mutate({
      name: brandForm.name,
      description: brandForm.description,
      logo: brandForm.logo,
      settings: {
        primaryColor: brandForm.primaryColor,
        fontFamily: brandForm.fontFamily,
        navbarBg: brandForm.navbarBg,
        navbarText: brandForm.navbarText,
        footerBg: brandForm.footerBg,
        footerText: brandForm.footerText,
        footerTextColor: brandForm.footerTextColor,
      }
    });
  };

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/applications/${id}`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries(["applications"]);
      toast({ title: "Status Updated", description: "Application status has been changed." });
    },
  });

  const deleteServiceMutation = useMutation({
    mutationFn: (id) => api.delete(`/services/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["services"]);
      toast({ title: "Service Deleted", description: "The service has been removed successfully." });
    },
    onError: (error) => {
      toast({ variant: "destructive", title: "Error", description: error.message });
    }
  });

  // Chat State & Queries for Admin
  const [activeChatUserId, setActiveChatUserId] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [adminNewMessage, setAdminNewMessage] = useState("");
  const chatContainerRef = useRef(null);
  const prevActiveChatUserIdRef = useRef(null);

  const { data: chatUsers = [], refetch: refetchChatUsers } = useQuery({
    queryKey: ["chatUsers"],
    queryFn: () => api.get("/messages/users"),
    refetchInterval: 5000, // Poll active users list every 5s
  });

  const fetchActiveChatMessages = async () => {
    if (!activeChatUserId) return;
    try {
      const data = await api.get(`/messages/${activeChatUserId}`);
      setChatMessages((prevMessages) => {
        const hasChanges = prevMessages.length !== data.length || 
          prevMessages.some((msg, index) => msg._id !== data[index]?._id || msg.message !== data[index]?.message);
        
        return hasChanges ? data : prevMessages;
      });
    } catch (err) {
      console.error("Error fetching messages for admin:", err);
    }
  };

  useEffect(() => {
    fetchActiveChatMessages();
    let interval;
    if (activeChatUserId) {
      interval = setInterval(fetchActiveChatMessages, 3000); // Poll active thread messages every 3s
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeChatUserId]);

  // Smart auto-scroll for Admin
  useEffect(() => {
    const container = chatContainerRef.current;
    if (!container || chatMessages.length === 0) return;

    // Check if we switched chat threads
    const userSwitched = activeChatUserId !== prevActiveChatUserIdRef.current;
    prevActiveChatUserIdRef.current = activeChatUserId;

    // Check if the last message was sent by the admin
    const lastMessage = chatMessages[chatMessages.length - 1];
    const sentByMe = lastMessage && lastMessage.senderRole === "admin";

    // Check if the user is already near the bottom (within 20px)
    const isNearBottom = container.scrollHeight - container.scrollTop - container.clientHeight <= 20;

    // Scroll if chat user changed, admin sent the message, or scroll is already near the bottom
    if (userSwitched || sentByMe || isNearBottom) {
      setTimeout(() => {
        container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
      }, 100);
    }
  }, [chatMessages.length, activeChatUserId]);

  const handleAdminSend = async (e) => {
    e.preventDefault();
    if (!adminNewMessage.trim() || !activeChatUserId) return;

    try {
      const text = adminNewMessage;
      setAdminNewMessage("");
      const sentMsg = await api.post("/messages", {
        message: text,
        userId: activeChatUserId,
      });
      setChatMessages((prev) => [...prev, sentMsg]);
      refetchChatUsers();
    } catch (err) {
      toast({ variant: "destructive", title: "Error", description: "Could not send message" });
    }
  };

  const filteredRequests = requests.filter((request) => {
    const customerName = request.customer?.name || "";
    const serviceTitle = request.service?.title || "";
    const matchesSearch =
      customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      serviceTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request._id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || request.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    total: requests.length,
    pending: requests.filter((r) => r.status === "pending").length,
    completed: requests.filter((r) => r.status === "completed").length,
    revenue: requests.filter((r) => r.status === "completed").reduce((sum, r) => sum + r.amount, 0),
  };

  const handleDownloadZip = (id) => {
    const token = localStorage.getItem('token');
    const baseUrl = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
      ? "http://localhost:5001/api"
      : "https://online-service-flow-main.onrender.com/api";
    window.open(`${baseUrl}/applications/${id}/download-zip?token=${token}`, '_blank');
  };

  if (!isAdmin) return null;

  if (isLoadingRequests || isLoadingServices || isLoadingMyTenant) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-semibold text-muted-foreground">Loading dashboard portal...</p>
      </div>
    );
  }

  const navItems = [
    {
      id: "requests",
      label: "Service Requests",
      description: "Review, process, and complete your customers' applications",
      icon: FileText,
      badge: statusCounts.pending,
    },
    {
      id: "services",
      label: "Manage Services",
      description: "Add, edit, or remove services offered in your shop",
      icon: Laptop,
      badge: services.length,
    },
    {
      id: "chats",
      label: "Customer Chats",
      description: "Respond to your shop's customers in real time",
      icon: MessageSquare,
      badge: chatUsers.length,
    },
    {
      id: "customize",
      label: "Customize Shop",
      description: "Configure your shop URL, colors, logo, and branding",
      icon: Settings,
    },
  ];

  const secondaryLinks = [
    ...(myTenant?.slug
      ? [
          {
            label: "View Live Shop",
            to: `/shop/${myTenant.slug}`,
            icon: ExternalLink,
            external: true,
          },
        ]
      : []),
    {
      label: "Public Home",
      to: "/",
      icon: Globe,
    },
  ];

  const isShopSuspended = myTenant && (!myTenant.isActive || myTenant.settings?.subscriptionStatus === "inactive" || myTenant.settings?.subscriptionStatus === "expired");

  return (
    <>
      <DashboardShell
        theme="light"
        brandTitle={myTenant?.name || "Cafe Admin Panel"}
        brandSubtitle="Shop Owner Portal"
        brandIcon={Building2}
        roleLabel="Shop Admin"
        navItems={navItems}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        secondaryLinks={secondaryLinks}
        user={currentUser}
        onLogout={handleLogout}
        headerActions={
          <>
            <Button
              variant="outline"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="border-border/60 hover:bg-secondary rounded-xl text-xs font-bold gap-1.5 h-9 px-3"
            >
              <Languages className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline">{language === "en" ? "English" : "हिन्दी"}</span>
            </Button>
            <Button
              onClick={() => navigate("/admin/create-service")}
              className="bg-primary hover:bg-primary-hover text-white shadow-sm hover:shadow-md rounded-xl h-9 px-3.5 transition-all duration-200"
            >
              <Plus className="w-4 h-4 sm:mr-1.5" />
              <span className="hidden sm:inline text-xs font-semibold">Create Service</span>
            </Button>
          </>
        }
      >
        {isShopSuspended && (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 dark:bg-red-950/30 dark:border-red-900/50 p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-red-900 dark:text-red-300">
                Your Shop is Currently Suspended
              </div>
              <p className="text-xs text-red-700 dark:text-red-400 mt-0.5">
                Your shop is disabled or its subscription is {myTenant.settings?.subscriptionStatus}. Customers cannot browse or submit new applications until the Super Admin restores access.
              </p>
            </div>
          </div>
        )}
        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">
          <Card className="rounded-2xl border-border/50 shadow-sm bg-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Requests</CardTitle>
              <div className="p-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-lg">
                <FileText className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground">{statusCounts.total}</div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/50 shadow-sm bg-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Pending Review</CardTitle>
              <div className="p-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-lg">
                <Clock className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 dark:text-amber-500">{statusCounts.pending}</div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/50 shadow-sm bg-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Completed</CardTitle>
              <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-lg">
                <CheckCircle className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-500">{statusCounts.completed}</div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-border/50 shadow-sm bg-card overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Revenue</CardTitle>
              <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
                <TrendingUp className="h-4 w-4" />
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              <div className="text-2xl sm:text-3xl font-extrabold text-primary">₹{statusCounts.revenue}</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">

          <TabsContent value="requests" className="space-y-6">
            <Card className="rounded-2xl border-border/50 shadow-sm bg-card">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search requests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 rounded-xl border-border/60 focus-visible:ring-primary/20 h-10 text-sm"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                  </Select>
                </div>

                <div className="space-y-4">
                  {filteredRequests.length === 0 ? (
                    <div className="text-center py-12 text-sm text-muted-foreground font-semibold">
                      No service requests found.
                    </div>
                  ) : (
                    filteredRequests.map((request) => (
                      <Card key={request._id} className="hover:shadow-[0_4px_15px_rgba(0,0,0,0.03)] border-border/50 rounded-xl transition-shadow bg-card overflow-hidden">
                        <CardContent className="p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <Badge variant="outline" className="text-[10px] font-mono border-border/60 text-muted-foreground px-2 py-0.5 rounded-lg select-all">
                                {request._id}
                              </Badge>
                              <StatusBadge status={request.status} />
                            </div>
                            <h3 className="font-bold text-foreground text-sm sm:text-base leading-tight truncate mb-1">
                              {request.service?.title}
                            </h3>
                            <p className="text-xs text-muted-foreground truncate">
                              {request.customer?.name} ({request.customer?.email})
                            </p>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-border/30 pt-3 md:pt-0">
                            <div className="text-left md:text-right mr-2 md:mr-4">
                              <div className="font-extrabold text-foreground text-base">₹{request.amount}</div>
                              <div className="text-[10px] text-muted-foreground font-medium">Paid</div>
                            </div>
                            <div className="flex flex-wrap gap-2 w-full sm:w-auto justify-end">
                              <Button 
                                variant="outline" 
                                onClick={() => { setSelectedRequest(request); setIsModalOpen(true); }}
                                className="border-border/80 hover:bg-secondary rounded-xl text-xs sm:text-sm font-bold px-3.5 sm:px-5 h-9 sm:h-11 transition-all"
                              >
                                <Eye className="w-4 h-4 mr-1.5 text-muted-foreground" />
                                View
                              </Button>
                              <Button 
                                variant="outline" 
                                onClick={() => handleDownloadZip(request._id)}
                                className="border-border/80 hover:bg-secondary rounded-xl text-xs sm:text-sm font-bold px-3.5 sm:px-5 h-9 sm:h-11 transition-all"
                              >
                                <Download className="w-4 h-4 mr-1.5 text-muted-foreground" />
                                ZIP
                              </Button>
                              
                              {request.status === "pending" && (
                                <Button 
                                  onClick={() => updateStatusMutation.mutate({ id: request._id, status: "processing" })}
                                  className="bg-primary hover:bg-primary-hover text-white rounded-xl text-xs sm:text-sm font-bold px-4 sm:px-5 h-9 sm:h-11 shadow-sm transition-all"
                                >
                                  Accept
                                </Button>
                              )}
                              {request.status === "processing" && (
                                <Button 
                                  onClick={() => updateStatusMutation.mutate({ id: request._id, status: "completed" })}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs sm:text-sm font-bold px-4 sm:px-5 h-9 sm:h-11 shadow-sm transition-all"
                                >
                                  Complete
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="services" className="space-y-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.length === 0 ? (
                <div className="col-span-full p-12 text-center bg-card border-dashed border-border/80 rounded-2xl">
                  <p className="text-muted-foreground mb-4 text-sm font-semibold">No services created yet.</p>
                  <Button 
                    onClick={() => navigate("/admin/create-service")}
                    className="bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-semibold px-4 h-10 shadow-md"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Service
                  </Button>
                </div>
              ) : (
                services.map((service) => (
                  <Card key={service._id} className="flex flex-col bg-card border-border/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <Badge 
                          className={`text-[10px] font-bold border-none px-2.5 py-0.5 rounded-lg ${
                            service.isActive 
                              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400" 
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {service.isActive ? "Active" : "Inactive"}
                        </Badge>
                        <span className="font-extrabold text-foreground text-lg">₹{service.price}</span>
                      </div>
                      <CardTitle className="line-clamp-1 text-sm font-bold text-foreground leading-snug">{service.title}</CardTitle>
                      <CardDescription className="line-clamp-2 text-xs text-muted-foreground leading-normal mt-1">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 pb-4 pt-0">
                      <div className="text-[11px] font-semibold text-muted-foreground space-y-2 border-t border-border/30 pt-3">
                        <div className="flex justify-between">
                          <span>Category:</span>
                          <span className="text-foreground">{service.category}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Processing Time:</span>
                          <span className="text-foreground">{service.estimatedTime}</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex gap-2 pt-0 pb-4 px-6">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1 border-border/80 hover:bg-secondary rounded-xl text-xs font-semibold h-10 text-muted-foreground hover:text-foreground"
                        onClick={() => navigate(`/admin/edit-service/${service._id}`)}
                      >
                        <Edit className="w-3.5 h-3.5 mr-1" />
                        Edit
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        className="flex-1 bg-destructive/10 hover:bg-destructive hover:text-white border-none rounded-xl text-xs font-semibold h-10 text-destructive"
                        onClick={() => {
                          if(confirm("Are you sure you want to delete this service?")) {
                            deleteServiceMutation.mutate(service._id);
                          }
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5 mr-1" />
                        Delete
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="chats" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 h-[70vh] min-h-[440px] max-h-[600px] md:h-[550px] border border-border/40 rounded-2xl overflow-hidden bg-card shadow-sm">
              {/* Left sidebar: Chat Users (hidden on mobile when a thread is open) */}
              <div className={`${activeChatUserId ? "hidden md:flex" : "flex"} md:col-span-4 border-r border-border/40 flex-col h-full min-h-0 bg-slate-50/20 dark:bg-slate-950/20`}>
                <div className="p-4 border-b border-border/40 bg-card">
                  <h3 className="font-bold text-sm text-foreground">Customer Conversations</h3>
                  <p className="text-[10px] text-muted-foreground font-medium">Select a user to chat</p>
                </div>
                <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-border/20">
                  {chatUsers.length === 0 ? (
                    <div className="p-6 text-center text-xs text-muted-foreground font-semibold">
                      No active chats.
                    </div>
                  ) : (
                    chatUsers.map((chatUser) => {
                      const isActive = activeChatUserId === chatUser._id;
                      return (
                        <button
                          key={chatUser._id}
                          onClick={() => setActiveChatUserId(chatUser._id)}
                          className={`w-full text-left p-4 transition-colors flex flex-col gap-1.5 ${
                            isActive
                              ? "bg-primary/5 border-l-4 border-primary"
                              : "hover:bg-secondary/40"
                          }`}
                        >
                          <div className="flex justify-between items-center w-full">
                            <span className="font-bold text-xs text-foreground truncate max-w-[70%]">
                              {chatUser.name}
                            </span>
                            <span className="text-[9px] text-muted-foreground font-mono">
                              {new Date(chatUser.lastMessageTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate w-full font-medium">
                            {chatUser.lastSenderRole === "system" ? "📢 " : chatUser.lastSenderRole === "admin" ? "You: " : ""}
                            {chatUser.lastMessage}
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Right area: Chat conversation (shown on mobile when a thread is selected) */}
              <div className={`${activeChatUserId ? "flex" : "hidden md:flex"} md:col-span-8 flex-col h-full min-h-0 bg-card`}>
                {activeChatUserId ? (
                  <>
                    {/* Header */}
                    {(() => {
                      const activeUser = chatUsers.find((u) => u._id === activeChatUserId);
                      return (
                        <div className="p-3 sm:p-4 border-b border-border/40 bg-slate-50/30 dark:bg-slate-950/10 flex items-center gap-3">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setActiveChatUserId(null)}
                            className="md:hidden h-8 w-8 rounded-lg shrink-0"
                            aria-label="Back to customer list"
                          >
                            <ArrowLeft className="w-4 h-4" />
                          </Button>
                          <div className="min-w-0">
                            <h3 className="font-bold text-xs sm:text-sm text-foreground leading-tight truncate">
                              {activeUser ? activeUser.name : "Customer"}
                            </h3>
                            <span className="text-[10px] text-muted-foreground font-semibold mt-0.5 block truncate">
                              {activeUser?.email} {activeUser?.phone ? `| ${activeUser.phone}` : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Messages Body */}
                    <div 
                      ref={chatContainerRef}
                      className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4 bg-slate-50/5 dark:bg-slate-950/5"
                    >
                      {chatMessages.map((msg) => {
                        if (msg.senderRole === "system") {
                          return (
                            <div key={msg._id} className="flex justify-center">
                              <div className="bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100/30 dark:border-blue-900/20 rounded-xl px-3.5 py-2 max-w-[85%] text-[10px] text-blue-900 dark:text-blue-300 font-medium">
                                📢 System: {msg.message}
                                <span className="block text-[8px] text-muted-foreground/80 mt-1 font-mono">
                                  {new Date(msg.createdAt).toLocaleTimeString()}
                                </span>
                              </div>
                            </div>
                          );
                        }

                        const isAdminMsg = msg.senderRole === "admin";
                        return (
                          <div
                            key={msg._id}
                            className={`flex ${isAdminMsg ? "justify-end" : "justify-start"}`}
                          >
                            <div className="flex flex-col max-w-[70%]">
                              <div
                                className={`rounded-2xl px-3.5 py-2.5 text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.01)] ${
                                  isAdminMsg
                                    ? "bg-primary text-white rounded-br-none"
                                    : "bg-secondary/70 border border-border/30 text-foreground rounded-bl-none"
                                }`}
                              >
                                <p className="leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                              </div>
                              <span
                                className={`text-[8px] text-muted-foreground mt-1 font-mono ${
                                  isAdminMsg ? "text-right" : "text-left"
                                }`}
                              >
                                {new Date(msg.createdAt).toLocaleTimeString()}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer Input */}
                    <form onSubmit={handleAdminSend} className="p-3 border-t border-border/40 flex items-center gap-2">
                      <Input
                        placeholder="Type your reply..."
                        value={adminNewMessage}
                        onChange={(e) => setAdminNewMessage(e.target.value)}
                        className="flex-1 rounded-xl border-border/60 focus-visible:ring-primary/20 h-11 text-xs"
                      />
                      <Button
                        type="submit"
                        disabled={!adminNewMessage.trim()}
                        className="bg-primary hover:bg-primary-hover text-white rounded-xl h-11 w-11 p-0 flex items-center justify-center shadow-sm"
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </form>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                    <div className="w-12 h-12 bg-blue-50 dark:bg-blue-950/40 rounded-full flex items-center justify-center text-primary">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground mb-1">No Chat Selected</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-[240px] mx-auto">
                        Click on a customer's thread from the left panel to view and send messages.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="customize" className="space-y-6">
              <div className="grid lg:grid-cols-12 gap-8">
                {/* Customizer Settings Form */}
                <div className="lg:col-span-7">
                  <Card className="rounded-2xl border-border/50 shadow-sm bg-card">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-foreground">Custom Branding Editor</CardTitle>
                      <CardDescription className="text-xs">Customize navbar design, themes, fonts, and configure custom service headers/footers.</CardDescription>
                    </CardHeader>
                    <form onSubmit={handleSaveBranding}>
                      <CardContent className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label className="text-xs font-bold text-foreground/80">Cyber Cafe Shop Name</Label>
                            <Input 
                              value={brandForm.name} 
                              onChange={(e) => setBrandForm(p => ({ ...p, name: e.target.value }))}
                              className="rounded-xl border-border/60 focus-visible:ring-primary/20 h-10.5 text-sm font-semibold"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-xs font-bold text-foreground/80">Shop Description</Label>
                            <Input 
                              value={brandForm.description} 
                              onChange={(e) => setBrandForm(p => ({ ...p, description: e.target.value }))}
                              className="rounded-xl border-border/60 focus-visible:ring-primary/20 h-10.5 text-sm font-semibold"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-foreground/80">Logo Icon / Brand Logo</Label>
                          <div className="flex items-center gap-4">
                            {brandForm.logo ? (
                              <img src={brandForm.logo} alt="Logo" className="w-12 h-12 object-contain bg-slate-50 rounded-xl border border-border p-1" />
                            ) : (
                              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-xs text-muted-foreground font-semibold">No Logo</div>
                            )}
                            <div className="flex-1">
                              <input 
                                type="file" 
                                accept="image/*" 
                                onChange={handleLogoUpload}
                                className="hidden" 
                                id="logo-uploader-btn" 
                              />
                              <Button 
                                type="button" 
                                variant="outline"
                                onClick={() => document.getElementById('logo-uploader-btn').click()}
                                className="border-border/80 rounded-xl text-xs font-semibold h-10"
                              >
                                Upload Icon Image
                              </Button>
                              <p className="text-[10px] text-muted-foreground mt-1">Recommended size: Square (e.g. 512x512px). Base64 encoded automatically.</p>
                            </div>
                          </div>
                        </div>

                        <div className="border-t border-border/40 my-4 pt-4">
                          <h4 className="text-xs font-bold text-foreground mb-3 flex items-center gap-1.5">
                            <Settings className="w-4 h-4 text-primary" />
                            Color Theme Customizer
                          </h4>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Primary / Button Color</Label>
                              <div className="flex gap-2">
                                <input 
                                  type="color" 
                                  value={brandForm.primaryColor} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, primaryColor: e.target.value }))}
                                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden" 
                                />
                                <Input 
                                  value={brandForm.primaryColor} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, primaryColor: e.target.value }))}
                                  className="rounded-xl border-border/60 text-xs font-mono h-10 flex-1"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Navbar Background</Label>
                              <div className="flex gap-2">
                                <input 
                                  type="color" 
                                  value={brandForm.navbarBg} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, navbarBg: e.target.value }))}
                                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden" 
                                />
                                <Input 
                                  value={brandForm.navbarBg} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, navbarBg: e.target.value }))}
                                  className="rounded-xl border-border/60 text-xs font-mono h-10 flex-1"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Navbar Text color</Label>
                              <div className="flex gap-2">
                                <input 
                                  type="color" 
                                  value={brandForm.navbarText} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, navbarText: e.target.value }))}
                                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden" 
                                />
                                <Input 
                                  value={brandForm.navbarText} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, navbarText: e.target.value }))}
                                  className="rounded-xl border-border/60 text-xs font-mono h-10 flex-1"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Footer Background</Label>
                              <div className="flex gap-2">
                                <input 
                                  type="color" 
                                  value={brandForm.footerBg} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, footerBg: e.target.value }))}
                                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden" 
                                />
                                <Input 
                                  value={brandForm.footerBg} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, footerBg: e.target.value }))}
                                  className="rounded-xl border-border/60 text-xs font-mono h-10 flex-1"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Footer Text Color</Label>
                              <div className="flex gap-2">
                                <input 
                                  type="color" 
                                  value={brandForm.footerTextColor} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, footerTextColor: e.target.value }))}
                                  className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 overflow-hidden" 
                                />
                                <Input 
                                  value={brandForm.footerTextColor} 
                                  onChange={(e) => setBrandForm(p => ({ ...p, footerTextColor: e.target.value }))}
                                  className="rounded-xl border-border/60 text-xs font-mono h-10 flex-1"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <Label className="text-[10px] font-bold text-muted-foreground uppercase">Typography / Font</Label>
                              <select 
                                value={brandForm.fontFamily} 
                                onChange={(e) => setBrandForm(p => ({ ...p, fontFamily: e.target.value }))}
                                className="w-full border border-border/60 rounded-xl bg-card text-xs font-semibold h-10 outline-none px-2 cursor-pointer focus:ring-2 focus:ring-primary/10"
                              >
                                <option value="Inter">Inter</option>
                                <option value="Roboto">Roboto</option>
                                <option value="Poppins">Poppins</option>
                                <option value="Outfit">Outfit</option>
                                <option value="Montserrat">Montserrat</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-foreground/80">Footer Copyright Text</Label>
                          <Input 
                            value={brandForm.footerText} 
                            onChange={(e) => setBrandForm(p => ({ ...p, footerText: e.target.value }))}
                            className="rounded-xl border-border/60 focus-visible:ring-primary/20 h-10.5 text-sm font-semibold"
                            placeholder="e.g. © 2026 Jabalpur Cyber Cafe. All rights reserved."
                          />
                        </div>
                      </CardContent>
                      <CardFooter className="flex justify-end gap-3 pb-6 px-6">
                        <Button 
                          type="submit" 
                          disabled={updateTenantMutation.isPending}
                          className="bg-primary hover:bg-primary-hover text-white shadow-md hover:shadow-lg rounded-xl h-11 px-6 transition-all duration-200"
                        >
                          {updateTenantMutation.isPending ? "Saving..." : "Save Branding Changes"}
                        </Button>
                      </CardFooter>
                    </form>
                  </Card>
                </div>

                {/* Right Column: Live Mockup & Link Card */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Shareable Link Card */}
                  <Card className="rounded-2xl border-border/50 shadow-sm bg-card overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-blue-500/5 to-indigo-500/5 py-5 px-6">
                      <CardTitle className="text-sm font-bold text-foreground flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-primary" />
                        Your Cyber Cafe Public Link
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-5 px-6 pb-5 space-y-3">
                      <p className="text-xs text-muted-foreground leading-normal">
                        Give this URL to your customers. They will land directly on your customized service page and apply under your portal.
                      </p>
                      
                      <div className="flex bg-slate-50 dark:bg-slate-900 border border-border/40 p-2 rounded-xl items-center justify-between gap-2 overflow-hidden">
                        <span className="text-[11px] font-semibold text-foreground truncate select-all">
                          {myTenant?.slug 
                            ? `${window.location.protocol}//${window.location.host}/shop/${myTenant.slug}` 
                            : "Generating your unique shop link..."}
                        </span>
                        
                        <Button 
                          type="button" 
                          variant="ghost" 
                          size="icon" 
                          onClick={handleCopyLink}
                          disabled={!myTenant?.slug}
                          className="w-8 h-8 rounded-lg shrink-0 text-muted-foreground hover:text-primary hover:bg-primary/5 disabled:opacity-50"
                        >
                          {copiedLink ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <Copy className="w-4.5 h-4.5" />}
                        </Button>
                      </div>
                      
                      <Button
                        type="button"
                        variant="link"
                        disabled={!myTenant?.slug}
                        onClick={() => {
                          if (myTenant?.slug) {
                            window.open(`/shop/${myTenant.slug}`, '_blank');
                          }
                        }}
                        className="text-xs font-semibold text-primary p-0 h-auto inline-flex items-center gap-1 hover:underline disabled:opacity-50"
                      >
                        Visit Shop Portal <ExternalLink className="w-3.5 h-3.5" />
                      </Button>
                    </CardContent>
                  </Card>

                  {/* Device mockup Live Preview */}
                  <div className="border border-border/60 rounded-[32px] p-3 shadow-xl bg-slate-900/5 dark:bg-slate-900/40 relative">
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-slate-800 dark:bg-slate-900 rounded-full z-10 hidden md:block"></div>
                    <div className="bg-background rounded-[24px] border border-border/40 overflow-hidden shadow-inner flex flex-col min-h-[460px] max-h-[460px]" style={{ fontFamily: brandForm.fontFamily }}>
                      {/* Nav Mockup */}
                      <div className="px-4 py-3 flex items-center justify-between border-b border-border/30" style={{ backgroundColor: brandForm.navbarBg, color: brandForm.navbarText }}>
                        <div className="flex items-center gap-1.5">
                          {brandForm.logo ? (
                            <img src={brandForm.logo} alt="Preview Icon" className="w-5.5 h-5.5 object-contain" />
                          ) : (
                            <div className="w-5 h-5 bg-primary/20 rounded-md"></div>
                          )}
                          <span className="text-[11px] font-bold truncate max-w-[120px]">{brandForm.name || "Cafe Name"}</span>
                        </div>
                        <Badge className="text-[8px] font-bold px-1.5 h-4.5" style={{ backgroundColor: brandForm.primaryColor, color: '#ffffff' }}>Live Mock</Badge>
                      </div>

                      {/* Mockup Body */}
                      <div className="flex-1 p-4 space-y-4 overflow-y-auto bg-slate-50/40 dark:bg-slate-950/20 text-left">
                        <div className="text-center space-y-1.5 pb-2">
                          <h4 className="text-xs font-extrabold text-foreground">{brandForm.name || "Cyber Cafe Portal"}</h4>
                          <p className="text-[9px] text-muted-foreground leading-normal max-w-[180px] mx-auto">
                            {brandForm.description || "All government and digital services made simple for you."}
                          </p>
                        </div>

                        <div className="space-y-2.5">
                          {/* Sample service cards */}
                          <div className="bg-card border border-border/40 rounded-xl p-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-2">
                            <div className="flex justify-between items-start">
                              <h5 className="text-[10px] font-extrabold text-foreground">Aadhar Card Update</h5>
                              <span className="text-[9px] font-bold text-muted-foreground">₹150</span>
                            </div>
                            <p className="text-[8px] text-muted-foreground line-clamp-2 leading-relaxed">
                              Update your Aadhar card details including photo and mobile numbers instantly.
                            </p>
                            <Button 
                              type="button" 
                              className="w-full text-[8px] font-bold h-6 rounded-lg text-white" 
                              style={{ backgroundColor: brandForm.primaryColor }}
                            >
                              Apply Service
                            </Button>
                          </div>

                          <div className="bg-card border border-border/40 rounded-xl p-3 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-2">
                            <div className="flex justify-between items-start">
                              <h5 className="text-[10px] font-extrabold text-foreground">Samagra ID Services</h5>
                              <span className="text-[9px] font-bold text-muted-foreground">₹100</span>
                            </div>
                            <p className="text-[8px] text-muted-foreground line-clamp-2 leading-relaxed">
                              Register or update family members in Samagra details for benefits.
                            </p>
                            <Button 
                              type="button" 
                              className="w-full text-[8px] font-bold h-6 rounded-lg text-white" 
                              style={{ backgroundColor: brandForm.primaryColor }}
                            >
                              Apply Service
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Footer Mockup */}
                      <div className="py-3 px-4 text-center text-[8px] leading-relaxed border-t border-border/30" style={{ backgroundColor: brandForm.footerBg, color: brandForm.footerTextColor }}>
                        <div>{brandForm.footerText || "© 2026 Shop Portal. All rights reserved."}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
        </Tabs>
      </DashboardShell>

      <RequestDetailModal 
        request={selectedRequest} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}

function Select({ value, onValueChange, children }) {
  return (
    <select 
      value={value} 
      onChange={(e) => onValueChange(e.target.value)}
      className="px-3.5 py-1.5 border border-border/60 rounded-xl bg-card text-muted-foreground hover:text-foreground text-xs font-semibold h-10 outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all cursor-pointer min-w-[130px]"
    >
      {children}
    </select>
  );
}
