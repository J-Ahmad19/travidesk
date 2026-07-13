export function PaymentsBreakdown() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-20">
        <div className="container">
          <div className="mb-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
              — Money, Made Clear
            </span>
          </div>
          <h2 className="text-[25.5px] font-bold leading-tight tracking-tight text-[#201a13]">
            Customer payments and vendor
            <br />
            payments, side by side. We work
            <br />
            out your profit for you.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-[8px] border border-[#201a131a] bg-white p-5">
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#201a13]/50">
                Customer Payments
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#201a13]/70">
                    Advance (50%) — UPI
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#1f9d75]">
                    ₹49,000
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#201a13]/70">
                    Balance due — 12 Aug
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#1f9d75]">
                    ₹49,000
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#201a131a] bg-white p-5">
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#201a13]/50">
                Vendor Payments
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#201a13]/70">
                    The Grand Dragon Ladakh
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#e7853a]">
                    ₹22,000
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#201a13]/70">
                    Kashmir Cabs Co-op
                  </span>
                  <span className="font-mono text-[12px] font-semibold text-[#e7853a]">
                    ₹12,000
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[8px] bg-[#201a13] p-5 text-white">
              <p className="font-mono text-[10px] text-white/60 uppercase tracking-wider">
                Your Profit
              </p>
              <p className="mt-2 font-mono text-[32px] font-bold text-white">
                ₹27,000
              </p>
              <p className="mt-1 font-mono text-[11px] text-white/60">
                27.5% profit on this trip
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
