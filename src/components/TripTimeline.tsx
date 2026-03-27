import { motion } from "framer-motion";
import { Calendar, Palmtree } from "lucide-react";
import type { TripDay } from "@/data/mockData";
import TourCard from "./TourCard";
import { useApp } from "@/contexts/AppContext";

interface TripTimelineProps {
  days: TripDay[];
}

const TripTimeline = ({ days }: TripTimelineProps) => {
  const { t } = useApp();

  return (
    <div className="px-4 py-6">
      <h2 className="text-lg font-display font-bold text-foreground mb-5 flex items-center gap-2 lg:text-xl">
        <Calendar className="h-5 w-5 text-primary" />
        {t("tripTimeline")}
      </h2>

      <div className="space-y-6">
        {days.map((day, dayIndex) => (
          <motion.div
            key={day.date}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: dayIndex * 0.1 }}
            className="relative pl-10"
          >
            {dayIndex < days.length - 1 && <div className="timeline-line" />}
            <div className="timeline-dot top-1" />

            <div className="mb-3">
              <p className="text-sm font-display font-bold text-foreground">
                {day.dayOfWeek}
              </p>
              <p className="text-xs text-muted-foreground">{day.date}</p>
            </div>

            {day.tours.length > 0 ? (
              <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
                {day.tours.map((tour, tourIndex) => (
                  <TourCard key={tour.id} tour={tour} index={tourIndex} dayDate={day.date} />
                ))}
              </div>
            ) : (
              <div className="bg-muted/50 rounded-xl p-4 flex items-center gap-3">
                <Palmtree className="h-5 w-5 text-secondary" />
                <div>
                  <p className="text-sm font-medium text-foreground">{t("freeDay")}</p>
                  <p className="text-xs text-muted-foreground">{t("freeDayDesc")}</p>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default TripTimeline;
