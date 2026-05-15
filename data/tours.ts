export interface TourHighlight {
  icon: string;
  label: string;
}

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  highlights: string[];
}

export interface TourInclude {
  included: string[];
  excluded: string[];
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  duration: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  tag?: string;
  highlights: string[];
  description: string;
  overview: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Extreme";
  groupSize: string;
  bestSeason: string;
  startLocation: string;
  categories: string[];
  tourHighlights: TourHighlight[];
  itinerary: TourItineraryDay[];
  includes: TourInclude;
}

export const tours: Tour[] = [
  {
    id: "gobi-explorer",
    slug: "gobi-desert-explorer",
    title: "Gobi Desert Explorer",
    subtitle: "Flaming Cliffs & Sand Dunes",
    location: "Gobi Desert",
    duration: "5D / 4N",
    price: 1290,
    originalPrice: 1490,
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1596796930007-5f30e0447e37?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1596796930007-5f30e0447e37?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1600&auto=format&fit=crop",
    ],
    tag: "Best Seller",
    highlights: ["Camel Ride", "Camping"],
    description: "Embark on an unforgettable journey through the legendary Gobi Desert, one of the world's most spectacular and diverse desert ecosystems stretching across southern Mongolia.",
    overview: "This 5-day expedition takes you deep into the heart of the Gobi Desert, where you'll explore the iconic Flaming Cliffs (Bayanzag), ride Bactrian camels across the towering Khongor Sand Dunes, discover ancient dinosaur fossils, and sleep under some of the clearest night skies on Earth. Each day brings a new landscape — from red sandstone formations to lush oases hidden among the dunes.",
    difficulty: "Moderate",
    groupSize: "4-12 travelers",
    bestSeason: "May – October",
    startLocation: "Ulaanbaatar",
    categories: ["Desert", "Adventure", "Cultural"],
    tourHighlights: [
      { icon: "🐫", label: "Camel trek across Khongor Dunes" },
      { icon: "🦕", label: "Dinosaur fossil sites at Bayanzag" },
      { icon: "⛺", label: "Ger camp under starlit skies" },
      { icon: "🌅", label: "Sunrise over Flaming Cliffs" },
      { icon: "🏜️", label: "Yol Valley ice canyon exploration" },
      { icon: "👨‍👩‍👧", label: "Nomadic family visit" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Ulaanbaatar to Gobi",
        description: "Morning flight to Dalanzadgad. Drive to the Yol Valley (Eagle Valley) in Gobi Gurvansaikhan National Park. Explore the narrow ice canyon and spot wildlife.",
        highlights: ["Domestic flight", "Yol Valley hike", "Ger camp check-in"],
      },
      {
        day: 2,
        title: "Flaming Cliffs — Bayanzag",
        description: "Visit the world-famous Flaming Cliffs where the first dinosaur eggs were discovered. Explore the red sandstone formations glowing in the afternoon sun.",
        highlights: ["Dinosaur fossil area", "Sunset at Flaming Cliffs", "Saxaul forest walk"],
      },
      {
        day: 3,
        title: "Khongor Sand Dunes",
        description: "Drive to the magnificent Khongor Sand Dunes, stretching over 100km. Ride Bactrian camels and climb the \"Singing Dunes\" for panoramic views.",
        highlights: ["Camel riding", "Dune climbing", "Desert sunset"],
      },
      {
        day: 4,
        title: "Nomadic Life & Oasis",
        description: "Visit a nomadic herder family to experience authentic Gobi life. Learn about desert survival, taste traditional dairy products, and explore a hidden oasis.",
        highlights: ["Nomadic family visit", "Traditional food", "Oasis exploration"],
      },
      {
        day: 5,
        title: "Return to Ulaanbaatar",
        description: "Morning drive back to Dalanzadgad for your return flight to Ulaanbaatar. Arrive by afternoon with time for souvenir shopping.",
        highlights: ["Return flight", "Free afternoon", "Farewell dinner"],
      },
    ],
    includes: {
      included: [
        "Round-trip domestic flights",
        "All ground transportation (4x4 vehicle)",
        "English-speaking guide",
        "4 nights in traditional ger camps",
        "All meals during the tour",
        "Camel riding experience",
        "National park entrance fees",
        "Airport transfers",
      ],
      excluded: [
        "International flights",
        "Travel insurance",
        "Personal expenses",
        "Alcoholic beverages",
        "Tips for guides and drivers",
        "Visa fees (if applicable)",
      ],
    },
  },
  {
    id: "khovsgol-retreat",
    slug: "khovsgol-lake-retreat",
    title: "Khövsgöl Lake Retreat",
    subtitle: "Blue Pearl of Mongolia",
    location: "Khövsgöl Province",
    duration: "4D / 3N",
    price: 980,
    rating: 4.8,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1600&auto=format&fit=crop",
    ],
    tag: "Popular",
    highlights: ["Lake Tour", "Hiking"],
    description: "Discover Khövsgöl Lake, known as the \"Blue Pearl of Asia\" — holding nearly 70% of Mongolia's fresh water and surrounded by pristine alpine forests.",
    overview: "Journey to the pristine shores of Khövsgöl Lake, one of Asia's largest freshwater lakes nestled among the forested mountains of northern Mongolia. Kayak on crystal-clear waters, hike through taiga forests, ride horses along the lakeshore, and visit the Tsaatan reindeer herders in the nearby mountains.",
    difficulty: "Easy",
    groupSize: "4-10 travelers",
    bestSeason: "June – September",
    startLocation: "Ulaanbaatar",
    categories: ["Nature", "Lake", "Hiking"],
    tourHighlights: [
      { icon: "🚣", label: "Kayaking on crystal-clear waters" },
      { icon: "🏔️", label: "Alpine forest hiking trails" },
      { icon: "🐴", label: "Horseback riding along the shore" },
      { icon: "🦌", label: "Visit Tsaatan reindeer herders" },
      { icon: "🎣", label: "Fishing in pristine waters" },
      { icon: "🌲", label: "Taiga forest exploration" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Khövsgöl",
        description: "Fly to Mörön and transfer to the lake. Settle into your lakeside ger camp and take a sunset walk along the shore.",
        highlights: ["Domestic flight", "Lakeside ger camp", "Sunset walk"],
      },
      {
        day: 2,
        title: "Lake Exploration",
        description: "Full day exploring the lake — kayaking, fishing, and a horseback ride through the meadows to visit a nomadic family near the forest.",
        highlights: ["Kayaking", "Horseback riding", "Nomadic family visit"],
      },
      {
        day: 3,
        title: "Forest Hiking & Culture",
        description: "Hike through the taiga forest along marked trails. Visit a local shaman ceremony and stargaze from the lakeside in the evening.",
        highlights: ["Forest hiking", "Cultural experience", "Stargazing"],
      },
      {
        day: 4,
        title: "Return Journey",
        description: "Morning swim or relaxation by the lake before the transfer back to Mörön for your return flight to Ulaanbaatar.",
        highlights: ["Morning swim", "Return flight", "Farewell"],
      },
    ],
    includes: {
      included: [
        "Round-trip domestic flights",
        "Ground transportation",
        "English-speaking guide",
        "3 nights in lakeside ger camp",
        "All meals",
        "Kayak and horse rental",
        "Park entrance fees",
      ],
      excluded: [
        "International flights",
        "Travel insurance",
        "Personal expenses",
        "Alcoholic beverages",
        "Tips",
      ],
    },
  },
  {
    id: "terelj-park",
    slug: "terelj-national-park",
    title: "Terelj National Park",
    subtitle: "Turtle Rock & Nomadic Stay",
    location: "Terelj National Park",
    duration: "3D / 2N",
    price: 590,
    rating: 4.7,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Ger Stay", "Horse Ride"],
    description: "Experience the beauty of Terelj National Park, just 90 minutes from Ulaanbaatar — featuring dramatic rock formations, lush valleys, and authentic nomadic culture.",
    overview: "The perfect short getaway from Ulaanbaatar. Terelj National Park offers dramatic granite rock formations like the famous Turtle Rock, the Aryabal Meditation Temple perched on a mountainside, and the chance to spend a night with a real nomadic family in their traditional ger.",
    difficulty: "Easy",
    groupSize: "2-15 travelers",
    bestSeason: "April – November",
    startLocation: "Ulaanbaatar",
    categories: ["Nature", "Cultural", "Short Trip"],
    tourHighlights: [
      { icon: "🪨", label: "Turtle Rock formation" },
      { icon: "🛕", label: "Aryabal Meditation Temple" },
      { icon: "🐎", label: "Horseback riding in valleys" },
      { icon: "🏕️", label: "Authentic ger stay with nomads" },
      { icon: "🧈", label: "Traditional dairy making" },
      { icon: "🌄", label: "Mountain valley panoramas" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Ulaanbaatar to Terelj",
        description: "Morning departure from UB. Visit the iconic Chinggis Khaan Statue Complex, then continue to Terelj. Explore Turtle Rock and hike to Aryabal Temple.",
        highlights: ["Chinggis Khaan Statue", "Turtle Rock", "Temple hike"],
      },
      {
        day: 2,
        title: "Nomadic Immersion",
        description: "Full day with a nomadic family — learn to make airag and dried curd, ride horses through the valley, and try your hand at archery.",
        highlights: ["Horseback riding", "Nomadic family", "Archery"],
      },
      {
        day: 3,
        title: "Morning Hike & Return",
        description: "Early morning hike for valley views, then leisurely return to Ulaanbaatar by noon.",
        highlights: ["Morning hike", "Scenic drive", "Arrival by noon"],
      },
    ],
    includes: {
      included: [
        "Round-trip transportation from UB",
        "English-speaking guide",
        "1 night ger camp + 1 night nomadic ger",
        "All meals",
        "Horseback riding",
        "Park entrance fees",
        "Chinggis Khaan Statue entry",
      ],
      excluded: [
        "Travel insurance",
        "Personal expenses",
        "Alcoholic beverages",
        "Tips",
      ],
    },
  },
  {
    id: "eagle-hunter",
    slug: "eagle-hunter-experience",
    title: "Eagle Hunter Experience",
    subtitle: "Kazakh Nomadic Tradition",
    location: "Bayan-Ölgii",
    duration: "6D / 5N",
    price: 1650,
    rating: 5.0,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596796930007-5f30e0447e37?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1600&auto=format&fit=crop",
    ],
    tag: "Unique",
    highlights: ["Eagles", "Culture"],
    description: "Witness the ancient Kazakh tradition of eagle hunting in the remote Altai Mountains of western Mongolia — a practice dating back over 6,000 years.",
    overview: "Journey to the remote Altai Mountains in Bayan-Ölgii province to meet the legendary Kazakh eagle hunters. Watch hunting demonstrations with golden eagles, stay with a hunter's family, learn about this UNESCO-recognized cultural heritage, and explore the stunning mountain landscapes.",
    difficulty: "Moderate",
    groupSize: "4-8 travelers",
    bestSeason: "September – October",
    startLocation: "Ulaanbaatar",
    categories: ["Cultural", "Adventure", "Wildlife"],
    tourHighlights: [
      { icon: "🦅", label: "Golden eagle demonstration" },
      { icon: "🏔️", label: "Altai Mountain trekking" },
      { icon: "🎪", label: "Stay with eagle hunter family" },
      { icon: "🎶", label: "Traditional Kazakh music" },
      { icon: "🧶", label: "Felt and textile crafts" },
      { icon: "📸", label: "Photography opportunities" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Fly to Ölgii",
        description: "Domestic flight from UB to Ölgii. City tour of the western capital, visiting the local market and Kazakh museum.",
        highlights: ["Domestic flight", "City tour", "Kazakh museum"],
      },
      {
        day: 2,
        title: "Meet the Eagle Hunters",
        description: "Drive into the mountains to meet a renowned eagle hunter family. Watch a demonstration of eagle hunting skills and learn the history of this tradition.",
        highlights: ["Eagle hunter family", "Hunting demonstration", "Storytelling"],
      },
      {
        day: 3,
        title: "Mountain Trek",
        description: "Guided trek through the Altai Mountains with stunning views. Visit petroglyphs and ancient burial sites along the route.",
        highlights: ["Mountain trekking", "Petroglyphs", "Alpine scenery"],
      },
      {
        day: 4,
        title: "Kazakh Culture Day",
        description: "Immerse yourself in Kazakh culture — learn felt-making, try traditional foods like beshbarmak, and enjoy an evening of dombra music.",
        highlights: ["Felt-making", "Traditional cuisine", "Music evening"],
      },
      {
        day: 5,
        title: "Valley Exploration",
        description: "Horseback riding through the valley. Visit another eagle hunter and witness the deep bond between hunter and eagle.",
        highlights: ["Horseback riding", "Second eagle hunter", "Valley views"],
      },
      {
        day: 6,
        title: "Return to Ulaanbaatar",
        description: "Transfer to Ölgii airport for the return flight. Arrive in UB by afternoon.",
        highlights: ["Return flight", "Free afternoon"],
      },
    ],
    includes: {
      included: [
        "Round-trip domestic flights",
        "All ground transportation",
        "English & Kazakh-speaking guide",
        "5 nights accommodation (mix of ger camps and homestays)",
        "All meals",
        "Horseback riding",
        "Eagle hunting demonstration fees",
        "Museum entries",
      ],
      excluded: [
        "International flights",
        "Travel insurance",
        "Personal expenses",
        "Tips",
        "Visa fees",
      ],
    },
  },
  {
    id: "winter-mongolia",
    slug: "winter-mongolia",
    title: "Winter Mongolia",
    subtitle: "Frozen Lakes & Reindeer Herders",
    location: "Northern Mongolia",
    duration: "7D / 6N",
    price: 1890,
    originalPrice: 2190,
    rating: 4.9,
    reviews: 41,
    image: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1476231682828-37e571bc172f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?q=80&w=1600&auto=format&fit=crop",
    ],
    tag: "Seasonal",
    highlights: ["Reindeer", "Ice"],
    description: "Experience Mongolia in its most dramatic season. Winter transforms the landscape into a frozen wonderland with ice festivals, reindeer herders, and temperatures dropping to -40°C.",
    overview: "This unique winter expedition takes you to the frozen surface of Khövsgöl Lake for the annual Ice Festival, then deep into the taiga to visit the Tsaatan (Dukha) reindeer herding people. Experience dog sledding, ice skating on a natural lake, and the raw beauty of winter Mongolia.",
    difficulty: "Challenging",
    groupSize: "4-8 travelers",
    bestSeason: "January – March",
    startLocation: "Ulaanbaatar",
    categories: ["Winter", "Adventure", "Cultural"],
    tourHighlights: [
      { icon: "🧊", label: "Walk on frozen Khövsgöl Lake" },
      { icon: "🦌", label: "Tsaatan reindeer herders" },
      { icon: "🐕", label: "Dog sledding on ice" },
      { icon: "⛸️", label: "Ice festival celebrations" },
      { icon: "🌌", label: "Northern lights viewing" },
      { icon: "🏔️", label: "Snow-covered mountain vistas" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrive in Ulaanbaatar",
        description: "Arrive in UB. Winter gear check and briefing. City tour including the Gandantegchinlen Monastery and Choijin Lama Temple.",
        highlights: ["Gear check", "City tour", "Welcome dinner"],
      },
      {
        day: 2,
        title: "Fly to Mörön",
        description: "Domestic flight to Mörön. Drive to Khövsgöl Lake and settle into your heated ger camp. Afternoon walk on the frozen lake.",
        highlights: ["Domestic flight", "Frozen lake walk", "Heated ger camp"],
      },
      {
        day: 3,
        title: "Ice Festival",
        description: "Experience the Khövsgöl Ice Festival — ice sculptures, horse sledding on ice, traditional wrestling on the frozen surface, and Mongolian shaman rituals.",
        highlights: ["Ice Festival", "Horse sledding", "Shaman ceremony"],
      },
      {
        day: 4,
        title: "Dog Sledding & Ice Fishing",
        description: "Morning dog sledding across the frozen lake. Afternoon ice fishing with locals — drill through the ice and try to catch lenok trout.",
        highlights: ["Dog sledding", "Ice fishing", "Local cuisine"],
      },
      {
        day: 5,
        title: "Journey to Tsaatan",
        description: "Begin the journey to the Tsaatan reindeer herders. Travel by horse sled through snow-covered forests.",
        highlights: ["Horse sled journey", "Taiga forests", "Camp in wilderness"],
      },
      {
        day: 6,
        title: "With the Tsaatan",
        description: "Spend the day with Tsaatan families. Learn about reindeer herding, ride reindeer, and gain insights into their unique lifestyle and traditions.",
        highlights: ["Reindeer herders", "Cultural exchange", "Reindeer riding"],
      },
      {
        day: 7,
        title: "Return to Ulaanbaatar",
        description: "Travel back to Mörön for the flight to UB. Farewell dinner and souvenir shopping.",
        highlights: ["Return journey", "Farewell dinner", "Departure"],
      },
    ],
    includes: {
      included: [
        "Round-trip domestic flights",
        "All ground transportation",
        "English-speaking guide",
        "6 nights accommodation",
        "All meals",
        "Winter gear rental (if needed)",
        "Dog sledding and horse sledding",
        "Ice Festival entry",
        "Tsaatan community fees",
      ],
      excluded: [
        "International flights",
        "Travel insurance (mandatory)",
        "Personal winter clothing",
        "Alcoholic beverages",
        "Tips",
        "Visa fees",
      ],
    },
  },
  {
    id: "nomadic-life",
    slug: "nomadic-life-immersion",
    title: "Nomadic Life Immersion",
    subtitle: "Live with a Herder Family",
    location: "Central Mongolia",
    duration: "4D / 3N",
    price: 850,
    rating: 4.8,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590142313820-61074fa7ba5c?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
    ],
    highlights: ["Authentic", "Family"],
    description: "Step into the daily life of Mongolian nomadic herders. Milk mares, herd livestock, make traditional dairy products, and sleep in a ger under the endless steppe sky.",
    overview: "This immersive experience places you in the daily rhythm of a real Mongolian nomadic family in the Arkhangai province. You'll participate in their daily activities — from milking horses and cows to herding sheep and goats across the steppe. Learn to make airag (fermented mare's milk), aaruul (dried curd), and traditional Mongolian cuisine.",
    difficulty: "Easy",
    groupSize: "2-8 travelers",
    bestSeason: "June – September",
    startLocation: "Ulaanbaatar",
    categories: ["Cultural", "Nature", "Authentic"],
    tourHighlights: [
      { icon: "🥛", label: "Make airag (fermented mare milk)" },
      { icon: "🐎", label: "Horse riding across the steppe" },
      { icon: "🐑", label: "Herd livestock with nomads" },
      { icon: "🍲", label: "Cook traditional Mongolian meals" },
      { icon: "⛺", label: "Sleep in a family ger" },
      { icon: "🌌", label: "Stargazing on the steppe" },
    ],
    itinerary: [
      {
        day: 1,
        title: "Into the Steppe",
        description: "Drive from Ulaanbaatar into the central Mongolian steppe. Meet your host family and settle into the guest ger. Evening meal with the family.",
        highlights: ["Scenic drive", "Family welcome", "Traditional dinner"],
      },
      {
        day: 2,
        title: "Nomadic Daily Life",
        description: "Wake early with the family. Help with morning milking, learn to make dairy products, ride horses to the nearest hills, and assist with herding.",
        highlights: ["Morning milking", "Dairy making", "Horseback riding"],
      },
      {
        day: 3,
        title: "Deeper Immersion",
        description: "Learn traditional felt-making, try your hand at Mongolian wrestling (Böke), and participate in an evening storytelling session with airag.",
        highlights: ["Felt-making", "Wrestling", "Storytelling"],
      },
      {
        day: 4,
        title: "Farewell & Return",
        description: "Morning horse ride and farewell with the family. Drive back to Ulaanbaatar with a stop at the Mongolian countryside market.",
        highlights: ["Final horse ride", "Countryside market", "Return to UB"],
      },
    ],
    includes: {
      included: [
        "Round-trip transportation from UB",
        "English-speaking guide",
        "3 nights in family ger",
        "All meals (home-cooked nomadic cuisine)",
        "Horseback riding",
        "All activities with the family",
      ],
      excluded: [
        "Travel insurance",
        "Personal expenses",
        "Alcoholic beverages",
        "Tips for guide and family",
      ],
    },
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((t) => t.slug === slug);
}

export function getRelatedTours(currentSlug: string, limit = 3): Tour[] {
  const current = getTourBySlug(currentSlug);
  if (!current) return tours.slice(0, limit);

  return tours
    .filter((t) => t.slug !== currentSlug)
    .sort((a, b) => {
      const aCommon = a.categories.filter((c) => current.categories.includes(c)).length;
      const bCommon = b.categories.filter((c) => current.categories.includes(c)).length;
      return bCommon - aCommon;
    })
    .slice(0, limit);
}
