import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * Responsive sidebar shell for Admin and Super Admin dashboards.
 * Renders a fixed desktop sidebar, mobile slide-over drawer, sticky top bar, and main content area.
 */
export function DashboardShell({
  theme = "light",
  brandTitle,
  brandSubtitle,
  brandIcon: BrandIcon,
  roleLabel,
  navItems = [],
  activeTab,
  onTabChange,
  secondaryLinks = [],
  user,
  onLogout,
  headerActions,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === "dark";

  const activeItem = navItems.find((item) => item.id === activeTab) || navItems[0];

  const handleSelectTab = (id) => {
    onTabChange(id);
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Brand Header */}
      <div
        className={`h-16 px-5 flex items-center justify-between border-b shrink-0 ${
          isDark ? "border-white/10" : "border-border/50"
        }`}
      >
        <Link to="/" className="flex items-center gap-3 min-w-0 group">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-md shrink-0 transition-transform duration-200 group-hover:scale-105 ${
              isDark
                ? "bg-gradient-to-br from-indigo-500 to-violet-600"
                : "bg-gradient-to-tr from-blue-600 to-indigo-600"
            }`}
          >
            {BrandIcon && <BrandIcon className="w-5 h-5 text-white" />}
          </div>
          <div className="min-w-0">
            <div
              className={`font-extrabold text-sm leading-tight truncate ${
                isDark ? "text-white" : "text-foreground"
              }`}
            >
              {brandTitle}
            </div>
            <div
              className={`text-[11px] truncate mt-0.5 ${
                isDark ? "text-white/45" : "text-muted-foreground"
              }`}
            >
              {brandSubtitle}
            </div>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className={`lg:hidden p-1.5 rounded-lg ${
            isDark
              ? "text-white/60 hover:text-white hover:bg-white/10"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <div>
          <div
            className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider ${
              isDark ? "text-white/35" : "text-muted-foreground/80"
            }`}
          >
            Navigation
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? isDark
                        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/25"
                        : "bg-primary text-white shadow-sm shadow-primary/25"
                      : isDark
                      ? "text-white/65 hover:text-white hover:bg-white/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    {Icon && <Icon className="w-4 h-4 shrink-0" />}
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : isDark
                          ? "bg-white/10 text-white/80"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {secondaryLinks.length > 0 && (
          <div>
            <div
              className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider ${
                isDark ? "text-white/35" : "text-muted-foreground/80"
              }`}
            >
              Quick Links
            </div>
            <div className="space-y-1">
              {secondaryLinks.map((linkItem) => {
                const Icon = linkItem.icon;
                const classes = `w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                  isDark
                    ? "text-white/60 hover:text-white hover:bg-white/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                }`;
                if (linkItem.external) {
                  return (
                    <a
                      key={linkItem.label}
                      href={linkItem.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={classes}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        {Icon && <Icon className="w-4 h-4 shrink-0" />}
                        <span className="truncate">{linkItem.label}</span>
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                    </a>
                  );
                }
                return (
                  <Link
                    key={linkItem.label}
                    to={linkItem.to}
                    onClick={() => setMobileOpen(false)}
                    className={classes}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      {Icon && <Icon className="w-4 h-4 shrink-0" />}
                      <span className="truncate">{linkItem.label}</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50 shrink-0" />
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* User Footer */}
      <div
        className={`p-3 border-t shrink-0 space-y-2.5 ${
          isDark ? "border-white/10 bg-slate-950/30" : "border-border/50 bg-secondary/30"
        }`}
      >
        <div className="px-2 py-1.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div
              className={`text-xs font-bold truncate ${
                isDark ? "text-white" : "text-foreground"
              }`}
            >
              {user?.name || "Admin"}
            </div>
            <div
              className={`text-[10px] truncate font-mono ${
                isDark ? "text-white/45" : "text-muted-foreground"
              }`}
            >
              {user?.email || ""}
            </div>
          </div>
          {roleLabel && (
            <Badge
              className={`text-[10px] font-bold border-none shrink-0 rounded-lg px-2 py-0.5 ${
                isDark
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {roleLabel}
            </Badge>
          )}
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={onLogout}
          className={`w-full justify-start rounded-xl h-9 px-3 text-xs font-semibold ${
            isDark
              ? "text-white/60 hover:text-white hover:bg-red-500/20"
              : "text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          }`}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen flex ${
        isDark
          ? "bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white"
          : "bg-gradient-to-b from-blue-50/15 via-background to-background dark:from-slate-950 dark:via-background dark:to-background text-foreground"
      }`}
    >
      {/* Desktop Fixed Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 z-40 border-r ${
          isDark
            ? "bg-slate-900/95 border-white/10 backdrop-blur-xl"
            : "bg-card/95 border-border/50 backdrop-blur-xl"
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside
            className={`relative w-72 max-w-[85vw] h-full flex flex-col border-r shadow-2xl z-10 ${
              isDark
                ? "bg-slate-900 border-white/10"
                : "bg-card border-border/60"
            }`}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header
          className={`h-16 sticky top-0 z-30 border-b backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 ${
            isDark
              ? "bg-slate-900/80 border-white/10"
              : "bg-background/80 border-border/50"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 rounded-xl border ${
                isDark
                  ? "border-white/10 text-white/80 hover:bg-white/10"
                  : "border-border/60 text-foreground hover:bg-secondary"
              }`}
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h2
                className={`text-sm sm:text-base font-extrabold truncate ${
                  isDark ? "text-white" : "text-foreground"
                }`}
              >
                {activeItem?.label || brandTitle}
              </h2>
              {activeItem?.description && (
                <p
                  className={`text-[11px] truncate hidden sm:block ${
                    isDark ? "text-white/45" : "text-muted-foreground"
                  }`}
                >
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>

          {headerActions && (
            <div className="flex items-center gap-2.5 shrink-0">
              {headerActions}
            </div>
          )}
        </header>

        {/* Page Body */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
