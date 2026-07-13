export function Footer() {
  return (
    <footer className="border-t border-[#201a131a] bg-[#fbf6ee] py-8">
      <div className="container">
        <div className="flex flex-col items-center justify-between gap-4 text-[12px] text-[#201a13]/50 sm:flex-row">
          <p>&copy; 2026 Travidesk</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              className="hover:text-[#201a13]/80 cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              className="hover:text-[#201a13]/80 cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              className="hover:text-[#201a13]/80 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
