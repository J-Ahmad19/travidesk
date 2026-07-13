export function PaymentsCard() {
  return (
    <div className="rounded-[8px] bg-[#201a13] p-6 text-white">
      <div className="flex gap-8">
        <div>
          <p className="font-mono text-[10px] text-white/60 uppercase tracking-wider">
            Customer Paid
          </p>
          <p className="mt-1 font-mono text-[16px] font-bold text-[#1f9d75]">
            ₹49,000
          </p>
        </div>
        <div>
          <p className="font-mono text-[10px] text-white/60 uppercase tracking-wider">
            Vendor Paid
          </p>
          <p className="mt-1 font-mono text-[16px] font-bold text-[#e7853a]">
            ₹22,000
          </p>
        </div>
      </div>
      <hr className="my-4 border-white/10" />
      <div>
        <p className="font-mono text-[10px] text-white/60 uppercase tracking-wider">
          Your Profit On This Trip
        </p>
        <p className="mt-1 font-mono text-[28px] font-bold text-white">
          ₹27,000
        </p>
      </div>
    </div>
  );
}
