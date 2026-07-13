export function Hero() {
  return (
    <section className="bg-[#fbf6ee] pt-[calc(88px-1px)] pb-3 md:pt-[104px] md:pb-2">
      <div className="container">
        <span className="mb-3 inline-block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
          — For Indian Travel Agencies
        </span>
        <h1 className="mt-0 text-[42px] font-bold leading-[1.05] tracking-tight text-[#201a13]">
          Manage every
          <br />
          lead, booking and
          <br />
          payment in one
          <br />
          place.
        </h1>
        <p className="mt-[19px] max-w-[420px] text-[12.4px] leading-[1.5] text-[#201a13]/60">
          No more lost quotes in WhatsApp chats. No more spreadsheets that
          don&apos;t match what the customer paid. One place for each trip, from
          start to finish.
        </p>
        <div className="mt-[27px] flex flex-wrap items-center gap-x-3 gap-y-3">
          <span className="inline-flex h-[36px] items-center justify-center rounded-[8px] bg-[#201a13] px-[14px] text-xs font-medium text-white">
            Start Free Trial
          </span>
          <span className="relative inline-block text-xs font-medium text-[#201a13]">
            Book a demo &rarr;
            <span className="absolute bottom-[-1px] left-0 h-px w-full bg-[#201a13]/20" />
          </span>
        </div>
        <p className="mt-[15px] text-[11px] text-[#201a13]/50">
          14-day free trial &middot; No card needed &middot; Works on your phone
          too
        </p>
      </div>
    </section>
  );
}
