
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const MusicPlayerContext = createContext(null);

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
    if (Array.isArray(source[key])) {
      return source[key];
    }
  }

  return [];
}

function getSavedSongs() {
  try {
    if (typeof window === "undefined") return [];

    const storedSongs = localStorage.getItem("moodifySavedSongs");
    const parsedSongs = storedSongs ? JSON.parse(storedSongs) : [];

    return Array.isArray(parsedSongs) ? parsedSongs : [];
  } catch (error) {
    console.error("Could not load saved songs:", error);
    return [];
  }
}

export function MusicPlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  // Load saved songs from localStorage
  const [savedSongs, setSavedSongs] = useState(getSavedSongs);

  // Persist saved songs whenever the collection changes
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

    const nextIndex = matchingIndex >= 0 ? matchingIndex : 0;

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
      currentIndex <= 0 ? queue.length - 1 : currentIndex - 1;

    setCurrentIndex(previousIndex);
    setCurrentSong(queue[previousIndex]);
  }, [queue, currentIndex]);

  // Add or remove a song from Saved Music
  const toggleSavedSong = useCallback((song) => {
    if (!song || song.id == null) return;

    setSavedSongs((previousSongs) => {
      const alreadySaved = previousSongs.some(
        (savedSong) => savedSong.id === song.id
      );

      if (alreadySaved) {
        return previousSongs.filter(
          (savedSong) => savedSong.id !== song.id
        );
      }

      return [...previousSongs, song];
    });
  }, []);

  // Check whether a song is saved
  const isSongSaved = useCallback(
    (songOrId) => {
      const songId =
        typeof songOrId === "object"
          ? songOrId?.id
          : songOrId;

      return savedSongs.some(
        (song) => song.id === songId
      );
    },
    [savedSongs]
  );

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
