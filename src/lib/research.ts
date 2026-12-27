import { breakthroughListenTalkHref, kyotoPosterHref } from "@/lib/cv";
import { voyagerTutorial } from "@/lib/labs";

export type ResearchTopic = {
  slug: string;
  shortTitle: string;
  title: string;
  eyebrow: string;
  summary: string;
  whyItMatters: string;
  challenge: string;
  introduction: string;
  image: string;
  imageAlt: string;
  status: string;
  stats: { value: string; label: string }[];
  featuredResult?: { title: string; summary: string; measurements: { value: string; label: string }[] };
  validation?: { label: string; observation: string };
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
    contribution: {
      role: "Image simulation and segmentation pipeline development",
      work: ["Developed a modular Python framework for synthetic images, augmentation, U-Net training, inference, and evaluation.", "Applied image-processing and geometry measurements to connect segmentation outputs with AGN morphology.", "Presented this work at the Kyoto Torus Workshop and UTSA research symposia."],
      evidence: "The poster reports the synthetic validation and NGC 1068 proof of concept. The linked repository exposes the analysis code.",
      scope: "Synthetic validation and an observational proof of concept; transfer to larger observational samples remains a research question. My contributions sit within the collaborative UTSA MAE research effort.",
    },
    shortTitle: "AGN",
    title: "Active Galactic Nuclei",
    eyebrow: "Galaxies · black holes · feedback",
    summary: "I use machine learning to trace ionization cones in telescope images of active galaxies.",
    whyItMatters: "Ionization cones trace where radiation from an accreting supermassive black hole escapes. Their shape and extent can reveal how the nucleus is obscured and how its radiation affects gas in the host galaxy.",
    challenge: "Clumpy gas, projection effects, galaxy light, and noise obscure cone boundaries. Manual tracing and model fitting are hard to apply consistently across large samples.",
    introduction: "I train a model on simulated cones with known geometry, then test whether it can recover cone angles from telescope images.",
    image: "/images/research/ngc1068_prediction.png",
    imageAlt: "Model prediction for the active galaxy NGC 1068",
    status: "Active research",
    featuredResult: {
      title: "Tracing the cone in NGC 1068",
      summary: "On a Hubble image, my model recovered the cone’s direction more closely than its opening angle. The errors are relative to the reference values in my Kyoto poster.",
      measurements: [
        { value: "3.4%", label: "Position-angle error" },
        { value: "57.6%", label: "Opening-angle error" },
      ],
    },
    stats: [
      { value: "1,000", label: "synthetic validation images" },
      { value: "0.647", label: "mean intersection-over-union" },
      { value: "3.7°", label: "mean position-angle error" },
    ],
    validation: {
      label: "Synthetic validation",
      observation: "On a Hubble image of NGC 1068, the model recovered the cone’s direction more closely than its opening angle.",
    },
    questions: [
      "How reliably can ionization cones be identified across large, heterogeneous samples?",
      "What can cone geometry reveal about obscuration and the orientation of an AGN?",
      "How do these energetic regions influence gas in their host galaxies?",
    ],
    methods: ["Astronomical image analysis", "Synthetic AGN systems", "Segmentation and morphology", "Physically motivated ML"],
    progress: [
      "Built a U-Net semantic-segmentation pipeline that produces pixel-level masks of diffuse ionized emission.",
      "Validated on 1,000 synthetic inputs, reaching a mean intersection-over-union of 0.647 ± 0.199, a mean position-angle error of 3.7° ± 2.7°, and a mean opening-angle error of 13.1° ± 7.1°.",
      "The NGC 1068 test exposed sensitivity to brightness structure and simplified synthetic training data.",
      "Applying trained models to JWST NIRCam and MIRI observations to test generalization from simulated to observational data.",
      "Modeling AGN torus and polar-wind emission with FortesFit, CAT3D, CAT3D-Wind, and CLUMPY, using forward modeling and image deconvolution to interpret dust geometry.",
    ],
    nextSteps: [
      "Expand testing to the full GATOS sample and other nearby Seyfert galaxies.",
      "Improve synthetic-image realism through host-galaxy extinction, line-of-sight projection, and the proposed use of CLOUDY emission models.",
      "Test how robustly recovered morphology can support large, consistently analyzed AGN samples.",
    ],
    resources: [
      { label: "Try the cone mini-lab", cardLabel: "Cone lab", href: "/observatory/cones", detail: "Mark a cone, reveal a frozen prediction, and inspect the comparison · Interactive", featured: true },
      { label: "View research poster", cardLabel: "Poster (PDF)", href: kyotoPosterHref, detail: "Methods, validation results, and the NGC 1068 proof of concept · PDF", featured: true },
      { label: "View the analysis code", cardLabel: "GitHub", href: "https://github.com/2xwlll/IonizationCone-Automation", detail: "Synthetic data, U-Net segmentation, and geometric measurements · GitHub", featured: true },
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
    shortTitle: "SETI",
    title: "Searching for technosignatures in mid-resolution radio data",
    eyebrow: "Radio astronomy · nearby galaxies · signal recovery",
    summary: "I developed and tested a search for drifting radio carriers in archival Breakthrough Listen observations of nearby galaxy fields.",
    whyItMatters: "A search covers more than a list of targets: it depends on which signals its data and algorithms can actually recover. Mid-resolution observations provide faster time sampling than conventional fine-resolution spectra, alongside wider frequency channels.",
    challenge: "Coarse channels can obscure a carrier’s drift, while computational boundaries and interference complicate detection. Injection tests and comparisons across target and reference pointings help reveal these limitations.",
    introduction: "This project grew from my 2026 Breakthrough Listen REU at UC Berkeley. I adapted a continuous-wave search for Green Bank Telescope mid-resolution data and assessed detections in their surrounding spectral context.",
    image: "/images/research/spliced_blc00010203040506o7o0111213141516o7o021222324252627_guppi_59046_81310_DIAG_VOYAGER-1_0015.rawspec.0002_waterfall.png",
    imageAlt: "Radio waterfall plot of a Voyager 1 observation",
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
      "Searched the available Green Bank Telescope galaxy-field data with 20 drift-limit and detection-threshold configurations per original group. The completed snapshot includes fully revised processing and legacy interiors supplemented by corrected boundary searches.",
      "Recovered the mid-resolution channel containing the known Voyager 1 carrier in three ON observations, with no matching OFF detections in the tested configuration.",
      "In a paired ±5 Hz/s injection test, recovery in 3,072-channel detector blocks rose from 4/16 with a running median to 16/16 with OFF-template calibration plus a running median. This is a small development comparison, not a calibrated false-positive test.",
      "Compared spectral and time structure across all six scans. Many reviewed components appear in both ON and OFF data and are consistent with interference; a shared feature does not automatically explain every nearby ON component.",
      "Followed up broad features near the hydrogen line in three galaxy fields. Their profiles are consistent with Galactic H I in an EBHIS comparison under a conditional frequency-frame assumption.",
      "Also explored a separate NoiseChisel workflow and developed a tutorial for working with mid-resolution observations.",
    ],
    nextSteps: [
      "Measure sensitivity and false-positive behavior across more backgrounds, signal morphologies, and shortened scans.",
      "Resolve outstanding time-coverage gaps where verified replacement data are available, and retain ambiguous candidate associations for follow-up.",
      "Investigate periodic signals and quantify when mid-resolution and fine-resolution searches recover complementary signals.",
    ],
    resources: [
      { label: "Try the Voyager mini-lab", cardLabel: "Voyager lab", href: "/observatory/voyager", detail: "Find the carrier and compare spectral resolution · Interactive", featured: true },
      { label: "Open my Voyager Colab tutorial", cardLabel: "Colab tutorial", href: voyagerTutorial, detail: "A guided mid-resolution Voyager analysis with the ON/OFF cadence · Google Colab", featured: true },
      { label: "Watch REU talk", href: breakthroughListenTalkHref, detail: "My talk at the Breakthrough Listen Undergraduate Research Symposium · Video", featured: true },
      { label: "Open the MidRes tutorial", href: "https://github.com/2xwlll/midres-tutorial", detail: "A notebook introduction to the data and workflow · GitHub" },
      { label: "View the search repository", href: "https://github.com/2xwlll/midres_narrow", detail: "Mid-resolution narrowband search code and research materials · GitHub" },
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
    shortTitle: "ML",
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
    shortTitle: "HWO",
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

export function getResearchTopic(slug: string) {
  return researchTopics.find((topic) => topic.slug === slug);
}
