const itinerary = [
  "Arrive Srinagar",
  "Srinagar Sightseeing",
  "Gulmarg Gondola",
];

export function MockupSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#faf5ec] py-[70px]">
        <div className="container">
          <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
            — The Moment That Matters Most
          </span>
          <h2 className="text-[25.5px] font-bold leading-[1.15] tracking-tight text-[#201a13]">
            What you send, and what your
            <br />
            customer sees.
          </h2>

          <div className="mt-9 grid gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 text-[10px] font-semibold text-[#201a13]/60 uppercase tracking-[0.08em]">
                Your Desktop — Sending the Proposal
              </p>
              <div className="aspect-[4/3] rounded-[8px] border border-[#201a131a] bg-white flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-3 size-12 rounded-[10px] bg-[#ff6a2a]/10 flex items-center justify-center">
                    <svg
                      className="size-6 text-[#ff6a2a]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25"
                      />
                    </svg>
                  </div>
                  <p className="text-[11px] text-[#201a13]/40">
                    Desktop proposal builder
                  </p>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-3 text-[10px] font-semibold text-[#201a13]/60 uppercase tracking-[0.08em]">
                Your Customer&apos;s Phone — No Login Needed
              </p>
              <div className="mx-auto w-[230px] rounded-[40px] border-[5px] border-[#201a13]/15 bg-white p-[14px] shadow-md">
                <div className="overflow-hidden rounded-[10px] bg-[#fbf6ee]">
                  <div className="bg-[#201a13] px-[14px] py-[10px] text-white">
                    <p className="text-[13px] font-semibold">
                      Kashmir Great Lakes Trek
                    </p>
                  </div>
                  <div className="px-[14px] py-[12px]">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#201a13]/50">
                      Your Itinerary
                    </p>
                    <div className="mt-[6px] space-y-[5px]">
                      {itinerary.map((item, i) => (
                        <div key={item} className="flex items-center gap-[7px]">
                          <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#ff6a2a]/15 text-[9px] font-semibold text-[#ff6a2a]">
                            {i + 1}
                          </span>
                          <span className="text-[11px] text-[#201a13]/70">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                    <hr className="my-[10px] border-[#201a131a]" />
                    <p className="font-mono text-[16px] font-bold text-[#ff6a2a]">
                      ₹98,000
                    </p>
                    <p className="text-[10px] text-[#201a13]/50">
                      for 2 travellers, all inclusive
                    </p>
                    <div className="mt-[10px]">
                      <span className="inline-flex h-[28px] items-center justify-center rounded-[6px] bg-[#201a13] px-[10px] text-[10px] font-medium text-white">
                        Approve This Proposal
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
