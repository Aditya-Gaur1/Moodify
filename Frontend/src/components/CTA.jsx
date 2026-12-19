
import { ArrowUpRight, Sparkles } from "lucide-react";

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">

      <div className="moodify-glass moodify-card border border-blue/30 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">

        {/* Background Accent */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-80 h-80 bg-blue/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10">

          <div className="flex justify-center mb-7">
            <div className="w-12 h-12 rounded-full bg-beige/10 flex items-center justify-center">
              <Sparkles className="text-beige" size={23} />
            </div>
          </div>

          <p className="text-blue text-xs tracking-[0.25em] font-semibold mb-6">
            YOUR NEXT MUSIC DISCOVERY
          </p>

          <h2 className="font-heading text-4xl md:text-6xl font-bold leading-tight">
            Ready to find
            <span className="block font-display italic font-normal mt-2">
              your soundtrack?
            </span>
          </h2>

          <p className="text-beige/50 max-w-xl mx-auto mt-7 leading-relaxed">
            Discover a more personal way to experience music.
            Let your expressions and preferences guide your next
            musical discovery.
          </p>

          <a
            href="/signup"
            className="inline-flex items-center gap-3 bg-beige text-charcoal px-7 py-4 rounded-full font-semibold text-sm mt-9 transition-all duration-300 hover:scale-[1.04] hover:shadow-lg"
          >
            Get started
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>

    </section>
  );
}

export default CTA;
