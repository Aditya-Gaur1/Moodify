import { useState } from "react";
import { Link } from "react-router";

import {
  Home,
  Compass,
  Heart,
  History,
  Settings,
  Camera,
  BrainCircuit,
  Music2,
  Headphones,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Play,
  Plus,
  Clock3,
  Volume2,
  UserRound,
} from "lucide-react";

const recommendedSongs = [
  {
    id: 1,
    title: "Midnight Thoughts",
    artist: "Moodify Selection",
    mood: "CALM",
    duration: "3:42",
    cover: "bg-[#35342F]",
  },
  {
    id: 2,
    title: "Beyond The Lights",
    artist: "Moodify Selection",
    mood: "ENERGETIC",
    duration: "4:12",
    cover: "bg-[#292F3A]",
  },
  {
    id: 3,
    title: "Slow Motion",
    artist: "Moodify Selection",
    mood: "RELAXED",
    duration: "3:56",
    cover: "bg-[#39332F]",
  },
  {
    id: 4,
    title: "A Different World",
    artist: "Moodify Selection",
    mood: "FOCUS",
    duration: "4:05",
    cover: "bg-[#30332F]",
  },
];

const recentSongs = [
  { title: "Midnight Thoughts", artist: "Moodify Selection", time: "Today" },
  { title: "Slow Motion", artist: "Moodify Selection", time: "Yesterday" },
  {
    title: "Beyond The Lights",
    artist: "Moodify Selection",
    time: "Yesterday",
  },
];

