import {
  createContext,
  useCallback,
  useContext,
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

export function MusicPlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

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
