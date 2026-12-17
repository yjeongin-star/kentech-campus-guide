/* =========================================================
   data.js
   All content used by the site lives here, so text can be
   updated without touching the page logic in script.js.
   Facts are based on public news reports about KENTECH
   (see README "Content sources").
   ========================================================= */

/* ---------- Campus buildings (Campus Explorer page) ---------- */
const BUILDINGS = [
  {
    id: "lecture1",
    name: "Administration & Lecture Building I",
    category: "study",
    status: "Open",
    since: "Feb 2022",
    summary: "The first building on campus, completed for KENTECH's opening in March 2022.",
    details: [
      "Built as the core facility for the university's opening.",
      "Holds administrative offices and lecture space.",
      "Good first stop to get a feel for where the school started."
    ],
    visitTip: "Start your visit here to see where KENTECH began."
  },
  {
    id: "lecture2",
    name: "Administration & Lecture Building II",
    category: "study",
    status: "Open",
    since: "Feb 2024",
    summary: "Main teaching building with advanced lecture rooms, ALC classrooms and a large auditorium.",
    details: [
      "ALC = Active Learning Classroom, a room designed for group work and discussion instead of one-way lectures.",
      "With this building, all undergraduate classes can be held on campus.",
      "Completed together with the Data Center and the main sports field."
    ],
    visitTip: "Peek into an ALC classroom to see how team-based classes work."
  },
  {
    id: "datacenter",
    name: "Data Center",
    category: "research",
    status: "Open",
    since: "Feb 2024",
    summary: "Campus computing facility completed in the same phase as Lecture Building II.",
    details: [
      "Part of the first construction phase (administration and education facilities).",
      "Supports the computing side of research such as Energy AI."
    ],
    visitTip: "Good to know about if you are interested in the Energy AI field."
  },
  {
    id: "rc",
    name: "RC (Residential College)",
    category: "living",
    status: "Open",
    since: "Feb 2025",
    summary: "Undergraduate dormitory where living and learning happen in one place.",
    details: [
      "1 basement floor and 7 floors above ground, for up to 520 residents.",
      "Floors 1–2: RC seminar rooms, group activity rooms, a music room, a multipurpose room and 24-hour study lounges.",
      "Floors 3–7: rooms and lounges for residents.",
      "Shared laundry room and parcel room.",
      "Uses solar, geothermal energy and BEMS (Building Energy Management System) to cut energy use."
    ],
    visitTip: "Ask a student about RC programs: this is where campus community life happens."
  },
  {
    id: "welfare",
    name: "Welfare Building (Dining Hall & GYM)",
    category: "food",
    status: "Open",
    since: "Feb 2025",
    summary: "Student dining hall and indoor gym, directly connected to the RC.",
    details: [
      "1st floor: student dining hall with about 360 seats.",
      "2nd floor: indoor GYM with a GX (group exercise) room, showers and changing rooms.",
      "Connected to the RC by an outdoor deck on the 2nd floor.",
      "The dining hall opens to the outside, so it can also host large events."
    ],
    visitTip: "Plan your visit around lunch and try the student dining hall."
  },
  {
    id: "field",
    name: "Main Sports Field",
    category: "food",
    status: "Open",
    since: "Feb 2024",
    summary: "Outdoor field for sports, events and club activities.",
    details: [
      "Completed in February 2024 together with Lecture Building II.",
      "Used for outdoor sports and campus events."
    ],
    visitTip: "A nice open spot to take photos of the campus."
  },
  {
    id: "research1",
    name: "Research Building 1",
    category: "research",
    status: "Open",
    since: "Late 2025",
    summary: "Research labs that brought groups working off campus onto the main campus.",
    details: [
      "Completed at the end of 2025.",
      "Research functions that were spread across other locations moved here.",
      "Undergraduates can join labs here as undergraduate researchers."
    ],
    visitTip: "Interested in research? This is where labs for the six fields are."
  },
  {
    id: "studentunion",
    name: "Library & Student Union",
    category: "study",
    status: "New",
    since: "2026",
    summary: "New buildings for studying, student clubs and campus life.",
    details: [
      "Scheduled for 2026 in the campus construction plan.",
      "Expected to become a symbol of the campus, together with the RC.",
      "Check the official KENTECH website for current opening hours."
    ],
    visitTip: "Ask the student ambassadors which spaces are open on the day of your visit."
  },
  {
    id: "phase3",
    name: "Research Building 2 & Graduate Housing",
    category: "upcoming",
    status: "Planned",
    since: "2027",
    summary: "The last buildings planned to complete the main campus.",
    details: [
      "Planned for 2027 according to the campus construction plan.",
      "Will add more research space and housing for graduate students."
    ],
    visitTip: "Not open yet. Come back after 2027 to see the finished campus."
  }
];

const CATEGORY_LABELS = {
  all: "All",
  study: "Study",
  living: "Living",
  research: "Research",
  food: "Food & Sports",
  upcoming: "Coming Soon"
};

