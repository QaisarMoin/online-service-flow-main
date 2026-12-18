import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { api } from "@/lib/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Building2, Eye, EyeOff } from "lucide-react";

export default function SuperAdminLogin() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: (data) => api.post("/users/login", data),
    onSuccess: (data) => {
      if (data.role !== "super_admin") {
        toast({
          variant: "destructive",
          title: "Access Denied",
          description: "This portal is for Super Admins only. Regular admins use /admin/login.",
        });
        return;
      }
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));
      toast({
        title: "Welcome, Super Admin!",
        description: "Successfully logged into the Super Admin panel.",
      });
      navigate("/super-admin");
    },
    onError: (error) => {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message || "Invalid credentials",
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col">
      {/* Top bar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-lg flex items-center justify-center shadow-lg">
            <Building2 className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-sm">MP Online Hub</span>
        </Link>
        <Link to="/admin/login" className="text-white/50 hover:text-white/80 text-xs transition-colors">
          Admin Login →
        </Link>
      </div>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md relative z-10">
          {/* Icon Badge */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-[0_8px_32px_rgba(99,102,241,0.4)]">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
            </div>
          </div>

          <Card className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.4)]">
            <CardHeader className="space-y-1 pt-8 pb-5 text-center">
              <CardTitle className="text-2xl font-extrabold text-white tracking-tight">
                Super Admin Portal
              </CardTitle>
              <CardDescription className="text-sm text-white/50">
                Platform owner access only
              </CardDescription>
            </CardHeader>

            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4 px-8 pb-6">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-white/70">Email Address</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="superadmin@mponline.com"
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 focus-visible:ring-indigo-500/40 focus-visible:border-indigo-400"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-white/70">Password</Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      required
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl h-11 pr-12 focus-visible:ring-indigo-500/40 focus-visible:border-indigo-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex flex-col gap-3 px-8 pb-8">
                <Button
                  type="submit"
                  disabled={mutation.isPending}
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl h-11 font-bold text-sm shadow-[0_4px_15px_rgba(99,102,241,0.4)] transition-all duration-200"
                >
                  {mutation.isPending ? "Authenticating..." : "Login to Super Admin Panel"}
                </Button>

                <p className="text-center text-xs text-white/30">
                  First time?{" "}
                  <Link to="/super-admin/setup" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
                    Initial Setup
                  </Link>
                </p>
              </CardFooter>
            </form>
          </Card>

          <p className="text-center text-xs text-white/20 mt-6">
            © {new Date().getFullYear()} MP Online Hub. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
