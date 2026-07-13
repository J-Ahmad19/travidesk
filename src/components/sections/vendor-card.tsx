const vendors = [
  { room: "Deluxe Room", rate: "₹7,000", markup: "15%" },
  { room: "Suite", rate: "₹12,000", markup: "15%" },
];

export function VendorCard() {
  return (
    <div className="rounded-[8px] border border-[#201a131a] bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h4 className="text-[14px] font-semibold text-[#201a13]">
          The Grand Dragon Ladakh
        </h4>
        <p className="text-[11px] text-[#201a13]/50">Hotel · Leh</p>
      </div>
      <table className="w-full text-left text-[12px]">
        <thead>
          <tr className="border-b border-[#201a131a]">
            <th className="pb-2 font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Category
            </th>
            <th className="pb-2 font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Rate
            </th>
            <th className="pb-2 font-mono text-[10px] font-semibold text-[#201a13]/50 uppercase tracking-wider">
              Markup
            </th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((v) => (
            <tr key={v.room}>
              <td className="py-2 text-[12px] text-[#201a13]">{v.room}</td>
              <td className="py-2 font-mono text-[12px] font-semibold text-[#201a13]">
                {v.rate}
              </td>
              <td className="py-2 text-[12px] text-[#201a13]/70">{v.markup}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
