// All landing page copy lives here. Text in [brackets] is a placeholder:
// replace it with real event details before launch.

export const site = {
  name: "Bytes2Bots",
  eyebrow: "College Robotics Challenge",
  edition: "[Edition, dates]",
  description:
    "A two-round college robotics challenge. First, your team takes a timed quiz. Then the teams that qualify get hands-on: design, build, and run a robot.",
};

export const routes = {
  register: "/register",
  login: "/login",
};

export const navLinks = [
  { label: "Format", href: "#format" },
  { label: "Rules", href: "#rules" },
  { label: "Photos", href: "#photos" },
  { label: "Contact", href: "#contact" },
];

export const heroMeta = [
  { label: "Format", value: "2 rounds" },
  { label: "Round 01", value: "The Quiz" },
  { label: "Round 02", value: "Build & Run" },
  { label: "Team size", value: "[TBD]" },
];

export const rounds = [
  {
    index: "01",
    tag: "Round 01 — Qualifying",
    title: "The Quiz",
    summary:
      "A timed problem set sets the field. Scores on the leaderboard decide who advances — no robot required yet.",
    specs: [
      { label: "Mode", value: "[Online / on venue]" },
      { label: "Duration", value: "[TBD]" },
      { label: "Advance", value: "Top teams on the leaderboard" },
    ],
    dark: false,
  },
  {
    index: "02",
    tag: "Round 02 — Final",
    title: "Build & Run",
    summary:
      "Qualified teams design and build their robot to the brief, then put it to work on the arena task.",
    specs: [
      { label: "Build session", value: "[TBD]" },
      { label: "Arena task", value: "[Brief TBD]" },
      { label: "Judging", value: "[TBD]" },
    ],
    dark: true,
  },
];

export const steps = [
  {
    index: "01",
    title: "Register your team",
    text: "Team name and college. That's all it takes to claim your slot.",
  },
  {
    index: "02",
    title: "Add your members",
    text: "Invite everyone taking the quiz with you, each under their own login.",
  },
  {
    index: "03",
    title: "Play Round 01",
    text: "Take the quiz, climb the leaderboard, and earn your place in the build.",
  },
];

export const rules = [
  { title: "Eligibility", value: "[Who can enter — courses, years, colleges]" },
  { title: "Team size", value: "[Min / max members per team]" },
  { title: "Round format", value: "[Question count, time limits, build duration]" },
  { title: "Scoring & tie-breaks", value: "[How ranking is decided in each round]" },
  { title: "Fair play", value: "[Outside help, code reuse, disqualification]" },
  { title: "What to bring", value: "[Laptops, kits, tools, ID]" },
];

export const photos = [
  { label: "Photo 01", note: "Add image" },
  { label: "Photo 02", note: "Add image" },
  { label: "Photo 03", note: "Add image" },
  { label: "Photo 04", note: "Add image" },
];

export const contacts = [
  { label: "Email", value: "[Contact email]", kind: "email" },
  { label: "Phone", value: "[Contact number]", kind: "phone" },
  { label: "Venue", value: "[College or venue address]", kind: "venue" },
] as const;
