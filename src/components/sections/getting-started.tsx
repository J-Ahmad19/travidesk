export function GettingStarted() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#faf5ec] py-20">
        <div className="container">
          <div className="mb-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
              — Getting Started
            </span>
          </div>
          <h2 className="text-[25.5px] font-bold leading-tight tracking-tight text-[#201a13]">
            Up and running before lunch.
          </h2>

          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {[
              {
                step: "STEP 1",
                title: "Add your team and vendors",
                desc: "Bring in your agents and the hotels, cabs and guides you already work with.",
              },
              {
                step: "STEP 2",
                title: "Set your rates and roles",
                desc: "Add your markup rules once, and decide what each teammate can see and do.",
              },
              {
                step: "STEP 3",
                title: "Send your first proposal",
                desc: "Build a booking, attach an itinerary, and send the link — you're live.",
              },
            ].map((item) => (
              <div key={item.step}>
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
                  {item.step}
                </span>
                <h3 className="mt-2 text-[15px] font-semibold text-[#201a13]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#201a13]/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
