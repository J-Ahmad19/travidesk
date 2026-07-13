import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "STARTER",
    price: "₹1,999",
    period: "/mo",
    users: "2 users",
    features: [
      "50 leads/mo, 20 bookings/mo, 20 vendors, basic itinerary builder, payment tracking, basic reports",
    ],
    highlighted: false,
    cta: "Select",
    ctaColor: "white",
  },
  {
    name: "GROWTH",
    price: "₹4,999",
    period: "/mo",
    users: "10 users",
    features: [
      "300 leads/mo, 100 bookings/mo, 100 vendors, advanced itinerary builder, custom quotations, advanced reports, priority support",
    ],
    highlighted: true,
    cta: "Select",
    ctaColor: "#ff8a4d",
  },
  {
    name: "CUSTOM",
    price: "Let's talk",
    period: "",
    users: "Custom users",
    features: [
      "Unlimited leads, bookings & vendors, multi-branch support, advanced workflow management, custom branding, premium support",
    ],
    highlighted: false,
    cta: "Talk to us",
    ctaColor: "white",
  },
];

export function PricingSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#1a120d] py-20 text-white">
        <div className="container">
          <div className="mb-2 text-center">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff8a4d] uppercase">
              — Pricing, Like A Rate Card
            </span>
          </div>
          <h2 className="text-center text-[24px] font-bold leading-tight tracking-tight">
            No hidden charges. Pick a plan
            <br />
            just like reading a vendor rate
            <br />
            card.
          </h2>

          <div className="mt-14 overflow-hidden rounded-[8px] border border-white/10">
            <div className="grid grid-cols-[1fr_1fr_1fr_2fr_auto] gap-x-4 border-b border-white/10 px-5 py-3 font-mono text-[10px] text-white/50 uppercase tracking-wider">
              <span>Plan</span>
              <span>Price</span>
              <span>Users</span>
              <span>Key Inclusions</span>
              <span />
            </div>
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`grid grid-cols-[1fr_1fr_1fr_2fr_auto] gap-x-4 items-center px-5 py-4 ${
                  plan.highlighted ? "bg-[#ff8a4d]/10" : ""
                } ${i < plans.length - 1 ? "border-b border-white/10" : ""}`}
              >
                <span
                  className="text-[13px] font-semibold"
                  style={{ color: plan.highlighted ? "#ff8a4d" : "white" }}
                >
                  {plan.name}
                </span>
                <span
                  className="font-mono text-[15px] font-bold"
                  style={{ color: plan.highlighted ? "#ff8a4d" : "white" }}
                >
                  {plan.price}
                  {plan.period && (
                    <span className="text-[11px] font-normal text-white/50">
                      {plan.period}
                    </span>
                  )}
                </span>
                <span className="text-[12px] text-white/70">{plan.users}</span>
                <span className="text-[12px] text-white/70 leading-relaxed">
                  {plan.features[0]}
                </span>
                <Button
                  className={`h-8 rounded-[6px] px-4 text-[11px] font-medium shadow-none ${
                    plan.highlighted
                      ? "bg-[#ff8a4d] text-white hover:bg-[#ff8a4d]/90"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {plan.cta}
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[12px] text-white/50">
            Every plan includes a 14-day free trial. Cancel anytime.
          </p>
        </div>
      </section>
    </>
  );
}
