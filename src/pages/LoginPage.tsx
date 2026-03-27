import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Mail, Lock, Loader2, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import heroBeach from "@/assets/hero-beach.jpg";

const LoginPage = () => {
  const { login, t } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (await login(email.trim(), password)) {
      navigate("/reserva", { replace: true });
    } else {
      setError(t("invalidCredentials"));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="w-full max-w-lg mx-auto flex-1 flex flex-col md:max-w-2xl lg:max-w-4xl lg:flex-row lg:items-center lg:justify-center lg:gap-12 lg:px-8">
        {/* Hero */}
        <div className="relative h-52 overflow-hidden lg:h-auto lg:flex-1 lg:rounded-2xl lg:min-h-[400px]">
          <img src={heroBeach} alt="Beach" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 to-foreground/80 lg:from-foreground/30 lg:to-foreground/60" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <Star className="h-10 w-10 text-secondary mb-2" fill="currentColor" />
            <h1 className="text-2xl font-display font-bold text-primary-foreground tracking-wide">
              STAR MOBILE
            </h1>
          </motion.div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="px-6 -mt-6 relative z-10 lg:mt-0 lg:flex-1 lg:max-w-md"
        >
          <div className="bg-card rounded-2xl shadow-elevated p-6">
            <h2 className="text-lg font-display font-bold text-foreground mb-1">
              {t("login")}
            </h2>
            <p className="text-xs text-muted-foreground mb-6">{t("loginSubtitle")}</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  {t("email")}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-3 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring touch-target"
                    placeholder="seu@email.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
                  {t("password")}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-10 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring touch-target"
                    placeholder="••••••••"
                    required
                    autoComplete="current-password"
                    minLength={4}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground p-1"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button type="button" className="text-xs text-primary font-medium">
                {t("forgotPassword")}
              </button>

              {error && (
                <motion.p
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xs text-destructive font-medium"
                >
                  {error}
                </motion.p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 ocean-gradient text-primary-foreground rounded-xl text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60 touch-target active:scale-[0.98] transition-transform"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {t("enter")}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
