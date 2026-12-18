import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Phone, MapPin, Clock, User, Shield, LogOut, Languages } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "@/hooks/useTranslation";

export function Header({ tenant }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const { t, language, setLanguage } = useTranslation();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/auth");
  };

  const hasNavbarSettings = !!tenant?.settings?.navbarBg && !!tenant?.settings?.navbarText;
  const navbarStyle = hasNavbarSettings ? {
    backgroundColor: tenant.settings.navbarBg,
    color: tenant.settings.navbarText,
  } : {};

  return (
    <header 
      className={`border-b border-border/40 sticky top-0 z-50 transition-all duration-300 ${
        hasNavbarSettings ? "" : "bg-background/70 dark:bg-background/80 backdrop-blur-lg"
      }`}
      style={navbarStyle}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between">
          <Link to={tenant ? `/shop/${tenant.slug}` : "/"} className="flex items-center space-x-3 group">
            {tenant?.logo ? (
              <img 
                src={tenant.logo} 
                alt="Logo" 
                className="w-10 h-10 object-contain rounded-xl bg-slate-50 dark:bg-slate-900 p-1 border border-border/40" 
              />
            ) : (
              <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_4px_14px_-2px_rgba(37,99,235,0.3)] transition-transform duration-300 group-hover:scale-105">
                <Building2 className="w-5.5 h-5.5 text-white" />
              </div>
            )}
            <div>
              <h1 
                className="text-lg font-bold leading-none tracking-tight group-hover:opacity-80 transition-opacity"
                style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
              >
                {tenant ? tenant.name : "MP Online Hub"}
              </h1>
              <p 
                className="text-xs mt-1 opacity-70"
                style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
              >
                {tenant ? (tenant.description || "Digital Service Center") : t("digitalServiceCenter")}
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6 text-sm">
            <a 
              href="tel:+919999988888" 
              className="flex items-center space-x-1.5 opacity-80 hover:opacity-100 transition-opacity duration-200"
              style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">+91 99999 88888</span>
            </a>
            <div 
              className="flex items-center space-x-1.5 opacity-80"
              style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
            >
              <MapPin className="w-4 h-4" />
              <span className="font-medium">Jabalpur, MP</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Language Toggle Button */}
            <Button
              variant="outline"
              onClick={() => setLanguage(language === "en" ? "hi" : "en")}
              className="border-border/60 hover:bg-secondary rounded-xl text-xs font-bold gap-1.5 h-11 px-4 transition-all"
              style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}33`, color: tenant.settings.navbarText } : {}}
            >
              <Languages className="w-4 h-4 text-primary" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
              <span>{language === "en" ? "English" : "हिन्दी"}</span>
            </Button>

            {user ? (
              <div className="flex items-center gap-3">
                {user.role !== 'customer' && (
                  <Button 
                    variant="outline" 
                    onClick={() => navigate(user.role === 'super_admin' ? "/super-admin" : "/admin")}
                    className="border-primary/20 text-primary hover:bg-primary/5 rounded-xl font-bold text-xs sm:text-sm h-11 px-4 transition-all"
                    style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}44`, color: tenant.settings.navbarText } : {}}
                  >
                    {user.role === 'super_admin' ? "Super Admin Panel" : t("adminDashboard")}
                  </Button>
                )}
                <div 
                  className="flex items-center gap-2 px-4 py-1.5 bg-secondary rounded-xl border border-border/40 h-11"
                  style={hasNavbarSettings ? { borderColor: `${tenant.settings.navbarText}22`, backgroundColor: `${tenant.settings.navbarText}11`, color: tenant.settings.navbarText } : {}}
                >
                  <User className="w-4 h-4 text-primary" style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}} />
                  <span className="text-xs font-bold">
                    {user.name}
                  </span>
                </div>
                <Button 
                  variant="ghost" 
                  onClick={handleLogout}
                  className="rounded-xl font-bold text-xs sm:text-sm h-11 px-4 transition-all hover:bg-destructive/5"
                  style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
                >
                  <LogOut className="w-4 h-4 sm:mr-2" />
                  <span className="hidden sm:inline">{t("signOut")}</span>
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Button 
                  variant="ghost" 
                  onClick={() => navigate("/admin/login")} 
                  title="Admin Portal"
                  className="rounded-xl hover:bg-secondary h-11 w-11 p-0 flex items-center justify-center transition-all"
                  style={hasNavbarSettings ? { color: tenant.settings.navbarText } : {}}
                >
                  <Shield className="w-5 h-5" />
                </Button>
                <Button 
                  onClick={() => {
                    // If on a shop page, pass tenant context so new registrations link to this shop
                    const authUrl = tenant
                      ? `/auth?tenantId=${tenant._id}&return=/shop/${tenant.slug}`
                      : "/auth";
                    navigate(authUrl);
                  }}
                  className="bg-primary hover:bg-primary-hover text-white shadow-md hover:shadow-lg rounded-xl h-11 px-5 text-xs sm:text-sm font-bold transition-all duration-200"
                  style={tenant?.settings?.primaryColor ? { backgroundColor: tenant.settings.primaryColor } : {}}
                >
                  <User className="w-4 h-4 mr-2" />
                  {t("login")} / {t("register")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
