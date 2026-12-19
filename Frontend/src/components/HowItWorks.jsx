
import {
  Camera,
  BrainCircuit,
  Music2,
  ArrowRight
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Face Detection",
    subtitle: "The starting point",
    description:
      "Activate your camera and let our browser-based vision system detect your facial expressions.",
    icon: Camera,
    label: "CAPTURE"
  },
  {
    number: "02",
    title: "Emotion Analysis",
    subtitle: "Understanding the expression",
    description:
      "AI analyzes facial expressions and estimates your current emotional state with confidence scores.",
    icon: BrainCircuit,
    label: "ANALYZE"
  },
  {
    number: "03",
    title: "Music Discovery",
    subtitle: "Your personal soundtrack",
    description:
      "Your estimated expression meets your music preferences to create personalized recommendations.",
    icon: Music2,
    label: "DISCOVER"
  }
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32"
    >

      {/* Section Heading */}
      <div className="max-w-2xl mb-16">

        <p className="text-blue uppercase tracking-[0.25em] text-xs font-semibold mb-5">
          THE EXPERIENCE
        </p>

        <h2 className="font-heading text-4xl md:text-6xl font-bold leading-tight">
          A little more personal.
          <span className="block font-display italic font-normal mt-1">
            A lot more musical.
          </span>
        </h2>

        <p className="text-beige/50 mt-6 leading-relaxed">
          Three simple steps bring facial-expression
          analysis and personalized music discovery
          together in one experience.
        </p>

      </div>


      {/* Process Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        {steps.map((step, index) => {

          const Icon = step.icon;

          return (
            <div
              key={step.number}
              className="group relative moodify-glass moodify-card rounded-2xl p-7 md:p-8"
            >

              {/* Card Top */}
              <div className="flex justify-between items-center">

                <span className="font-heading text-sm text-blue">
                  / {step.number}
                </span>

                <span className="text-[10px] tracking-[0.2em] text-beige/40">
                  {step.label}
                </span>

              </div>


              {/* Icon */}
              <div className="mt-12 mb-8 w-16 h-16 rounded-2xl bg-beige/10 flex items-center justify-center group-hover:bg-blue/10 transition">

                <Icon
                  size={30}
                  strokeWidth={1.5}
                  className="text-beige group-hover:text-blue transition"
                />

              </div>


              {/* Card Content */}
              <p className="text-xs text-beige/40 mb-2">
                {step.subtitle}
              </p>

              <h3 className="font-heading text-2xl font-semibold">
                {step.title}
              </h3>

              <p className="text-sm text-beige/50 leading-relaxed mt-4 min-h-20">
                {step.description}
              </p>


              {/* Bottom */}
              <div className="border-t border-blue/15 mt-8 pt-5 flex items-center justify-between">

                <span className="text-xs text-beige/40">
                  STEP {step.number}
                </span>

                <ArrowRight
                  size={18}
                  className="text-blue group-hover:translate-x-1 transition-transform"
                />

              </div>

            </div>
          );
        })}

      </div>


      {/* Bottom Statement */}
      <div className="mt-12 border border-blue/25 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-5">

        <div>
          <p className="text-xs tracking-[0.2em] text-blue mb-3">
            THE CORE IDEA
          </p>

          <h3 className="font-display italic text-3xl md:text-4xl">
            Face. Expression. Music.
          </h3>
        </div>

        <p className="text-sm text-beige/50 max-w-md leading-relaxed">
          Your music experience starts with an expression,
          gets personalized through your preferences,
          and ends with a soundtrack made for the moment.
        </p>

      </div>

    </section>
  );
}

export default HowItWorks;
