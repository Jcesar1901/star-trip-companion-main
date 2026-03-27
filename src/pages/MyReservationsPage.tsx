import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Ticket, ChevronRight, Palmtree, Bus, Hotel, ArrowLeft, RefreshCw } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import PageTransition from "@/components/PageTransition";
import { ReservationListSkeleton } from "@/components/SkeletonLoaders";
import { usePullRefresh } from "@/hooks/use-pull-refresh";
import { getCurrentReservation } from "@/services/roteiroService";

interface ReservationItem {
  id: string;
  code: string;
  year: string;
  tours: { name: string }[];
  transport: { name: string }[];
  accommodation: { name: string }[];
}

const MyReservationsPage = () => {
  const { t } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const selected = reservations.find((r) => r.id === selectedId);

  const loadReservations = useCallback(async () => {
    setLoading(true);
    const reservation = await getCurrentReservation();

    if (!reservation) {
      setReservations([]);
      setLoading(false);
      return;
    }

    const year = reservation.checkIn?.split("/")[2] || String(new Date().getFullYear());
    const tours = reservation.tripDays.flatMap((day) => day.tours.map((tour) => ({ name: tour.name })));

    setReservations([
      {
        id: reservation.id,
        code: reservation.reservationCode,
        year,
        tours,
        transport: [{ name: "Consulte os detalhes no roteiro" }],
        accommodation: [{ name: "Consulte os detalhes no roteiro" }],
      },
    ]);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadReservations();
  }, [loadReservations]);

  const handleRefresh = useCallback(async () => {
    await loadReservations();
  }, [loadReservations]);

  const { containerRef, pullDistance, refreshing } = usePullRefresh({ onRefresh: handleRefresh });

  if (selected) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-background max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
          <div className="px-4 pt-12 pb-4">
            <button
              onClick={() => setSelectedId(null)}
              className="flex items-center gap-1 text-primary text-sm font-medium mb-4 touch-target"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("myReservations")}
            </button>
            <h1 className="text-xl font-display font-bold text-foreground mb-1">
              Reserva {selected.code}
            </h1>
            <p className="text-xs text-muted-foreground mb-6">
              {t("tripMadeIn")} {selected.year}
            </p>

            <div className="space-y-4 md:grid md:grid-cols-2 md:gap-6 md:space-y-0 lg:grid-cols-3">
              <CategorySection icon={<Palmtree className="h-4 w-4 text-primary" />} title={t("tours")} items={selected.tours} />
              <CategorySection icon={<Bus className="h-4 w-4 text-secondary" />} title={t("transport")} items={selected.transport} />
              <CategorySection icon={<Hotel className="h-4 w-4 text-accent-foreground" />} title={t("accommodation")} items={selected.accommodation} />
            </div>
          </div>
          <div className="h-24" />
        </div>
      </PageTransition>
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-background max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl overflow-y-auto">
      {(pullDistance > 0 || refreshing) && (
        <div className="flex items-center justify-center py-2 text-primary" style={{ height: pullDistance || 40 }}>
          <RefreshCw className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`} />
        </div>
      )}
      <PageTransition>
        <div className="px-4 pt-12 pb-4">
          <h1 className="text-xl font-display font-bold text-foreground mb-1">{t("myReservations")}</h1>
          <p className="text-xs text-muted-foreground mb-6">{t("myReservationsSubtitle")}</p>

          {loading ? (
            <ReservationListSkeleton />
          ) : reservations.length === 0 ? (
            <div className="bg-card rounded-xl p-4 shadow-card">
              <p className="text-sm font-semibold text-foreground">Nenhuma reserva encontrada</p>
              <p className="text-xs text-muted-foreground mt-1">Assim que sua reserva for sincronizada, ela aparecera aqui.</p>
            </div>
          ) : (
            <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
              {reservations.map((r, i) => (
                <motion.button
                  key={r.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                  onClick={() => setSelectedId(r.id)}
                  className="w-full bg-card rounded-xl p-4 shadow-card flex items-center justify-between text-left touch-target"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center">
                      <Ticket className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Reserva {r.code}</p>
                      <p className="text-xs text-muted-foreground">{t("tripMadeIn")} {r.year}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </motion.button>
              ))}
            </div>
          )}
        </div>
        <div className="h-24" />
      </PageTransition>
    </div>
  );
};

const CategorySection = ({
  icon, title, items,
}: {
  icon: React.ReactNode;
  title: string;
  items: { name: string }[];
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
  >
    <div className="flex items-center gap-2 mb-2">
      {icon}
      <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{title}</p>
    </div>
    <div className="space-y-2">
      {items.map((item) => (
        <div key={item.name} className="bg-card rounded-xl p-3.5 shadow-card">
          <p className="text-sm text-foreground">{item.name}</p>
        </div>
      ))}
    </div>
  </motion.div>
);

export default MyReservationsPage;
