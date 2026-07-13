"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Do I need to move all my old data in on day one?",
    a: "No. Most agencies start fresh with new leads and bookings. You can add your old customers and vendors later, whenever you like.",
    key: "old-data",
  },
  {
    q: "Can my team keep talking to customers on WhatsApp?",
    a: "Yes — Travidesk works alongside WhatsApp. Send proposal links and payment reminders straight to a WhatsApp chat.",
    key: "whatsapp",
  },
  {
    q: "What happens after the 14-day trial?",
    a: "Choose a plan that fits your agency size. If you don't subscribe, your data is kept safely for 30 days before being deleted.",
    key: "after-trial",
  },
  {
    q: "Can I control what my agents can see and do?",
    a: "Yes. Set role-based permissions so each team member sees only what they need.",
    key: "agent-control",
  },
  {
    q: "Is my data safe if I ever want to leave?",
    a: "Absolutely. Export everything, anytime. Your records are always yours.",
    key: "data-safety",
  },
  {
    q: "Does this work for both domestic and international packages?",
    a: "Yes — Travidesk supports both domestic and international itineraries, pricing, and vendor management.",
    key: "domestic-international",
  },
  {
    q: "Can I check bookings and payments from my phone?",
    a: "Yes. Travidesk works in your phone's browser — no app download needed.",
    key: "mobile-access",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <div className="mb-2">
              <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
                — Questions Agencies Ask Us
              </span>
            </div>
            <h2 className="text-[24px] font-bold tracking-tight text-[#201a13]">
              Before you start the trial
            </h2>

            <div className="mt-10 space-y-0">
              {faqs.map((faq, i) => (
                <div key={faq.key} className="border-b border-[#201a131a] py-5">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between text-left cursor-pointer"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span className="text-[15px] font-semibold text-[#201a13] pr-4">
                      {faq.q}
                    </span>
                    <Plus
                      className={`size-4 shrink-0 text-[#ff6a2a] transition-transform duration-200 ${
                        openIndex === i ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  {openIndex === i && (
                    <div className="mt-3 text-[13px] leading-relaxed text-[#201a13]/60 pr-8">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
