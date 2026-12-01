// Every word on the page, in one place. Facts come from Nabeeha's public
// LinkedIn and from her own first draft of this site (nabeeha19.github.io,
// imported 2026-11-14). A value left null is a slot: the page marks it, never
// guesses it.

export const slots = {
  // files from her first site's assets folder (nabeeha19.github.io), copied to site/public/assets
  cv: "/assets/Nabeeha_Mahanta_CV.pdf",
  poster: "/assets/CME_poster.pdf",
  photo: "/assets/photo.jpg",
  charts: { dst: "/assets/cme-dst.png", speed: "/assets/cme-speed-correlation.png", sources: "/assets/cme-source-heatmap.png" },
};

export const person = {
  name: "Nabeeha Mahanta",
  sentence: "Astrophysics researcher and data analyst, working with Milky Way star clusters and business data.",
  email: "nabeehamahanta03@gmail.com",
  linkedin: "https://www.linkedin.com/in/nabeehamahanta/",
  github: "https://github.com/nabeeha19",
  instagram: "https://www.instagram.com/nabeeha19/",
  place: "Canberra, Australia",
  open: "Open to research collaborations, data projects and good conversations about the universe.",
};

export const about = {
  // the draft's About, tightened: the facts it repeats (the MSc question, the
  // CME work, the Metroll role) are told in full in Research and Experience
  lead: "As a kid I admired the stars and was sure I'd go to one someday. I'm still working on that. For now, I study them.",
  paras: [
    "Before ANU I completed a First-Class BSc in Astrophysics at Aberystwyth University in Wales. At Metroll I untangle messy business data with SQL, Python and Excel: the same problem-solving as analysing star clusters. I plan to do a PhD once I've gained more industry experience.",
  ],
  facts: [
    ["Currently", "MSc (Advanced), ANU"],
    ["Day job", "Data Analyst, Metroll"],
    ["Research", "Star clusters and space weather"],
    ["Next", "A PhD in astrophysics"],
    ["Based in", "Canberra, Australia"],
  ],
};

export const research = {
  lede: "My research uses large datasets to study star clusters in the Milky Way and eruptions from the Sun.",
  msc: {
    label: "MSc research, Research School of Astronomy and Astrophysics, ANU, 2026 to now",
    status: "In progress, results coming soon",
    title: "A Gaia-based framework for measuring stellar mass functions in Milky Way star clusters",
    question: "How many massive stars does a cluster form compared with low-mass ones, and is that ratio the same everywhere?",
    // the title and question already say what the framework does and tests
    paras: [
      "The hard part is getting the counts right: correcting for stars Gaia misses (observational incompleteness) and for unresolved binaries that pass as single, brighter stars.",
    ],
    tags: ["Gaia DR3", "Star clusters", "Python", "Completeness corrections", "Binary stars"],
  },
};

// The hero still is frozen at this moment by design/observatory/freeze.mjs;
// the numbers are what solar.mjs gives for it. Once the live dome runs, the
// telescope follows the pointer and the caption says so instead.
export const plate = {
  live: "Plate 1. A solar dome, Canberra. The telescope follows your pointer.",
  caption: "Plate 1. Canberra, 12 November, 07:30 AEDT. Sun at 99° azimuth, 19° up.",
  alt: "A solar observatory's dome drawn in 3D, its slit open toward the morning Sun and the telescope raised to it.",
  // Dark mode shows the same dome at night, frozen with --theme dark.
  night: {
    caption: "Plate 1. Canberra, 12 November, 23:30 AEDT. Sun 34° below the horizon, telescope parked.",
    alt: "The same observatory dome at night, seen from behind, its slit turned away toward the Sun below the horizon.",
  },
};

// Figure 2 is a schematic of the central finding, drawn from the abstract;
// it is not data and says so.
export const cme = {
  label: "Figure 2",
  caption: "Schematic, not to scale. An eruption near disk centre travels along the Sun–Earth line; one from the limb leaves at an angle.",
  keys: [
    { cl: "centre", text: "From near disk centre: Earth-directed" },
    { cl: "limb", text: "From the limb: passes Earth by" },
  ],
};

