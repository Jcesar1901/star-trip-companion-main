import { Bell, Settings, Home, Ticket, Headphones } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useApp } from "@/contexts/AppContext";

const SUPPORT_URL = "https://wa.me/556792643282?text=Ol%C3%A1%2C%20estou%20usando%20o%20aplicativo%20e%20preciso%20de%20ajuda%20com%20minha%20reserva";

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useApp();

  const tabs = [
    { icon: Home, label: t("roteiro"), path: "/" },
    { icon: Bell, label: t("avisos"), path: "/notificacoes" },
    { icon: Ticket, label: t("reservas"), path: "/minhas-reservas" },
    { icon: Headphones, label: t("suporte"), path: "support" },
    { icon: Settings, label: t("config"), path: "/configuracoes" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-border safe-bottom">
      <div className="flex items-center justify-around max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
        {tabs.map((tab) => {
          if (tab.path === "support") {
            return (
              <a
                key="support"
                href={SUPPORT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-0.5 py-3 px-3 text-muted-foreground transition-colors touch-target"
              >
                <tab.icon className="h-5 w-5" />
                <span className="text-[10px] font-medium">{tab.label}</span>
              </a>
            );
          }
          const isActive = location.pathname === tab.path || (tab.path === "/" && location.pathname.startsWith("/reserva"));
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-0.5 py-3 px-3 transition-colors touch-target ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
