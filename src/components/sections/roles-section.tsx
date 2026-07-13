const roles = [
  {
    title: "Owner",
    desc: "See revenue, profit and how your team is doing, all in real time.",
  },
  {
    title: "Sales Agent",
    desc: "Capture leads, build proposals and never lose a follow-up again.",
  },
  {
    title: "Operations",
    desc: "Manage vendor bookings, confirmations and trip details in one place.",
  },
  {
    title: "Accountant",
    desc: "Track every customer payment and vendor payment, down to the rupee.",
  },
];

export function RolesSection() {
  return (
    <>
      <div className="section-divider" />
      <section className="bg-[#1a120d] py-20 text-white">
        <div className="container">
          <div className="mb-2">
            <span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#ff8a4d] uppercase">
              — One System, Every Role
            </span>
          </div>
          <h2 className="text-[25.5px] font-bold leading-tight tracking-tight">
            Built for your whole team, not just
            <br />
            the owner.
          </h2>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((role) => (
              <div key={role.title}>
                <h3 className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ff8a4d] uppercase">
                  {role.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/70">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
