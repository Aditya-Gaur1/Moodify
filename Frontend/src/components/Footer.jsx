
import { ArrowUpRight, Music2 } from "lucide-react";

import {
  FaInstagram,
  FaGithub
} from "react-icons/fa6";

function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-blue/20 mt-12"
    >

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-8">

        <div className="grid md:grid-cols-3 gap-12 pb-14">

          {/* Brand */}
          <div>

            <a href="#" className="font-heading text-3xl font-bold">
              moodify<span className="text-blue">.</span>
            </a>

            <p className="text-beige/50 text-sm leading-relaxed max-w-xs mt-5">
              Music that connects with your expressions,
              preferences and moments.
            </p>

            {/* Social Icons */}
            <div className="flex gap-5 mt-7">

              <a
                href="#"
                aria-label="Instagram"
                className="text-beige/50 hover:text-blue hover:scale-110 transition-all duration-300"
              >
                <FaInstagram size={21} />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="text-beige/50 hover:text-blue hover:scale-110 transition-all duration-300"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="#"
                aria-label="Music"
                className="text-beige/50 hover:text-blue hover:scale-110 transition-all duration-300"
              >
                <Music2 size={21} />
              </a>

            </div>

          </div>


          {/* Explore */}
          <div>

            <h3 className="font-heading font-semibold mb-6">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-sm text-beige/50">

              <a
                href="#how-it-works"
                className="hover:text-beige transition"
              >
                How it works
              </a>

              <a
                href="#features"
                className="hover:text-beige transition"
              >
                Features
              </a>

              <a
                href="#about"
                className="hover:text-beige transition"
              >
                About Moodify
              </a>

            </div>

          </div>


          {/* Account */}
          <div>

            <h3 className="font-heading font-semibold mb-6">
              Your account
            </h3>

            <div className="flex flex-col gap-4 text-sm text-beige/50">

              <a
                href="/signup"
                className="hover:text-beige transition"
              >
                Create account
              </a>

              <a
                href="/login"
                className="hover:text-beige transition"
              >
                Sign in
              </a>

            </div>

          </div>

        </div>


        {/* Bottom Footer */}
        <div className="border-t border-blue/15 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-beige/40">
            © {new Date().getFullYear()} Moodify. All rights reserved.
          </p>

          <p className="font-display italic text-xl text-beige/70">
            Face. Expression. Music.
          </p>

          <a
            href="#"
            className="text-xs text-beige/50 hover:text-blue flex items-center gap-2 transition"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
