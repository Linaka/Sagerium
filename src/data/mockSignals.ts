import { Preferences, Shelf, Signal } from "../types";

export const defaultPreferences: Preferences = {
  theme: "light",
  preferredMoods: ["Show me beauty", "Give me creative fuel"],
  favouriteStreams: ["Good Things", "Beautiful Things", "Creative Things"],
  quietFeedLength: 4,
  density: "generous",
  reducedMotion: false,
  hasOnboarded: false
};

export const defaultShelves: Shelf[] = [
  {
    id: "future-house",
    name: "Future house ideas",
    description: "Spaces, materials and details worth borrowing later.",
    createdAt: "2026-04-01T09:00:00.000Z"
  },
  {
    id: "garden-inspiration",
    name: "Garden inspiration",
    description: "Planting, repair, food spaces and weathered green corners.",
    createdAt: "2026-04-01T09:05:00.000Z"
  },
  {
    id: "manga-mood",
    name: "Manga mood",
    description: "Panels, pacing, atmosphere and visual storytelling cues.",
    createdAt: "2026-04-01T09:10:00.000Z"
  },
  {
    id: "things-to-make",
    name: "Things to make",
    description: "Small experiments, objects and weekend prototypes.",
    createdAt: "2026-04-01T09:15:00.000Z"
  },
  {
    id: "hopeful-inventions",
    name: "Hopeful inventions",
    description: "Useful tools, repair systems and designs with a human pulse.",
    createdAt: "2026-04-01T09:20:00.000Z"
  },
  {
    id: "event-ideas",
    name: "Event ideas",
    description: "Atmospheres, formats and details for gatherings that feel considered.",
    createdAt: "2026-04-01T09:25:00.000Z"
  },
  {
    id: "visual-communication",
    name: "Visual communication",
    description: "Signs, layouts, posters, diagrams and editorial treatments.",
    createdAt: "2026-04-01T09:30:00.000Z"
  },
  {
    id: "beautiful-interfaces",
    name: "Beautiful interfaces",
    description: "Quiet digital surfaces, interaction details and usable elegance.",
    createdAt: "2026-04-01T09:35:00.000Z"
  },
  {
    id: "materials-textures",
    name: "Materials and textures",
    description: "Wood, glaze, cloth, stone, shadow and tactile reference.",
    createdAt: "2026-04-01T09:40:00.000Z"
  },
  {
    id: "colour-palettes",
    name: "Colour palettes",
    description: "Combinations worth keeping for rooms, drawings, games and prints.",
    createdAt: "2026-04-01T09:45:00.000Z"
  },
  {
    id: "places-to-visit",
    name: "Places to visit",
    description: "Gardens, studios, towns, buildings and quiet public rooms.",
    createdAt: "2026-04-01T09:50:00.000Z"
  },
  {
    id: "worldbuilding-inspiration",
    name: "Worldbuilding inspiration",
    description: "Systems, rituals, environments and social details for imagined worlds.",
    createdAt: "2026-04-01T09:55:00.000Z"
  }
];

