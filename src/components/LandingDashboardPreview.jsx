import { useState } from "react";
import {
  FileText,
  Laptop,
  MessageSquare,
  Settings,
  Clock,
  CheckCircle,
  TrendingUp,
  Search,
  Download,
  Send,
  ShieldCheck,
  Building2,
  CheckCheck,
  Lock,
} from "lucide-react";

const SAMPLE_REQUESTS = [
  {
    id: "#REQ-408",
    service: "Aadhar Card Correction",
    customer: "Rahul Verma",
    amount: "₹150",
    status: "Pending",
    statusClass: "bg-amber-50 text-amber-700 border-amber-200/70",
  },
  {
    id: "#REQ-407",
    service: "PAN Card New / Correction",
    customer: "Priya Sharma",
    amount: "₹250",
    status: "Processing",
    statusClass: "bg-blue-50 text-blue-700 border-blue-200/70",
  },
  {
    id: "#REQ-406",
    service: "Driving License Renewal",
    customer: "Amit Patel",
    amount: "₹450",
    status: "Completed",
    statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  },
  {
    id: "#REQ-405",
    service: "Income & Domicile Certificate",
    customer: "Sneha Tiwari",
    amount: "₹120",
    status: "Processing",
    statusClass: "bg-blue-50 text-blue-700 border-blue-200/70",
  },
  {
    id: "#REQ-404",
    service: "Samagra ID & Ration e-KYC",
    customer: "Vikram Singh",
    amount: "₹100",
    status: "Completed",
    statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  },
];

const ALL_SERVICE_TAGS = [
  "Aadhar Card Correction",
  "PAN Card Apply / Update",
  "Driving License",
  "Income Certificate",
  "Caste & Domicile",
  "Passport Seva",
  "Samagra ID e-KYC",
  "Ayushman Bharat Card",
  "Ration Card Update",
  "MP Online Exam Forms",
];

/**
 * Browser-framed Admin Dashboard preview for desktop screens, with a clean,
 * simplified mobile summary card for small viewports.
 */
