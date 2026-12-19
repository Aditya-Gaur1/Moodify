
import musicCatalog from "../data/musicCatalog";


// ======================================
// HELPER FUNCTIONS
// ======================================

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();


const normalizeArray = (value) => {
  if (!Array.isArray(value)) return [];

  return value.map(normalize).filter(Boolean);
};


const getArtists = (value) => {
  if (Array.isArray(value)) return normalizeArray(value);

  if (typeof value !== "string") return [];

  return value
    .split(/[,;\n]+/)
    .map(normalize)
    .filter(Boolean);
};


// ======================================
// GET TARGET MOODS
// ======================================

function getTargetMoods(emotion, preferences) {

  const moodPreference = preferences.sadPreference || "";
  const stressPreference = preferences.stressedPreference || "";

  const style = normalize(preferences.musicStyle);

  const styleMoods = {
    "calm and soothing": ["calm", "relaxing", "soothing"],
    "energetic and upbeat": ["energetic", "upbeat", "happy"],
    "romantic and emotional": ["romantic", "emotional", "melancholic"],
    motivational: ["motivational", "uplifting", "energetic"],
    "a mixture of everything": ["uplifting", "calm", "energetic"],
  };

  const preferredStyleMoods = styleMoods[style] || [];

  let targetMoods = [];


  // Happy expression
  if (emotion === "happy") {

    targetMoods = ["happy", "uplifting", "energetic"];

  }


  // Sad expression
  else if (emotion === "sad") {

    if (moodPreference.toLowerCase().includes("lifts")) {

      targetMoods = ["uplifting", "happy", "motivational"];

    } else if (moodPreference.toLowerCase().includes("mixture")) {

      targetMoods = ["sad", "calm", "uplifting"];

    } else {

      targetMoods = ["sad", "calm", "melancholic"];

    }

  }


  // Angry expression
  else if (emotion === "angry") {

    if (stressPreference.toLowerCase().includes("calm")) {

      targetMoods = ["calm", "soothing", "relaxing"];

    } else if (stressPreference.toLowerCase().includes("energetic")) {

      targetMoods = ["energetic", "intense", "powerful"];

    } else if (stressPreference.toLowerCase().includes("matches")) {

      targetMoods = ["intense", "energetic"];

    } else {

      targetMoods = ["calm", "uplifting", "energetic"];

    }

  }


  // Neutral expression
  else if (emotion === "neutral") {

    targetMoods = ["balanced", "calm", "uplifting"];

  }


  // Surprise expression
  else if (emotion === "surprise") {

    targetMoods = ["dynamic", "energetic", "uplifting"];

  }


  // Fear expression
  else if (emotion === "fear") {

    targetMoods = ["calm", "soothing", "reflective"];

  }


  // Disgust expression
  else if (emotion === "disgust") {

    targetMoods = ["calm", "soothing", "uplifting"];

  }


  // Unknown expression
  else {

    targetMoods = ["calm", "uplifting"];

  }


  // Add preferred music style as additional context.
  // This doesn't assume the expression is the user's true mood.

  return [...new Set([
    ...targetMoods,
    ...preferredStyleMoods,
  ])];

}


// ======================================
// RECOMMENDATION ENGINE
// ======================================

export function recommendMusic({
  emotion,
  preferences = {},
  catalog = musicCatalog,
  limit = 8,
} = {}) {

  const detectedEmotion = normalize(emotion) || "neutral";


  const preferredGenres = normalizeArray(
    preferences.genres
  );

  const preferredLanguages = normalizeArray(
    preferences.languages
  );

  const dislikedGenres = normalizeArray(
    preferences.dislikedGenres
  );

  const favoriteArtists = getArtists(
    preferences.favoriteArtists
  );


  const targetMoods = getTargetMoods(
    detectedEmotion,
    preferences
  );


  // Familiarity preference
  const discoveryPreference = normalize(
    preferences.discoveryPreference
  );

  let preferredFamiliarity = null;

  if (discoveryPreference.includes("mostly familiar")) {
    preferredFamiliarity = "popular";
  }

  else if (discoveryPreference.includes("mostly new")) {
    preferredFamiliarity = "discovery";
  }


  // ====================================
  // STEP 1: REMOVE DISLIKED GENRES
  // ====================================

  const eligibleTracks = catalog.filter((track) => {

    const trackGenres = normalizeArray(track.genres);

    const isDisliked = trackGenres.some((genre) =>
      dislikedGenres.includes(genre)
    );

    return !isDisliked;

  });


  // ====================================
  // STEP 2: SCORE EACH TRACK
  // ====================================

  const rankedTracks = eligibleTracks.map((track) => {

    let score = 0;

    const reasons = [];


    const trackMoods = normalizeArray(track.moods);

    const trackGenres = normalizeArray(track.genres);

    const trackLanguages = normalizeArray(
      track.languages
    );

    const trackArtist = normalize(track.artist);


    // 1. Mood matching: 40 points

    const moodMatch = targetMoods.some((mood) =>
      trackMoods.includes(mood)
    );

    if (moodMatch) {

      score += 40;

      reasons.push(
        `Matches your ${detectedEmotion} expression preference`
      );

    }


    // 2. Genre matching: 25 points

    const genreMatch = preferredGenres.some((genre) =>
      trackGenres.includes(genre)
    );

    if (genreMatch) {

      score += 25;

      reasons.push(
        "Matches your favorite music genres"
      );

    }


    // 3. Language matching: 15 points

    const languageMatch = preferredLanguages.some(
      (language) => trackLanguages.includes(language)
    );

    if (languageMatch) {

      score += 15;

      reasons.push(
        "Matches your preferred language"
      );

    }


    // 4. Artist matching: 15 points

    const artistMatch = favoriteArtists.includes(
      trackArtist
    );

    if (artistMatch) {

      score += 15;

      reasons.push(
        "Features one of your favorite artists"
      );

    }


    // 5. Discovery preference: 5 points

    const familiarityMatch =
      preferredFamiliarity &&
      normalize(track.familiarity) === preferredFamiliarity;

    if (familiarityMatch) {

      score += 5;

      reasons.push(
        preferredFamiliarity === "popular"
          ? "Matches your preference for familiar music"
          : "Matches your interest in discovering new music"
      );

    }


    return {
      ...track,
      score,
      matchReasons: reasons,
    };

  });


  // ====================================
  // STEP 3: RANK TRACKS
  // ====================================

  rankedTracks.sort((a, b) => {

    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return a.id - b.id;

  });


  // ====================================
  // STEP 4: RETURN TOP TRACKS
  // ====================================

  const recommendations = rankedTracks.slice(
    0,
    Math.max(1, limit)
  );


  return {

    detectedExpression: detectedEmotion,

    targetMoods,

    recommendations,

    message: recommendations.length
      ? "Your personalized music recommendations are ready."
      : "No matching tracks are available. Try updating your music preferences.",

  };

}
