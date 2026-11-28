export type JournalBlock = {
  _type: "block";
  _key: string;
  style: "normal" | "h2";
  markDefs: [];
  children: { _type: "span"; _key: string; text: string; marks: [] }[];
};

export type JournalPost = {
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  publishedAt?: string;
  body: JournalBlock[];
};

const block = (key: string, text: string, style: JournalBlock["style"] = "normal"): JournalBlock => ({
  _type: "block",
  _key: key,
  style,
  markDefs: [],
  children: [{ _type: "span", _key: `${key}-text`, text, marks: [] }],
});

export const starterJournalPosts: JournalPost[] = [
  {
    title: "Make the most of a property visit",
    slug: "make-the-most-of-a-property-visit",
    excerpt: "A simple way to look beyond the first impression and get a clearer feel for a home and its setting.",
    image: "/properties/vista-grand-court-200sqm.jpg",
    publishedAt: "2026-11-28",
    body: [
      block("visit-intro", "A viewing is a chance to picture everyday life in a home. Taking a little time to look around and ask questions can help you leave with a clearer understanding of what you saw."),
      block("visit-before-heading", "Before you arrive", "h2"),
      block("visit-before", "Write down what matters most to you: the rooms you need, how you use shared spaces, and any questions you already have. This gives you a useful checklist while you walk through."),
      block("visit-during-heading", "Take your time in each space", "h2"),
      block("visit-during", "Notice how the rooms connect, where natural light comes in, and whether the layout feels comfortable for your routine. Look at the finishes and fittings, and ask the property team about anything you would like clarified."),
      block("visit-after", "Afterwards, note what stood out and what you still want to know. If you are comparing homes, those notes make it easier to revisit the details and have a focused follow-up conversation."),
    ],
  },
  {
    title: "Choosing a home layout for everyday life",
    slug: "choosing-a-home-layout-for-everyday-life",
    excerpt: "Think about how you use rooms, shared areas and outdoor space when comparing different home types.",
    image: "/properties/downtown-golf-resort-450sqm.png",
    publishedAt: "2026-11-28",
    body: [
      block("layout-intro", "A home’s room count is only one part of the picture. The way those rooms connect can shape how the home feels from morning routines through to time spent together."),
      block("layout-routine-heading", "Start with your routine", "h2"),
      block("layout-routine", "Consider who will use each room and when. Think about quiet areas, shared spaces, storage, visitors and the kind of day-to-day flow that feels right for your household."),
      block("layout-compare-heading", "Compare the details", "h2"),
      block("layout-compare", "When viewing different layouts, look at the position of bedrooms, the connection between the kitchen and living areas, and how you would use any balcony, garden or additional room. A walkthrough can make a floor plan easier to imagine."),
      block("layout-close", "There is no single layout that suits everyone. A useful comparison begins with your own priorities, followed by clear questions about the specific home and its current details."),
    ],
  },
  {
    title: "Getting to know a residential development",
    slug: "getting-to-know-a-residential-development",
    excerpt: "Explore a development by looking at its setting, the homes on offer and the questions you want answered.",
    image: "/properties/dejo-peninsula-350sqm.jpg",
    publishedAt: "2026-11-28",
    body: [
      block("development-intro", "A development brings together individual homes and a shared setting. Seeing the place in person can help you understand the overall feel and what you would like to learn more about."),
      block("development-setting-heading", "Spend time with the setting", "h2"),
      block("development-setting", "Look at the approach to the site, the surrounding streets and the spaces between homes. Consider what is important to your household and ask the team about the details that matter to you."),
      block("development-options-heading", "Explore the available options", "h2"),
      block("development-options", "Home types and sizes can vary across a development. Compare the current listings, walk through the options that interest you, and keep a note of any questions about the home, its features or the next steps."),
      block("development-close", "A clear conversation with the property team can help you understand the information available and decide what you would like to explore next."),
    ],
  },
];
