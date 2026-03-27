import { useState, useEffect, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";
import ReservationHeader from "@/components/ReservationHeader";
import TripTimeline from "@/components/TripTimeline";
import BottomNav from "@/components/BottomNav";
import PageTransition from "@/components/PageTransition";
import { ReservationHeaderSkeleton, TimelineSkeleton } from "@/components/SkeletonLoaders";
import { usePullRefresh } from "@/hooks/use-pull-refresh";
import type { Reservation } from "@/data/mockData";
import { getCurrentReservation } from "@/services/roteiroService";

const ReservationPage = () => {
  const [loading, setLoading] = useState(true);
  const [reservation, setReservation] = useState<Reservation | null>(null);
  const [hasError, setHasError] = useState(false);

  const loadReservation = useCallback(async () => {
    setLoading(true);
    setHasError(false);

    try {
      const data = await getCurrentReservation();
      setReservation(data);
    } catch {
      setHasError(true);
      setReservation(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReservation();
  }, [loadReservation]);

  const handleRefresh = useCallback(async () => {
    await loadReservation();
  }, [loadReservation]);

  const { containerRef, pullDistance, refreshing } = usePullRefresh({ onRefresh: handleRefresh });

  return (
    <div ref={containerRef} className="min-h-screen bg-background max-w-lg mx-auto relative md:max-w-2xl lg:max-w-4xl overflow-y-auto">
      {/* Pull indicator */}
      {(pullDistance > 0 || refreshing) && (
        <div
          className="flex items-center justify-center py-2 text-primary transition-opacity"
          style={{ height: pullDistance || 40 }}
        >
          <RefreshCw className={`h-5 w-5 ${refreshing ? "animate-spin" : ""}`} />
        </div>
      )}

      <PageTransition>
        {loading ? (
          <>
            <ReservationHeaderSkeleton />
            <TimelineSkeleton />
          </>
        ) : hasError ? (
          <div className="px-4 pt-12">
            <div className="bg-card rounded-2xl shadow-card p-5">
              <p className="text-sm font-semibold text-foreground">Nao foi possivel carregar seu roteiro.</p>
              <p className="text-xs text-muted-foreground mt-1">Puxe para atualizar ou tente novamente em alguns instantes.</p>
            </div>
          </div>
        ) : !reservation ? (
          <div className="px-4 pt-12">
            <div className="bg-card rounded-2xl shadow-card p-5">
              <p className="text-sm font-semibold text-foreground">Seu roteiro ainda nao esta disponivel.</p>
              <p className="text-xs text-muted-foreground mt-1">Quando sua reserva for sincronizada, ela aparecera aqui.</p>
            </div>
          </div>
        ) : (
          <>
            <ReservationHeader reservation={reservation} />
            <TripTimeline days={reservation.tripDays} />
          </>
        )}
      </PageTransition>
      <div className="h-24" />
      <BottomNav />
    </div>
  );
};

export default ReservationPage;
