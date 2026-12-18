import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/Header";
import { BrandLogo } from "@/components/BrandLogo";
import { LandingDashboardPreview } from "@/components/LandingDashboardPreview";
import { useTranslation } from "@/hooks/useTranslation";
import { useToast } from "@/hooks/use-toast";
import {
  Shield,
  Clock,
  Users,
  ArrowRight,
  Lock,
  Store,
  MessageSquare,
  FileArchive,
  Palette,
  Languages,
  CheckCircle2,
  Sparkles,
  Layers,
  LayoutDashboard,
  TrendingUp,
  Phone,
  Home,
  Send,
} from "lucide-react";

const ROTATING_SERVICES_EN = [
  "Aadhar Card Correction",
  "PAN Card New & Update",
  "Driving License Services",
  "Income, Caste & Domicile",
  "All MP Online & Cyber Cafe Services",
];

const ROTATING_SERVICES_HI = [
  "आधार कार्ड सुधार",
  "पैन कार्ड आवेदन / अपडेट",
  "ड्राइविंग लाइसेंस सेवाएं",
  "आय, जाति व मूल निवासी प्रमाणपत्र",
  "सभी MP Online व Cyber Cafe सेवाएं",
];

const WHATSAPP_NUMBER = "918718898316";
const CALL_NUMBER = "+918718898316";

