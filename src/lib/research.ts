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
      evidence: "The Kyoto poster documents the original NGC 1068 example. The angle challenge shows the paired December simulations and the full test results.",
      scope: "The controlled gas experiments measure synthetic recovery. The NGC 1068 example is a proof of concept for observations. My contributions sit within the collaborative UTSA MAE research effort.",
    },
    shortTitle: "AGN",
    title: "Active Galactic Nuclei",
    eyebrow: "Galaxies · black holes · feedback",
    summary: "I use machine learning to trace ionization cones and measure their projected geometry in simulated and observed galaxies.",
    whyItMatters: "Ionization cones trace where radiation from an accreting supermassive black hole escapes. Their shape and extent can reveal how the nucleus is obscured and how its radiation affects gas in the host galaxy.",
    challenge: "Clumpy gas, projection effects, galaxy light, and noise obscure cone boundaries. Manual tracing and model fitting are hard to apply consistently across large samples.",
    introduction: "I simulate cones with known geometry and change one feature of the light at a time. A U-Net predicts the footprint and nucleus location. I use both predictions to estimate the projected axis, full opening and extent.",
    image: "/images/research/ngc1068_prediction.png",
    imageAlt: "Model prediction for the active galaxy NGC 1068",
    status: "Active research",
    featuredResult: {
      title: "What happens when the edges fade?",
      summary: "In a December 2026 synthetic test, retraining on gas with softer edges improved pixel overlap but increased the error in the full projected opening. Both models saw the same 205 scenes with cones.",
      measurements: [
        { value: "0.769 → 0.879", label: "Mean mask overlap (IoU)" },
        { value: "9.00° → 11.13°", label: "Mean absolute opening error" },
      ],
    },
    stats: [
      { value: "205", label: "scenes with cones" },
      { value: "0.879", label: "mean mask overlap (IoU)" },
      { value: "11.13°", label: "mean absolute opening error" },
    ],
    validation: {
      label: "Synthetic test · Retrained model on soft gas",
      observation: "Retraining improved pixel overlap but increased opening error from 9.00° to 11.13°.",
    },
    questions: [
      "How reliably can ionization cones be identified across large, heterogeneous samples?",
      "What can cone geometry reveal about obscuration and the orientation of an AGN?",
      "How do these energetic regions influence gas in their host galaxies?",
    ],
    methods: ["Astronomical image analysis", "Synthetic AGN systems", "Segmentation and morphology", "Physically motivated ML"],
    progress: [
      "I built a U-Net pipeline to predict cone masks and estimate the nucleus location. The geometric fitter measures the projected opening around that location.",
      "The Kyoto poster reports a validation on 1,000 synthetic images. Mean IoU was 0.647 ± 0.199, position-angle error was 3.7° ± 2.7° and opening-angle error was 13.1° ± 7.1°.",
      "In the Kyoto poster’s NGC 1068 Hubble example, the position-angle error was 3.4% and the opening-angle error was 57.6% relative to the poster’s reference values.",
      "I tested how the nucleus estimate affects the angle fit. Supplying the true center heatmap with the retrained mask reduced mean opening error from 11.13° to 2.54° on simulated soft gas.",
      "I compared simulated gas with Hubble [O III] emission in NGC 1068 and Circinus. Within 360 pc, the opposite sector contained 24% as much positive residual light as the near sector in NGC 1068 and 39% in Circinus. The simulated median ratios exceeded 90% in both comparisons.",
    ],
    nextSteps: [
      "Hold the gas fixed to investigate center localization, then test unequal lobe brightness in a separate experiment.",
      "Add galaxy light and observing effects one at a time. The current 64 × 64 simulations contain only gas emission on a black background.",
      "Test transfer to nearby Seyfert galaxies using the JWST NIRCam F187N and Hubble [O III] workflows.",
    ],
    resources: [
      { label: "Measure simulated cones", cardLabel: "Guess the opening", href: "/observatory/cones/angles", detail: "Compare your angle with two U-Nets · Interactive", featured: true },
      { label: "Try the cone mini-lab", cardLabel: "Trace NGC 1068", href: "/observatory/cones", detail: "Mark a cone, reveal a frozen prediction, and inspect the comparison · Interactive", featured: true },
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
    summary: "What might we find in an overlooked view of the radio sky? I searched archival Breakthrough Listen observations toward nearby galaxies for drifting radio signals.",
    whyItMatters: "A radio search is only as useful as the signals it can find. Mid-resolution data give us a faster view of the sky, with wider frequency channels.",
    challenge: "Those wide channels can hide a signal’s drift. I use known signals, controlled injections, and reference pointings to see what survives the search.",
    introduction: "This project grew from my 2026 Breakthrough Listen REU at UC Berkeley. I adapted a search for steady radio signals and checked the features around each candidate.",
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
      "Searched Green Bank Telescope galaxy fields using 20 settings per original group. Some groups used the revised pipeline throughout; others combined legacy interiors with corrected boundaries.",
      "Found the channel containing Voyager 1’s known carrier in all three target scans, with no matching reference detections in the tested configuration.",
      "Tested how calibration, detector-window size, and a signal’s position change recovery. The charts above show two small experiments.",
      "Compared all six scans around each candidate. Many reviewed features appear in both target and reference pointings, consistent with interference.",
      "Checked three broad features near the hydrogen line. Their profiles are consistent with Galactic hydrogen, assuming the input frequency frame used in the comparison.",
      "Built a separate NoiseChisel workflow and a tutorial for exploring mid-resolution data.",
    ],
    nextSteps: [
      "Test more backgrounds and signal shapes, and measure false-positive rates.",
      "Look for verified replacement data and follow up unresolved candidates.",
      "Search for periodic signals and compare what each resolution can recover.",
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
