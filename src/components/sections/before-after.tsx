const before = [
  {
    title: "WhatsApp",
    desc: "Quotes and confirmations get lost in old chats.",
  },
  {
    title: "Excel",
    desc: "A payment sheet that never matches what you actually collected.",
  },
  {
    title: "PDF quotes",
    desc: "Every quote made from scratch. You never know if the customer opened it.",
  },
  {
    title: "Paper notebook",
    desc: "Vendor payments written by hand — easy to lose, easy to forget.",
  },
];

const after = [
  "Quote sent, viewed and approved — all tracked for you",
  "Trip plan priced using your saved vendor rates",
  "Customer payments and vendor payments tracked side by side",
  "See your profit on this trip as soon as it's paid",
];

export function BeforeAfter() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-20">
        <div className="container">
          <div className="mb-2 text-center">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
              — What Changes
            </span>
          </div>
          <h2 className="text-center text-[25.5px] font-bold leading-tight tracking-tight text-[#201a13]">
            Four separate tools become one
            <br />
            simple booking.
          </h2>

          <div className="mt-14 grid items-center gap-10 md:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-8">
              <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#201a13]/50 uppercase">
                Before
              </span>
              {before.map((item) => (
                <div key={item.title}>
                  <h4 className="text-[13px] font-semibold text-[#201a13]">
                    {item.title}
                  </h4>
                  <p className="mt-0.5 text-[12px] text-[#201a13]/60">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <span className="text-[22px] font-medium text-[#201a13]">
                &rarr;
              </span>
            </div>

            <div className="rounded-[12px] bg-[#201a13] p-7 text-white">
              <span className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#ff6a2a] uppercase">
                After — One Booking
              </span>
              <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-white/60">
                VS
                <span className="text-[13px] font-semibold text-white">
                  Vikram Singh &middot; Kashmir Trek
                </span>
              </div>
              <div className="mt-5 space-y-3.5">
                {after.map((item) => (
                  <p
                    key={item}
                    className="text-[12px] leading-relaxed text-white/80"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
