const features = [
  "See your follow-ups due today",
  "Check who still owes you, from anywhere",
  "Look up your next trip in seconds",
];

export function MobileSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-[70px]">
        <div className="container">
          <div className="grid items-start gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
                — On The Go
              </span>
              <h2 className="text-[25.5px] font-bold leading-[1.15] tracking-tight text-[#201a13]">
                Check on your agency from
                <br />
                your phone.
              </h2>
              <p className="mt-3 max-w-[430px] text-[12px] leading-[1.6] text-[#201a13]/60">
                Travidesk works right in your phone&apos;s browser — no app to
                install. See today&apos;s follow-ups, your next trip and who
                still owes you, whenever you&apos;re away from your desk.
              </p>

              <div className="mt-[26px] space-y-[10px]">
                {features.map((f) => (
                  <div
                    key={f}
                    className="rounded-[8px] border border-[#201a131a] bg-white px-[13px] py-[10px]"
                  >
                    <span className="text-[12px] font-medium text-[#201a13]">
                      {f}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:block shrink-0">
              <div className="w-[260px] rounded-[32px] border-[5px] border-[#201a13]/15 bg-white p-[12px] shadow-md">
                <div className="aspect-[9/19] w-full rounded-[8px] bg-gradient-to-b from-[#201a13] to-[#201a13]/80 flex items-center justify-center">
                  <p className="text-[10px] text-white/60">Phone dashboard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