export const paper = {
  label: "BSc research, Aberystwyth University, 2024 to 2025",
  title: "Relationship between coronal mass ejection observables near the Sun and measurements near Earth",
  byline: "Nabeeha Mahanta. Supervised by Huw Morgan.",
  abstract:
    "This study paired 292 coronal mass ejections with the interplanetary structures they became, across Solar Cycles 23 to 25. Sources came from SOHO, STEREO and Solar Monitor, shapes and speeds from GCS modelling, and near-Earth data from NASA OMNIWeb, with the CDAW and Richardson and Cane catalogues.",
  findingDetail:
    "Eruptions near disk centre more often produced Earth-impacting ICMEs, with stronger geomagnetic effects, so source location should weigh in space-weather prediction and monitoring.",
  keywords: "Heliophysics, coronal mass ejections, ICMEs, space weather, GCS modelling",
  figure: { number: "292", caption: "CME–ICME pairs analysed, Solar Cycles 23 to 25." },
  finding: "Where an eruption leaves the Sun shapes whether, and how hard, it reaches Earth.",
  findingNote: "The central finding",
  // from the draft: what the eruptions did on the way to Earth
  plain: "Coronal mass ejections are huge eruptions of plasma from the Sun. The solar wind reshapes them on the way to Earth, so their impact is hard to predict.",
  correlations: [
    { r: "0.69", what: "CME speed near the Sun against transit speed" },
    { r: "−0.50", what: "Transit speed against storm strength (minimum Dst)" },
  ],
  result: "Faster CMEs near the Sun arrive faster and tend to drive stronger geomagnetic storms.",
  charts: [
    { key: "dst", caption: "Faster CMEs drive stronger geomagnetic storms (more negative Dst).", alt: "Scatter plot of CME transit velocity against minimum Dst index for 280 CMEs, correlation −0.50", wide: true },
    { key: "speed", caption: "Near-Sun speed predicts transit speed.", alt: "Near-Sun CME speed against transit speed, Pearson r = 0.69" },
    { key: "sources", caption: "Where on the Sun the CMEs came from.", alt: "Heatmap of the source locations of 272 CMEs on the solar disk, by latitude and longitude" },
  ],
  tools: ["Python", "Jupyter", "Plotly", "JHelioviewer", "GCS modelling"],
};

export const languages = [
  { word: "English", english: "English", lang: "en", size: 120, level: "Native or bilingual", face: "display" },
  { word: "हिन्दी", english: "Hindi", lang: "hi", size: 96, level: "Native or bilingual", face: "devanagari" },
  { word: "বাংলা", english: "Bengali", lang: "bn", size: 76, level: "Native or bilingual", face: "bengali" },
  { word: "Français", english: "French", lang: "fr", size: 58, level: "Limited working", face: "display" },
];

export const experience = [
  {
    when: "Jun 2026 to now", role: "Data Analyst", org: "Metroll",
    points: [
      "Analyse sales, inventory, order and invoice data, and report on branch, rep and rebate performance",
      "Built a desktop app that turns invoices into Excel sheets",
      "Clean data in SQL, Python and Excel; present to technical and non-technical teams",
    ],
  },
  {
    when: "Jan 2024 to Jan 2025", role: "Research Assistant (internship)", org: "Aberystwyth University",
    points: [
      "Modelled coronal mass ejections with the Graduated Cylindrical Shell (GCS) model",
      "Built and managed a catalogue of interplanetary CMEs (ICMEs)",
      "Presented the research results",
    ],
  },
  {
    when: "Oct 2022 to Mar 2023", role: "Physics Mentor", org: "Cardiff University (remote)",
    points: ["Mentored school students and supervised mentoring projects across Wales"],
  },
];

export const education = [
  { when: "2026 to 2028", what: "MSc (Advanced), Astronomy and Astrophysics", where: "The Australian National University", note: "In progress" },
  { when: "2021 to 2025", what: "BSc, Astrophysics", where: "Aberystwyth University, UK", note: "First-Class Honours" },
];

