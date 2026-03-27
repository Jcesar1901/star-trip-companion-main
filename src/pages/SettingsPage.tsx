import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bell, BellOff, Globe, Moon, ChevronRight, Star, LogOut, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";
import PageTransition from "@/components/PageTransition";
import { SettingsSkeleton } from "@/components/SkeletonLoaders";

const SettingsPage = () => {
  const { isDark, toggleDark, language, setLanguage, t, languages, logout } = useApp();
  const navigate = useNavigate();
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [pushOn, setPushOn] = useState(true);
  const [silentOn, setSilentOn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
      <PageTransition>
        <div className="px-4 pt-12 pb-4">
          <h1 className="text-xl font-display font-bold text-foreground mb-1">{t("settings")}</h1>
          <p className="text-xs text-muted-foreground mb-6">{t("settingsSubtitle")}</p>

          {loading ? (
            <SettingsSkeleton />
          ) : (
            <div className="space-y-2 md:max-w-md">
              <SectionTitle title={t("notifications")} />
              <ToggleItem icon={Bell} label={t("pushNotifications")} isOn={pushOn} onToggle={() => setPushOn(!pushOn)} />
              <ToggleItem icon={BellOff} label={t("silentMode")} isOn={silentOn} onToggle={() => setSilentOn(!silentOn)} />

              <SectionTitle title={t("app")} />

              <div>
                <button
                  onClick={() => setShowLangPicker(!showLangPicker)}
                  className="w-full bg-card rounded-xl p-3.5 shadow-card flex items-center justify-between touch-target"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-foreground">{t("language")}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <span className="text-xs">{languages.find((l) => l.value === language)?.label}</span>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </button>
                {showLangPicker && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 bg-card rounded-xl shadow-card overflow-hidden"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.value}
                        onClick={() => { setLanguage(lang.value); setShowLangPicker(false); }}
                        className="w-full px-4 py-3 flex items-center justify-between text-sm text-foreground hover:bg-muted/50 transition-colors touch-target"
                      >
                        {lang.label}
                        {language === lang.value && <Check className="h-4 w-4 text-primary" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              <ToggleItem icon={Moon} label={t("darkMode")} isOn={isDark} onToggle={toggleDark} />
            </div>
          )}

          <button
            onClick={handleLogout}
            className="mt-6 w-full bg-card rounded-xl p-3.5 shadow-card flex items-center gap-3 text-destructive touch-target md:max-w-md"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm font-medium">{t("logout")}</span>
          </button>

          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Star className="h-4 w-4 text-secondary" fill="currentColor" />
              <span className="text-xs font-display font-bold text-muted-foreground tracking-wide">STAR MOBILE</span>
            </div>
            <p className="text-[10px] text-muted-foreground">v1.0.0 • Powered by Star Core</p>
          </div>
        </div>
        <div className="h-24" />
      </PageTransition>
    </div>
  );
};

const SectionTitle = ({ title }: { title: string }) => (
  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider pt-4 pb-1 px-1">
    {title}
  </p>
);

const ToggleItem = ({
  icon: Icon, label, isOn, onToggle,
}: {
  icon: React.ElementType;
  label: string;
  isOn: boolean;
  onToggle: () => void;
}) => (
  <div className="bg-card rounded-xl p-3.5 shadow-card flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-sm text-foreground">{label}</span>
    </div>
    <button
      onClick={onToggle}
      className={`w-10 h-6 rounded-full relative transition-colors touch-target ${isOn ? "bg-primary" : "bg-muted"}`}
    >
      <div
        className={`absolute top-1 w-4 h-4 rounded-full bg-card shadow-sm transition-transform ${isOn ? "left-5" : "left-1"}`}
      />
    </button>
  </div>
);

export default SettingsPage;