function Dashboard() {
  const [selectedSong, setSelectedSong] = useState(null);
  return (
    <main className="min-h-screen bg-charcoal text-beige">
      <div className="max-w-[1600px] mx-auto flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-blue/15 px-6 py-8">
          <Link to="/" className="font-heading text-3xl font-bold">
            moodify<span className="text-blue">.</span>
          </Link>

          <p className="text-[10px] tracking-[0.25em] text-beige/35 mt-12 mb-5">
            MENU
          </p>

          <nav className="space-y-2">
            {[
              { name: "Overview", icon: Home, href: "#overview" },
              { name: "Discover", icon: Compass, href: "#discover" },
              { name: "Saved Music", icon: Heart, href: "#saved-music" },
              {
                name: "Recently Played",
                icon: History,
                href: "#recently-played",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                    index === 0
                      ? "bg-beige text-charcoal font-semibold"
                      : "text-beige/50 hover:text-beige hover:bg-beige/5"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </a>
              );
            })}
          </nav>

          <div className="mt-auto">
            <div className="moodify-glass moodify-card border border-blue/20 rounded-2xl p-4">
              <Sparkles size={20} className="text-blue mb-4" />

              <h3 className="font-heading font-semibold text-sm">
                Make it personal.
              </h3>

              <p className="text-xs text-beige/40 mt-2 leading-relaxed">
                Your music preferences help us discover sounds that suit you.
              </p>

              <Link
                to="/onboarding"
                className="text-xs flex items-center gap-2 text-beige mt-4 hover:text-blue transition"
              >
                Edit preferences
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <Link
              to="/"
              className="flex items-center gap-3 text-sm text-beige/40 hover:text-beige mt-8 transition"
            >
              <Settings size={18} />
              Back to homepage
            </Link>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 min-w-0 px-5 md:px-8 lg:px-12 py-7 pb-32">
          {/* HEADER */}
          <header className="flex justify-between items-center mb-10">
            <div>
              <p className="text-xs text-beige/40">YOUR PERSONAL MUSIC SPACE</p>

              <h1
                id="overview"
                className="font-heading text-xl sm:text-2xl font-bold mt-2"
              >
                Welcome to Moodify.
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-beige/10 border border-blue/20 flex items-center justify-center">
                <UserRound size={19} />
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Music lover</p>
                <p className="text-xs text-beige/35">Your account</p>
              </div>
            </div>
          </header>

          {/* MOBILE NAV */}
          <nav className="lg:hidden flex gap-3 overflow-x-auto pb-5 mb-5 border-b border-blue/15">
            {[
              ["Overview", "#overview"],
              ["Discover", "#discover"],
              ["Saved", "#saved-music"],
              ["History", "#recently-played"],
            ].map(([name, href]) => (
              <a
                key={name}
                href={href}
                className="shrink-0 px-4 py-2 rounded-full border border-beige/10 text-xs text-beige/60 hover:border-blue transition"
              >
                {name}
              </a>
            ))}
          </nav>

          {/* FACE SCAN HERO */}
          <section className="relative moodify-glass moodify-card border border-blue/30 rounded-3xl p-6 md:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-blue" />

                  <p className="text-xs tracking-[0.2em] text-blue font-semibold">
                    YOUR MOMENT STARTS HERE
                  </p>
                </div>

                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                  What does your
                  <span className="block font-display italic font-normal mt-2">
                    mood sound like?
                  </span>
                </h2>

                <p className="text-sm text-beige/50 mt-6 max-w-md leading-relaxed">
                  Let your facial expressions guide your next music discovery.
                  Scan your expression and explore recommendations based on your
                  preferences.
                </p>

                <Link
                  to="/scan"
                  className="mt-8 bg-beige text-charcoal rounded-full px-6 py-3.5 flex items-center gap-3 text-sm font-semibold hover:scale-[1.03] transition-all duration-300 w-fit"
                >
                  <Camera size={18} />
                  Start face scan
                  <ArrowRight size={17} />
                </Link>

              </div>

              {/* SCAN VISUAL */}
              <div className="relative">
                <div className="aspect-square max-w-xs mx-auto rounded-full border border-blue/30 flex items-center justify-center relative">
                  <div className="absolute inset-5 rounded-full border border-blue/20" />

                  <div className="absolute inset-10 rounded-full border border-beige/10" />

                  <div className="w-36 h-36 rounded-full moodify-glass flex items-center justify-center">
                    <BrainCircuit
                      size={65}
                      strokeWidth={1}
                      className="text-beige"
                    />
                  </div>

                  <span className="absolute top-8 right-9 w-2 h-2 bg-blue rounded-full shadow-[0_0_12px_#2F6BFF]" />

                  <span className="absolute bottom-12 left-7 w-2 h-2 bg-beige rounded-full" />

                  <span className="absolute top-1/2 -right-2 text-[10px] text-blue tracking-widest">
                    AI
                  </span>

                  <span className="absolute bottom-4 text-[10px] text-beige/40 tracking-[0.2em]">
                    FACE → MOOD → MUSIC
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* RECOMMENDED MUSIC */}
          <section id="discover" className="mt-14">
            <div className="flex justify-between items-end mb-7">
              <div>
                <p className="text-xs tracking-[0.2em] text-blue font-semibold">
                  DISCOVER YOUR SOUND
                </p>

                <h2 className="font-heading text-2xl sm:text-3xl font-bold mt-3">
                  Music for your moments.
                </h2>
              </div>

              <span className="hidden sm:block text-xs text-beige/35">
                SAMPLE RECOMMENDATIONS
              </span>
            </div>

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {recommendedSongs.map((song) => (
                <div
                  key={song.id}
                  className="moodify-glass moodify-card rounded-2xl p-3 sm:p-4"
                >
                  <div
                    className={`${song.cover} aspect-square rounded-xl flex items-center justify-center relative overflow-hidden`}
                  >
                    <div className="absolute inset-4 border border-blue/20 rounded-full" />

                    <Music2
                      size={42}
                      strokeWidth={1}
                      className="text-beige/80"
                    />

                    <span className="absolute bottom-3 left-3 text-[9px] text-beige/60 tracking-widest">
                      MOODIFY
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between items-center gap-1">
                      <span className="text-[9px] tracking-widest text-blue">
                        {song.mood}
                      </span>

                      <span className="text-[10px] text-beige/35">
                        {song.duration}
                      </span>
                    </div>

                    <h3 className="font-heading font-semibold text-sm mt-2 truncate">
                      {song.title}
                    </h3>

                    <p className="text-xs text-beige/40 mt-1 truncate">
                      {song.artist}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedSong(song)}
                      className="w-full mt-4 border border-blue/20 rounded-lg py-2.5 text-xs flex justify-center items-center gap-2 text-beige/70 hover:border-blue hover:text-beige transition"
                    >
                      {selectedSong?.id === song.id ? (
                        <>
                          <Heart size={14} className="text-blue" />
                          Selected
                        </>
                      ) : (
                        <>
                          <Plus size={14} />
                          Select track
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* RECENTLY PLAYED AND SAVED */}
          <section className="grid lg:grid-cols-3 gap-6 mt-14">
            {/* Recent History */}
            <div
              id="recently-played"
              className="lg:col-span-2 moodify-glass moodify-card border border-blue/15 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-7">
                <div>
                  <p className="text-xs text-blue tracking-widest">
                    YOUR ACTIVITY
                  </p>

                  <h2 className="font-heading text-xl font-bold mt-2">
                    Recently played
                  </h2>
                </div>

                <History size={21} className="text-beige/50" />
              </div>

              <div className="space-y-5">
                {recentSongs.map((song, index) => (
                  <div key={song.title} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-beige/10 border border-blue/15 flex items-center justify-center shrink-0">
                      <Music2 size={19} className="text-beige/70" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold truncate">
                        {song.title}
                      </h3>

                      <p className="text-xs text-beige/40 mt-1">
                        {song.artist}
                      </p>
                    </div>

                    <span className="text-xs text-beige/35 shrink-0">
                      {song.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Saved Music */}
            <div
              id="saved-music"
              className="moodify-glass moodify-card border border-blue/15 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl bg-beige/10 flex items-center justify-center">
                  <Heart size={21} className="text-beige" />
                </div>

                <p className="text-xs tracking-widest text-blue mt-7">
                  YOUR COLLECTION
                </p>

                <h2 className="font-heading text-2xl font-bold mt-2">
                  Saved music
                </h2>

                <p className="text-sm text-beige/45 mt-4 leading-relaxed">
                  Keep your favorite songs close. Your personal collection will
                  live here.
                </p>
              </div>

              <div className="border-t border-blue/15 mt-8 pt-5">
                <p className="text-xs text-beige/35">
                  Your saved collection will appear here.
                </p>
              </div>
            </div>
          </section>

          {/* PREFERENCE LINK */}
          <section className="mt-7 moodify-glass rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-beige/10 flex items-center justify-center">
                <Sparkles size={20} className="text-blue" />
              </div>

              <div>
                <h3 className="font-heading font-semibold text-sm">
                  Your taste, your soundtrack.
                </h3>

                <p className="text-xs text-beige/40 mt-1">
                  Update your music preferences anytime.
                </p>
              </div>
            </div>

            <Link
              to="/onboarding"
              className="text-sm flex items-center gap-2 text-beige hover:text-blue transition"
            >
              Edit preferences
              <ArrowUpRight size={16} />
            </Link>
          </section>
        </div>
      </div>

      {/* BOTTOM PLAYER PREVIEW */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-blue/25 bg-[#1E1E1C]/95 backdrop-blur-xl">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-lg bg-beige/10 flex items-center justify-center shrink-0">
              <Headphones size={21} className="text-beige/70" />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {selectedSong?.title || "Your music player"}
              </p>

              <p className="text-xs text-beige/40 mt-1 truncate">
                {selectedSong
                  ? selectedSong.artist
                  : "Select a track to preview the player"}
              </p>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-xs text-beige/40">
            <Volume2 size={17} />
            PLAYER PREVIEW
          </div>

          <span className="text-[10px] text-blue tracking-widest hidden md:block">
            AUDIO INTEGRATION NEXT
          </span>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
