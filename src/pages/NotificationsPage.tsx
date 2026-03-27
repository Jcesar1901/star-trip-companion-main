import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Bell, Check, AlertTriangle, Info, RefreshCw } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import PageTransition from "@/components/PageTransition";
import { NotificationSkeleton } from "@/components/SkeletonLoaders";
import { usePullRefresh } from "@/hooks/use-pull-refresh";

const notificationsData = [
  {
    id: 1, type: "reminder",
    title: "Trilha do Mirante amanhã",
    message: "Não esqueça de sair do hotel às 05:45. Leve bota de trilha!",
    time: "Há 2 horas", icon: Bell, color: "text-primary",
  },
  {
    id: 2, type: "change",
    title: "Horário atualizado",
    message: "O passeio de Catamarã foi alterado para 16:30.",
    time: "Ontem", icon: AlertTriangle, color: "text-warning",
  },
  {
    id: 3, type: "confirmation",
    title: "Reserva confirmada",
    message: "Sua reserva STAR-0847 foi confirmada com sucesso.",
    time: "2 dias atrás", icon: Check, color: "text-success",
  },
  {
    id: 4, type: "info",
    title: "Dica operacional",
    message: "Amanhã terá chuva leve pela manhã. Leve capa de chuva.",
    time: "3 dias atrás", icon: Info, color: "text-muted-foreground",
  },
];

const NotificationsPage = () => {
  const { t } = useApp();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = useCallback(async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
  }, []);

  const { containerRef, pullDistance, refreshing } = usePullRefresh({ onRefresh: handleRefresh });

  return (
    <div ref={containerRef} className="min-h-screen bg-background max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl overflow-y-auto">
      {(pullDistance > 0 || refreshing) && (
        <div className="flex items-center justify-center py-2 text-primary" style={{ height: pullDistance || 40 }}>
          <RefreshCw className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`} />
        </div>
      )}
      <PageTransition>
        <div className="px-4 pt-12 pb-4">
          <h1 className="text-xl font-display font-bold text-foreground mb-1">{t("notificationsTitle")}</h1>
          <p className="text-xs text-muted-foreground mb-6">{t("notificationsSubtitle")}</p>

          {loading ? (
            <NotificationSkeleton />
          ) : (
            <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
              {notificationsData.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  className="bg-card rounded-xl p-4 shadow-card flex gap-3"
                >
                  <div className={`mt-0.5 ${n.color}`}>
                    <n.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">{n.title}</p>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap">{n.time}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
        <div className="h-24" />
      </PageTransition>
    </div>
  );
};

export default NotificationsPage;
