// All landing page copy lives here. Text in [brackets] is a placeholder:
// replace it with real event details before launch.

export const site = {
  name: "Bytes2Bots",
  eyebrow: "College Robotics Challenge",
  host: "IEEE RAS, LNMIIT",
  fest: "Plinth Fest",
  description:
    "Bytes2Bots is a two-round college robotics challenge hosted by IEEE RAS at LNMIIT. First, your team takes a timed quiz. Then the teams that qualify get hands-on: design, build, and run a robot.",
};

export const routes = {
  register: "/register",
  login: "/login",
};

export const navLinks = [
  { label: "Format", href: "#format" },
  { label: "Rules", href: "#rules" },
  { label: "Contact", href: "#contact" },
];

export const heroMeta = [
  { label: "Format", value: "2 rounds" },
  { label: "Round 01", value: "The Quiz" },
  { label: "Round 02", value: "Build & Run" },
  { label: "Host", value: "IEEE RAS, LNMIIT" },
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
      { label: "Categories", value: "Car · Line Follower · 3 DOF Arm" },
      { label: "Judging", value: "[TBD]" },
    ],
    dark: true,
  },
];

export const categories = [
  {
    index: "01",
    name: "Car",
    text: "A wheeled robot, designed and built by your team to perform on the Round 02 task.",
  },
  {
    index: "02",
    name: "Line Follower",
    text: "A robot that follows a marked line using its sensors.",
  },
  {
    index: "03",
    name: "3 DOF Arm",
    text: "A robotic arm with three degrees of freedom across its base, shoulder and elbow joints.",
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
  { label: "Venue", value: "LNMIIT", kind: "venue" },
] as const;
