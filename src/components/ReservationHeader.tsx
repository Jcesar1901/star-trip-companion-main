import { motion } from "framer-motion";
import { Star, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBeach from "@/assets/hero-beach.jpg";
import type { Reservation } from "@/data/mockData";

interface ReservationHeaderProps {
  reservation: Reservation;
}

const ReservationHeader = ({ reservation }: ReservationHeaderProps) => {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {/* Hero image */}
      <div className="relative h-56 overflow-hidden lg:h-72">
        <img
          src={heroBeach}
          alt="Destino da viagem"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-transparent to-foreground/70" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 safe-top">
          <div className="flex items-center gap-1.5">
            <Star className="h-5 w-5 text-secondary" fill="currentColor" />
            <span className="text-sm font-display font-bold text-primary-foreground tracking-wide">
              STAR MOBILE
            </span>
          </div>
          <button
            onClick={() => navigate("/notificacoes")}
            className="glass rounded-full p-2 touch-target flex items-center justify-center"
          >
            <Bell className="h-4 w-4 text-foreground" />
          </button>
        </div>

        {/* Client info overlay */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="absolute bottom-0 left-0 right-0 p-4"
        >
          <h1 className="text-xl font-display font-bold text-primary-foreground mb-0.5 lg:text-2xl">
            Olá, {reservation.clientName.split(" ")[0]}! ✨
          </h1>
          <p className="text-xs text-primary-foreground/80">
            Reserva {reservation.reservationCode}
          </p>
        </motion.div>
      </div>

      {/* Info cards strip */}
      <div className="flex gap-2 px-4 -mt-5 relative z-10 overflow-x-auto hide-scrollbar pb-2">
        <InfoChip label="Check-in" value={reservation.checkIn} />
        <InfoChip label="Check-out" value={reservation.checkOut} />
        <InfoChip label="Hóspedes" value={`${reservation.guests} pessoas`} />
      </div>
    </div>
  );
};

const InfoChip = ({ label, value }: { label: string; value: string }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.3, delay: 0.3 }}
    className="glass rounded-xl px-3 py-2 min-w-fit shadow-card"
  >
    <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
    <p className="text-xs font-semibold text-foreground whitespace-nowrap">{value}</p>
  </motion.div>
);

export default ReservationHeader;
