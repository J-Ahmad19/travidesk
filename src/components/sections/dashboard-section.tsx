export function DashboardSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-[70px]">
        <div className="container">
          <div className="ml-auto max-w-[460px]">
            <span className="mb-2 block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase text-right">
              — Always Up To Date
            </span>
            <h2 className="text-[19.5px] font-bold leading-[1.2] tracking-tight text-[#201a13] text-right">
              One dashboard that shows
              <br />
              what&apos;s happening today.
            </h2>
          </div>

          <div className="mt-[22px] grid gap-[14px] sm:grid-cols-3">
            <div className="rounded-[8px] border border-[#201a131a] bg-white px-[18px] py-[16px]">
              <p className="font-mono text-[16px] font-bold text-[#201a13]">
                ₹27.8L
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#201a13]/60">
                collected this month — matched with every vendor payment,
                automatically.
              </p>
            </div>
            <div className="rounded-[8px] border border-[#201a131a] bg-white px-[18px] py-[16px]">
              <p className="font-mono text-[16px] font-bold text-[#201a13]">
                24%
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#201a13]/60">
                of leads become paying customers once you stop missing
                follow-ups.
              </p>
            </div>
            <div className="rounded-[8px] border border-[#201a131a] bg-white px-[18px] py-[16px]">
              <p className="font-mono text-[16px] font-bold text-[#201a13]">
                12
              </p>
              <p className="mt-1 text-[12px] leading-[1.5] text-[#201a13]/60">
                confirmed trips in progress right now, each with live payment
                status.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
