import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/BrandLogo";
import { Phone, MapPin, User, Shield, LogOut, Languages, Menu, X, LayoutDashboard } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

export function Header({ tenant }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useTranslation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setMobileMenuOpen(false);
    navigate("/auth");
  };

  const handleAuthNav = () => {
    const authUrl = tenant
      ? `/auth?tenantId=${tenant._id}&return=/shop/${tenant.slug}`
      : "/auth";
    setMobileMenuOpen(false);
    navigate(authUrl);
  };

  const hasNavbarSettings = !!tenant?.settings?.navbarBg && !!tenant?.settings?.navbarText;
  const navbarStyle = hasNavbarSettings
    ? {
        backgroundColor: tenant.settings.navbarBg,
        color: tenant.settings.navbarText,
      }
    : {};

  return (
    <header
      className={`border-b border-border/40 sticky top-0 z-50 transition-all duration-300 ${
        hasNavbarSettings ? "" : "bg-background/85 dark:bg-background/90 backdrop-blur-lg"
      }`}
      style={navbarStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
        <div className="flex items-center justify-between gap-2.5">
          {/* Brand Logo + Title */}
          <Link
            to={tenant ? `/shop/${tenant.slug}` : "/"}
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 md:flex-initial"
          >
            {tenant?.logo ? (
              <img
                src={tenant.logo}
                alt="Logo"
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-xl bg-slate-50 dark:bg-slate-900 p-1 border border-border/40 shrink-0"
              />
            ) : (
              <BrandLogo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
            )}
            <div className="min-w-0">
              <h1
                className="text-sm sm:text-lg font-bold leading-tight tracking-tight group-hover:opacity-80 transition-opacity truncate"
                style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
              >
                {tenant ? tenant.name : (language === "hi" ? "ऑनलाइन केंद्र" : "Online Kendra")}
              </h1>
              <p
                className="text-[11px] sm:text-xs opacity-70 truncate"
                style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
              >
                {tenant ? (tenant.description || "Digital Service Center") : t("digitalServiceCenter")}
              </p>
            </div>
          </Link>

          {/* Desktop Center Contact Info */}
          <div className="hidden lg:flex items-center space-x-6 text-sm shrink-0">
            <a
              href="tel:+918718898316"
              className="flex items-center space-x-1.5 opacity-80 hover:opacity-100 transition-opacity duration-200"
              style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 87188 98316</span>
            </a>
            <div
              className="flex items-center space-x-1.5 opacity-80"
              style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
            >
              <MapPin className="w-4 h-4" />
              <span className="font-medium">Jabalpur, MP</span>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-3 shrink-0">
            <Button
              variant="outline"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="border-border/60 hover:bg-secondary rounded-xl text-xs font-bold gap-1.5 h-10 px-3.5 transition-all"
              style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}33`, color: tenant.settings.navbarText } : {}}
            >
              <Languages className="w-4 h-4 text-primary" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
              <span>{language === "en" ? "English" : "हिन्दी"}</span>
            </Button>

            {user ? (
              <div className="flex items-center gap-2.5">
                {user.role !== "customer" && (
                  <Button
                    variant="outline"
                    onClick={() => navigate(user.role === "super_admin" ? "/super-admin" : "/admin")}
                    className="border-primary/20 text-primary hover:bg-primary/5 rounded-xl font-bold text-xs h-10 px-3.5 transition-all"
                    style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}44`, color: tenant.settings.navbarText } : {}}
                  >
                    {user.role === "super_admin" ? "Super Admin Panel" : t("adminDashboard")}
                  </Button>
                )}
                <div
                  className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-xl border border-border/40 h-10"
                  style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}22`, backgroundColor: `${tenant.settings.navbarText}11`, color: tenant.settings.navbarText } : {}}
                >
                  <User className="w-4 h-4 text-primary" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
                  <span className="text-xs font-bold max-w-[120px] truncate">{user.name}</span>
                </div>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="rounded-xl font-bold text-xs h-10 px-3 transition-all hover:bg-destructive/5"
                  style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
                >
                  <LogOut className="w-4 h-4 mr-1.5" />
                  <span>{t("signOut")}</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  onClick={() => navigate("/admin/login")}
                  title="Shop Admin Portal"
                  className="rounded-xl hover:bg-secondary h-10 w-10 p-0 flex items-center justify-center transition-all"
                  style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
                >
                  <Shield className="w-4.5 h-4.5" />
                </Button>
                <Button
                  onClick={handleAuthNav}
                  className="bg-primary hover:bg-primary-hover text-white shadow-md hover:shadow-lg rounded-xl h-10 px-4 text-xs font-bold transition-all duration-200"
                  style={tenant?.settings?.primaryColor ? { backgroundColor: tenant.settings.primaryColor } : {}}
                >
                  <User className="w-4 h-4 mr-1.5" />
                  {t("login")} / {t("register")}
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Compact Controls */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="border-border/60 rounded-xl text-[11px] font-bold gap-1 h-9 px-2.5"
              style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}33`, color: tenant.settings.navbarText } : {}}
            >
              <Languages className="w-3.5 h-3.5 text-primary" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
              <span>{language === "en" ? "EN" : "हिं"}</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="border-border/60 rounded-xl h-9 w-9"
              style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}33`, color: tenant.settings.navbarText } : {}}
            >
              {mobileMenuOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden mt-3 pt-3 pb-2 border-t border-border/40 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150"
            style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}22` } : {}}
          >
            {/* Contact Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1 opacity-80">
              <a href="tel:+918718898316" className="flex items-center gap-1.5 font-medium">
                <Phone className="w-3.5 h-3.5" />
                <span>+91 87188 98316</span>
              </a>
              <div className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>Jabalpur, MP</span>
              </div>
            </div>

            {user ? (
              <div className="space-y-2">
                <div
                  className="flex items-center gap-2 px-3 py-2.5 bg-secondary/70 rounded-xl border border-border/40"
                  style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}22`, backgroundColor: `${tenant.settings.navbarText}11` } : {}}
                >
                  <User className="w-4 h-4 text-primary shrink-0" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{user.name}</div>
                    {user.email && <div className="text-[10px] opacity-70 truncate">{user.email}</div>}
                  </div>
                </div>

                {user.role !== "customer" && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      navigate(user.role === "super_admin" ? "/super-admin" : "/admin");
                    }}
                    className="w-full justify-center border-primary/30 text-primary rounded-xl font-bold text-xs h-10"
                  >
                    <LayoutDashboard className="w-4 h-4 mr-2" />
                    {user.role === "super_admin" ? "Super Admin Panel" : t("adminDashboard")}
                  </Button>
                )}

                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-center rounded-xl font-bold text-xs h-10 text-destructive hover:bg-destructive/10"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t("signOut")}
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-2">
                <Button
                  onClick={handleAuthNav}
                  className="w-full bg-primary hover:bg-primary-hover text-white rounded-xl h-10 text-xs font-bold"
                  style={tenant?.settings?.primaryColor ? { backgroundColor: tenant.settings.primaryColor } : {}}
                >
                  <User className="w-4 h-4 mr-2" />
                  {t("login")} / {t("register")}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/admin/login");
                  }}
                  className="w-full rounded-xl h-10 text-xs font-bold border-border/70"
                >
                  <Shield className="w-4 h-4 mr-2 text-indigo-600" />
                  {language === "hi" ? "शॉप एडमिन लॉगिन" : "Shop Admin Login"}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
