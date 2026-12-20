
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Features from "./components/Features";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import FaceScan from "./pages/FaceScan";

import AudioPlayer from "./components/AudioPlayer";

import {
  MusicPlayerProvider,
  useMusicPlayer,
} from "./context/MusicPlayerContext";


function Home() {
  return (
    <div className="min-h-screen bg-charcoal text-beige font-body">
      <Navbar />

      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}


function NotFound() {
  return (
    <div className="min-h-screen bg-charcoal text-beige flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-heading text-6xl">404</h1>
        <p className="text-beige/50 mt-3">Page not found.</p>
      </div>
    </div>
  );
}


// Application routes and global music player
function AppContent() {
  const {
    currentSong,
    nextSong,
    previousSong,
    hasMultipleSongs,

    toggleSavedSong,
    isSongSaved,
    recordPlayedSong,
  } = useMusicPlayer();

  return (
    <>
      <div className={currentSong ? "pb-28" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/signup" element={<Signup />} />

          <Route path="/login" element={<Login />} />

          <Route path="/onboarding" element={<Onboarding />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/scan" element={<FaceScan />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      {/* GLOBAL AUDIO PLAYER */}
      <AudioPlayer
        song={currentSong}

        onPrevious={
          hasMultipleSongs ? previousSong : undefined
        }

        onNext={
          hasMultipleSongs ? nextSong : undefined
        }

        isSaved={
          currentSong ? isSongSaved(currentSong) : false
        }

        onToggleSave={
          currentSong
            ? () => toggleSavedSong(currentSong)
            : undefined
        }

        onPlaybackStart={recordPlayedSong}
      />
    </>
  );
}


// Music provider wraps the complete application
function App() {
  return (
    <MusicPlayerProvider>
      <AppContent />
    </MusicPlayerProvider>
  );
}

export default App;
