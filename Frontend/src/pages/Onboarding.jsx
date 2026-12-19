
import { useState } from "react";
import { Link } from "react-router";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Music2,
  Globe2,
  Headphones,
  Mic2,
  Heart,
  Sparkles,
  Smile,
  CloudRain,
  Zap,
  Disc3,
} from "lucide-react";


const steps = [
  {
    title: "Your music taste.",
    subtitle: "Let's start with the sounds you love.",
  },
  {
    title: "Your listening habits.",
    subtitle: "When and how do you enjoy music?",
  },
  {
    title: "Your favorite artists.",
    subtitle: "Tell us who you love listening to.",
  },
  {
    title: "Music meets mood.",
    subtitle: "What kind of music do you prefer in different moods?",
  },
  {
    title: "Make it yours.",
    subtitle: "A few final details to personalize your experience.",
  },
];


const genres = [
  "Bollywood",
  "Pop",
  "Hip-Hop",
  "Rock",
  "Classical",
  "EDM",
  "Lo-fi",
  "Jazz",
  "Punjabi",
  "Indie",
  "R&B",
  "Devotional",
];

const languages = [
  "Hindi",
  "English",
  "Punjabi",
  "Spanish",
  "Korean",
  "Tamil",
  "Telugu",
  "Instrumental",
];

const listeningContexts = [
  "Studying",
  "Working",
  "Travelling",
  "Working out",
  "Relaxing",
  "Before sleeping",
  "Parties",
  "Anytime",
];

const musicStyles = [
  "Calm and soothing",
  "Energetic and upbeat",
  "Romantic and emotional",
  "Motivational",
  "A mixture of everything",
];

const discoveryOptions = [
  "Mostly familiar songs",
  "Mostly new discoveries",
  "A balanced mixture",
];

const sadOptions = [
  "Music that matches my mood",
  "Music that lifts my mood",
  "A mixture of both",
];

const stressOptions = [
  "Calm and relaxing music",
  "Energetic music",
  "Music that matches my mood",
  "Let Moodify decide",
];

const balanceOptions = [
  "Adapt to my detected expression",
  "Always include my favorite genres",
  "Balance both approaches",
];

const playlistStyles = [
  "Short and relevant playlists",
  "Long playlists with variety",
  "Popular hits and hidden gems",
];


const initialAnswers = {
  genres: [],
  languages: [],
  listeningContexts: [],
  musicStyle: "",
  favoriteArtists: "",
  discoveryPreference: "",
  sadPreference: "",
  stressedPreference: "",
  recommendationBalance: "",
  dislikedGenres: [],
  playlistStyle: "",
};


// Reusable selection cards
function ChoiceGrid({ options, value, onChange, multiple = false }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">

      {options.map((option) => {

        const selected = multiple
          ? value.includes(option)
          : value === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={selected}
            onClick={() => {
              if (multiple) {
                onChange(
                  selected
                    ? value.filter((item) => item !== option)
                    : [...value, option]
                );
              } else {
                onChange(option);
              }
            }}
            className={`
              moodify-card rounded-xl border p-4 text-left
              flex items-center justify-between gap-3
              transition-all duration-300
              ${
                selected
                  ? "bg-beige text-charcoal border-blue"
                  : "moodify-glass text-beige border-beige/10"
              }
            `}
          >

            <span className="text-sm font-medium">
              {option}
            </span>

            <span
              className={`
                w-5 h-5 rounded-full border flex
                items-center justify-center shrink-0
                ${
                  selected
                    ? "border-charcoal bg-charcoal text-beige"
                    : "border-beige/30"
                }
              `}
            >
              {selected && <Check size={12} />}
            </span>

          </button>
        );
      })}

    </div>
  );
}


function QuestionLabel({ children, optional = false }) {
  return (
    <div className="flex items-center gap-2 mb-4">

      <h3 className="font-heading font-semibold text-base">
        {children}
      </h3>

      {optional && (
        <span className="text-[10px] text-beige/35 uppercase tracking-wider">
          Optional
        </span>
      )}

    </div>
  );
}


