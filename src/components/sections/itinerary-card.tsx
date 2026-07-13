export function ItineraryCard() {
  return (
    <div className="rounded-[8px] border border-[#201a131a] bg-white px-[17px] py-[14px]">
      <div className="flex items-start justify-between">
        <h4 className="text-[14px] font-semibold text-[#201a13]">
          Kashmir Great Lakes Trek
        </h4>
        <span className="font-mono text-[16px] font-bold text-[#201a13] shrink-0 ml-5 leading-none mt-0.5">
          ₹98,000
        </span>
      </div>
      <div className="mt-[14px] space-y-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-[12px]" style={{ color: "#296fda" }}>
            Transport
          </span>
          <span className="font-mono text-[12px] font-semibold text-[#201a13]">
            ₹55,000
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[12px]" style={{ color: "#e7853a" }}>
            Hotels
          </span>
          <span className="font-mono text-[12px] font-semibold text-[#201a13]">
            ₹17,000
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[12px]" style={{ color: "#1f9d75" }}>
            Activities
          </span>
          <span className="font-mono text-[12px] font-semibold text-[#201a13]">
            ₹21,000
          </span>
        </div>
      </div>
    </div>
  );
}
