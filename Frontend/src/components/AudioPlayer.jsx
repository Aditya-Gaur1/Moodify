
import { useEffect, useRef, useState } from "react";
import {
  Heart,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

function AudioPlayer({
  song,
  onPrevious,
  onNext,
  isSaved = false,
  onToggleSave,
  onPlaybackStart,
}) {
  const audioRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [audioError, setAudioError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;

    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError("");

    if (audio) {
      audio.pause();
      audio.load();
    }
  }, [song?.id, song?.audioUrl]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;

    if (!audio || !song?.audioUrl) {
      setAudioError("Audio file is not available for this song yet.");
      return;
    }

    if (audio.paused) {
      try {
        setAudioError("");
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed:", error);
        setAudioError("Unable to play this audio file.");
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (event) => {
    const newTime = Number(event.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolume = (event) => {
    setVolume(Number(event.target.value));
  };

  if (!song) return null;

  return (
    <section className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-beige/20 bg-[#1E1E1C]/95 p-4 shadow-2xl shadow-black/40 backdrop-blur-xl">

      <audio
        ref={audioRef}
        src={song.audioUrl || undefined}
        preload="metadata"
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration)
        }
        onPlay={() => {
          setIsPlaying(true);
          onPlaybackStart?.(song);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          onNext?.();
        }}
        onError={() => {
          setIsPlaying(false);
          setAudioError("Audio could not be loaded. Check the audio file.");
        }}
      />

      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">

        {/* Song information */}
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#34342F]">
            {song.coverUrl ? (
              <img
                src={song.coverUrl}
                alt={song.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <Music2 size={25} className="text-beige" />
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate font-heading font-semibold text-beige">
              {song.title}
            </h3>

            <p className="truncate text-sm text-beige/60">
              {song.artist}
            </p>

            {song.attribution && (
              <a
                href={song.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-beige/40 underline"
              >
                {song.attribution} · CC BY-SA 4.0
              </a>
            )}
          </div>

          {onToggleSave && (
            <button
              onClick={onToggleSave}
              aria-label="Save song"
              className="ml-auto text-beige/60 transition hover:text-blue"
            >
              <Heart
                size={20}
                fill={isSaved ? "currentColor" : "none"}
                className={isSaved ? "text-blue" : ""}
              />
            </button>
          )}
        </div>

        {/* Playback controls */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-6">
            <button
              onClick={onPrevious}
              disabled={!onPrevious}
              aria-label="Previous song"
              className="text-beige/70 transition hover:text-beige disabled:opacity-30"
            >
              <SkipBack size={21} />
            </button>

            <button
              onClick={togglePlayback}
              disabled={!song.audioUrl}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-beige text-charcoal transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPlaying ? <Pause size={21} /> : <Play size={21} fill="currentColor" />}
            </button>

            <button
              onClick={onNext}
              disabled={!onNext}
              aria-label="Next song"
              className="text-beige/70 transition hover:text-beige disabled:opacity-30"
            >
              <SkipForward size={21} />
            </button>
          </div>

          <div className="flex w-full items-center gap-2">
            <span className="w-9 text-right text-xs tabular-nums text-beige/50">
              {formatTime(currentTime)}
            </span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              disabled={!duration}
              aria-label="Song progress"
              className="h-1 min-w-0 flex-1 cursor-pointer accent-beige"
            />

            <span className="w-9 text-xs tabular-nums text-beige/50">
              {formatTime(duration)}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden items-center justify-end gap-3 md:flex">
          <button
            onClick={() => setVolume(volume === 0 ? 0.8 : 0)}
            aria-label="Toggle mute"
            className="text-beige/70 hover:text-beige"
          >
            {volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>

          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolume}
            aria-label="Volume"
            className="w-24 cursor-pointer accent-beige"
          />
        </div>
      </div>

      {audioError && (
        <p className="mt-2 text-center text-xs text-red-400">
          {audioError}
        </p>
      )}
    </section>
  );
}

export default AudioPlayer;
