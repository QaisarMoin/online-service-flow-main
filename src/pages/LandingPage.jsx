import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { BrandLogo } from "@/components/BrandLogo";
import { LandingDashboardPreview } from "@/components/LandingDashboardPreview";
import { useTranslation } from "@/hooks/useTranslation";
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
} from "lucide-react";

const ROTATING_SERVICES_EN = [
  "Aadhar Card Correction",
  "PAN Card New & Update",
  "Driving License Services",
  "Income, Caste & Domicile",
  "All MP Online & Govt Forms",
];

const ROTATING_SERVICES_HI = [
  "आधार कार्ड सुधार",
  "पैन कार्ड आवेदन / अपडेट",
  "ड्राइविंग लाइसेंस सेवाएं",
  "आय, जाति व मूल निवासी प्रमाणपत्र",
  "सभी एमपी ऑनलाइन व सरकारी फॉर्म",
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { language } = useTranslation();
  const isHi = language === "hi";
  const [serviceIndex, setServiceIndex] = useState(0);

  const rotatingServices = isHi ? ROTATING_SERVICES_HI : ROTATING_SERVICES_EN;

  useEffect(() => {
    const timer = setInterval(() => {
      setServiceIndex((prev) => (prev + 1) % rotatingServices.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [rotatingServices.length]);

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
      title: isHi ? "अपना ब्रांडेड शॉप पोर्टल पाएं" : "Launch Your Branded Shop",
      subtitle: isHi ? "कस्टम /shop/your-name लिंक" : "Your Own /shop/your-name Portal",
      desc: isHi
        ? "हर एमपी ऑनलाइन और साइबर कैफे संचालक को अपना अलग वेब पोर्टल मिलता है, जहाँ वे लोगो, रंग, और सेवाएं अपने हिसाब से सेट कर सकते हैं।"
        : "Get an instant white-label storefront with your own shop URL, custom logo, brand colors, and pre-loaded Aadhar, PAN & DL service templates.",
      points: isHi
        ? ["मिनटों में अपनी ऑनलाइन शॉप शुरू करें", "कस्टम लोगो, रंग और थीम एडिटर", "हिन्दी + English में सेवाएं जोड़ें"]
        : ["Dedicated /shop/:slug storefront link", "Custom logo, colors & theme editor", "Bilingual Hindi & English service catalog"],
    },
    {
      step: "02",
      icon: Users,
      accent: "from-emerald-600 to-teal-600",
      badgeBg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300",
      title: isHi ? "ग्राहकों को अपनी शॉप से जोड़ें" : "Onboard & Serve Your Customers",
      subtitle: isHi ? "सीधे आपकी शॉप के तहत पंजीकरण" : "Customers Register Under Your Shop",
      desc: isHi
        ? "ग्राहकों को अपना शॉप लिंक दें — वे आपकी शॉप के तहत रजिस्टर करते हैं, दस्तावेज़ अपलोड करते हैं और घर बैठे आवेदन करते हैं।"
        : "Share your shop link with local customers. They register directly under your shop, upload KYC documents securely, and submit requests from home.",
      points: isHi
        ? ["आपकी शॉप के लिए अलग कस्टमर लॉगिन", "सुरक्षित दस्तावेज़ अपलोड (PDF / फोटो)", "बिना कतार के ऑनलाइन आवेदन"]
        : ["Customers tied directly to your shop", "Encrypted PDF & photo uploads", "24/7 online form submissions"],
    },
    {
      step: "03",
      icon: TrendingUp,
      accent: "from-indigo-600 to-violet-600",
      badgeBg: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300",
      title: isHi ? "डैशबोर्ड व चैट से काम मैनेज करें" : "Manage Orders & Chat Live",
      subtitle: isHi ? "इंटीग्रेटेड चैट और 1-क्लिक ZIP" : "Integrated Chat & Revenue Tracking",
      desc: isHi
        ? "आवेदन स्वीकार करें, एक क्लिक में सारे दस्तावेज़ ZIP में डाउनलोड करें, लाइव चैट पर ग्राहक से बात करें और कमाई ट्रैक करें।"
        : "Accept and process applications, export uploaded documents in one ZIP click, chat live with customers, and monitor your shop revenue.",
      points: isHi
        ? ["1-क्लिक ZIP दस्तावेज़ डाउनलोड", "इंटीग्रेटेड शॉप-टू-कस्टमर लाइव चैट", "रियल-टाइम रेवेन्यू और पेंडिंग ट्रैकर"]
        : ["1-click ZIP document archive export", "Integrated shop-to-customer chat", "Live revenue & pending queue metrics"],
    },
  ];

  const features = [
    {
      icon: LayoutDashboard,
      color: "text-blue-600 bg-blue-50 dark:bg-blue-950/40",
      title: isHi ? "साइडबार एडमिन डैशबोर्ड" : "Unified Sidebar Workspace",
      desc: isHi
        ? "अनुरोध, सेवाएं, ग्राहक चैट और शॉप कस्टमाइज़ेशन को एक तेज़ और साफ़ साइडबार डैशबोर्ड से चलाएं।"
        : "Navigate seamlessly between Service Requests, Services, Customer Chats, and Shop Branding in a responsive sidebar layout.",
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
        ? "दुकान मालिक और ग्राहक के बीच सीधी लाइव चैट — स्टेटस बदलते ही ऑटोमैटिक अपडेट चैट में पहुंच जाता है।"
        : "Direct messaging between shop owner and customer with automatic status alerts whenever an application moves forward.",
    },
    {
      icon: Layers,
      color: "text-violet-600 bg-violet-50 dark:bg-violet-950/40",
      title: isHi ? "डायनामिक फॉर्म बिल्डर" : "Custom Form Schema Builder",
      desc: isHi
        ? "आधार, पैन, डीएल या किसी भी नई सेवा के लिए कस्टम टेक्स्ट और फ़ाइल अपलोड फ़ील्ड आसानी से सेट करें।"
        : "Design bespoke application forms for Aadhar, PAN, Driving License, or any custom service with required document uploads.",
    },
    {
      icon: Palette,
      color: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
      title: isHi ? "लाइव शॉप ब्रांडिंग एडिटर" : "White-Label Shop Customizer",
      desc: isHi
        ? "अपनी शॉप का लोगो, प्राइमरी कलर, फ़ॉन्ट, नैवबार और फ़ुटर रियल-टाइम प्रीव्यू के साथ कस्टमाइज़ करें।"
        : "Tailor your storefront logo, brand colors, typography, and footer with a live side-by-side preview before publishing.",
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
    { name: isHi ? "पासपोर्ट व सभी ऑनलाइन फॉर्म" : "Passport & All Digital Forms", tag: isHi ? "सभी सेवाएं" : "All Services", time: "Custom" },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* ── HERO SECTION WITH ANIMATED TAGLINE & ADMIN DASHBOARD PREVIEW FIRST ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/80 via-background to-background dark:from-slate-950 dark:via-background dark:to-background pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-border/40">
        {/* Ambient Glows & Dot Grid */}
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-[420px] h-[420px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-55 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          {/* Top Copy */}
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
                  ? "अब पूरा साइबर कैफे आपके घर में"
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
                  अपने साइबर कैफे को बनाएं{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent animate-gradient-text">
                    24/7 ऑनलाइन सेवा शॉप
                  </span>
                </>
              ) : (
                <>
                  Turn Your Cyber Cafe Into a{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent animate-gradient-text">
                    24/7 Online Service Hub
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-muted-foreground mb-7 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
              {isHi
                ? "आधार कार्ड सुधार, पैन कार्ड, ड्राइविंग लाइसेंस और सभी सरकारी सेवाएं — इंटीग्रेटेड शॉप-टू-कस्टमर चैट और स्मार्ट एडमिन डैशबोर्ड के साथ।"
                : "Offer Aadhar Card Correction, PAN Card, Driving License, and all citizen services online — complete with an integrated Shop-to-Customer Chat system."}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 mb-7 max-w-sm sm:max-w-none mx-auto">
              <Button
                onClick={() => scrollToSection("get-your-shop")}
                size="lg"
                className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white rounded-xl h-11 sm:h-12 px-6 text-sm font-bold shadow-lg shadow-primary/25 transition-all"
              >
                <Store className="w-4 h-4 mr-2" />
                {isHi ? "अपनी शॉप शुरू करें" : "Get Your Online Shop"}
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
            <div className="flex flex-wrap justify-center gap-3 text-xs font-medium text-muted-foreground mb-10">
              <div className="flex items-center gap-1.5 bg-card/90 border border-border/50 px-3 py-1.5 rounded-full shadow-xs">
                <Shield className="w-3.5 h-3.5 text-emerald-500" />
                <span>{isHi ? "क्लाउड एन्क्रिप्टेड दस्तावेज़" : "Encrypted Document Vault"}</span>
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

          {/* ── HERO ADMIN DASHBOARD PREVIEW SHOWCASE ── */}
          <LandingDashboardPreview isHi={isHi} />
        </div>
      </section>

      {/* ── VALUE METRICS STRIP ── */}
      <section className="border-b border-border/40 bg-card/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {[
              { value: "5 Min", label: isHi ? "रेडी-टू-लॉन्च शॉप सेटअप" : "Ready-to-Launch Shop Setup" },
              { value: "25+", label: isHi ? "सरकारी व डिजिटल सेवाएं" : "Citizen & Govt Services" },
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

      {/* ── HOW IT WORKS FOR SHOP OWNERS & CUSTOMERS ── */}
      <section id="how-it-works" className="py-14 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold mb-3 border-primary/30 text-primary">
              {isHi ? "यह कैसे काम करता है" : "How It Works"}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              {isHi ? "संचालकों और ग्राहकों के लिए बेहद आसान" : "Built to Scale Your Digital Service Business"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isHi
                ? "अपनी शॉप लॉन्च करें, ग्राहकों को ऑनलाइन जोड़ें और सारा काम एक डैशबोर्ड से पूरा करें।"
                : "From launching your branded storefront to serving local citizens online in three simple steps."}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-7">
            {workflowSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.step}
                  className="rounded-2xl border-border/60 bg-card shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden"
                >
                  <CardContent className="p-7 space-y-5">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.accent} flex items-center justify-center shadow-md`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg ${item.badgeBg}`}>
                        STEP {item.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-foreground">{item.title}</h3>
                      <p className="text-xs font-semibold text-primary mt-0.5">{item.subtitle}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-3">
                        {item.desc}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-border/40">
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

      {/* ── POWERFUL FEATURES GRID ── */}
      <section className="py-14 sm:py-20 lg:py-24 bg-slate-50/70 dark:bg-slate-900/30 border-y border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-semibold mb-3 border-indigo-500/30 text-indigo-600 dark:text-indigo-400">
              {isHi ? "प्रीमियम क्षमताएं" : "Platform Capabilities"}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
              {isHi ? "साइबर कैफे संचालन के लिए सब कुछ तैयार" : "Everything Included in Your Shop Admin Panel"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isHi
                ? "बिना किसी तकनीकी झंझट के तेज़, सुरक्षित और प्रोफेशनल ऑनलाइन सेवा केंद्र चलाएं।"
                : "From dynamic application forms to integrated customer chat and white-label branding."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <Card
                  key={feat.title}
                  className="rounded-2xl border-border/50 bg-card hover:shadow-md transition-all duration-200"
                >
                  <CardContent className="p-7 space-y-3.5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${feat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-foreground">{feat.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SUPPORTED SERVICES STRIP ── */}
      <section className="py-16 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-extrabold text-foreground">
              {isHi ? "लोकप्रिय डिजिटल व सरकारी सेवाएं" : "All Types of Citizen & Cyber Cafe Services"}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {isHi
                ? "आधार, पैन, ड्राइविंग लाइसेंस के अलावा एडमिन डैशबोर्ड से कोई भी नई सेवा जोड़ी जा सकती है।"
                : "Start with Aadhar, PAN & Driving License templates and add unlimited custom services via the Admin Form Builder."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                {isHi ? "शॉप पार्टनर बनें" : "For Cyber Cafe & MP Online Owners"}
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isHi
                  ? "आज ही अपना खुद का ऑनलाइन सेवा पोर्टल पाएं"
                  : "Want Your Own Branded Shop & Admin Dashboard?"}
              </h2>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                {isHi
                  ? "नया एडमिन अकाउंट और कस्टम /shop/your-name पोर्टल एक्टिवेट कराने के लिए हमारी टीम से संपर्क करें, या मौजूदा एडमिन लॉगिन करें।"
                  : "Contact our onboarding team to activate your Shop Admin account and unique /shop/your-name URL, or sign in if your shop is already active."}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <a
                  href="tel:+919999988888"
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
      <footer className="border-t border-border/60 py-12 bg-card mt-auto">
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
                  ? "साइबर कैफे संचालकों और नागरिकों के लिए तेज़, सुरक्षित डिजिटल सेवा प्लेटफॉर्म।"
                  : "Now Cyber Cafe Is In Your House — empowering operators and citizens with seamless online digital services."}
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
                {isHi ? "संचालक" : "Shop Operators"}
              </h4>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>
                  <Link to="/admin/login" className="hover:text-primary transition-colors">
                    {isHi ? "शॉप एडमिन लॉगिन" : "Shop Admin Login"}
                  </Link>
                </li>
                <li>
                  <button type="button" onClick={() => scrollToSection("get-your-shop")} className="hover:text-primary transition-colors">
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
                <li>+91 7869752084</li>
              </ul>
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground border-t border-border/40 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} Online Kendra. All rights reserved.</span>
            <span>{isHi ? "अब साइबर कैफे आपके घर में" : "Now Cyber Cafe Is In Your House"}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