export const skills = [
  { group: "Data and code", items: ["Python", "SQL", "Excel", "Jupyter", "Plotly", "Data visualisation", "Statistics"] },
  { group: "Astronomy", items: ["Gaia DR3", "GCS modelling", "SOHO and STEREO", "CDAW", "Observing proposals"] },
  { group: "Communication", items: ["Presenting", "Mentoring", "Science writing"] },
];

export const notes = {
  lede: "Short, plain-language pieces about space science and my research.",
  items: [
    { n: "001", title: "The Sun sneezes. Should Earth worry?", text: "What a coronal mass ejection is, how it crosses 150 million km, and why some hit us harder than others." },
    { n: "002", title: "Counting stars is harder than it sounds", text: "Why astronomers miss stars, mistake two stars for one, and how we correct for both." },
  ],
  status: "Coming soon",
};

// Off duty. The travel map is the draft's own: [name, latitude, longitude,
// label dx, label dy, home, star nudge x, y], projected the same way; India is home.
export const offDuty = {
  lede: "What I do away from research and work.",
  places: [
    ["Isle of Man", 54.2, -4.5, -118, 6], ["United Kingdom", 52.5, -1.5, 14, 26],
    ["India", 28.6, 77.2, -54, 34, true], ["Nepal", 27.7, 85.3, 12, -14],
    ["Hong Kong", 22.3, 114.2, 14, -6], ["Macau", 22.2, 113.5, 14, 26, false, -6, 26], ["Vietnam", 21.0, 105.8, -78, -14],
    ["Thailand", 13.8, 100.5, -84, 8], ["Singapore", 1.35, 103.8, 14, 10], ["Japan", 35.7, 139.7, -56, -16],
    ["Papua New Guinea", -9.4, 147.2, -160, 34], ["Australia", -35.3, 149.1, -100, 8],
  ],
  links: [[0, 1], [1, 2], [2, 3], [3, 6], [6, 5], [5, 4], [4, 9], [6, 7], [7, 8], [8, 10], [10, 11]],
  pastimes: [
    { title: "Movie nights", text: "Any genre, as long as it hooks me. My forever rewatch is", film: "3 Idiots", after: ": funny, and proof you can become whatever you want." },
    { title: "Eating my way around", text: "I get to know a city through its food, and never say no to a pain au chocolat." },
    { title: "Comedy shows", text: "Live stand-up is my reset button. Samay Raina is a long-time favourite." },
    { title: "Former rifle shooter", text: "I qualified for nationals but missed them for exams. If I weren't a scientist, I'd be a shooter." },
  ],
  facts: [
    "I've studied in India, Wales and Australia.",
    "I speak English, Hindi and Bengali, plus some French.",
    "I've been to Papua New Guinea and the Isle of Man.",
    "I analysed 292 solar eruptions to see which ones hit Earth hardest.",
    "As a kid I was convinced I'd visit a star one day. Still on the to-do list.",
    "I've mentored physics students in schools across Wales.",
    "I built a catalogue of interplanetary coronal mass ejections as an undergrad.",
    "My favourite way to learn a new city: eat my way through it.",
    "I qualified for nationals in rifle shooting, but had to skip them for exams.",
    "If I weren't a scientist, I'd be a sport shooter.",
    "I once sat on a bench in the UK for hours, just watching the northern lights.",
    "Pulsars are the scariest thing in space to me. Listen to one spinning and you'll see why.",
    "Mercury fascinates me: it's a one-plate planet, with a single shell for a crust.",
    "I'll watch any genre, from horror to romance to sci-fi, as long as it hooks me. My comfort rewatch is 3 Idiots.",
    "I'll never say no to a pain au chocolat.",
    "Dream team to join: the one that finally finds aliens.",
    "I built a desktop app that turns invoices into Excel spreadsheets.",
    "The North Star got me hooked on astronomy, on a beach in Papua New Guinea.",
  ],
};
