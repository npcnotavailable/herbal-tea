export interface Herb {
  id: string;
  name: string;
  scientificName: string;
  altitude: string;
  altitudeValue: number; // numeric for scroll sync
  history: string;
  benefits: string[];
  image: string;
  colorScheme: {
    name: string;
    bg: string;
    accent: string;
    glow: string;
  };
}

export const herbs: Herb[] = [
  {
    id: "sunpati",
    name: "Wild Sunpati",
    scientificName: "Rhododendron anthopogon",
    altitude: "3,500m–5,000m",
    altitudeValue: 5000,
    history:
      "Burned as sacred incense in Himalayan monasteries for centuries, Sunpati bridges the physical and the ethereal. Monks crush its leaves at dawn, releasing a resinous smoke that is said to dissolve mental fog and open the third eye. It grows only where the air thins — a plant that breathes where others cannot.",
    benefits: ["Sacred Incense", "Mental Clarity", "Spiritual Focus", "Altitude Adaptation"],
    image: "/images/wild-sunpati.jpg",
    colorScheme: {
      name: "Ethereal / Misty",
      bg: "from-slate-900/80 via-slate-800/40 to-forest",
      accent: "text-slate-200",
      glow: "rgba(148, 163, 184, 0.15)",
    },
  },
  {
    id: "ashwagandha",
    name: "Himalayan Ashwagandha",
    scientificName: "Withania somnifera",
    altitude: "3,500m",
    altitudeValue: 3500,
    history:
      "The root of strength. Ashwagandha has been pulled from rocky Himalayan soil for over 3,000 years — its name translates to 'smell of the horse,' referring to both its scent and the virility it imparts. In Ayurvedic tradition, it is the premier rasayana: a substance that restores the body's deepest reserves.",
    benefits: ["Adaptogen", "Strength", "Earth Element", "Stress Resilience"],
    image: "/images/Ashwagandha.jpg",
    colorScheme: {
      name: "Rocky / Earthy",
      bg: "from-amber-950/60 via-stone-900/40 to-forest",
      accent: "text-amber-200",
      glow: "rgba(217, 168, 73, 0.15)",
    },
  },
  {
    id: "buckthorn",
    name: "Himalayan Sea Buckthorn",
    scientificName: "Hippophae rhamnoides",
    altitude: "2,500m",
    altitudeValue: 2500,
    history:
      "Called the 'Gold of the Mountains,' Sea Buckthorn yields luminous orange berries so rich in Vitamin C they outshine citrus tenfold. Nomadic herders have chewed these berries for generations, their skin glowing with an vitality that attracted the attention of modern cosmetology. The oil pressed from its seeds is liquid amber.",
    benefits: ["Gold of the Mountains", "Vitamin C", "Radiant Glow", "Skin Vitality"],
    image: "/images/buckthorn.webp",
    colorScheme: {
      name: "Golden / Amber",
      bg: "from-yellow-900/50 via-amber-900/30 to-forest",
      accent: "text-amber-300",
      glow: "rgba(252, 211, 77, 0.15)",
    },
  },
  {
    id: "butterfly-pea",
    name: "Blue Butterfly Pea",
    scientificName: "Clitoria ternatea",
    altitude: "Foothills",
    altitudeValue: 500,
    history:
      "The alchemist's flower. Butterfly Pea begins as a deep celestial blue, but add citrus — add acid — and it transmutes into vivid purple. This pH-shift has made it the centerpiece of transformation rituals across Southeast Asia. In the foothills, it grows as a living metaphor: the world changes when you introduce the right element.",
    benefits: ["Visual Transformation", "pH Shift", "Antioxidant", "Cognitive Clarity"],
    image: "/images/butterfly pea.webp",
    colorScheme: {
      name: "Deep Blue to Purple",
      bg: "from-blue-900/70 via-indigo-900/40 to-forest",
      accent: "text-indigo-300",
      glow: "rgba(99, 102, 241, 0.15)",
    },
  },
];

export const altitudeMarkers = herbs.map((herb) => ({
  id: herb.id,
  label: herb.altitude,
  value: herb.altitudeValue,
}));
