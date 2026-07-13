export function ProposalCard() {
  return (
    <div className="rounded-[8px] border border-[#201a131a] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="text-[14px] font-semibold text-[#201a13]">
            Proposal v2
          </h4>
          <div className="mt-1">
            <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#1f9d75]/10 px-2 py-[2px] font-mono text-[10px] font-semibold text-[#1f9d75]">
              APPROVED
            </span>
          </div>
          <div className="mt-3 font-mono text-[22px] font-bold text-[#201a13]">
            ₹98,000
          </div>
          <div className="mt-4 space-y-1.5 text-[11px] text-[#201a13]/50">
            <p>Sent — 3 Jul, 11:20am</p>
            <p>Viewed 4 times</p>
            <p className="text-[#1f9d75]">Approved — 4 Jul, 9:05am</p>
          </div>
        </div>
      </div>
    </div>
  );
}
