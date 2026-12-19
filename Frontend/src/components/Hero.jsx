
import {
  ArrowRight,
  Camera,
  BrainCircuit,
  Music2,
  Sparkles
} from "lucide-react";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-24">

      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          <div className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue"></span>

            <p className="uppercase tracking-[0.25em] text-xs text-beige/60">
              Music meets emotion
            </p>
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.08]">

            YOUR MOOD.

            <span className="block font-display italic font-normal text-beige mt-2">
              Your soundtrack.
            </span>

            <span className="block mt-2">
              YOUR MOMENT.
            </span>

          </h1>

          <p className="text-beige/60 text-base md:text-lg leading-relaxed max-w-lg mt-8">

            Discover music that connects with your moment.
            Our AI-assisted experience analyzes facial expressions
            and combines them with your personal music preferences.

          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="/signup"
              className="bg-beige text-charcoal px-7 py-4 rounded-full font-semibold text-sm flex items-center gap-3 hover:scale-105 transition"
            >
              Discover your sound
              <ArrowRight size={18} />
            </a>

            <a
              href="#how-it-works"
              className="border border-blue/40 text-beige px-7 py-4 rounded-full text-sm hover:border-blue transition"
            >
              Explore how it works
            </a>

          </div>

          <p className="text-xs text-beige/40 mt-8">
            YOUR EXPRESSION. YOUR PREFERENCES. YOUR MUSIC.
          </p>

        </div>


        {/* RIGHT VISUAL */}
        <div className="relative">

          <div className="absolute -inset-4 border border-blue/30 rounded-[2rem]"></div>

          <div className="relative moodify-glass moodify-card rounded-3xl p-7 md:p-9">

            <div className="flex justify-between items-center mb-10">

              <div>
                <p className="text-xs text-beige/40 uppercase tracking-widest">
                  Your experience
                </p>

                <h3 className="font-heading text-xl mt-2">
                  The process
                </h3>
              </div>

              <Sparkles className="text-blue" size={25} />

            </div>


            {/* PROCESS 1 */}
            <div className="flex items-center gap-5 py-5 border-b border-blue/15">

              <div className="w-12 h-12 rounded-xl bg-beige/10 flex items-center justify-center">
                <Camera className="text-beige" size={23} />
              </div>

              <div>
                <h4 className="font-heading font-semibold">
                  Face Detection
                </h4>

                <p className="text-sm text-beige/45 mt-1">
                  Capturing facial expressions
                </p>
              </div>

              <span className="ml-auto text-xs text-blue">
                01
              </span>

            </div>


            {/* PROCESS 2 */}
            <div className="flex items-center gap-5 py-5 border-b border-blue/15">

              <div className="w-12 h-12 rounded-xl bg-beige/10 flex items-center justify-center">
                <BrainCircuit className="text-beige" size={23} />
              </div>

              <div>
                <h4 className="font-heading font-semibold">
                  Emotion Analysis
                </h4>

                <p className="text-sm text-beige/45 mt-1">
                  Estimating your expression
                </p>
              </div>

              <span className="ml-auto text-xs text-blue">
                02
              </span>

            </div>


            {/* PROCESS 3 */}
            <div className="flex items-center gap-5 py-5">

              <div className="w-12 h-12 rounded-xl bg-beige/10 flex items-center justify-center">
                <Music2 className="text-beige" size={23} />
              </div>

              <div>
                <h4 className="font-heading font-semibold">
                  Music Discovery
                </h4>

                <p className="text-sm text-beige/45 mt-1">
                  Finding your perfect soundtrack
                </p>
              </div>

              <span className="ml-auto text-xs text-blue">
                03
              </span>

            </div>


            <div className="mt-7 p-4 rounded-xl border border-blue/30">

              <p className="text-xs text-beige/50">
                THE IDEA
              </p>

              <p className="font-display italic text-2xl mt-2">
                Face → Mood → Music
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
