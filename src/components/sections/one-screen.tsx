export function OneScreen() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-[70px]">
        <div className="container">
          <span className="mb-2 inline-block font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff6a2a] uppercase">
            — The Core of Travidesk
          </span>
          <h2 className="mt-0 text-[25.5px] font-bold leading-[1.15] tracking-tight text-[#201a13]">
            One screen holds the whole trip —<br />
            quote, itinerary and payments
            <br />
            together.
          </h2>

          <div className="mt-[26px] rounded-[8px] border border-[#201a131a] bg-white px-[18px] py-[18px]">
            <div className="aspect-[930/526] w-full rounded-[8px] bg-[#fbf6ee] flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 size-[52px] rounded-[10px] bg-[#ff6a2a]/10 flex items-center justify-center">
                  <svg
                    className="size-[26px] text-[#ff6a2a]"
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
                  Trip overview dashboard
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
