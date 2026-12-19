
import {
  Camera,
  BrainCircuit,
  Headphones,
  Heart,
  History,
  MessageCircle,
  Sparkles
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Emotion Recognition",
    description:
      "Analyze facial expressions directly in your browser and estimate your current emotional state.",
    icon: Camera,
    tag: "AI POWERED",
  },
  {
    number: "02",
    title: "Personalized Discovery",
    description:
      "Combine your estimated expression with your favorite genres, artists and listening preferences.",
    icon: BrainCircuit,
    tag: "MADE FOR YOU",
  },
  {
    number: "03",
    title: "Your Music Collection",
    description:
      "Save the songs you love and build a personal collection you can revisit anytime.",
    icon: Heart,
    tag: "YOUR FAVORITES",
  },
  {
    number: "04",
    title: "Listening History",
    description:
      "Revisit recently played tracks and explore your past music discoveries.",
    icon: History,
    tag: "YOUR JOURNEY",
  },
  {
    number: "05",
    title: "Music Playback",
    description:
      "Enjoy your recommended tracks with an integrated listening experience and playback controls.",
    icon: Headphones,
    tag: "LISTEN YOUR WAY",
  },
  {
    number: "06",
    title: "Your Feedback Matters",
    description:
      "Rate recommendations and share your preferences to help shape better future suggestions.",
    icon: MessageCircle,
    tag: "YOUR VOICE",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="max-w-7xl mx-auto px-6 md:px-10 py-24 md:py-32"
    >

      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">

        <div>
          <p className="text-blue text-xs tracking-[0.25em] font-semibold mb-5">
            BUILT AROUND YOU
          </p>

          <h2 className="font-heading text-4xl md:text-6xl font-bold">
            More than just
            <span className="block font-display italic font-normal mt-1">
              another playlist.
            </span>
          </h2>
        </div>

        <p className="text-beige/50 max-w-md text-sm md:text-base leading-relaxed">
          From understanding your expressions to discovering
          your next favorite song, every feature is designed
          around a more personal music experience.
        </p>

      </div>


      {/* Features Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

        {features.map((feature) => {

          const Icon = feature.icon;

          return (
            <div
              key={feature.number}
              className="group moodify-glass moodify-card rounded-2xl p-7"
            >

              {/* Card Header */}
              <div className="flex justify-between items-center">

                <span className="text-blue text-xs font-heading">
                  / {feature.number}
                </span>

                <Sparkles
                  size={16}
                  className="text-beige/30 group-hover:text-blue transition"
                />

              </div>


              {/* Icon */}
              <div className="w-14 h-14 mt-9 mb-7 rounded-xl bg-beige/10 flex items-center justify-center group-hover:bg-blue/10 transition">

                <Icon
                  size={25}
                  strokeWidth={1.5}
                  className="text-beige group-hover:text-blue transition"
                />

              </div>


              {/* Content */}
              <p className="text-[10px] tracking-[0.2em] text-beige/40 mb-3">
                {feature.tag}
              </p>

              <h3 className="font-heading text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="text-beige/50 text-sm leading-relaxed mt-4">
                {feature.description}
              </p>

              {/* Bottom Accent */}
              <div className="mt-8 h-px w-full bg-blue/15 group-hover:bg-blue/50 transition" />

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Features;
