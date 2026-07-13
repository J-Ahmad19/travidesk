const badges = [
  { label: "LEAD", highlight: true },
  { label: "BOOKING", highlight: false },
  { label: "ITINERARY", highlight: true },
  { label: "VENDOR PRICING", highlight: false },
  { label: "PROPOSAL", highlight: true },
  { label: "PAYMENT", highlight: false },
  { label: "PROFIT", highlight: true },
];

export function FeatureBadges() {
  return (
    <div className="bg-[#1a120d]">
      <div className="container flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-[9px]">
        {badges.map((badge) => (
          <span
            key={badge.label}
            className={`font-mono text-[11px] font-semibold tracking-[0.08em] ${
              badge.highlight ? "text-[#ff8a4d]" : "text-white/70"
            }`}
          >
            {badge.highlight ? badge.label : `/ ${badge.label}`}
          </span>
        ))}
      </div>
    </div>
  );
}