const LandingPage = () => {
  const navigate = useNavigate();
  const { language } = useTranslation();
  const { toast } = useToast();
  const isHi = language === "hi";
  const [serviceIndex, setServiceIndex] = useState(0);

  // Lead Form State
  const [leadForm, setLeadForm] = useState({
    name: "",
    phone: "",
    shopName: "",
    city: "",
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const rotatingServices = isHi ? ROTATING_SERVICES_HI : ROTATING_SERVICES_EN;

  useEffect(() => {
    const timer = setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % rotatingServices.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [rotatingServices.length]);

  const leadMutation = useMutation({
    mutationFn: (data) => api.post("/leads", data),
    onSuccess: () => {
      setLeadSubmitted(true);
      toast({
        title: isHi ? "अनुरोध प्राप्त हुआ!" : "Demo Request Received!",
        description: isHi
          ? "हमारी टीम जल्द ही आपके MP Online / Cyber Cafe पोर्टल के लिए कॉल करेगी।"
          : "Our team will call you shortly to set up your MP Online / Cyber Cafe shop.",
      });
    },
    onError: (err) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: err.message || "Could not submit form. Please call or WhatsApp us.",
      });
    },
  });

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    leadMutation.mutate(leadForm);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const workflowSteps = [
    {
      step: "01",
      icon: Store,
      accent: "from-blue-600 to-indigo-600",
      badgeBg: "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
      title: isHi ? "MP Online / Cyber Cafe शॉप लॉन्च करें" : "Launch Your MP Online & Cyber Cafe Portal",
      subtitle: isHi ? "कस्टम /shop/your-name लिंक" : "Your Own /shop/your-name Storefront",
      desc: isHi
        ? "हर MP Online और Cyber Cafe संचालक को अपना ब्रांडेड ऑनलाइन पोर्टल मिलता है, जहाँ वे लोगो, रंग और सेवाएं खुद सेट कर सकते हैं।"
        : "Every MP Online and Cyber Cafe owner gets an instant branded online portal with custom logo, theme colors, and ready service forms.",
      points: isHi
        ? ["5 मिनट में ऑनलाइन शॉप शुरू", "कस्टम लोगो, रंग और ब्रांडिंग"]
        : ["Dedicated /shop/:slug storefront link", "Custom logo, colors & theme editor"],
    },
    {
      step: "02",
      icon: Users,
      accent: "from-emerald-600 to-teal-600",
      badgeBg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
      title: isHi ? "ग्राहकों को अपनी शॉप से जोड़ें" : "Onboard Customers Under Your Shop",
      subtitle: isHi ? "सीधे आपकी शॉप के तहत पंजीकरण" : "Direct Customer Registration & KYC",
      desc: isHi
        ? "ग्राहकों को अपना शॉप लिंक दें — वे आपकी शॉप में रजिस्टर करके घर बैठे आधार, पैन और डीएल आवेदन कर सकते हैं।"
        : "Share your shop link with local customers. They register under your center, upload documents securely, and apply from home.",
      points: isHi
        ? ["आपकी शॉप के लिए अलग कस्टमर लॉगिन", "सुरक्षित PDF व फोटो दस्तावेज़ अपलोड"]
        : ["Customers linked directly to your center", "Encrypted PDF & photo uploads"],
    },
    {
      step: "03",
      icon: MessageSquare,
      accent: "from-indigo-600 to-violet-600",
      badgeBg: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300",
      title: isHi ? "इंटीग्रेटेड ग्राहक चैट सिस्टम" : "Integrated Shop-to-Customer Chat",
      subtitle: isHi ? "रियल-टाइम चैट और ऑटो अलर्ट" : "Real-Time Messaging & Status Alerts",
      desc: isHi
        ? "दुकान मालिक और ग्राहक के बीच सीधी लाइव चैट — स्टेटस बदलते ही ऑटोमैटिक अपडेट ग्राहक की चैट में चला जाता है।"
        : "Chat directly with your customers inside the dashboard. Status updates automatically post notifications in the customer chat.",
      points: isHi
        ? ["हर ग्राहक की अलग चैट हिस्ट्री", "स्टेटस बदलते ही ऑटो चैट अलर्ट"]
        : ["Dedicated inbox for every customer", "Auto notifications on status updates"],
    },
    {
      step: "04",
      icon: TrendingUp,
      accent: "from-amber-500 to-orange-600",
      badgeBg: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
      title: isHi ? "1-क्लिक ZIP और कमाई ट्रैकिंग" : "1-Click ZIP Export & Revenue Tracking",
      subtitle: isHi ? "तेज़ MP Online प्रोसेसिंग" : "Fast Processing & Live Metrics",
      desc: isHi
        ? "सभी अपलोड दस्तावेज़ एक क्लिक में ZIP फ़ाइल में डाउनलोड करें, आवेदन पूरा करें और अपनी दुकान की कमाई ट्रैक करें।"
        : "Download all customer KYC documents in a single ZIP archive, process requests fast, and track completed revenue live.",
      points: isHi
        ? ["1-क्लिक ZIP दस्तावेज़ डाउनलोड", "लाइव पेंडिंग व कुल कमाई रिपोर्ट"]
        : ["1-click ZIP document archive export", "Live pending queue & revenue metrics"],
    },
  ];

  const features = [
    {
      icon: LayoutDashboard,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40",
      title: isHi ? "MP Online साइडबार एडमिन डैशबोर्ड" : "Unified Sidebar Admin Workspace",
      desc: isHi
        ? "अनुरोध, सेवाएं, ग्राहक चैट और शॉप कस्टमाइज़ेशन को एक तेज़ और साफ़ साइडबार डैशबोर्ड से चलाएं।"
        : "Manage Service Requests, Services, Customer Chats, and Shop Branding smoothly from one responsive sidebar layout.",
    },
    {
      icon: FileArchive,
      color: "text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40",
      title: isHi ? "1-क्लिक ZIP दस्तावेज़ डाउनलोड" : "1-Click ZIP Document Export",
      desc: isHi
        ? "ग्राहक द्वारा अपलोड किए गए आधार, पैन और ड्राइविंग लाइसेंस दस्तावेज़ों को एक ZIP फ़ाइल में डाउनलोड करें।"
        : "Download all customer-uploaded KYC PDFs and images packaged cleanly into a single ZIP archive straight from the cloud.",
    },
    {
      icon: MessageSquare,
      color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40",
      title: isHi ? "इंटीग्रेटेड ग्राहक चैट सिस्टम" : "Integrated Shop-to-Customer Chat",
      desc: isHi
        ? "Cyber Cafe मालिक और ग्राहक के बीच सीधी लाइव चैट — रसीद व स्टेटस अपडेट तुरंत साझा करें।"
        : "Direct messaging between MP Online / Cyber Cafe operator and customer with automatic status alerts.",
    },
    {
      icon: Layers,
      color: "text-violet-600 bg-violet-50 dark:bg-violet-950/40",
      title: isHi ? "डायनामिक फॉर्म बिल्डर" : "Custom Form Schema Builder",
      desc: isHi
        ? "आधार, पैन, डीएल या किसी भी नई MP Online सेवा के लिए कस्टम टेक्स्ट व फ़ाइल अपलोड फ़ील्ड सेट करें।"
        : "Design custom application forms for Aadhar, PAN, Driving License, or any service with required document uploads.",
    },
    {
      icon: Palette,
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
      title: isHi ? "लाइव शॉप ब्रांडिंग एडिटर" : "White-Label Shop Customizer",
      desc: isHi
        ? "अपनी MP Online शॉप का लोगो, प्राइमरी कलर, फ़ॉन्ट और फ़ुटर रियल-टाइम प्रीव्यू के साथ कस्टमाइज़ करें।"
        : "Tailor your Cyber Cafe logo, brand colors, typography, and footer with a live side-by-side preview.",
    },
    {
      icon: Languages,
      color: "text-rose-600 bg-rose-50 dark:bg-rose-950/40",
      title: isHi ? "द्विभाषी (हिन्दी + English)" : "Full Bilingual Experience",
      desc: isHi
        ? "ग्राहक एक क्लिक में पूरा पोर्टल और सेवाओं का विवरण हिन्दी या English में देख सकते हैं।"
        : "Switch seamlessly between English and हिन्दी across services, forms, instructions, and portal navigation.",
    },
  ];

  const popularServices = [
    { name: isHi ? "आधार कार्ड सुधार (Aadhar Correction)" : "Aadhar Card Correction", tag: isHi ? "पहचान सेवा" : "Identity", time: "2-3 Days" },
    { name: isHi ? "पैन कार्ड आवेदन / अपडेट (PAN Card)" : "PAN Card New & Correction", tag: isHi ? "टैक्स व वित्त" : "Tax & Finance", time: "7-10 Days" },
    { name: isHi ? "ड्राइविंग लाइसेंस (Driving License)" : "Driving License Apply / Renewal", tag: isHi ? "परिवहन" : "Transport", time: "5-7 Days" },
    { name: isHi ? "आय / जाति / मूल निवासी प्रमाणपत्र" : "Income, Caste & Domicile", tag: isHi ? "प्रमाणपत्र" : "Certificates", time: "5-7 Days" },
    { name: isHi ? "समग्र आईडी व राशन ई-केवाईसी" : "Samagra ID & Ration e-KYC", tag: isHi ? "कल्याण" : "Welfare", time: "1-2 Days" },
    { name: isHi ? "पासपोर्ट व सभी MP Online फॉर्म" : "Passport & All MP Online Forms", tag: isHi ? "सभी सेवाएं" : "All Services", time: "Custom" },
  ];

  // Check if customer FloatingChat might be active so floating Call/WhatsApp never overlap it
  const storedUser = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;
  const isCustomerLoggedIn = storedUser && storedUser.role !== "admin" && storedUser.role !== "super_admin";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* ── HERO SECTION WITH ANIMATED TAGLINE & DASHBOARD PREVIEW ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-background to-background dark:from-slate-950 dark:via-background dark:to-background pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-20 border-b border-border/40">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-[420px] h-[420px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-55 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated Tagline Pill */}
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 bg-card/95 border border-blue-200/70 dark:border-indigo-800/60 shadow-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl sm:rounded-full mb-5 max-w-full animate-float-slow">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <Home className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="text-xs sm:text-sm font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent animate-gradient-text">
                {isHi
                  ? "अब MP Online व Cyber Cafe आपके घर में"
                  : "Now Cyber Cafe Is In Your House"}
              </span>
              <span className="hidden sm:inline text-border">•</span>
              <span
                key={serviceIndex}
                className="text-[11px] sm:text-xs font-bold text-foreground/80 animate-word-swap inline-flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                {rotatingServices[serviceIndex]}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.14] mb-4 sm:mb-5">
              {isHi ? (
                <>
                  अपने <span className="text-primary">MP Online और Cyber Cafe</span> को बनाएं{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent animate-gradient-text">
                    24/7 ऑनलाइन सेवा केंद्र
                  </span>
                </>
              ) : (
                <>
                  Complete SaaS Platform for{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent animate-gradient-text">
                    MP Online & Cyber Cafe Owners
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-muted-foreground mb-7 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              {isHi
                ? "Online Kendra के साथ अपने MP Online और Cyber Cafe को ऑनलाइन लाएं — आधार कार्ड सुधार, पैन कार्ड, ड्राइविंग लाइसेंस और इंटीग्रेटेड ग्राहक चैट के साथ।"
                : "Take your MP Online & Cyber Cafe online with Online Kendra — offer Aadhar Card Correction, PAN Card, Driving License, and integrated Shop-to-Customer Chat."}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 mb-7 max-w-sm sm:max-w-none mx-auto">
              <Button
                onClick={() => scrollToSection("lead-form")}
                size="lg"
                className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white rounded-xl h-11 sm:h-12 px-6 text-sm font-bold shadow-lg shadow-primary/25 transition-all"
              >
                <Store className="w-4 h-4 mr-2" />
                {isHi ? "अपनी MP Online शॉप शुरू करें" : "Get Your MP Online Shop"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                onClick={() => navigate("/admin/login")}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-xl h-11 sm:h-12 px-6 text-sm font-bold border-border/80 bg-card/80 backdrop-blur-sm hover:bg-secondary"
              >
                <Lock className="w-4 h-4 mr-2 text-indigo-600" />
                {isHi ? "शॉप एडमिन लॉगिन" : "Shop Admin Login"}
              </Button>
              <Button
                onClick={() => navigate("/auth")}
                variant="ghost"
                size="lg"
                className="w-full sm:w-auto rounded-xl h-10 sm:h-12 px-4 text-xs font-semibold text-muted-foreground hover:text-foreground"
              >
                {isHi ? "ग्राहक लॉगिन / रजिस्टर →" : "Customer Login / Register →"}
              </Button>
            </div>

            {/* Trust Pills */}
            <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 text-xs font-medium text-muted-foreground mb-9 sm:mb-10">
              <div className="flex items-center gap-1.5 bg-card/90 border border-border/50 px-3 py-1.5 rounded-full shadow-xs">
                <Shield className="w-3.5 h-3.5 text-emerald-500" />
                <span>{isHi ? "MP Online व Cyber Cafe के लिए विशेष" : "Built for MP Online & Cyber Cafes"}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-card/90 border border-border/50 px-3 py-1.5 rounded-full shadow-xs">
                <MessageSquare className="w-3.5 h-3.5 text-blue-500" />
                <span>{isHi ? "शॉप-टू-कस्टमर लाइव चैट" : "Integrated Live Customer Chat"}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-card/90 border border-border/50 px-3 py-1.5 rounded-full shadow-xs">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                <span>{isHi ? "रियल-टाइम स्टेटस अपडेट" : "Real-Time Status Tracking"}</span>
              </div>
            </div>
          </div>

          {/* ── DASHBOARD PREVIEW SHOWCASE ── */}
          <LandingDashboardPreview isHi={isHi} />
        </div>
      </section>

      {/* ── LEAD FORM SECTION JUST BELOW HERO ── */}
      <section id="lead-form" className="py-12 sm:py-16 bg-gradient-to-b from-blue-50/50 via-card to-background dark:from-slate-900/60 dark:via-background dark:to-background border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-card border border-border/60 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.15)]">
            {/* Left Info */}
            <div className="md:col-span-6 space-y-4">
              <Badge className="bg-primary/10 text-primary border-none text-xs font-bold px-3 py-1 rounded-full">
                {isHi ? "MP Online और Cyber Cafe पार्टनर बनें" : "For MP Online & Cyber Cafe Owners"}
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                {isHi
                  ? "अपने MP Online / Cyber Cafe के लिए फ्री डेमो व शॉप सेटअप पाएं"
                  : "Launch Your Own MP Online & Cyber Cafe Portal Today"}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {isHi
                  ? "अपनी जानकारी भरें — हमारी टीम आपको कॉल करेगी और 5 मिनट में आपका कस्टम /shop/your-name पोर्टल और एडमिन डैशबोर्ड चालू कर देगी।"
                  : "Fill out this quick form and our team will contact you to activate your branded MP Online / Cyber Cafe website and Admin Dashboard."}
              </p>

              <ul className="space-y-2 pt-1">
                {(isHi
                  ? [
                      "आपकी दुकान के नाम से अलग वेबसाइट लिंक",
                      "आधार, पैन, ड्राइविंग लाइसेंस व सभी MP Online सेवाएं",
                      "ग्राहकों से सीधी चैट और 1-क्लिक ZIP डाउनलोड",
                    ]
                  : [
                      "Custom /shop/your-center link for your customers",
                      "Ready Aadhar, PAN, Driving License & Govt form templates",
                      "Integrated Customer Chat + 1-click ZIP document export",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs font-semibold text-foreground/85">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Lead Form */}
            <div className="md:col-span-6">
              {leadSubmitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 dark:bg-emerald-950/30 dark:border-emerald-900/50 p-6 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-foreground">
                      {isHi ? "धन्यवाद! आपका अनुरोध दर्ज हो गया है" : "Thank You! Request Submitted"}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {isHi
                        ? "हमारी टीम जल्द ही आपसे संपर्क करेगी। तुरंत बात करने के लिए WhatsApp या कॉल करें।"
                        : "We have received your details and will call you shortly. You can also message us directly on WhatsApp."}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hi Online Kendra! I just submitted a shop setup request for "${leadForm.shopName}" (${leadForm.city || "India"}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-10 px-4 text-xs font-bold"
                    >
                      WhatsApp Now
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setLeadSubmitted(false);
                        setLeadForm({ name: "", phone: "", shopName: "", city: "" });
                      }}
                      className="rounded-xl h-10 text-xs font-semibold"
                    >
                      {isHi ? "नया अनुरोध भेजें" : "Submit Another"}
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleLeadSubmit}
                  className="rounded-2xl border border-border/60 bg-slate-50/60 dark:bg-slate-900/40 p-5 sm:p-6 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <Label htmlFor="lead-name" className="text-xs font-semibold">
                        {isHi ? "आपका नाम *" : "Your Full Name *"}
                      </Label>
                      <Input
                        id="lead-name"
                        required
                        placeholder={isHi ? "जैसे: राहुल शर्मा" : "e.g. Rahul Sharma"}
                        value={leadForm.name}
                        onChange={(e) => setLeadForm((p) => ({ ...p, name: e.target.value }))}
                        className="rounded-xl h-10 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lead-phone" className="text-xs font-semibold">
                        {isHi ? "मोबाइल / WhatsApp *" : "Mobile / WhatsApp *"}
                      </Label>
                      <Input
                        id="lead-phone"
                        type="tel"
                        required
                        placeholder="e.g. 9876543210"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm((p) => ({ ...p, phone: e.target.value }))}
                        className="rounded-xl h-10 bg-background text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="space-y-1.5">
                      <Label htmlFor="lead-shop" className="text-xs font-semibold">
                        {isHi ? "MP Online / Cyber Cafe का नाम *" : "MP Online / Cyber Cafe Name *"}
                      </Label>
                      <Input
                        id="lead-shop"
                        required
                        placeholder={isHi ? "जैसे: शर्मा एमपी ऑनलाइन" : "e.g. Sharma MP Online"}
                        value={leadForm.shopName}
                        onChange={(e) => setLeadForm((p) => ({ ...p, shopName: e.target.value }))}
                        className="rounded-xl h-10 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="lead-city" className="text-xs font-semibold">
                        {isHi ? "शहर / जिला" : "City / District"}
                      </Label>
                      <Input
                        id="lead-city"
                        placeholder={isHi ? "जैसे: जबलपुर, MP" : "e.g. Jabalpur, MP"}
                        value={leadForm.city}
                        onChange={(e) => setLeadForm((p) => ({ ...p, city: e.target.value }))}
                        className="rounded-xl h-10 bg-background text-sm"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={leadMutation.isPending}
                    className="w-full bg-primary hover:bg-primary-hover text-white rounded-xl h-11 text-sm font-bold shadow-md"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {leadMutation.isPending
                      ? isHi ? "भेजा जा रहा है..." : "Submitting..."
                      : isHi ? "फ्री डेमो और शॉप सेटअप बुक करें" : "Request Free Demo & Shop Setup"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUE METRICS STRIP ── */}
      <section className="border-b border-border/40 bg-card/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "5 Min", label: isHi ? "MP Online शॉप सेटअप" : "MP Online Shop Setup" },
              { value: "25+", label: isHi ? "सरकारी व Cyber Cafe सेवाएं" : "Govt & Cyber Cafe Services" },
              { value: "2-Lang", label: isHi ? "हिन्दी और English सपोर्ट" : "English & हिन्दी Ready" },
              { value: "100%", label: isHi ? "क्लाउड-सुरक्षित दस्तावेज़" : "Cloud-Backed Document Vault" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs font-medium text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS: 2 CARDS SIDE-BY-SIDE ON DESKTOP, 1 ON MOBILE ── */}
      <section id="how-it-works" className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold mb-3 border-primary/30 text-primary">
              {isHi ? "MP Online & Cyber Cafe वर्कफ़्लो" : "How Online Kendra Works"}
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              {isHi
                ? "MP Online और Cyber Cafe के लिए बनाया गया"
                : "Built to Scale Your MP Online & Cyber Cafe Business"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isHi
                ? "अपनी शॉप लॉन्च करें, ग्राहकों को ऑनलाइन जोड़ें और सारा काम एक डैशबोर्ड से पूरा करें।"
                : "From launching your branded MP Online storefront to serving citizens online with integrated chat."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {workflowSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="rounded-2xl border-border/60 bg-card shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden"
                >
                  <CardContent className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center shadow-md shrink-0`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${item.badgeBg}`}>
                        STEP {item.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-foreground leading-snug">{item.title}</h3>
                      <p className="text-xs font-semibold text-primary mt-0.5">{item.subtitle}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2.5">
                        {item.desc}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-border/40">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2 text-xs font-medium text-foreground/85">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── POWERFUL FEATURES GRID: 2 CARDS SIDE-BY-SIDE ON DESKTOP, 1 ON MOBILE ── */}
      <section className="py-14 sm:py-20 bg-slate-50/70 dark:bg-slate-900/30 border-y border-border/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold mb-3 border-indigo-500/30 text-indigo-600 dark:text-indigo-400">
              {isHi ? "प्रीमियम क्षमताएं" : "Platform Capabilities"}
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              {isHi ? "MP Online और Cyber Cafe संचालन के लिए सब कुछ तैयार" : "Everything Included for Your MP Online & Cyber Cafe"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isHi
                ? "बिना किसी तकनीकी झंझट के तेज़, सुरक्षित और प्रोफेशनल ऑनलाइन सेवा केंद्र चलाएं।"
                : "From dynamic application forms to integrated customer chat and white-label branding."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card
                  key={feat.title}
                  className="rounded-2xl border-border/50 bg-card hover:shadow-md transition-all duration-200"
                >
                  <CardContent className="p-6 sm:p-7 flex items-start gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${feat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-foreground">{feat.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-1.5">{feat.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SUPPORTED SERVICES STRIP: 2 CARDS SIDE-BY-SIDE ON DESKTOP, 1 ON MOBILE ── */}
      <section className="py-14 sm:py-16 border-b border-border/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground">
              {isHi ? "लोकप्रिय MP Online व Cyber Cafe सेवाएं" : "All Types of MP Online & Cyber Cafe Services"}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
              {isHi
                ? "आधार, पैन, ड्राइविंग लाइसेंस के अलावा एडमिन डैशबोर्ड से कोई भी नई सेवा जोड़ी जा सकती है।"
                : "Start with Aadhar, PAN & Driving License templates and add unlimited custom services via the Admin Form Builder."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {popularServices.map((srv) => (
              <div
                key={srv.name}
                className="bg-card border border-border/50 rounded-2xl p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-foreground truncate">{srv.name}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{srv.tag}</div>
                </div>
                <Badge variant="secondary" className="rounded-lg text-[10px] font-bold shrink-0">
                  {srv.time}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPERATOR ONBOARDING / CTA BANNER ── */}
      <section id="get-your-shop" className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-center text-white shadow-2xl">
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-indigo-500/20 rounded-full blur-[90px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <Badge className="bg-white/10 text-indigo-200 border-white/10 text-xs font-semibold rounded-full px-3 py-1">
                {isHi ? "MP Online और Cyber Cafe पार्टनर बनें" : "For MP Online & Cyber Cafe Owners"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isHi
                  ? "आज ही अपना खुद का MP Online पोर्टल पाएं"
                  : "Want Your Own Branded MP Online & Cyber Cafe Shop?"}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {isHi
                  ? "नया एडमिन अकाउंट और कस्टम /shop/your-name पोर्टल एक्टिवेट कराने के लिए ऊपर फॉर्म भरें या सीधे कॉल/WhatsApp करें।"
                  : "Request activation via our lead form or call/WhatsApp our team to launch your Shop Admin account and unique /shop/your-name URL."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href={`tel:${CALL_NUMBER}`}
                  className="inline-flex items-center justify-center bg-white text-slate-900 hover:bg-white/90 rounded-xl h-11 px-6 text-xs sm:text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {isHi ? "शॉप एक्टिवेशन के लिए कॉल करें" : "Call for Shop Activation"}
                </a>
                <Button
                  onClick={() => navigate("/admin/login")}
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl h-11 px-6 text-xs sm:text-sm font-bold"
                >
                  {isHi ? "शॉप एडमिन लॉगिन" : "Existing Admin Login"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-border/60 py-12 bg-card mt-auto pb-24 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div className="space-y-3 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2.5">
                <BrandLogo className="w-8 h-8 rounded-lg shadow-md" iconClassName="w-4 h-4" />
                <span className="text-base font-bold tracking-tight">
                  {isHi ? "ऑनलाइन केंद्र" : "Online Kendra"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isHi
                  ? "MP Online व Cyber Cafe संचालकों और नागरिकों के लिए तेज़, सुरक्षित डिजिटल सेवा प्लेटफॉर्म।"
                  : "Now Cyber Cafe Is In Your House — empowering MP Online & Cyber Cafe operators with branded online service portals."}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
                {isHi ? "ग्राहक" : "Citizens"}
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link to="/auth" className="hover:text-primary transition-colors">
                    {isHi ? "ग्राहक लॉगिन / रजिस्टर" : "Customer Login / Register"}
                  </Link>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("how-it-works")} className="hover:text-primary transition-colors">
                    {isHi ? "यह कैसे काम करता है" : "How It Works"}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
                {isHi ? "MP Online / Cyber Cafe संचालक" : "MP Online & Cyber Cafe"}
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link to="/admin/login" className="hover:text-primary transition-colors">
                    {isHi ? "शॉप एडमिन लॉगिन" : "Shop Admin Login"}
                  </Link>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("lead-form")} className="hover:text-primary transition-colors">
                    {isHi ? "अपनी शॉप शुरू करें" : "Get Your Online Shop"}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-foreground mb-3">
                {isHi ? "संपर्क" : "Support"}
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>Jabalpur, Madhya Pradesh</li>
                <li>+91 87188 98316</li>
              </ul>
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} Online Kendra. All rights reserved.</span>
            <span>{isHi ? "अब MP Online व Cyber Cafe आपके घर में" : "Now Cyber Cafe Is In Your House"}</span>
          </div>
        </div>
      </footer>

      {/* ── FLOATING CALL & WHATSAPP BUTTONS ── */}
      <div
        className={`fixed ${isCustomerLoggedIn ? "bottom-24" : "bottom-5"} right-4 sm:right-6 z-40 flex flex-col gap-3`}
      >
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Hi Online Kendra! I want to get a portal for my MP Online / Cyber Cafe."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Us"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-emerald-600/30 flex items-center justify-center transition-transform duration-200 hover:scale-110"
        >
          <svg viewBox="0 0 32 32" className="w-6 h-6 fill-current" aria-hidden="true">
            <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.33.244-.73.244-1.088 0-.058 0-.144-.03-.215-.1-.172-2.434-1.39-2.678-1.39zm-2.908 7.593c-1.747 0-3.48-.53-4.942-1.49L7.793 24.41l1.132-3.337a8.955 8.955 0 0 1-1.72-5.272c0-4.955 4.04-8.995 8.997-8.995S25.2 10.845 25.2 15.8c0 4.958-4.04 8.998-8.998 8.998zm0-19.798c-5.96 0-10.8 4.842-10.8 10.8 0 1.964.53 3.898 1.546 5.574L5 27.176l5.974-1.92a10.807 10.807 0 0 0 16.03-9.455c0-5.958-4.842-10.8-10.802-10.8z" />
          </svg>
        </a>

        <a
          href={`tel:${CALL_NUMBER}`}
          aria-label="Call Support"
          title="Call Us"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/30 flex items-center justify-center transition-transform duration-200 hover:scale-110"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
};

export default LandingPage;