/* ---------- Six research fields (Fields page) ---------- */
const FIELDS = {
  ai: {
    name: "Energy AI",
    color: "#7c5cff",
    short: "Using data and AI to predict, control and optimize energy systems.",
    topics: ["Forecasting solar and wind power output", "AI for faster materials discovery", "Smart control of buildings and grids"],
    goodFor: "You enjoy coding, math and finding patterns in data."
  },
  materials: {
    name: "Energy Materials",
    color: "#ff8a3d",
    short: "Designing new materials for solar cells, batteries and other energy devices.",
    topics: ["Next-generation solar cells (e.g. perovskite)", "Battery electrode materials", "Analyzing crystal structures and defects"],
    goodFor: "You like chemistry, hands-on lab work and seeing how atoms decide properties."
  },
  hydrogen: {
    name: "Hydrogen Energy",
    color: "#21b6c9",
    short: "Producing, storing and using hydrogen as a clean fuel.",
    topics: ["Water electrolysis for green hydrogen", "Fuel cells", "Hydrogen storage and transport"],
    goodFor: "You are curious about electrochemistry and clean fuels for transport and industry."
  },
  grid: {
    name: "Next-Generation Grid",
    color: "#f2c230",
    short: "Building power grids that can handle renewables, storage and electric vehicles.",
    topics: ["Microgrids", "Power electronics and power semiconductors", "Energy storage on the grid"],
    goodFor: "You like electrical engineering, circuits and large systems."
  },
  climate: {
    name: "Environment & Climate Technology",
    color: "#3fbf6f",
    short: "Technologies that reduce emissions and help society respond to climate change.",
    topics: ["Carbon capture and utilization", "Carbon-neutral buildings and cities", "Measuring environmental impact"],
    goodFor: "You care about climate issues and want to connect science with society."
  },
  fusion: {
    name: "Nuclear Fusion",
    color: "#ff5c8a",
    short: "Working toward fusion energy, the reaction that powers the sun.",
    topics: ["Plasma physics", "Materials that survive extreme heat", "Fusion reactor engineering"],
    goodFor: "You love physics and long-term, high-impact challenges."
  }
};

/* ---------- Field Finder quiz ----------
   Each answer gives points to one or more fields.
   The field with the highest total is the result. */
const QUIZ = [
  {
    q: "Which school subject do you enjoy the most?",
    options: [
      { text: "Math / Computer science", points: { ai: 2, grid: 1 } },
      { text: "Chemistry", points: { materials: 2, hydrogen: 1 } },
      { text: "Physics", points: { fusion: 2, grid: 1 } },
      { text: "Earth science / Biology", points: { climate: 2 } }
    ]
  },
  {
    q: "Where would you rather spend a research day?",
    options: [
      { text: "In front of a computer, training a model", points: { ai: 2 } },
      { text: "In a wet lab, making samples", points: { materials: 2, hydrogen: 1 } },
      { text: "Testing circuits and devices", points: { grid: 2 } },
      { text: "At a large facility with big machines", points: { fusion: 2 } }
    ]
  },
  {
    q: "Which energy news headline would you click first?",
    options: [
      { text: "\"Record-efficiency solar cell announced\"", points: { materials: 2 } },
      { text: "\"First hydrogen-powered steel plant\"", points: { hydrogen: 2, climate: 1 } },
      { text: "\"Fusion reactor runs longer than ever\"", points: { fusion: 2 } },
      { text: "\"AI cuts a city's power bill by 15%\"", points: { ai: 2, grid: 1 } }
    ]
  },
  {
    q: "What kind of impact do you want your work to have?",
    options: [
      { text: "Make energy systems smarter", points: { ai: 1, grid: 2 } },
      { text: "Invent a new material or device", points: { materials: 2 } },
      { text: "Help cut carbon emissions fast", points: { climate: 2, hydrogen: 1 } },
      { text: "Solve a problem that could change everything", points: { fusion: 2 } }
    ]
  },
  {
    q: "Pick a team project you'd enjoy.",
    options: [
      { text: "Build an app that predicts tomorrow's solar output", points: { ai: 2 } },
      { text: "Design a mini fuel-cell car", points: { hydrogen: 2 } },
      { text: "Plan a carbon-neutral campus", points: { climate: 2, grid: 1 } },
      { text: "Simulate plasma in a magnetic field", points: { fusion: 2 } }
    ]
  }
];

/* ---------- Visit Planner: stops by interest ---------- */
const INTERESTS = {
  classes: { label: "Classes & study spaces", stops: ["lecture1", "lecture2", "studentunion"] },
  dorm: { label: "Dorm life", stops: ["rc"] },
  research: { label: "Research labs", stops: ["research1", "datacenter"] },
  food: { label: "Food & sports", stops: ["welfare", "field"] }
};

/* ---------- FAQ (Visit page) ---------- */
const FAQ = [
  {
    q: "Where is KENTECH?",
    a: "In Bitgaram Innovation City, Naju, Jeollanam-do, South Korea (21 Kentech-gil, Naju-si)."
  },
  {
    q: "When did KENTECH open?",
    a: "KENTECH held its first entrance ceremony in March 2022 and its first graduation ceremony in February 2026."
  },
  {
    q: "What can I study at KENTECH?",
    a: "Undergraduates belong to the Department of Energy Engineering and study across six fields: Energy AI, Energy Materials, Hydrogen Energy, Next-Generation Grid, Environment & Climate Technology and Nuclear Fusion. Try the Field Finder quiz to see which one fits you."
  },
  {
    q: "How many undergraduates are admitted each year?",
    a: "About 110 undergraduates per year (as reported in 2025). Check the official admissions page for the current number."
  },
  {
    q: "Do undergraduates live on campus?",
    a: "Yes. Undergraduates live in the RC (Residential College) dormitory, which opened in February 2025 and can house up to 520 students."
  },
  {
    q: "Where do students eat and exercise?",
    a: "For food, the Welfare Building next to the RC has a dining hall with about 360 seats on the 1st floor and an indoor GYM with a GX room on the 2nd floor."
  },
  {
    q: "Is the campus finished?",
    a: "Not yet. Research Building 2 and graduate housing are planned for 2027, which will complete the main campus."
  },
  {
    q: "Is this the official KENTECH website?",
    a: "No. This is an unofficial guide made for a class project. For admissions and official notices, visit kentech.ac.kr."
  }
];
