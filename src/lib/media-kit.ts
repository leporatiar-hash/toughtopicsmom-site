// Content for the /media press kit page. Bios are DRAFTS assembled from
// existing site copy — have Kimberly approve before pitching with them.

// TODO: create this inbox (or forward it to Kimberly) before launch.
export const PRESS_EMAIL = "press@toughtopicsmom.com";

export const INTERVIEW_REQUEST_MAILTO = `mailto:${PRESS_EMAIL}?subject=${encodeURIComponent(
  "Interview request: Kimberly King",
)}&body=${encodeURIComponent(
  "Outlet / show:\nTopic or angle:\nFormat (live, taped, print, podcast):\nDeadline:\nBest phone number:\n",
)}`;

// Empty until Kimberly approves them; drafts live in /drafts (gitignored).
export const bios: { id: string; label: string; text: string }[] = [];

export type PressAsset = {
  label: string;
  src: string;
  dimensions: string;
  note?: string;
};

// Served straight from /public. Swap in print-resolution files (300 dpi,
// 2000px+) with the same names to upgrade without code changes.
export const headshots: PressAsset[] = [
  {
    label: "Headshot, outdoors",
    src: "/images/kimberly-headshot.png",
    dimensions: "526 × 784",
    note: "Web resolution: request print file",
  },
  { label: "Headshot, white shirt", src: "/images/kimberly-headshot-alt.jpg", dimensions: "2000 × 2919" },
  {
    label: "On stage",
    src: "/images/kimberly-red-shirt-stage.jpg",
    dimensions: "618 × 802",
    note: "Web resolution: request print file",
  },
  { label: "With Body Safety for Young Children", src: "/images/kimberly-beach-book.jpg", dimensions: "1675 × 2152" },
  { label: "Reading to her kindergarten class", src: "/images/kimberly-classroom.jpg", dimensions: "2000 × 1500" },
  { label: "Author panel", src: "/images/kimberly-panelist.jpg", dimensions: "1177 × 839" },
];

export const bookCovers: PressAsset[] = [
  {
    label: "I Said No!",
    src: "/images/books/book-i-said-no-cover.png",
    dimensions: "558 × 700",
    note: "Web resolution: request print file",
  },
  {
    label: "I Said No to Hugs!",
    src: "/images/books/book-i-said-no-to-hugs-cover.png",
    dimensions: "504 × 538",
    note: "Web resolution: request print file",
  },
  {
    label: "Body Safety for Young Children",
    src: "/images/books/book-body-safety-cover.jpg",
    dimensions: "1125 × 1617",
  },
];

export const mediaTopics = [
  {
    title: "Roblox, gaming chats & online grooming",
    angle:
      "What predators actually say in game chats, the settings parents should change tonight, and how to talk to kids without banning everything.",
  },
  {
    title: "The \u201Cno sleepovers\u201D debate",
    angle:
      "Why more parents are choosing late-overs, what questions to ask the host family, and how to say no without offending anyone.",
  },
  {
    title: "Grandparents posting kids online",
    angle:
      "Sharenting, digital footprints, and the scripts that help families set photo rules without a holiday blow-up.",
  },
  {
    title: "Peer & cousin boundaries (COCSA)",
    angle:
      "Most child sexual abuse is committed by other kids and teens. Where it happens at family gatherings and the simple fixes, from the interview with 1M+ views.",
  },
  {
    title: "Teaching toddlers consent",
    angle:
      "Forced hugs, \u201Chug or a high five,\u201D anatomically correct names, and secrets vs. surprises, explained in plain words for parents of 2–6 year olds.",
  },
  {
    title: "Is it grooming, or am I overreacting?",
    angle:
      "The red-flag phrases parents should know, and how to set boundaries with an over-affectionate relative before there's proof.",
  },
];

export const BARK_INTERVIEW_URL = "https://www.youtube.com/watch?v=hqB6RrR5HaI";