function Onboarding() {

  const [step, setStep] = useState(0);

  const [answers, setAnswers] = useState(initialAnswers);

  const [error, setError] = useState("");

  const [completed, setCompleted] = useState(false);


  // Update a single preference
  const updateAnswer = (key, value) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));

    setError("");
  };


  // Validate before moving forward
  const validateStep = () => {

    switch (step) {

      case 0:
        if (answers.genres.length === 0) {
          setError("Please select at least one music genre.");
          return false;
        }

        if (answers.languages.length === 0) {
          setError("Please select at least one language.");
          return false;
        }

        break;


      case 1:
        if (answers.listeningContexts.length === 0) {
          setError("Please select your listening habits.");
          return false;
        }

        if (!answers.musicStyle) {
          setError("Please select your preferred music style.");
          return false;
        }

        break;


      case 2:
        if (!answers.discoveryPreference) {
          setError("Please select your music discovery preference.");
          return false;
        }

        break;


      case 3:
        if (
          !answers.sadPreference ||
          !answers.stressedPreference ||
          !answers.recommendationBalance
        ) {
          setError("Please answer all three questions.");
          return false;
        }

        break;


      case 4:
        if (!answers.playlistStyle) {
          setError("Please select your playlist preference.");
          return false;
        }

        break;

      default:
        return true;
    }

    setError("");
    return true;
  };


  const handleNext = () => {

    if (!validateStep()) return;

    if (step < steps.length - 1) {
      setStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {

  // Save user preferences
  const musicProfile = {
    ...answers,
    onboardingCompleted: true,
    completedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    "moodifyPreferences",
    JSON.stringify(musicProfile)
  );

  // Show completion screen
  setCompleted(true);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

  };


  const handleBack = () => {

    if (step > 0) {
      setStep((prev) => prev - 1);
      setError("");
    }

  };


  const progress = ((step + 1) / steps.length) * 100;


  // Completion screen
  if (completed) {

    return (
      <main className="min-h-screen bg-charcoal text-beige flex items-center justify-center px-6 py-12">

        <div className="max-w-xl w-full text-center moodify-glass border border-blue/30 rounded-3xl p-8 sm:p-12">

          <div className="w-16 h-16 rounded-2xl bg-beige/10 flex items-center justify-center mx-auto mb-7">
            <Sparkles className="text-blue" size={30} />
          </div>

          <p className="text-blue text-xs tracking-[0.25em] font-semibold mb-5">
            YOUR MUSIC PROFILE
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl font-bold">
            All set.
          </h1>

          <h2 className="font-display italic text-4xl mt-2">
            Let's find your sound.
          </h2>

          <p className="text-beige/50 text-sm leading-relaxed mt-6">
            Your music preferences have been collected.
            Moodify is ready to personalize your discovery experience.
          </p>

          <div className="text-left bg-[#262624] rounded-2xl p-5 mt-8 space-y-4">

            <div>
              <p className="text-xs text-beige/40 mb-2">YOUR GENRES</p>
              <p className="text-sm">{answers.genres.join(", ")}</p>
            </div>

            <div>
              <p className="text-xs text-beige/40 mb-2">YOUR LANGUAGES</p>
              <p className="text-sm">{answers.languages.join(", ")}</p>
            </div>

            <div>
              <p className="text-xs text-beige/40 mb-2">YOUR FAVORITE ARTISTS</p>
              <p className="text-sm">
                {answers.favoriteArtists.trim() || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-xs text-beige/40 mb-2">YOUR MUSIC STYLE</p>
              <p className="text-sm">{answers.musicStyle}</p>
            </div>

          </div>

          <p className="text-xs text-beige/35 mt-6">
            Preferences are currently held in React state.
            Database saving will be connected later.
          </p>

          <Link
            to="/dashboard"
            className="mt-8 bg-beige text-charcoal rounded-full px-7 py-4 inline-flex items-center gap-3 font-semibold text-sm hover:scale-[1.03] transition"
          >
            Back to homepage
            <ArrowRight size={17} />
          </Link>

        </div>

      </main>
    );
  }


  return (

    <main className="min-h-screen bg-charcoal text-beige relative overflow-hidden">

      {/* Background Effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue/5 blur-[120px] rounded-full pointer-events-none" />


      <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 relative z-10">

        {/* Header */}
        <header className="flex justify-between items-center">

          <Link to="/" className="font-heading text-3xl font-bold">
            moodify<span className="text-blue">.</span>
          </Link>

          <p className="text-xs text-beige/40 hidden sm:block">
            MAKING MUSIC PERSONAL
          </p>

        </header>


        {/* Questionnaire */}
        <div className="max-w-4xl mx-auto py-14 md:py-20">

          {/* Progress */}
          <div className="mb-10">

            <div className="flex items-center justify-between mb-4">

              <p className="text-xs tracking-[0.2em] text-blue font-semibold">
                MUSIC PERSONALIZATION
              </p>

              <p className="text-xs text-beige/50">
                STEP {step + 1} OF {steps.length}
              </p>

            </div>

            <div className="h-1.5 rounded-full bg-[#30302D] overflow-hidden">

              <div
                className="h-full bg-blue rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />

            </div>

          </div>


          {/* Main Glass Panel */}
          <div className="moodify-glass border border-blue/25 rounded-3xl p-6 sm:p-10 md:p-12">

            {/* Heading */}
            <div className="mb-10">

              <h1 className="font-heading text-4xl sm:text-5xl font-bold">
                {steps[step].title}
              </h1>

              <p className="text-beige/50 mt-4 text-sm sm:text-base">
                {steps[step].subtitle}
              </p>

            </div>


            {/* STEP 1 */}
            {step === 0 && (

              <div className="space-y-10">

                <div>

                  <QuestionLabel>
                    Which genres do you enjoy?
                  </QuestionLabel>

                  <p className="text-xs text-beige/40 mb-5">
                    Select all that apply.
                  </p>

                  <ChoiceGrid
                    options={genres}
                    value={answers.genres}
                    onChange={(value) => updateAnswer("genres", value)}
                    multiple
                  />

                </div>


                <div>

                  <QuestionLabel>
                    Which languages do you prefer?
                  </QuestionLabel>

                  <p className="text-xs text-beige/40 mb-5">
                    You can choose multiple languages.
                  </p>

                  <ChoiceGrid
                    options={languages}
                    value={answers.languages}
                    onChange={(value) => updateAnswer("languages", value)}
                    multiple
                  />

                </div>

              </div>
            )}


            {/* STEP 2 */}
            {step === 1 && (

              <div className="space-y-10">

                <div>

                  <QuestionLabel>
                    When do you usually listen to music?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={listeningContexts}
                    value={answers.listeningContexts}
                    onChange={(value) => updateAnswer("listeningContexts", value)}
                    multiple
                  />

                </div>


                <div>

                  <QuestionLabel>
                    What kind of music do you generally prefer?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={musicStyles}
                    value={answers.musicStyle}
                    onChange={(value) => updateAnswer("musicStyle", value)}
                  />

                </div>

              </div>
            )}


            {/* STEP 3 */}
            {step === 2 && (

              <div className="space-y-9">

                <div>

                  <QuestionLabel optional>
                    Who are your favorite artists or singers?
                  </QuestionLabel>

                  <div className="relative">

                    <Mic2
                      size={19}
                      className="absolute left-4 top-4 text-beige/40"
                    />

                    <textarea
                      rows={4}
                      value={answers.favoriteArtists}
                      onChange={(e) =>
                        updateAnswer("favoriteArtists", e.target.value)
                      }
                      placeholder="e.g. Arijit Singh, AP Dhillon, Taylor Swift..."
                      className="w-full resize-none bg-[#262624] border border-beige/10 rounded-xl py-4 pl-12 pr-4 text-beige text-sm placeholder:text-beige/25 outline-none focus:border-blue transition"
                    />

                  </div>

                  <p className="text-xs text-beige/35 mt-2">
                    Separate artist names with commas.
                  </p>

                </div>


                <div>

                  <QuestionLabel>
                    What do you prefer listening to?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={discoveryOptions}
                    value={answers.discoveryPreference}
                    onChange={(value) =>
                      updateAnswer("discoveryPreference", value)
                    }
                  />

                </div>

              </div>
            )}


            {/* STEP 4 */}
            {step === 3 && (

              <div className="space-y-10">

                <div>

                  <QuestionLabel>
                    When you're feeling sad, what music do you prefer?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={sadOptions}
                    value={answers.sadPreference}
                    onChange={(value) =>
                      updateAnswer("sadPreference", value)
                    }
                  />

                </div>


                <div>

                  <QuestionLabel>
                    What would you prefer when feeling stressed?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={stressOptions}
                    value={answers.stressedPreference}
                    onChange={(value) =>
                      updateAnswer("stressedPreference", value)
                    }
                  />

                </div>


                <div>

                  <QuestionLabel>
                    How should recommendations adapt to your expression?
                  </QuestionLabel>

                  <ChoiceGrid
                    options={balanceOptions}
                    value={answers.recommendationBalance}
                    onChange={(value) =>
                      updateAnswer("recommendationBalance", value)
                    }
                  />

                </div>

              </div>
            )}


            {/* STEP 5 */}
            {step === 4 && (

              <div className="space-y-10">

                <div>

                  <QuestionLabel optional>
                    Are there genres you dislike?
                  </QuestionLabel>

                  <p className="text-xs text-beige/40 mb-5">
                    We'll use this to avoid unwanted recommendations.
                  </p>

                  <ChoiceGrid
                    options={genres}
                    value={answers.dislikedGenres}
                    onChange={(value) =>
                      updateAnswer("dislikedGenres", value)
                    }
                    multiple
                  />

                </div>


                <div>

                  <QuestionLabel>
                    Describe your ideal playlist.
                  </QuestionLabel>

                  <ChoiceGrid
                    options={playlistStyles}
                    value={answers.playlistStyle}
                    onChange={(value) =>
                      updateAnswer("playlistStyle", value)
                    }
                  />

                </div>


                <div className="border border-blue/20 rounded-xl p-5">

                  <p className="text-xs text-blue tracking-widest mb-4">
                    YOUR PREFERENCES AT A GLANCE
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {[...answers.genres, ...answers.languages]
                      .slice(0, 12)
                      .map((item) => (

                        <span
                          key={item}
                          className="bg-beige/10 border border-beige/10 rounded-full px-3 py-1.5 text-xs"
                        >
                          {item}
                        </span>

                      ))}

                  </div>

                </div>

              </div>
            )}


            {/* Error */}
            {error && (

              <div
                role="alert"
                className="mt-8 bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-sm text-red-300"
              >
                {error}
              </div>

            )}


            {/* Navigation */}
            <div className="flex justify-between items-center gap-4 border-t border-blue/15 mt-12 pt-7">

              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="flex items-center gap-2 text-sm text-beige/50 hover:text-beige disabled:opacity-0 transition"
              >
                <ArrowLeft size={17} />
                Back
              </button>


              <button
                type="button"
                onClick={handleNext}
                className="bg-beige text-charcoal rounded-full px-6 sm:px-8 py-3.5 font-semibold text-sm flex items-center gap-3 hover:scale-[1.03] transition-all duration-300"
              >
                {step === steps.length - 1 ? "Finish" : "Continue"}

                {step === steps.length - 1 ? (
                  <Check size={17} />
                ) : (
                  <ArrowRight size={17} />
                )}

              </button>

            </div>

          </div>


          <p className="text-center text-xs text-beige/30 mt-8">
            Your preferences help make every recommendation more personal.
          </p>

        </div>

      </div>

    </main>
  );
}

export default Onboarding;
