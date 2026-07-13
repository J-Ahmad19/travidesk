export function TrustSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#fbf6ee] py-16">
        <div className="container">
          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[15px] font-semibold text-[#201a13]">
                Built with real agencies
              </h3>
              <p className="mt-1 text-[13px] text-[#201a13]/60">
                Built by watching how Indian travel agencies really work every
                day.
              </p>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-[#201a13]">
                GST &amp; HSN ready
              </h3>
              <p className="mt-1 text-[13px] text-[#201a13]/60">
                Invoices already include the correct HSN code for tour
                operators. No extra setup needed.
              </p>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-[#201a13]">
                Your data, always yours
              </h3>
              <p className="mt-1 text-[13px] text-[#201a13]/60">
                Export everything, anytime. Your records are always yours — no
                waiting on support.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
