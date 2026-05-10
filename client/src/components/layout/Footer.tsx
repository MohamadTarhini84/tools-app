import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col items-center gap-6">
        <span className="text-white font-semibold text-xl tracking-tight">
          Tools
        </span>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} TARCOMS · All rights reserved
        </p>
        <div className="flex items-center gap-6 text-sm text-slate-500">
          <Link to="/about" className="hover:text-white transition-colors">
            About
          </Link>
          <Link to="/pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link to="/contact" className="hover:text-white transition-colors">
            Contact
          </Link>
          <a href="#" className="hover:text-white transition-colors">
            Terms
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Privacy
          </a>
        </div>
      </div>
    </footer>
  );
}
