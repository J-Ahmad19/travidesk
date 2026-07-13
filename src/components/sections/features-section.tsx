import { ItineraryCard } from "@/components/sections/itinerary-card";
import { LeadTable } from "@/components/sections/lead-table";
import { PaymentsCard } from "@/components/sections/payments-card";
import { ProposalCard } from "@/components/sections/proposal-card";
import { VendorCard } from "@/components/sections/vendor-card";

const features = [
  {
    number: "01 — LEADS",
    title: "Never miss a new lead.",
    description: [
      "A WhatsApp message, an Instagram DM, a phone call — every inquiry becomes a lead. Nothing stays stuck in someone's personal phone.",
    ],
    card: <LeadTable />,
    reversed: false,
  },
  {
    number: "02 — ITINERARY",
    title: "Build a trip plan in minutes, not hours.",
    description: [
      "Pick a template or start from scratch. Every item gets its price from your vendor rates — no retyping, no guessing.",
    ],
    card: <ItineraryCard />,
    reversed: true,
  },
  {
    number: "03 — VENDOR PRICING",
    title: "Vendor prices are added automatically.",
    description: [
      "Add each hotel, cab and guide once, with your markup. Every future quote uses the right price automatically.",
    ],
    card: <VendorCard />,
    reversed: false,
  },
  {
    number: "04 — PROPOSAL",
    title: "Know the moment your customer says yes.",
    description: [
      "Send one link. See when your customer opens it and how many times. Get notified the moment they approve it.",
    ],
    card: <ProposalCard />,
    reversed: true,
  },
  {
    number: "05 — PAYMENTS & PROFIT",
    title: "See your profit on every booking.",
    description: [
      "Customer payments and vendor payments are tracked side by side. See your profit on every booking at a glance.",
    ],
    card: <PaymentsCard />,
    reversed: false,
  },
];

export function FeaturesSection() {
  return (
    <>
      {features.map((f) => (
        <div key={f.number}>
          <div className="section-divider" />
          <section className="bg-[#fbf6ee] py-[70px]">
            <div className="container">
              <div
                className={`grid items-start gap-12 ${
                  f.reversed
                    ? "md:grid-cols-[1fr_1.1fr]"
                    : "md:grid-cols-[1.1fr_1fr]"
                }`}
              >
                <div className={f.reversed ? "md:order-2" : ""}>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#201a13] uppercase">
                    {f.number}
                  </span>
                  <h2 className="mt-2 text-[22px] font-bold leading-tight tracking-tight text-[#201a13]">
                    {f.title}
                  </h2>
                  <div className="mt-3 space-y-1">
                    {f.description.map((line) => (
                      <p
                        key={line}
                        className="text-[12px] leading-relaxed text-[#201a13]/60"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
                <div className={f.reversed ? "md:order-1" : ""}>{f.card}</div>
              </div>
            </div>
          </section>
        </div>
      ))}
    </>
  );
}
