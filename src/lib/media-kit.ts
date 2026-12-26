// Content for the /media press kit page.

export const PRESS_EMAIL = "kimberly@toughtopicsmom.com";

export const INTERVIEW_REQUEST_MAILTO = `mailto:${PRESS_EMAIL}?subject=${encodeURIComponent(
  "Interview request: Kimberly King",
)}&body=${encodeURIComponent(
  "Outlet / show:\nTopic or angle:\nFormat (live, taped, print, podcast):\nDeadline:\nBest phone number:\n",
)}`;

// Word for word from the About page.
const ABOUT_INTRO =
  "Kimberly King, known as the Tough Topics Mom, is a leading voice in child sexual abuse prevention, helping families, schools, and organizations take action before abuse happens. She is the author of the best-selling, most highly recommended prevention book for children, I Said No! A Kid-to-Kid Guide to Keeping Private Parts Private, co-written with her son Zack.";

export const bios: { id: string; label: string; text: string }[] = [
  { id: "short", label: "Short bio", text: ABOUT_INTRO },
  {
    id: "long",
    label: "Long bio",
    text: `${ABOUT_INTRO}\n\nKimberly is a mom, a survivor, a Sexual Abuse Prevention and Stewards of Children Facilitator with Darkness to Light (D2L.org), and a Sexual Assault Crisis Counselor with The Rowan Center. She is also a Bark Technology Content Matter Expert, a Saprea community educator, and a Prevent Together Alliance Member. She has an MS in education from Wheelock College and teaches kindergarten. As a best-selling author, educator, and trusted prevention consultant, she partners with parents, schools, mental health professionals, and youth-serving organizations to build safer communities — one conversation at a time.`,
  },
];

// Big feature near the top of the Media page. Swap in the next big interview here.
export const latestInterview = {
  outlet: "FOX Rochester, Good Day Rochester",
  date: "December 2026",
  title: "Sleepover Safety Tips for New Year\u2019s Eve",
  url: "https://foxrochester.com/news/good-day-rochester/tough-topics-moms-safety-sleepover-tips-for-new-years-eve",
  tips: [
    "Keep doors open",
    "Play where an adult can see you",
    "One person in the bathroom at a time",
    "No phones or tablets in bedrooms",
    "No secrets",
  ],
};

export type Interview = { outlet: string; title: string; year: string; url: string };