export const mockSignals: Signal[] = [
  {
    id: "urban-food-garden",
    title: "A neglected urban garden becomes a shared food space",
    subtitle:
      "Neighbours in a dense city block restored a fenced-off courtyard into a low-cost garden, seed library and weekly table for older residents.",
    category: "Community repair",
    stream: "Good Things",
    source: "Civic Places Review",
    sourceUrl: "https://example.com/urban-food-garden",
    imageUrl:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1400&q=82",
    tags: ["community", "gardens", "food", "repair"],
    moodLabels: ["hopeful", "useful", "restorative"],
    date: "2026-04-22",
    readingTime: "4 min",
    creativeSparks: [
      "Draw the map of a shared courtyard that invites three kinds of care.",
      "Design a seed packet for a plant that means repair.",
      "Write a sign that would make a shy neighbour feel welcome."
    ]
  },
  {
    id: "moon-ash-bowls",
    title: "Moon-glazed bowls made with ash from fallen trees",
    subtitle:
      "A Japanese ceramicist turns storm-felled branches into a pale mineral glaze, making each bowl a small record of weather and patience.",
    category: "Ceramics",
    stream: "Beautiful Things",
    source: "Kiln Journal",
    sourceUrl: "https://example.com/moon-ash-bowls",
    imageUrl:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=82",
    tags: ["ceramics", "Japanese craft", "materials", "glaze"],
    moodLabels: ["beautiful", "elegant", "calming"],
    date: "2026-04-21",
    readingTime: "3 min",
    specimen: true,
    creativeSparks: [
      "Sketch a poster based on ash, moonlight and one imperfect rim.",
      "Name three materials that could remember a storm.",
      "Design a tea cup around one quiet surface detail."
    ]
  },
  {
    id: "empty-shop-repair-workshop",
    title: "A coastal town turns an empty shop into a public repair workshop",
    subtitle:
      "Volunteer fixers, retired engineers and teenagers now share one high street room for mending lamps, radios, bicycles and confidence.",
    category: "Repair culture",
    stream: "Good Things",
    source: "Local Futures Desk",
    sourceUrl: "https://example.com/coastal-repair-workshop",
    imageUrl:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=82",
    tags: ["repair", "coastal towns", "tools", "community"],
    moodLabels: ["hopeful", "useful", "idea-generating"],
    date: "2026-04-19",
    readingTime: "5 min",
    creativeSparks: [
      "Invent a repair stamp that says this object still has a life.",
      "Design the window display for a public workshop.",
      "Write a short scene between a broken radio and the person fixing it."
    ]
  },
  {
    id: "coral-restoration-progress",
    title: "Researchers report careful progress in coral reef restoration",
    subtitle:
      "A field team combines heat-tolerant coral fragments with local monitoring, sharing measured gains and the limits of what repair can do.",
    category: "Nature recovery",
    stream: "Good Things",
    source: "Marine Science Letter",
    sourceUrl: "https://example.com/coral-restoration-progress",
    imageUrl:
      "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=1400&q=82",
    tags: ["coral", "science", "climate repair", "habitat"],
    moodLabels: ["hopeful", "restorative", "useful"],
    date: "2026-04-18",
    readingTime: "6 min",
    creativeSparks: [
      "Make a visual metaphor for slow repair under water.",
      "Create a colour palette from reef, shadow and instrument tape.",
      "Write a title for hope that still admits difficulty."
    ]
  },
  {
    id: "reclaimed-writing-cabin",
    title: "A tiny off-grid writing cabin built from reclaimed timber",
    subtitle:
      "A designer documents the constraints, joinery and daily rituals behind a 10-square-metre cabin for thinking without disappearing.",
    category: "Architecture",
    stream: "Beautiful Things",
    source: "Small Rooms Archive",
    sourceUrl: "https://example.com/reclaimed-writing-cabin",
    imageUrl:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1400&q=82",
    tags: ["architecture", "timber", "cabins", "slow living"],
    moodLabels: ["beautiful", "calming", "idea-generating"],
    date: "2026-04-16",
    readingTime: "4 min",
    specimen: true,
    creativeSparks: [
      "Design a room around reclaimed timber, one window and no urgency.",
      "Draw a floor plan for a place where one thought can finish.",
      "List five rituals a tiny cabin would protect."
    ]
  },
  {
    id: "hand-drawn-short-film",
    title: "An animator shares the process behind a hand-drawn short film",
    subtitle:
      "Pencil tests, background studies and rejected frames reveal the slow craft behind a three-minute story about rain and memory.",
    category: "Animation process",
    stream: "Creative Things",
    source: "Frame by Frame",
    sourceUrl: "https://example.com/hand-drawn-short-film",
    imageUrl:
      "https://images.unsplash.com/photo-1633533452148-a9657d2c9a5f?auto=format&fit=crop&w=1400&q=82",
    tags: ["animation", "drawing", "process", "storyboards"],
    moodLabels: ["inspiring", "idea-generating", "elegant"],
    date: "2026-04-14",
    readingTime: "5 min",
    creativeSparks: [
      "Turn one memory into a four-panel rain sequence.",
      "Draw a rejected frame that still deserves to exist.",
      "Write a production note for a film made at walking pace."
    ]
  },
  {
    id: "underpass-cool-garden",
    title: "A concrete underpass becomes a cool public garden",
    subtitle:
      "A city pilot uses shade planting, rainwater capture and low-energy lighting to turn a hard leftover space into summer refuge.",
    category: "Public space",
    stream: "Good Things",
    source: "Urban Climate Notes",
    sourceUrl: "https://example.com/underpass-cool-garden",
    imageUrl:
      "https://images.unsplash.com/photo-1520880867055-1e30d1cb001c?auto=format&fit=crop&w=1400&q=82",
    tags: ["urbanism", "shade", "public gardens", "climate adaptation"],
    moodLabels: ["hopeful", "useful", "beautiful"],
    date: "2026-04-13",
    readingTime: "4 min",
    creativeSparks: [
      "Design a wayfinding mark for a hidden cool place.",
      "Make a material board for concrete softened by leaves.",
      "Write a tiny plaque for a city corner that learned to breathe."
    ]
  },
  {
    id: "revived-textile-dye",
    title: "A craftsperson revives an old textile dyeing technique",
    subtitle:
      "Archive notes, plant waste and months of tests bring back a muted blue-black dye once used for work coats and festival cloth.",
    category: "Textiles",
    stream: "Beautiful Things",
    source: "Material Memory",
    sourceUrl: "https://example.com/revived-textile-dye",
    imageUrl:
      "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1400&q=82",
    tags: ["textiles", "dye", "craft", "colour"],
    moodLabels: ["beautiful", "elegant", "idea-generating"],
    date: "2026-04-11",
    readingTime: "3 min",
    specimen: true,
    creativeSparks: [
      "Build a colour palette from old workwear and wet stone.",
      "Invent a label for a textile that carries local weather.",
      "Design a manga cloak using only one deep dye and one repair stitch."
    ]
  },
  {
    id: "species-return-reserve",
    title: "A species returns after years of habitat repair",
    subtitle:
      "Volunteers and ecologists see the first confirmed nesting pair after rewetting fields, restoring hedges and changing mowing patterns.",
    category: "Nature recovery",
    stream: "Good Things",
    source: "Restoration Field Notes",
    sourceUrl: "https://example.com/species-return-reserve",
    imageUrl:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1400&q=82",
    tags: ["habitat", "species return", "rewilding", "fieldwork"],
    moodLabels: ["hopeful", "restorative", "calming"],
    date: "2026-04-10",
    readingTime: "4 min",
    creativeSparks: [
      "Draw a field note page for the first sign of return.",
      "Write a headline that feels patient rather than triumphant.",
      "Imagine a small installation that marks habitat without disturbing it."
    ]
  },
  {
    id: "temporary-light-installation",
    title: "A temporary light installation wakes a disused building",
    subtitle:
      "An artist uses paper screens, borrowed projectors and local voices to make an empty civic hall feel briefly inhabited again.",
    category: "Public art",
    stream: "Creative Things",
    source: "Night Practice",
    sourceUrl: "https://example.com/temporary-light-installation",
    imageUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=82",
    tags: ["light", "installation", "public art", "reuse"],
    moodLabels: ["beautiful", "strange", "inspiring"],
    date: "2026-04-08",
    readingTime: "3 min",
    creativeSparks: [
      "Imagine this as a temporary installation in a forgotten corridor.",
      "Write a title for a room that glows once, then rests.",
      "Make a storyboard using only light, dust and footsteps."
    ]
  },
  {
    id: "indie-game-garden-tools",
    title: "An indie game prototype turns gardening into a language puzzle",
    subtitle:
      "A small studio shows how pruning, translation and seasonal patience can become mechanics for a quiet worldbuilding game.",
    category: "Indie games",
    stream: "Creative Things",
    source: "Playable Sketchbook",
    sourceUrl: "https://example.com/garden-language-game",
    imageUrl:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=82",
    tags: ["indie games", "gardens", "worldbuilding", "prototypes"],
    moodLabels: ["inspiring", "idea-generating", "strange"],
    date: "2026-04-07",
    readingTime: "4 min",
    creativeSparks: [
      "Design one game mechanic where a plant teaches a word.",
      "Draw the inventory screen for a quiet gardener-translator.",
      "Write a one-sentence rule for a game that rewards noticing."
    ]
  },
  {
    id: "craft-thinking-essay",
    title: "An essay on craft as a way to stay available to the world",
    subtitle:
      "A thoughtful meditation on repetition, attention, repair and why making something slowly can become a form of civic life.",
    category: "Craft thinking",
    stream: "Thoughtful Things",
    source: "The Considered Object",
    sourceUrl: "https://example.com/craft-thinking-essay",
    imageUrl:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1400&q=82",
    tags: ["craft", "attention", "essay", "discipline"],
    moodLabels: ["calming", "inspiring", "restorative"],
    date: "2026-04-05",
    readingTime: "7 min",
    creativeSparks: [
      "Write one rule for a practice that keeps you available.",
      "Make a diagram of attention returning after interruption.",
      "Choose a tool you own and write its quiet biography."
    ]
  },
  {
    id: "future-library-of-things",
    title: "A library of things redesigns borrowing as neighbourhood trust",
    subtitle:
      "A design team documents the signage, software and shelf rituals that make shared drills, projectors and picnic sets feel cared for.",
    category: "Design systems",
    stream: "Thoughtful Things",
    source: "Common Tools Quarterly",
    sourceUrl: "https://example.com/library-of-things",
    imageUrl:
      "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=82",
    tags: ["sharing", "design", "libraries", "systems"],
    moodLabels: ["useful", "hopeful", "idea-generating"],
    date: "2026-04-03",
    readingTime: "5 min",
    creativeSparks: [
      "Design a borrowing label that makes an object feel respected.",
      "Invent a shelf ritual for returning something better than you found it.",
      "Map the trust signals in a room full of shared tools."
    ]
  }
];
