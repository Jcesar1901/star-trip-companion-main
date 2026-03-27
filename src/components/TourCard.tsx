import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, MessageCircle, Download, Clock, Hotel,
  ChevronDown, ChevronUp, Backpack, Ticket, Navigation, Check,
} from "lucide-react";
import type { Tour } from "@/data/mockData";
import { useApp } from "@/contexts/AppContext";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";

interface TourCardProps {
  tour: Tour;
  index: number;
  dayDate?: string;
}

const difficultyColors: Record<string, string> = {
  "Fácil": "bg-success text-success-foreground",
  "Moderado": "bg-warning text-warning-foreground",
  "Difícil": "bg-destructive text-destructive-foreground",
};

const shouldShowCheckinButton = (dayDate?: string, activityTime?: string): boolean => {
  if (!dayDate || !activityTime) return false;
  const now = new Date();
  const months: Record<string, number> = {
    Janeiro: 0, Fevereiro: 1, Março: 2, Abril: 3, Maio: 4, Junho: 5,
    Julho: 6, Agosto: 7, Setembro: 8, Outubro: 9, Novembro: 10, Dezembro: 11,
  };
  const parts = dayDate.split(" ");
  if (parts.length < 2) return false;
  const day = parseInt(parts[0]);
  const month = months[parts[1]];
  if (month === undefined) return false;
  const tourDate = new Date(now.getFullYear(), month, day);
  if (now.getDate() !== tourDate.getDate() || now.getMonth() !== tourDate.getMonth()) return false;
  const startTime = activityTime.split("-")[0]?.trim();
  if (!startTime) return false;
  const [hours, minutes] = startTime.split(":").map(Number);
  const activityDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes);
  const twoHoursBefore = new Date(activityDate.getTime() - 2 * 60 * 60 * 1000);
  return now >= twoHoursBefore;
};

const TourCard = ({ tour, index, dayDate }: TourCardProps) => {
  const [expanded, setExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const { t, checkins, doCheckin } = useApp();

  const isCheckedIn = !!checkins[tour.id];
  const checkinTime = checkins[tour.id];
  const showCheckin = shouldShowCheckinButton(dayDate, tour.activityTime);

  const handleConfirmCheckin = () => {
    doCheckin(tour.id);
    setShowModal(false);
  };

  return (
    <>
      <div className="bg-card rounded-2xl shadow-card overflow-hidden">
        {/* Image */}
        <div className="relative h-40 overflow-hidden lg:h-48">
          <img src={tour.image} alt={tour.name} className="h-full w-full object-cover" loading="lazy" />
          <div className="absolute top-3 right-3">
            <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${difficultyColors[tour.difficulty]}`}>
              {tour.difficulty}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/60 to-transparent p-3">
            <h3 className="text-sm font-display font-bold text-primary-foreground">{tour.name}</h3>
            <p className="text-[11px] text-primary-foreground/80">{tour.company}</p>
          </div>
        </div>

        {/* Time info */}
        <div className="flex gap-4 px-4 py-3 border-b border-border">
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs text-foreground">{tour.activityTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Hotel className="h-3.5 w-3.5 text-secondary" />
            <span className="text-xs text-muted-foreground">{t("hotelDeparture")}: {tour.hotelDepartureTime}</span>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 py-3">
          <p className="text-xs text-muted-foreground leading-relaxed">{tour.description}</p>
        </div>

        {/* Checkin button */}
        {showCheckin && (
          <div className="px-4 pb-3">
            {isCheckedIn ? (
              <div className="flex items-center gap-2 bg-success/15 text-success rounded-xl px-4 py-2.5">
                <Check className="h-4 w-4" />
                <span className="text-xs font-semibold">✔ {t("onMyWayConfirmed")} {checkinTime}</span>
              </div>
            ) : (
              <button
                onClick={() => setShowModal(true)}
                className="w-full flex items-center justify-center gap-2 ocean-gradient text-primary-foreground rounded-xl px-4 py-2.5 text-xs font-semibold touch-target active:scale-[0.98] transition-transform"
              >
                <Navigation className="h-3.5 w-3.5" />
                {t("onMyWay")}
              </button>
            )}
          </div>
        )}

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-center gap-1 w-full py-2 text-xs font-medium text-primary border-t border-border hover:bg-accent/50 transition-colors touch-target"
        >
          {expanded ? t("lessDetails") : t("moreDetails")}
          {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        {/* Expandable details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-3 border-t border-border pt-3">
                <div className="flex items-center gap-2 bg-accent/50 rounded-lg p-2.5">
                  <Ticket className="h-4 w-4 text-accent-foreground" />
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{t("voucher")}</p>
                    <p className="text-xs font-semibold font-mono text-accent-foreground">{tour.voucherCode}</p>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Backpack className="h-3.5 w-3.5 text-primary" />
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{t("whatToBring")}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tour.whatToBring.map((item) => (
                      <span key={item} className="text-[11px] bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action buttons */}
        <div className="flex border-t border-border">
          <ActionButton
            icon={<MapPin className="h-3.5 w-3.5" />}
            label={t("maps")}
            onClick={() => window.open(tour.mapsUrl, "_blank")}
          />
          <ActionButton
            icon={<MessageCircle className="h-3.5 w-3.5" />}
            label={t("consultant")}
            onClick={() => window.open("https://wa.me/556792643282?text=Ol%C3%A1%2C%20preciso%20de%20ajuda", "_blank")}
            accent
          />
          <ActionButton
            icon={<Download className="h-3.5 w-3.5" />}
            label={t("voucher")}
            onClick={() => {}}
          />
        </div>
      </div>

      {/* Confirmation Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-base">{t("onMyWayModalTitle")}</DialogTitle>
            <DialogDescription className="text-xs">{t("onMyWayModalDesc")}</DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 mt-2">
            <button
              onClick={() => setShowModal(false)}
              className="flex-1 h-10 rounded-xl border border-border text-sm font-medium text-foreground touch-target"
            >
              {t("cancel")}
            </button>
            <button
              onClick={handleConfirmCheckin}
              className="flex-1 h-10 rounded-xl ocean-gradient text-primary-foreground text-sm font-semibold touch-target active:scale-[0.98] transition-transform"
            >
              {t("confirm")}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const ActionButton = ({
  icon, label, onClick, accent,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  accent?: boolean;
}) => (
  <button
    onClick={onClick}
    className={`flex-1 flex flex-col items-center gap-0.5 py-3 text-xs font-medium transition-colors touch-target ${
      accent ? "text-primary hover:bg-accent/50" : "text-muted-foreground hover:bg-muted/50"
    }`}
  >
    {icon}
    {label}
  </button>
);

export default TourCard;