export function LandingDashboardPreview({ isHi }) {
  const [activePreviewTab, setActivePreviewTab] = useState("requests");

  return (
    <div className="max-w-6xl mx-auto relative">
      {/* Mobile-friendly clean preview (< md) */}
      <div className="md:hidden rounded-2xl border border-border/80 bg-card shadow-lg p-4 space-y-3.5 text-left">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-xs font-extrabold text-foreground">
                {isHi ? "MP Online / Cyber Cafe डैशबोर्ड" : "MP Online & Cyber Cafe Panel"}
              </div>
              <div className="text-[10px] text-muted-foreground">onlinekendra.in/admin</div>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            Live
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl bg-secondary/50 p-2.5 border border-border/40">
            <div className="text-[10px] font-bold text-muted-foreground">TOTAL REQUESTS</div>
            <div className="text-lg font-extrabold text-foreground">1,284</div>
          </div>
          <div className="rounded-xl bg-secondary/50 p-2.5 border border-border/40">
            <div className="text-[10px] font-bold text-muted-foreground">REVENUE</div>
            <div className="text-lg font-extrabold text-primary">₹1,84,500</div>
          </div>
        </div>

        <div className="space-y-2">
          {SAMPLE_REQUESTS.slice(0, 3).map((row) => (
            <div
              key={row.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-border/50 px-3 py-2 bg-background/60"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-foreground truncate">{row.service}</div>
                <div className="text-[10px] text-muted-foreground">{row.customer} · {row.amount}</div>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${row.statusClass}`}>
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-900/40 p-2.5 flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-primary shrink-0" />
          <span className="text-[11px] font-semibold text-foreground">
            {isHi ? "शॉप मालिक और ग्राहक के बीच इंटीग्रेटेड लाइव चैट" : "Integrated Shop-to-Customer Live Chat Included"}
          </span>
        </div>
      </div>

      {/* Full Desktop Browser Showcase (md+) */}
      <div className="hidden md:block relative">
        <div className="absolute -inset-3 bg-gradient-to-r from-blue-600/20 via-indigo-500/20 to-violet-600/20 rounded-[32px] blur-2xl opacity-75 pointer-events-none" />

        <div className="relative rounded-3xl border border-border/80 bg-card shadow-[0_28px_80px_-18px_rgba(37,99,235,0.24)] overflow-hidden">
          {/* Browser Chrome Top Bar */}
          <div className="h-10 bg-slate-100/90 dark:bg-slate-900 border-b border-border/60 px-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1.5 bg-background/90 border border-border/60 rounded-lg px-3 py-1 text-[11px] font-mono text-muted-foreground max-w-xs w-full justify-center">
              <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
              <span className="truncate">onlinekendra.in/admin</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Panel
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="grid grid-cols-12 bg-slate-50/50 dark:bg-slate-950/60 text-left">
            {/* Mock Left Sidebar */}
            <aside className="col-span-3 flex flex-col justify-between border-r border-border/60 bg-card p-4">
              <div>
                <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-border/50">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-sm shrink-0">
                    <Building2 className="w-4 h-4 text-white" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-foreground truncate">Sharma MP Online</div>
                    <div className="text-[10px] text-muted-foreground truncate">Cyber Cafe Admin</div>
                  </div>
                </div>

                <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/75 px-2.5 mb-2">
                  Navigation
                </div>

                <div className="space-y-1">
                  {[
                    { id: "requests", label: "Service Requests", icon: FileText, badge: "18" },
                    { id: "services", label: "All Services (25+)", icon: Laptop, badge: "25" },
                    { id: "chats", label: "Customer Chats", icon: MessageSquare, badge: "Live" },
                  ].map((item) => {
                    const Icon = item.icon;
                    const active = activePreviewTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePreviewTab(item.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-[11px] font-semibold transition-all ${
                          active
                            ? "bg-primary text-white shadow-sm"
                            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span
                          className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                            active ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </button>
                    );
                  })}

                  <div className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-[11px] font-semibold text-muted-foreground">
                    <Settings className="w-3.5 h-3.5 shrink-0" />
                    <span>Customize Shop</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-border/50">
                <div className="rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/50 dark:border-blue-900/40 p-2.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-blue-700 dark:text-blue-300">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>/shop/sharma-mponline</span>
                  </div>
                  <div className="text-[9px] text-muted-foreground mt-0.5">
                    All customer requests & chats synced
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Dashboard Area */}
            <div className="col-span-9 p-5 space-y-4">
              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Total Requests", value: "1,284", icon: FileText, color: "text-blue-600 bg-blue-50" },
                  { label: "Pending Review", value: "18", icon: Clock, color: "text-amber-600 bg-amber-50" },
                  { label: "Completed", value: "1,210", icon: CheckCircle, color: "text-emerald-600 bg-emerald-50" },
                  { label: "Total Revenue", value: "₹1,84,500", icon: TrendingUp, color: "text-indigo-600 bg-indigo-50" },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="bg-card border border-border/60 rounded-xl p-3 shadow-2xs flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wide truncate">
                          {kpi.label}
                        </div>
                        <div className="text-lg font-extrabold text-foreground mt-0.5 truncate">
                          {kpi.value}
                        </div>
                      </div>
                      <div className={`p-1.5 rounded-lg shrink-0 ${kpi.color}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {activePreviewTab === "services" ? (
                <div className="bg-card border border-border/60 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold text-foreground">
                        {isHi ? "सभी MP Online व Cyber Cafe सेवाएं" : "All MP Online & Cyber Cafe Services Supported"}
                      </div>
                      <div className="text-[10px] text-muted-foreground">
                        Aadhar Card Correction, PAN Card, Driving License, Certificates & Custom Forms
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg shrink-0">
                      + Add Custom Service
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {ALL_SERVICE_TAGS.map((srv) => (
                      <div
                        key={srv}
                        className="rounded-xl border border-border/60 bg-slate-50/70 dark:bg-slate-900/50 px-2.5 py-2 text-[11px] font-semibold text-foreground flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        <span className="truncate">{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-12 gap-4">
                  {/* Service Requests Table */}
                  <div
                    className={`${
                      activePreviewTab === "chats" ? "col-span-6" : "col-span-7"
                    } bg-card border border-border/60 rounded-2xl overflow-hidden flex flex-col`}
                  >
                    <div className="px-3.5 py-2.5 border-b border-border/50 flex items-center justify-between gap-2">
                      <div className="text-xs font-extrabold text-foreground">
                        Service Applications
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground bg-secondary/70 px-2.5 py-1 rounded-lg">
                        <Search className="w-3 h-3" />
                        <span>Aadhar, PAN, DL...</span>
                      </div>
                    </div>

                    <div className="divide-y divide-border/40">
                      {SAMPLE_REQUESTS.map((row) => (
                        <div
                          key={row.id}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-secondary/30 transition-colors"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-foreground truncate">
                              {row.service}
                            </div>
                            <div className="text-[10px] text-muted-foreground truncate">
                              {row.id} · {row.customer} · <span className="font-bold text-foreground/80">{row.amount}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${row.statusClass}`}>
                              {row.status}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-1 rounded-lg bg-primary text-white">
                              <Download className="w-2.5 h-2.5" /> ZIP
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Integrated Shop Owner <-> Customer Chat System */}
                  <div
                    className={`${
                      activePreviewTab === "chats" ? "col-span-6" : "col-span-5"
                    } bg-card border border-border/60 rounded-2xl overflow-hidden flex flex-col`}
                  >
                    <div className="px-3.5 py-2.5 border-b border-border/50 bg-indigo-50/40 dark:bg-indigo-950/20 flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6 h-6 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          RV
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] font-extrabold text-foreground truncate">
                            Rahul Verma · Customer Chat
                          </div>
                          <div className="text-[9px] text-emerald-600 font-semibold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Aadhar Card Correction
                          </div>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 shrink-0">
                        Integrated Chat
                      </span>
                    </div>

                    <div className="p-3 space-y-2 text-[10px] flex-1 bg-slate-50/40 dark:bg-slate-900/30">
                      <div className="flex justify-start">
                        <div className="bg-card border border-border/60 rounded-xl rounded-tl-xs px-2.5 py-1.5 max-w-[85%] text-foreground shadow-2xs">
                          Sir, Aadhar address correction ke liye electricity bill upload kar diya hai.
                        </div>
                      </div>

                      <div className="text-center">
                        <span className="inline-block text-[9px] font-semibold bg-amber-50 text-amber-700 border border-amber-200/60 px-2 py-0.5 rounded-full">
                          Status Updated: Pending → Processing
                        </span>
                      </div>

                      <div className="flex justify-end">
                        <div className="bg-primary text-white rounded-xl rounded-tr-xs px-2.5 py-1.5 max-w-[85%] shadow-xs">
                          Documents verified! Aapka Aadhar update submit ho gaya hai. Receipt yahin bhej raha hoon.
                          <div className="flex items-center justify-end gap-0.5 text-[8px] opacity-80 mt-0.5">
                            <span>Shop Owner</span>
                            <CheckCheck className="w-2.5 h-2.5" />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="bg-card border border-border/60 rounded-xl rounded-tl-xs px-2.5 py-1.5 max-w-[85%] text-foreground shadow-2xs">
                          Thank you sir! PAN card & Driving License ke liye bhi yahi se apply karna hai.
                        </div>
                      </div>
                    </div>

                    <div className="px-3 py-2 border-t border-border/50 bg-card flex items-center gap-2">
                      <div className="flex-1 text-[10px] text-muted-foreground bg-secondary/70 rounded-lg px-2.5 py-1.5 truncate">
                        Reply to Rahul Verma...
                      </div>
                      <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                        <Send className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
