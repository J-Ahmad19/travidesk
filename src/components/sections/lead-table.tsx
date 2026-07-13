const leads = [
  { name: "Ananya Iyer", stage: "New", stageColor: "#296fda", followUp: "—" },
  {
    name: "Sanjay Mehta",
    stage: "Proposal Sent",
    stageColor: "#ff6a2a",
    followUp: "—",
  },
  {
    name: "Suresh Kumar",
    stage: "Under Discussion",
    stageColor: "#8a5900",
    followUp: "10 Jul",
  },
];

export function LeadTable() {
  return (
    <div className="overflow-hidden rounded-[8px] border border-[#201a131a] bg-white">
      <table className="w-full text-left text-[13px]">
        <thead>
          <tr className="border-b border-[#201a131a]">
            <th className="px-4 py-[10px] font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Customer
            </th>
            <th className="px-4 py-[10px] font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Stage
            </th>
            <th className="px-4 py-[10px] font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Follow-up
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr
              key={lead.name}
              className="border-b border-[#201a130d] last:border-0"
            >
              <td className="px-4 py-[10px] font-medium text-[#201a13]">
                {lead.name}
              </td>
              <td className="px-4 py-[10px]">
                <span
                  className="font-mono text-[10px] font-semibold"
                  style={{ color: lead.stageColor }}
                >
                  {lead.stage}
                </span>
              </td>
              <td className="px-4 py-[10px] text-[12px] text-[#201a13]/50">
                {lead.followUp}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
