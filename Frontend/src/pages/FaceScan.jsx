import { useState, useRef, useEffect } from "react";
import { Link } from "react-router";

import {
  Camera,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Play,
  Square,
  BrainCircuit,
  LoaderCircle,
  AlertCircle,
  Music2,
} from "lucide-react";

import human from "../lib/human";
import { recommendMusic } from "../utils/recommendMusic";
import { useMusicPlayer } from "../context/MusicPlayerContext";


const emotionDetails = {
  happy: { label: "Happy", emoji: "😊" },
  sad: { label: "Sad", emoji: "😢" },
  angry: { label: "Angry", emoji: "😠" },
  neutral: { label: "Neutral", emoji: "😐" },
  surprise: { label: "Surprise", emoji: "😲" },
  disgust: { label: "Disgust", emoji: "🤢" },
  fear: { label: "Fear", emoji: "😨" },
};

function FaceScan() {
  // ====================================
  // REFERENCES
  // ====================================

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const humanReadyRef = useRef(false);
  const detectionRunningRef = useRef(false);
  const detectionTimerRef = useRef(null);
  const cameraActiveRef = useRef(false);

  // ====================================
  // CAMERA STATES
  // ====================================

  const [cameraActive, setCameraActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [cameraError, setCameraError] = useState("");
  const [aiError, setAiError] = useState("");

  // ====================================
  // EMOTION STATES
  // ====================================

  const [emotionResult, setEmotionResult] = useState(null);

  const [detectionMessage, setDetectionMessage] = useState(
    "Waiting for camera access",
  );

  // ====================================
  // MUSIC PREFERENCES
  // ====================================

  const [preferences] = useState(() => {
    try {
      const saved = localStorage.getItem("moodifyPreferences");

      return saved ? JSON.parse(saved) : {};
    } catch (error) {
      console.error("Unable to load music preferences:", error);
      return {};
    }
  });

  // ====================================
  // RECOMMENDATION STATES
  // ====================================

  const [recommendationData, setRecommendationData] = useState(null);

  const { currentSong, playSong } = useMusicPlayer();

  // ====================================
  // STOP CAMERA
  // ====================================

  const stopCamera = () => {
    cameraActiveRef.current = false;
    detectionRunningRef.current = false;

    if (detectionTimerRef.current !== null) {
      window.clearTimeout(detectionTimerRef.current);
      detectionTimerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCameraActive(false);
    setIsLoading(false);

    setEmotionResult(null);
    setRecommendationData(null);

    setCameraError("");
    setAiError("");

    setDetectionMessage("Camera is off");
  };

  // ====================================
  // AI DETECTION LOOP
  // ====================================

  const runDetection = async () => {
    if (!detectionRunningRef.current) return;

    try {
      const video = videoRef.current;

      if (!video || video.readyState < 2) {
        detectionTimerRef.current = window.setTimeout(runDetection, 500);

        return;
      }

      // Analyze webcam frame
      const result = await human.detect(video);

      // Camera may have been stopped during analysis
      if (!detectionRunningRef.current) return;

      // Check for detected faces
      const faces = result.face || [];

      if (faces.length === 0) {
        setEmotionResult(null);

        setDetectionMessage(
          "No face detected. Please position your face inside the frame.",
        );
      } else {
        // Analyze first detected face
        const face = faces[0];

        const emotions = face.emotion || [];

        if (emotions.length === 0) {
          setEmotionResult(null);

          setDetectionMessage("Face detected. Analyzing facial expression...");
        } else {
          // Sort expression scores
          const sortedEmotions = [...emotions].sort(
            (a, b) => b.score - a.score,
          );

          const dominant = sortedEmotions[0];

          setEmotionResult({
            dominant: dominant.emotion,

            confidence: Math.round(
              Math.max(0, Math.min(1, dominant.score)) * 100,
            ),

            emotions: sortedEmotions.map((item) => ({
              emotion: item.emotion,

              score: Math.round(Math.max(0, Math.min(1, item.score)) * 100),
            })),
          });

          setDetectionMessage("Facial expression analyzed successfully.");
        }
      }
    } catch (error) {
      console.error("Emotion detection error:", error);

      detectionRunningRef.current = false;

      setAiError(
        "Emotion analysis failed. Please restart the camera and try again.",
      );

      setDetectionMessage("AI analysis stopped.");

      return;
    }

    // Schedule next detection
    if (detectionRunningRef.current) {
      detectionTimerRef.current = window.setTimeout(runDetection, 500);
    }
  };

  // ====================================
  // START CAMERA + AI
  // ====================================

  const startCamera = async () => {
    setCameraError("");
    setAiError("");

    setEmotionResult(null);
    setRecommendationData(null);

    // Check browser camera support
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        "Camera access is unavailable. Please use localhost or HTTPS.",
      );

      return;
    }

    setIsLoading(true);

    setDetectionMessage("Requesting camera permission...");

    // STEP 1: START WEBCAM

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },

        audio: false,
      });

      streamRef.current = stream;

      const video = videoRef.current;

      if (!video) {
        stream.getTracks().forEach((track) => track.stop());

        streamRef.current = null;

        setIsLoading(false);

        return;
      }

      video.srcObject = stream;

      // Wait for video metadata
      if (video.readyState < 1) {
        await new Promise((resolve, reject) => {
          video.onloadedmetadata = resolve;

          video.onerror = () => {
            reject(new Error("Unable to load webcam video."));
          };
        });
      }

      await video.play();

      cameraActiveRef.current = true;

      setCameraActive(true);

      setDetectionMessage("Camera active. Loading AI models...");
    } catch (error) {
      console.error("Camera error:", error);

      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;

      cameraActiveRef.current = false;

      setCameraActive(false);

      if (error.name === "NotAllowedError") {
        setCameraError(
          "Camera permission denied. Allow camera access in browser settings.",
        );
      } else if (error.name === "NotFoundError") {
        setCameraError("No webcam found. Connect a camera and try again.");
      } else if (error.name === "NotReadableError") {
        setCameraError("Your camera may be in use by another application.");
      } else {
        setCameraError("Unable to start the webcam. Please try again.");
      }

      setIsLoading(false);

      return;
    }

    // STEP 2: INITIALIZE AI MODELS

    try {
      if (!humanReadyRef.current) {
        setDetectionMessage("Loading facial analysis models...");

        await human.load();

        if (!cameraActiveRef.current) return;

        setDetectionMessage("Preparing AI processing engine...");

        await human.warmup();

        humanReadyRef.current = true;
      }

      if (!cameraActiveRef.current) return;

      // STEP 3: START DETECTION

      setDetectionMessage("Looking for your face...");

      detectionRunningRef.current = true;

      runDetection();
    } catch (error) {
      console.error("AI initialization error:", error);

      setAiError(
        "Unable to load AI models. Check your internet connection and try again.",
      );

      setDetectionMessage("AI initialization failed.");
    } finally {
      setIsLoading(false);
    }
  };

  // ====================================
  // CLEANUP ON PAGE UNMOUNT
  // ====================================

  useEffect(() => {
    return () => {
      cameraActiveRef.current = false;

      detectionRunningRef.current = false;

      if (detectionTimerRef.current !== null) {
        window.clearTimeout(detectionTimerRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    };
  }, []);

  // ====================================
  // GENERATE MUSIC RECOMMENDATIONS
  // ====================================

  useEffect(() => {
    if (!emotionResult?.dominant) {
      setRecommendationData(null);

      return;
    }

    const result = recommendMusic({
      emotion: emotionResult.dominant,

      preferences,

      limit: 8,
    });

    setRecommendationData(result);
  }, [emotionResult?.dominant, preferences]);

  // ====================================
  // DOMINANT EMOTION
  // ====================================

  const dominantEmotion = emotionResult
    ? emotionDetails[emotionResult.dominant]
    : null;

  // ====================================
  // UI
  // ====================================

  return (
    <main className="min-h-screen bg-charcoal text-beige relative overflow-hidden">
      {/* Background Glow */}

      <div className="absolute top-0 right-0 w-96 h-96 bg-blue/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-7 relative z-10">
        {/* HEADER */}

        <header className="flex items-center justify-between">
          <Link to="/" className="font-heading text-3xl font-bold">
            moodify<span className="text-blue">.</span>
          </Link>

          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-sm text-beige/50 hover:text-blue transition"
          >
            <ArrowLeft size={17} />
            Back to dashboard
          </Link>
        </header>

        {/* MAIN CONTENT */}

        <section className="max-w-6xl mx-auto py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* ====================================
                LEFT SIDE
            ==================================== */}

            <div>
              <div className="flex items-center gap-2 mb-7">
                <span className="w-2 h-2 rounded-full bg-blue" />

                <p className="text-blue text-xs tracking-[0.25em] font-semibold">
                  THE MOOD EXPERIENCE
                </p>
              </div>

              <h1 className="font-heading text-5xl md:text-7xl font-bold leading-[1.05]">
                LET'S READ
                <span className="block font-display italic font-normal mt-2">
                  the moment.
                </span>
              </h1>

              <p className="text-beige/50 text-base leading-relaxed max-w-md mt-8">
                Your facial expressions are the starting point of a more
                personal music experience. Let Moodify discover your expression.
              </p>

              {/* PROCESS */}

              <div className="mt-12 space-y-7">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl moodify-glass flex items-center justify-center">
                    <Camera size={22} />
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold">Capture</h3>

                    <p className="text-xs text-beige/40 mt-1">
                      Access your webcam.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl moodify-glass flex items-center justify-center">
                    <BrainCircuit size={22} />
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold">Analyze</h3>

                    <p className="text-xs text-beige/40 mt-1">
                      Estimate your facial expression.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl moodify-glass flex items-center justify-center">
                    <Sparkles size={22} />
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold">Discover</h3>

                    <p className="text-xs text-beige/40 mt-1">
                      Find music for your moment.
                    </p>
                  </div>
                </div>
              </div>

              {/* PRIVACY */}

              <div className="mt-12 flex gap-3 items-start border-l-2 border-blue/50 pl-4">
                <ShieldCheck size={19} className="text-blue shrink-0" />

                <p className="text-xs text-beige/40 leading-relaxed">
                  Facial analysis runs locally in your browser. This
                  implementation does not send webcam frames to the Moodify
                  backend.
                </p>
              </div>
            </div>

            {/* ====================================
                RIGHT SIDE - CAMERA
            ==================================== */}

            <div className="relative">
              <div className="absolute -inset-2 border border-blue/25 rounded-[2rem]" />

              <div className="relative moodify-glass rounded-3xl border border-blue/30 p-5 sm:p-7">
                {/* PANEL HEADER */}

                <div className="flex justify-between items-center mb-5">
                  <div>
                    <p className="text-xs text-beige/40 tracking-widest">
                      AI CAMERA STUDIO
                    </p>

                    <h2 className="font-heading text-xl font-semibold mt-2">
                      Expression scanner
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        cameraActive ? "bg-green-400" : "bg-beige/30"
                      }`}
                    />

                    <span className="text-xs text-beige/50">
                      {cameraActive ? "CAMERA ON" : "CAMERA OFF"}
                    </span>
                  </div>
                </div>

                {/* VIDEO PREVIEW */}

                <div className="relative aspect-video bg-[#111110] rounded-2xl overflow-hidden border border-blue/20">
                  <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className={`absolute inset-0 w-full h-full object-cover ${
                      cameraActive ? "block" : "hidden"
                    }`}
                    style={{ transform: "scaleX(-1)" }}
                  />

                  {!cameraActive && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
                      <div className="w-20 h-20 rounded-2xl border border-blue/30 bg-beige/5 flex items-center justify-center mb-6">
                        <Camera
                          size={36}
                          strokeWidth={1.2}
                          className="text-beige/70"
                        />
                      </div>

                      <h3 className="font-heading text-lg font-semibold">
                        Camera preview
                      </h3>

                      <p className="text-xs text-beige/35 mt-2">
                        Activate your camera to begin.
                      </p>
                    </div>
                  )}

                  {cameraActive && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-[15%_25%] rounded-[45%] border border-blue/50 shadow-[0_0_20px_rgba(47,107,255,0.18)]" />

                      <div className="absolute top-4 left-4 text-[9px] tracking-widest text-white/80">
                        LIVE FACIAL INPUT
                      </div>
                    </div>
                  )}
                </div>

                {/* CAMERA ERROR */}

                {cameraError && (
                  <div
                    role="alert"
                    className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed"
                  >
                    {cameraError}
                  </div>
                )}

                {/* AI ERROR */}

                {aiError && (
                  <div
                    role="alert"
                    className="mt-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs leading-relaxed"
                  >
                    <div className="flex gap-2">
                      <AlertCircle size={16} className="shrink-0" />

                      {aiError}
                    </div>
                  </div>
                )}

                {/* CAMERA BUTTONS */}

                <div className="mt-6">
                  {!cameraActive ? (
                    <button
                      type="button"
                      onClick={startCamera}
                      disabled={isLoading}
                      className="w-full bg-beige text-charcoal py-4 rounded-full flex items-center justify-center gap-3 text-sm font-semibold hover:scale-[1.02] transition-all duration-300 disabled:opacity-50"
                    >
                      {isLoading ? (
                        <LoaderCircle size={18} className="animate-spin" />
                      ) : (
                        <Play size={17} />
                      )}
                      Activate camera
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="w-full border border-blue/40 text-beige py-4 rounded-full flex items-center justify-center gap-3 text-sm font-semibold hover:bg-blue/10 transition-all duration-300"
                    >
                      <Square size={16} />
                      Stop camera
                    </button>
                  )}
                </div>

                {/* DETECTION STATUS */}

                <div className="border-t border-blue/15 mt-6 pt-5 flex justify-between items-center gap-3">
                  <div className="flex items-center gap-2">
                    {isLoading && (
                      <LoaderCircle
                        size={14}
                        className="text-blue animate-spin"
                      />
                    )}

                    <p className="text-xs text-beige/40">{detectionMessage}</p>
                  </div>

                  <span className="text-[10px] tracking-widest text-blue shrink-0">
                    MOODIFY AI
                  </span>
                </div>

                {/* ====================================
                    EMOTION RESULT
                ==================================== */}

                {emotionResult && dominantEmotion && (
                  <div className="mt-7 border border-blue/30 rounded-2xl p-5 moodify-glass">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs text-blue tracking-widest font-semibold">
                          ESTIMATED EXPRESSION
                        </p>

                        <h3 className="font-heading text-2xl font-bold mt-2">
                          {dominantEmotion.emoji} {dominantEmotion.label}
                        </h3>
                      </div>

                      <div className="text-right">
                        <p className="text-2xl font-heading font-bold">
                          {emotionResult.confidence}%
                        </p>

                        <p className="text-[9px] tracking-widest text-beige/40">
                          MODEL SCORE
                        </p>
                      </div>
                    </div>

                    <div className="border-t border-blue/15 mt-5 pt-5">
                      <p className="text-xs text-beige/45 mb-5">
                        Expression score distribution
                      </p>

                      <div className="space-y-4">
                        {emotionResult.emotions.map((item) => {
                          const detail = emotionDetails[item.emotion];

                          return (
                            <div key={item.emotion}>
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-beige/70">
                                  {detail?.emoji}{" "}
                                  {detail?.label || item.emotion}
                                </span>

                                <span className="text-xs text-beige/45">
                                  {item.score}%
                                </span>
                              </div>

                              <div className="h-1.5 rounded-full bg-[#363633] overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-blue transition-all duration-500"
                                  style={{
                                    width: `${item.score}%`,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <p className="text-[11px] text-beige/35 leading-relaxed mt-6">
                      These scores represent estimated facial expressions, not a
                      definitive measure of your actual emotional state.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ====================================
              RECOMMENDED MUSIC
          ==================================== */}

          {recommendationData?.recommendations?.length > 0 && (
            <section className="mt-16">
              {/* Heading */}

              <div className="mb-7">
                <p className="text-xs text-blue font-semibold tracking-widest">
                  MOODIFY RECOMMENDS
                </p>

                <h3 className="font-heading text-3xl sm:text-4xl font-bold mt-3">
                  Your soundtrack.
                </h3>

                <p className="text-sm text-beige/40 mt-3">
                  {recommendationData.message}
                </p>
              </div>

              {/* Recommendation Cards */}

              <div className="grid sm:grid-cols-2 gap-4">
                {recommendationData.recommendations.map((song) => (
                  <div
                    key={song.id}
                    className={`
                      moodify-glass moodify-card rounded-2xl p-5
                      border transition-all duration-300
                      ${
                        currentSong?.id === song.id
                          ? "border-blue/70"
                          : "border-blue/15"
                      }
                    `}
                  >
                    <div className="flex items-center gap-4">
                      {/* Album Placeholder */}

                      <div className="w-14 h-14 rounded-xl bg-beige/10 flex items-center justify-center shrink-0">
                        <Music2 size={25} className="text-beige" />
                      </div>

                      {/* Song Information */}

                      <div className="flex-1 min-w-0">
                        <h4 className="font-heading text-sm font-semibold truncate">
                          {song.title}
                        </h4>

                        <p className="text-xs text-beige/40 mt-1">
                          {song.artist}
                        </p>

                        <p className="text-[10px] text-blue mt-2">
                          {song.genres.join(" · ")}
                        </p>
                      </div>

                      {/* Match Score */}

                      <div className="text-right shrink-0">
                        <p className="font-heading font-bold text-lg">
                          {song.score}
                        </p>

                        <p className="text-[9px] text-beige/40">MATCH SCORE</p>
                      </div>
                    </div>

                    {/* Play Button */}

                    <button
                      type="button"
                      onClick={() => playSong(song, recommendationData)}
                      className={`
    mt-5 w-full rounded-full py-3
    flex items-center justify-center gap-2
    text-xs font-semibold
    transition-all duration-300
    ${
      currentSong?.id === song.id
        ? "bg-blue text-white"
        : "bg-beige text-charcoal hover:scale-[1.02]"
    }
  `}
                    >
                      <Play size={15} />

                      {currentSong?.id === song.id
                        ? "In your player"
                        : "Play this track"}
                    </button>
                  </div>
                ))}
              </div>

              {/* Recommendation Explanation */}

              <p className="text-[10px] text-beige/30 mt-6 leading-relaxed">
                Recommendations are ranked using your expression estimate and
                saved music preferences. Match scores indicate ranking points,
                not prediction confidence.
              </p>
            </section>
          )}

          {/* NO RECOMMENDATIONS */}

          {recommendationData &&
            recommendationData.recommendations.length === 0 && (
              <div className="mt-12 border border-blue/20 rounded-xl p-5">
                <p className="text-sm text-beige/60">
                  {recommendationData.message}
                </p>
              </div>
            )}
        </section>
      </div>
    </main>
  );
}

export default FaceScan;
