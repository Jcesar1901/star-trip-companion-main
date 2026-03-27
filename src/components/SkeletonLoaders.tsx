const shimmer =
  "relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-primary-foreground/10 before:to-transparent";

const Bone = ({ className = "" }: { className?: string }) => (
  <div className={`rounded-lg bg-muted ${shimmer} ${className}`} />
);

export const ReservationHeaderSkeleton = () => (
  <div>
    <Bone className="h-56 w-full rounded-none lg:h-72" />
    <div className="flex gap-2 px-4 -mt-5 relative z-10">
      {[1, 2, 3].map((i) => (
        <Bone key={i} className="h-12 w-28 rounded-xl" />
      ))}
    </div>
  </div>
);

export const TourCardSkeleton = () => (
  <div className="bg-card rounded-2xl shadow-card overflow-hidden">
    <Bone className="h-40 w-full rounded-none lg:h-48" />
    <div className="px-4 py-3 space-y-2">
      <Bone className="h-3 w-3/4" />
      <Bone className="h-3 w-1/2" />
    </div>
    <div className="px-4 pb-3 space-y-2">
      <Bone className="h-2.5 w-full" />
      <Bone className="h-2.5 w-5/6" />
    </div>
    <div className="flex border-t border-border">
      {[1, 2, 3].map((i) => (
        <Bone key={i} className="flex-1 h-10 rounded-none" />
      ))}
    </div>
  </div>
);

export const TimelineSkeleton = () => (
  <div className="px-4 py-6 space-y-6">
    <Bone className="h-6 w-48" />
    {[1, 2, 3].map((i) => (
      <div key={i} className="pl-10 space-y-3">
        <Bone className="h-4 w-24" />
        <Bone className="h-3 w-20" />
        <TourCardSkeleton />
      </div>
    ))}
  </div>
);

export const NotificationSkeleton = () => (
  <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
    {[1, 2, 3, 4].map((i) => (
      <div key={i} className="bg-card rounded-xl p-4 shadow-card flex gap-3">
        <Bone className="h-5 w-5 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Bone className="h-3.5 w-2/3" />
          <Bone className="h-2.5 w-full" />
        </div>
      </div>
    ))}
  </div>
);

export const SettingsSkeleton = () => (
  <div className="space-y-2 md:max-w-md">
    <Bone className="h-3 w-24 mt-4" />
    {[1, 2].map((i) => (
      <Bone key={i} className="h-14 w-full rounded-xl" />
    ))}
    <Bone className="h-3 w-16 mt-4" />
    {[1, 2].map((i) => (
      <Bone key={i} className="h-14 w-full rounded-xl" />
    ))}
  </div>
);

export const ReservationListSkeleton = () => (
  <div className="space-y-3 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
    {[1, 2].map((i) => (
      <div key={i} className="bg-card rounded-xl p-4 shadow-card flex items-center gap-3">
        <Bone className="h-10 w-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Bone className="h-3.5 w-1/2" />
          <Bone className="h-2.5 w-1/3" />
        </div>
      </div>
    ))}
  </div>
);
