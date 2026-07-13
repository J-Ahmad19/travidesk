export function CTASection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-[70px]">
        <div className="container">
          <h2 className="max-w-[520px] text-[28px] font-bold leading-[1.1] tracking-tight text-[#201a13]">
            Your next booking shouldn&apos;t get
            <br />
            lost in a WhatsApp chat.
          </h2>
          <p className="mt-[18px] max-w-[400px] text-[14px] leading-[1.5] text-[#201a13]/60">
            Set up Travidesk in under an hour and see your first proposal go out
            today.
          </p>
          <div className="mt-[22px] flex flex-wrap items-center gap-x-3 gap-y-3">
            <span className="inline-flex h-[36px] items-center justify-center rounded-[8px] bg-[#201a13] px-[14px] text-xs font-medium text-white">
              Start Free Trial
            </span>
            <span className="relative inline-block text-xs font-medium text-[#201a13]">
              Book a demo &rarr;
              <span className="absolute bottom-[-1px] left-0 h-px w-full bg-[#201a13]/20" />
            </span>
          </div>
          <div className="mt-[18px] flex items-center gap-4 text-[11px] text-[#201a13]/50">
            <span>No credit card</span>
            <span className="h-1 w-1 rounded-full bg-[#201a13]/30" />
            <span>Cancel anytime</span>
            <span className="h-1 w-1 rounded-full bg-[#201a13]/30" />
            <span>Free setup help</span>
          </div>
        </div>
      </section>
    </>
  );
}