// Every link was opened and checked on 2026-12-23. Newest first in each group.
export const interviewGroups: { heading: string; items: Interview[] }[] = [
  {
    heading: "TV & News",
    items: [
      {
        outlet: "FOX Rochester, Good Day Rochester",
        title: "Tough Topics Mom\u2019s safety sleepover tips for New Year\u2019s Eve",
        year: "2026",
        url: "https://foxrochester.com/news/good-day-rochester/tough-topics-moms-safety-sleepover-tips-for-new-years-eve",
      },
      {
        outlet: "FOX Rochester, Good Day Rochester",
        title: "Expert shares advice on preparing kids to stay safe at summer camp",
        year: "2022",
        url: "https://foxrochester.com/news/good-day-rochester/expert-shares-advice-on-preparing-kids-to-stay-safe-at-summer-camp",
      },
      {
        outlet: "ABC7 / WJLA, The Mother Side",
        title: "The importance of discussing body safety and privacy with children",
        year: "2021",
        url: "https://wjla.com/features/the-mother-side/the-importance-of-discussing-body-safety-and-privacy-with-children",
      },
      {
        outlet: "NBC Right Now",
        title: "Tips to protect your kids from predators",
        year: "2021",
        url: "https://www.nbcrightnow.com/top_story/tips-to-protect-your-kids-from-predators/article_72b24262-96da-11eb-b4c7-13f1932fe5dd.html",
      },
    ],
  },
  {
    heading: "Podcasts",
    items: [
      {
        outlet: "Conversations with Kristi",
        title: "The challenges parents face discussing tough topics with Kimberly King",
        year: "2026",
        url: "https://www.kristimcvee.com/podcasts/conversations-with-kristi/episodes/2149162411",
      },
      {
        outlet: "Bark, Parenting in a Tech World",
        title: "9 Red Flags Every Parent Needs to Know About Grooming",
        year: "2025",
        url: "https://www.bark.us/podcast/kimberly-king/",
      },
      {
        outlet: "Gryphon House, Early Childhood Chapters",
        title: "Body Safety for Young Children: Empowering Teachers and Caregivers",
        year: "2024",
        url: "https://www.gryphonhouse.com/podcast/body-safety-for-young-children",
      },
      {
        outlet: "The Mom Room",
        title: "Kimberly King on Body Safety for Children and Empowering Parents",
        year: "2023",
        url: "https://reneeunpolished.substack.com/p/kimberly-king-on-body-safety-for-4d2",
      },
      {
        outlet: "How Humans Heal",
        title: "Sexual Abuse Prevention: An Interview with Kimberly King",
        year: "2023",
        url: "https://drdoni.libsyn.com/hhh-episode-160-full-audio",
      },
      {
        outlet: "Happiness through Hardship",
        title: "The Safety Mom on Hard Topics",
        year: "2021",
        url: "https://prettywellness.com/hard-topics/",
      },
    ],
  },
  {
    heading: "Print & Online",
    items: [
      {
        outlet: "Incest AWARE, OutSPOKEN Series",
        title: "Kimberly King Releases New Edition of Children\u2019s Book, I Said No!",
        year: "2026",
        url: "https://www.incestaware.org/post/outspoken-series-kimberly-king-releases-new-edition-of-children-s-book-i-said-no",
      },
      {
        outlet: "From a Strong Place",
        title: "An Interview with Tough Topics Mom",
        year: "2025",
        url: "https://www.josephineanne.com/p/an-interview-with-tough-topics-mom",
      },
      {
        outlet: "Forbes",
        title: "Go From Yelling to Zen: Stress-Taming Tips For Divorcing Moms",
        year: "2024",
        url: "https://www.forbes.com/sites/gingergentile/2024/02/08/go-from-yelling-to-zen-stress-taming-tips-for-divorcing-moms/",
      },
      {
        outlet: "Care.com",
        title: "9 back-to-school safety tips every family should know",
        year: "2023",
        url: "https://www.care.com/c/back-to-school-safety-tips/",
      },
      {
        outlet: "The List",
        title: "Beware Of These Red Flags When Hiring A Babysitter",
        year: "2023",
        url: "https://www.thelist.com/1209773/beware-of-these-red-flags-when-hiring-a-babysitter/",
      },
      {
        outlet: "Authority Magazine",
        title: "Kimberly King On The 5 Things You Need To Be A Successful Author or Writer",
        year: "2022",
        url: "https://medium.com/authority-magazine/kimberly-king-on-the-5-things-you-need-to-be-a-successful-author-or-writer-5dd64f27824c",
      },
      {
        outlet: "Harvard Graduate School of Education",
        title: "Consent at Every Age (lists I Said No!)",
        year: "2018",
        url: "https://www.gse.harvard.edu/ideas/usable-knowledge/18/12/consent-every-age",
      },
    ],
  },
];

export type PressAsset = {
  label: string;
  src: string;
  dimensions: string;
  note?: string;
  // Vertical crop of the thumbnail (0% = top of photo). The download is uncropped.
  cropY?: string;
  // Closer thumbnail crop: how much to zoom, and the point to zoom toward.
  zoom?: { scale: number; origin: string };
};

// Served straight from /public. Swap in print-resolution files (300 dpi,
// 2000px+) with the same names to upgrade without code changes.
export const headshots: PressAsset[] = [
  {
    label: "Headshot, outdoors",
    src: "/images/kimberly-headshot.png",
    dimensions: "526 × 784",
    cropY: "38%",
    zoom: { scale: 1.4, origin: "48% 28%" },
    note: "Web resolution: request print file",
  },
  {
    label: "Keynote",
    src: "/images/kimberly-keynote.jpg",
    dimensions: "490 × 368",
    note: "Web resolution: request print file",
  },
  {
    label: "On stage",
    src: "/images/kimberly-red-shirt-stage.jpg",
    dimensions: "618 × 802",
    zoom: { scale: 1.25, origin: "20% 90%" },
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
    title: "Online safety for parents of young children",
    angle:
      "Kimberly just completed a year\u2019s worth of research and writing about online safety for parents of young children.",
  },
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
      "Most child sexual abuse is committed by other kids and teens. Where it happens at family gatherings and the simple fixes.",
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

// Instagram reel posted jointly by @barktechnologies and @toughtopicsmom on
// 2026-03-10. The 1M+ views belong to this reel, not the YouTube episode
// (Kimberly, 2026-12-23: 1.1 million).
export const BARK_REEL_URL = "https://www.instagram.com/reel/DVtt14hCbeF/";

export const BARK_INTERVIEW_URL = "https://www.youtube.com/watch?v=hqB6RrR5HaI";
