import { breakthroughListenTalkHref, kyotoPosterHref } from "@/lib/cv";
import { voyagerTutorial } from "@/lib/labs";

export type ResearchTopic = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  whyItMatters: string;
  challenge: string;
  introduction: string;
  image: string;
  imageAlt: string;
  caption?: string;
  status: string;
  stats: { value: string; label: string }[];
  featuredResult?: { title: string; summary: string; measurements: { value: string; label: string }[] };
  questions: string[];
  methods: string[];
  progress: string[];
  nextSteps: string[];
  resources?: { label: string; href: string; detail: string; cardLabel?: string; featured?: boolean }[];
  contribution?: { role: string; work: string[]; evidence: string; scope: string };
};

export const researchTopics: ResearchTopic[] = [
  {
    slug: "agn",
    title: "Recovering AGN ionization cones",
    eyebrow: "Active galactic nuclei · projected geometry",
    summary: "I test whether neural networks can measure the direction, width and extent of glowing gas around active galaxies.",
    whyItMatters: "Radiation from an accreting black hole can escape in two opposing directions. Where it reaches gas, the gas can glow. The visible pattern depends on the gas distribution, dust and viewing angle.",
    challenge: "The opening I measure is the full angle between the sides of one lobe on the sky. A single image leaves the three-dimensional opening and tilt ambiguous.",
    introduction: "I build simulated images with known geometry and change one property of the light at a time. A U-Net predicts both the cone footprint and the location of the nucleus. A separate fit measures the geometry around that point.",
    image: "/images/research/agn/01_ngc1068_oxygen.png",
    caption: "NGC 1068 · Hubble [O III] emission",
    imageAlt: "Hubble [O III] map of NGC 1068 showing a bright core and northeast filaments",
    status: "Active research",
    featuredResult: {
      title: "Can a better outline give a worse angle?",
      summary: "On 205 simulated scenes with softened sides, retraining improved mask overlap. The average error in the projected full opening grew by 2.13°.",
      measurements: [
        { value: "0.769 → 0.879", label: "Mean mask overlap (IoU)" },
        { value: "9.00° → 11.13°", label: "Mean absolute opening error" },
      ],
    },
    stats: [],
    questions: [
      "How much of the projected cone can we recover from its light?",
      "How does uncertainty in the nucleus position affect the measured angle?",
      "When does a faint second lobe become indistinguishable from background light?",
    ],
    methods: ["Hubble [O III] and JWST F187N imaging", "CLOUDY photoionization models", "U-Net segmentation and polar fitting", "Paired simulations and rotation tests"],
    progress: [
      "I tested whether a model trained on simulated JWST images could follow a rotation of NGC 1068.",
      "I isolated the effects of radial fading and softened angular boundaries in gas-only simulations.",
      "I tested the geometric fit with the reference nucleus heatmap and the predicted footprint.",
      "I compared simulated gas with Hubble images at published viewing angles for NGC 1068 and Circinus.",
    ],
    nextSteps: [
      "Compare nucleus estimators on the same softened gas images, keeping the masks and the fitter fixed.",
      "Vary the brightness of the second lobe at fixed geometry and total light. Track when a bicone looks like a single cone.",
      "Introduce spectra, continuum and observing effects in separate steps. Test recovery against independent observations.",
    ],
    resources: [
      { label: "Measure simulated cones", cardLabel: "Guess the opening", href: "/observatory/cones/angles", detail: "Compare your angle with two U-Nets", featured: true },
      { label: "Trace NGC 1068", cardLabel: "Trace NGC 1068", href: "/observatory/cones", detail: "Compare your outline with a frozen prediction and a published model", featured: true },
      { label: "Explore 15 research images", cardLabel: "Image gallery", href: "/research/agn/gallery", detail: "Telescope images, simulations and predictions with display notes", featured: true },
      { label: "Kyoto Torus Workshop poster", cardLabel: "Poster (PDF)", href: kyotoPosterHref, detail: "May 2026 · Early framework and NGC 1068 example" },
      { label: "Ionization Cone Automation", cardLabel: "Pipeline code", href: "https://github.com/2xwlll/IonizationCone-Automation", detail: "Simulation and analysis code · GitHub" },
    ],
  },
  {
    slug: "seti",
    contribution: {
      role: "Mid-resolution search development and candidate assessment",
      work: [
        "Adapted a SETIcore-based workflow with independent OFF-based calibration and overlapping detector windows, then searched archival galaxy-field observations.",
        "Used Voyager 1 and controlled power-spectrum injections to study what the search could recover and how processing and channel position affect the result.",
        "Examined candidate families across ON and OFF observations, preserving shared components and unresolved additional structure separately.",
      ],
      evidence: "The Voyager tutorial and interactive lab show the data and observing cadence. The research repository contains code and examples; the search results below describe the completed processing snapshot.",
      scope: "The search processing pass is complete for the available data, with seven original groups still partially covered. All 4,038 family records remain retained. No confirmed extraterrestrial technosignature or survey-wide completeness limit follows from this analysis.",
    },
    title: "Mid-resolution technosignature search",
    eyebrow: "Radio astronomy · nearby galaxies · signal recovery",
    summary: "I searched nearby galaxies for drifting radio signals and tested the search with Voyager 1 and simulated signals.",
    whyItMatters: "A radio search is only as useful as the signals it can find. Mid-resolution data give us a faster view of the sky, with wider frequency channels.",
    challenge: "Those wide channels can hide a signal’s drift. I use known signals, controlled injections, and reference pointings to see what survives the search.",
    introduction: "This project grew from my 2026 Breakthrough Listen REU at UC Berkeley. I adapted a search for steady radio signals and checked the features around each candidate.",
    image: "/images/research/voyager-mid.webp",
    caption: "Voyager 1 · Mid-resolution radio power, 8419.46–8419.62 MHz",
    imageAlt: "Voyager 1 radio power over time, with frequency increasing to the right",
    status: "Search processing complete · 2026",
    featuredResult: {
      title: "Testing what the search can recover",
      summary: "In a bounded ±40 Hz/s challenge, 80 of 96 Gaussian power-profile injections in two recorded backgrounds met a strict frequency-and-drift criterion. This single-crop detector test did not model the instrument response or measure survey completeness.",
      measurements: [
        { value: "47 / 48", label: "Channel-center starts recovered" },
        { value: "33 / 48", label: "Half-channel starts recovered" },
      ],
    },
    stats: [
      { value: "5,036 / 5,043", label: "original cadence–frequency groups fully processed" },
      { value: "4,038", label: "retained family records, including 41 follow-up records" },
      { value: "2.86 kHz", label: "mid-resolution channel width; 1.07 s time sampling" },
    ],
    questions: [
      "Which drifting signals can be recovered at coarse spectral resolution?",
      "How do processing choices and initial channel position affect recovery and drift estimates?",
      "How can shared interference be identified without discarding unresolved ON-source structure?",
    ],
    methods: ["SETIcore and overlapping frequency windows", "Independent OFF-based calibration", "Power-spectrum injection tests", "Six-scan candidate assessment"],
    progress: [
      "Searched Green Bank Telescope galaxy fields using 20 settings per original group. Some groups used the revised pipeline throughout; others combined legacy interiors with corrected boundaries.",
      "Found the channel containing Voyager 1’s known carrier in all three target scans, with no matching reference detections in the tested configuration.",
      "Tested how calibration, detector-window size, and a signal’s position change recovery. The charts above show two small experiments.",
      "Compared all six scans around each candidate. Many reviewed features appear in both target and reference pointings, consistent with interference.",
      "Checked three broad features near the hydrogen line. Their profiles are consistent with Galactic hydrogen, assuming the input frequency frame used in the comparison.",
      "I converted radio time–frequency data into FITS images for NoiseChisel, using row normalization to reduce instrumental artifacts. I also published a tutorial on mid-resolution data.",
    ],
    nextSteps: [
      "Test more backgrounds and signal shapes, and measure false-positive rates.",
      "Look for verified replacement data and follow up unresolved candidates.",
      "Search for periodic signals and compare what each resolution can recover.",
    ],
    resources: [
      { label: "Try the Voyager mini-lab", cardLabel: "Voyager lab", href: "/observatory/voyager", detail: "Find the carrier and compare spectral resolution · Interactive", featured: true },
      { label: "Open my Voyager Colab tutorial", cardLabel: "Voyager tutorial", href: voyagerTutorial, detail: "A guided mid-resolution Voyager analysis with the ON/OFF cadence · Google Colab", featured: true },
      { label: "Watch REU talk", href: breakthroughListenTalkHref, detail: "My talk at the Breakthrough Listen Undergraduate Research Symposium · Video", featured: true },
      { label: "Mid-resolution SETI tutorial", href: "https://github.com/2xwlll/midres-tutorial", detail: "A notebook introduction to the data and workflow · GitHub" },
      { label: "View the search repository", cardLabel: "Search code", href: "https://github.com/2xwlll/midres_narrow", detail: "Mid-resolution narrowband search code and research materials · GitHub", featured: true },
    ],
  },
  {
    slug: "ml",
    contribution: {
      role: "Reusable scientific machine-learning workflows",
      work: ["Built synthetic-data generation and image-segmentation workflows for the AGN project.", "Implemented reusable augmentation, inference, and evaluation steps for reproducible experiments.", "Examined where models trained on simulated images transfer to observations, and where they fail."],
      evidence: "The ionization-cone repository and poster provide a concrete example of these methods in use.",
      scope: "This describes methods developed through my AGN work, rather than a separate independently validated astronomy model.",
    },
    title: "Machine Learning for Astronomy",
    eyebrow: "Scientific ML · computer vision · inference",
    summary: "I test whether models trained on simulations can recover useful measurements from real astronomical observations.",
    whyItMatters: "Machine learning can help astronomers measure shapes and signals across datasets too large to inspect by hand.",
    challenge: "Labeled observations are scarce, and simulations can miss noise and selection effects. Models that score well on simulated data can fail on real observations.",
    introduction: "I use examples with known properties to see which features survive preprocessing and which measurements a model can recover.",
    image: "/images/research/NGC7640_Injection.png",
    imageAlt: "Synthetic structure injected into an astronomical observation of NGC 7640",
    status: "Active research",
    stats: [
      { value: "4", label: "core validation methods" },
      { value: "Pixel-level", label: "segmentation predictions" },
      { value: "Synthetic → real", label: "transfer being tested" },
    ],
    questions: [
      "How can physical assumptions be built into training data and model design?",
      "When does a model generalize to real observations rather than memorize simulations?",
      "How should uncertainty and failure cases be communicated to astronomers?",
    ],
    methods: ["Deep learning", "Synthetic-data generation", "Signal injection", "Validation and interpretability"],
    progress: [
      "Generating controlled synthetic systems where geometry and physical parameters are known by construction.",
      "Using signal injection to test whether processing and recovery methods retain scientifically meaningful structure.",
      "Applying image segmentation to recover extended, irregular emission rather than only assigning a class label.",
      "Testing transfer from synthetic training data to real astronomical observations and examining where it fails.",
    ],
    nextSteps: [
      "Make uncertainty and failure modes first-class outputs of the analysis.",
      "Compare physically informed training strategies with simpler baselines.",
      "Turn reusable preprocessing, simulation, and evaluation code into documented research tools.",
    ],
    resources: [
      { label: "View the segmentation pipeline", href: "https://github.com/2xwlll/IonizationCone-Automation", detail: "A working example of physically informed machine learning · GitHub" },
    ],
  },
  {
    slug: "hwo",
    title: "Habitable Worlds Observatory",
    eyebrow: "Future direction · exoplanets · data post-processing",
    summary: "I’m interested in recovering faint exoplanet signals from direct images while preserving their brightness and spectra.",
    whyItMatters: "Separating a planet’s light from its star lets astronomers study the planet’s spectrum and look for atmospheric features.",
    challenge: "Even after a coronagraph suppresses starlight, residual speckles, detector effects, and background light can swamp the planet’s signal. Removing them can distort its measured brightness and spectrum.",
    introduction: "For NASA’s proposed Habitable Worlds Observatory, I’m interested in testing physically informed methods for removing residual starlight.",
    image: "/images/general/research-exoplanet.jpg",
    imageAlt: "Artist's view of a distant planetary system",
    status: "Future direction",
    stats: [
      { value: "3", label: "stages: suppress, recover, validate" },
      { value: "Faint planets", label: "signals to preserve" },
      { value: "Uncertainty", label: "must remain measurable" },
    ],
    questions: [
      "How can post-processing suppress residual starlight without erasing a planet signal?",
      "Where can ML complement established high-contrast imaging methods responsibly?",
      "How do we propagate processing uncertainty into claims about potentially habitable worlds?",
    ],
    methods: ["High-contrast imaging", "Data post-processing", "Signal recovery", "Uncertainty-aware ML"],
    progress: [
      "Defining this as a future direction that connects my interests in astronomical imaging, signal recovery, and physically informed machine learning.",
      "Building relevant experience through synthetic-data generation, controlled injection tests, segmentation, and validation on real observations.",
      "Following the computational problems that will shape future direct-imaging and exoplanet-characterization pipelines.",
    ],
    nextSteps: [
      "Develop a small high-contrast-imaging testbed using public or simulated data.",
      "Compare classical starlight-subtraction methods with uncertainty-aware ML approaches.",
      "Study how post-processing choices propagate into recovered planet brightness and spectra.",
    ],
  },
];

export const majorProjects = researchTopics.filter(topic => topic.slug === "agn" || topic.slug === "seti");

export function getResearchTopic(slug: string) {
  return researchTopics.find((topic) => topic.slug === slug);
}
