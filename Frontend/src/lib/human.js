
import Human from "@vladmandic/human";

const humanConfig = {
  backend: "webgl",
  debug: false,

  // Download model weights from the official model CDN.
  modelBasePath:
    "https://cdn.jsdelivr.net/npm/@vladmandic/human/models/",

  // Only enable the facial analysis functionality we need.
  face: {
    enabled: true,

    detector: {
      enabled: true,
    },

    mesh: {
      enabled: true,
    },

    attention: {
      enabled: false,
    },

    iris: {
      enabled: false,
    },

    description: {
      enabled: false,
    },

    emotion: {
      enabled: true,
      minConfidence: 0.1,
    },

    antispoof: {
      enabled: false,
    },

    liveness: {
      enabled: false,
    },
  },

  // Disable unrelated AI models.
  body: {
    enabled: false,
  },

  hand: {
    enabled: false,
  },

  object: {
    enabled: false,
  },

  segmentation: {
    enabled: false,
  },

  gesture: {
    enabled: false,
  },
};

const human = new Human(humanConfig);

export default human;
