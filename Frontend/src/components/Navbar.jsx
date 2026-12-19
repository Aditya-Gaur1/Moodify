
import { ArrowUpRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full border-b border-blue/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="text-3xl font-heading font-bold tracking-tight">
          moodify<span className="text-blue">.</span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-10 text-sm text-beige/70">
          <a href="#how-it-works" className="hover:text-beige transition">
            How it works
          </a>

          <a href="#features" className="hover:text-beige transition">
            Features
          </a>

          <a href="#about" className="hover:text-beige transition">
            About
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">

          <a
            href="/login"
            className="hidden sm:block text-sm text-beige/80 hover:text-beige transition"
          >
            Log in
          </a>

          <a
            href="/signup"
            className="bg-beige text-charcoal px-5 py-2.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-beige/90 transition"
          >
            Get started
            <ArrowUpRight size={16} />
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;
