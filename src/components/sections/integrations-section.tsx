export function IntegrationsSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#1a120d] py-20 text-white">
        <div className="container">
          <div className="mb-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff8a4d] uppercase">
              — No Need To Switch Tools
            </span>
          </div>
          <h2 className="text-[19.5px] font-bold leading-tight tracking-tight">
            Works alongside what
            <br />
            you already use.
          </h2>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="mb-3 inline-flex size-10 items-center justify-center rounded-[8px] bg-white/10 text-[16px]">
                ✆
              </span>
              <h3 className="mt-1 text-[14px] font-semibold text-white">
                WhatsApp
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                Send proposal links and payment reminders straight to a WhatsApp
                chat.
              </p>
            </div>
            <div>
              <span className="mb-3 inline-flex size-10 items-center justify-center rounded-[8px] bg-white/10 text-[16px]">
                ₹
              </span>
              <h3 className="mt-1 text-[14px] font-semibold text-white">
                UPI &amp; payment links
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                Share a payment link and see the customer&apos;s payment update
                automatically.
              </p>
            </div>
            <div>
              <span className="mb-3 inline-flex size-10 items-center justify-center rounded-[8px] bg-white/10 text-[16px]">
                📊
              </span>
              <h3 className="mt-1 text-[14px] font-semibold text-white">
                Excel export
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                Export leads, bookings and payments to Excel anytime you need
                to.
              </p>
            </div>
            <div>
              <span className="mb-3 inline-flex size-10 items-center justify-center rounded-[8px] bg-white/10 text-[16px]">
                🧾
              </span>
              <h3 className="mt-1 text-[14px] font-semibold text-white">
                GST invoicing
              </h3>
              <p className="mt-1 text-[12px] leading-relaxed text-white/60">
                Invoices come with the correct HSN code for tour operators,
                ready to send.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
