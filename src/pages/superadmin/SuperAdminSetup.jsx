import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Building2, Lock, Eye, EyeOff, CheckCircle, AlertCircle } from "lucide-react";

export default function SuperAdminSetup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    setupKey: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if setup is already done
  const { data: setupStatus, isLoading: isCheckingSetup } = useQuery({
    queryKey: ["superAdminSetupCheck"],
    queryFn: () => api.get("/users/super-admin/check-setup"),
  });

  const mutation = useMutation({
    mutationFn: (data) => api.post("/users/super-admin/setup", data),
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      toast({
        title: "Super Admin Created!",
        description: "Your Super Admin account has been set up successfully.",
      });
      navigate("/super-admin");
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Setup Failed",
        description: error.message,
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast({ variant: "destructive", title: "Error", description: "Passwords do not match" });
      return;
    }
    if (formData.password.length < 8) {
      toast({ variant: "destructive", title: "Error", description: "Password must be at least 8 characters" });
      return;
    }
    mutation.mutate({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      setupKey: formData.setupKey,
    });
  };

  if (isCheckingSetup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col">
      {/* Top bar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center shadow-lg">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">Online Kendra</span>
        </Link>
        <Link to="/super-admin/login" className="text-white/50 hover:text-white/80 text-xs transition-colors">
          Already have an account? Login →
        </Link>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-lg relative z-10">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-[0_8px_32px_rgba(99,102,241,0.4)]">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>

          {/* Already setup banner */}
          {setupStatus?.isSetupDone && (
            <div className="mb-5 flex items-start gap-3 bg-amber-500/10 border border-amber-400/20 rounded-2xl p-4">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-amber-300 text-sm font-bold">Setup Already Complete</p>
                <p className="text-amber-400/70 text-xs mt-0.5">
                  A Super Admin account already exists. This setup page is locked.{" "}
                  <Link to="/super-admin/login" className="text-amber-300 hover:underline font-semibold">
                    Login instead →
                  </Link>
                </p>
              </div>
            </div>
          )}

          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.4)]">
            <CardHeader className="pt-8 pb-4 text-center">
              <CardTitle className="text-2xl font-extrabold text-white tracking-tight">
                First-Time Setup
              </CardTitle>
              <CardDescription className="text-sm text-white/50">
                Create the Super Admin account for Online Kendra
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4 px-8 pb-6">
                {/* Setup Key */}
                <div className="flex items-start gap-3 bg-indigo-500/10 border border-indigo-400/20 rounded-2xl p-4 mb-2">
                  <Lock className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-indigo-300 text-xs font-bold">Setup Key Required</p>
                    <p className="text-indigo-400/70 text-xs mt-0.5">
                      Default key: <code className="bg-indigo-900/50 px-1.5 py-0.5 rounded font-mono">mponline-setup-2026</code>
                      <br />Set <code className="font-mono">SUPER_ADMIN_SETUP_KEY</code> in server <code>.env</code> to customize.
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-white/70">Setup Key *</Label>
                  <Input
                    type="password"
                    value={formData.setupKey}
                    onChange={(e) => setFormData({ ...formData, setupKey: e.target.value })}
                    placeholder="Enter setup key"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 focus-visible:ring-indigo-500/40"
                  />
                </div>

                <div className="border-t border-white/10 pt-4 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-white/70">Full Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Mohd Qaisar"
                      required
                      disabled={setupStatus?.isSetupDone}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 focus-visible:ring-indigo-500/40 disabled:opacity-40"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-white/70">Email Address *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="superadmin@mponline.com"
                      required
                      disabled={setupStatus?.isSetupDone}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 focus-visible:ring-indigo-500/40 disabled:opacity-40"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-white/70">Password *</Label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          placeholder="Min 8 chars"
                          required
                          disabled={setupStatus?.isSetupDone}
                          className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 pr-10 focus-visible:ring-indigo-500/40 disabled:opacity-40"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-semibold text-white/70">Confirm Password *</Label>
                      <Input
                        type="password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="Re-enter password"
                        required
                        disabled={setupStatus?.isSetupDone}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 focus-visible:ring-indigo-500/40 disabled:opacity-40"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-3 px-8 pb-8">
                <Button
                  type="submit"
                  disabled={mutation.isPending || setupStatus?.isSetupDone}
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl h-11 font-bold text-sm shadow-[0_4px_15px_rgba(99,102,241,0.4)] transition-all duration-200 disabled:opacity-50"
                >
                  {mutation.isPending ? "Creating Account..." : (
                    setupStatus?.isSetupDone ? "Setup Already Complete" : "Create Super Admin Account"
                  )}
                </Button>
                <p className="text-center text-xs text-white/30">
                  This action can only be performed once.
                </p>
              </CardFooter>
            </form>
          </Card>

          <p className="text-center text-xs text-white/20 mt-6">
            © {new Date().getFullYear()} Online Kendra. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
