
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const MusicPlayerContext = createContext(null);

function getStoredArray(key) {
  try {
    if (typeof window === "undefined") return [];

    const stored = localStorage.getItem(key);
    const parsed = stored ? JSON.parse(stored) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(`Could not load ${key}:`, error);
    return [];
  }
}

function extractSongs(source) {
  if (Array.isArray(source)) return source;

  if (!source || typeof source !== "object") return [];

  for (const key of [
    "recommendations",
    "songs",
    "tracks",
    "results",
    "rankedSongs",
  ]) {
    if (Array.isArray(source[key])) return source[key];
  }

  return [];
}

export function MusicPlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const [savedSongs, setSavedSongs] = useState(() =>
    getStoredArray("moodifySavedSongs")
  );

  const [recentlyPlayed, setRecentlyPlayed] = useState(() =>
    getStoredArray("moodifyRecentlyPlayed")
  );

  // Persist saved songs
  useEffect(() => {
    try {
      localStorage.setItem(
        "moodifySavedSongs",
        JSON.stringify(savedSongs)
      );
    } catch (error) {
      console.error("Could not save songs:", error);
    }
  }, [savedSongs]);

  // Persist listening history
  useEffect(() => {
    try {
      localStorage.setItem(
        "moodifyRecentlyPlayed",
        JSON.stringify(recentlyPlayed)
      );
    } catch (error) {
      console.error("Could not save listening history:", error);
    }
  }, [recentlyPlayed]);

  // Select a song and prepare its queue
  const playSong = useCallback((song, source = []) => {
    if (!song) return;

    const sourceSongs = extractSongs(source);

    const matchingIndex = sourceSongs.findIndex(
      (item) => item.id === song.id
    );

    const nextQueue =
      matchingIndex >= 0
        ? sourceSongs
        : [song, ...sourceSongs];

    const nextIndex =
      matchingIndex >= 0 ? matchingIndex : 0;

    setQueue(nextQueue);
    setCurrentIndex(nextIndex);
    setCurrentSong(song);
  }, []);

  const nextSong = useCallback(() => {
    if (queue.length <= 1) return;

    const nextIndex = (currentIndex + 1) % queue.length;

    setCurrentIndex(nextIndex);
    setCurrentSong(queue[nextIndex]);
  }, [queue, currentIndex]);

  const previousSong = useCallback(() => {
    if (queue.length <= 1) return;

    const previousIndex =
      currentIndex <= 0
        ? queue.length - 1
        : currentIndex - 1;

    setCurrentIndex(previousIndex);
    setCurrentSong(queue[previousIndex]);
  }, [queue, currentIndex]);

  // Save or remove a song
  const toggleSavedSong = useCallback((song) => {
    if (!song || song.id == null) return;

    setSavedSongs((previousSongs) => {
      const alreadySaved = previousSongs.some(
        (item) => item.id === song.id
      );

      if (alreadySaved) {
        return previousSongs.filter(
          (item) => item.id !== song.id
        );
      }

      return [...previousSongs, song];
    });
  }, []);

  const isSongSaved = useCallback(
    (songOrId) => {
      const songId =
        typeof songOrId === "object"
          ? songOrId?.id
          : songOrId;

      return savedSongs.some(
        (item) => item.id === songId
      );
    },
    [savedSongs]
  );

  // Record a song only when audio playback actually starts
  const recordPlayedSong = useCallback((song) => {
    if (!song || song.id == null) return;

    const historyEntry = {
      ...song,
      playedAt: new Date().toISOString(),
    };

    setRecentlyPlayed((previousHistory) => {
      // Keep one entry per song and move the latest play to the top
      const updatedHistory = previousHistory.filter(
        (item) => item.id !== song.id
      );

      return [historyEntry, ...updatedHistory].slice(0, 20);
    });
  }, []);

  return (
    <MusicPlayerContext.Provider
      value={{
        currentSong,
        queue,
        currentIndex,
        playSong,
        nextSong,
        previousSong,
        hasMultipleSongs: queue.length > 1,

        savedSongs,
        toggleSavedSong,
        isSongSaved,

        recentlyPlayed,
        recordPlayedSong,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);

  if (!context) {
    throw new Error(
      "useMusicPlayer must be used inside MusicPlayerProvider"
    );
  }

  return context;
}
