export type PricingTier = "Free" | "Freemium" | "Open Source" | "Paid";

export type ResourceStatus = "Verified" | "Popular" | "New" | "Essential";

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  accent: string;
  href: string;
}

export interface Resource {
  id: string;
  name: string;
  url: string;
  description: string;
  categoryId: string;
  tags: string[];
  pricing: PricingTier;
  status: ResourceStatus;
  rating: number;
  featured?: boolean;
}

export const CATEGORIES: Category[] = [
  {
    id: "movies-tv",
    name: "Movies & TV Shows",
    description: "Watch films and series online for free",
    icon: "🍿",
    accent: "text-red-400 border-red-500/30 bg-red-500/10",
    href: "https://yarrlist.net/movies-and-tv-shows",
  },
  {
    id: "anime",
    name: "Anime",
    description: "Stream or download anime episodes",
    icon: "🐉",
    accent: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    href: "https://yarrlist.net/anime-list",
  },
  {
    id: "live-sports",
    name: "Live Sports",
    description: "Watch sports events live",
    icon: "⚾",
    accent: "text-orange-400 border-orange-500/30 bg-orange-500/10",
    href: "https://yarrlist.net/sports-live-streaming",
  },
  {
    id: "live-tv",
    name: "Live TV",
    description: "Watch TV channels live from around the world",
    icon: "📺",
    accent: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    href: "https://yarrlist.net/live-tv-list",
  },
  {
    id: "manga",
    name: "Manga",
    description: "Stay up to date with the latest manga releases",
    icon: "📙",
    accent: "text-rose-400 border-rose-500/30 bg-rose-500/10",
    href: "https://yarrlist.net/manga-list",
  },
  {
    id: "torrents",
    name: "Torrents",
    description: "Download movies, games, and more via peer-to-peer sharing",
    icon: "⬇️",
    accent: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    href: "https://yarrlist.net/torrent-sites-list",
  },
  {
    id: "games",
    name: "Games",
    description: "Play or download free PC and console games",
    icon: "🎮",
    accent: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    href: "https://yarrlist.net/games-download-sites",
  },
  {
    id: "music",
    name: "Music",
    description: "Stream or download songs and albums for free",
    icon: "🎶",
    accent: "text-pink-400 border-pink-500/30 bg-pink-500/10",
    href: "https://yarrlist.net/music-download-sites-list",
  },
  {
    id: "ebooks",
    name: "eBooks",
    description: "Read or download books in digital formats",
    icon: "📚",
    accent: "text-yellow-400 border-yellow-500/30 bg-yellow-500/10",
    href: "https://yarrlist.net/ebooks-list",
  },
  {
    id: "comics",
    name: "Comics",
    description: "Enjoy digital comics from top publishers",
    icon: "🦸",
    accent: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    href: "https://yarrlist.net/comics-list",
  },
  {
    id: "asian-drama",
    name: "Asian Drama",
    description: "Watch Dramas from Asia",
    icon: "🎭",
    accent: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    href: "https://yarrlist.net/asian-drama-list",
  },
  {
    id: "adult",
    name: "Adult",
    description: "Adult content streaming and downloads",
    icon: "👁️‍🗨️",
    accent: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10",
    href: "https://yarrlist.net/porn-list",
  },
  {
    id: "adblockers",
    name: "AdBlockers",
    description: "Block ads and pop-ups for a smoother browsing experience",
    icon: "🛡️",
    accent: "text-lime-400 border-lime-500/30 bg-lime-500/10",
    href: "https://yarrlist.net/adblockers-list",
  },
  {
    id: "vpn",
    name: "VPN",
    description: "Protect your privacy and access restricted content online",
    icon: "🔏",
    accent: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
    href: "https://yarrlist.net/list-with-best-vpn-service-2025",
  },
];

export const RESOURCES: Resource[] = [
  // Movies & TV Shows
  {
    id: "yarrlist-movies-tv",
    name: "YarrList Movies & TV",
    url: "https://yarrlist.net/movies-and-tv-shows",
    description: "Curated list of the best free movie and TV streaming sites",
    categoryId: "movies-tv",
    tags: ["movies", "tv", "streaming", "free"],
    pricing: "Free",
    status: "Essential",
    rating: 4.9,
    featured: true,
  },
  // Anime
  {
    id: "yarrlist-anime",
    name: "YarrList Anime",
    url: "https://yarrlist.net/anime-list",
    description: "Best anime streaming and download sites curated for quality",
    categoryId: "anime",
    tags: ["anime", "streaming", "download", "subbed", "dubbed"],
    pricing: "Free",
    status: "Essential",
    rating: 4.9,
    featured: true,
  },
  // Live Sports
  {
    id: "yarrlist-sports",
    name: "YarrList Live Sports",
    url: "https://yarrlist.net/sports-live-streaming",
    description: "Free live sports streaming for football, basketball, UFC, and more",
    categoryId: "live-sports",
    tags: ["sports", "live", "football", "streaming"],
    pricing: "Free",
    status: "Popular",
    rating: 4.8,
    featured: true,
  },
  // Live TV
  {
    id: "yarrlist-live-tv",
    name: "YarrList Live TV",
    url: "https://yarrlist.net/live-tv-list",
    description: "Watch live TV channels from around the world for free",
    categoryId: "live-tv",
    tags: ["tv", "live", "channels", "iptv"],
    pricing: "Free",
    status: "Popular",
    rating: 4.7,
  },
  // Manga
  {
    id: "yarrlist-manga",
    name: "YarrList Manga",
    url: "https://yarrlist.net/manga-list",
    description: "Read manga online with latest releases and popular series",
    categoryId: "manga",
    tags: ["manga", "reading", "manhwa", "manhua"],
    pricing: "Free",
    status: "Essential",
    rating: 4.8,
    featured: true,
  },
  // Torrents
  {
    id: "yarrlist-torrents",
    name: "YarrList Torrent Sites",
    url: "https://yarrlist.net/torrent-sites-list",
    description: "Best torrent sites for movies, games, software, and more",
    categoryId: "torrents",
    tags: ["torrents", "p2p", "download", "magnet"],
    pricing: "Free",
    status: "Verified",
    rating: 4.9,
  },
  // Games
  {
    id: "yarrlist-games",
    name: "YarrList Games",
    url: "https://yarrlist.net/games-download-sites",
    description: "Free PC and console game downloads and repacks",
    categoryId: "games",
    tags: ["games", "pc", "repacks", "download"],
    pricing: "Free",
    status: "Popular",
    rating: 4.7,
  },
  // Music
  {
    id: "yarrlist-music",
    name: "YarrList Music",
    url: "https://yarrlist.net/music-download-sites-list",
    description: "Stream and download music for free from top sources",
    categoryId: "music",
    tags: ["music", "download", "streaming", "mp3"],
    pricing: "Free",
    status: "Verified",
    rating: 4.6,
  },
  // eBooks
  {
    id: "yarrlist-ebooks",
    name: "YarrList eBooks",
    url: "https://yarrlist.net/ebooks-list",
    description: "Free eBook downloads in epub, pdf, and mobi formats",
    categoryId: "ebooks",
    tags: ["ebooks", "reading", "epub", "pdf"],
    pricing: "Free",
    status: "Verified",
    rating: 4.7,
  },
  // Comics
  {
    id: "yarrlist-comics",
    name: "YarrList Comics",
    url: "https://yarrlist.net/comics-list",
    description: "Digital comics from Marvel, DC, and indie publishers",
    categoryId: "comics",
    tags: ["comics", "marvel", "dc", "manga"],
    pricing: "Free",
    status: "Verified",
    rating: 4.6,
  },
  // Asian Drama
  {
    id: "yarrlist-asian-drama",
    name: "YarrList Asian Drama",
    url: "https://yarrlist.net/asian-drama-list",
    description: "K-Dramas, J-Dramas, C-Dramas and more with English subs",
    categoryId: "asian-drama",
    tags: ["kdrama", "jdrama", "cdrama", "asian"],
    pricing: "Free",
    status: "Popular",
    rating: 4.8,
  },
  // Adult
  {
    id: "yarrlist-adult",
    name: "YarrList Adult",
    url: "https://yarrlist.net/porn-list",
    description: "Curated adult streaming and download sites",
    categoryId: "adult",
    tags: ["adult", "nsfw", "streaming"],
    pricing: "Free",
    status: "Verified",
    rating: 4.5,
  },
  // AdBlockers
  {
    id: "yarrlist-adblockers",
    name: "YarrList AdBlockers",
    url: "https://yarrlist.net/adblockers-list",
    description: "Best ad blockers and pop-up blockers for clean browsing",
    categoryId: "adblockers",
    tags: ["adblock", "privacy", "browser", "extension"],
    pricing: "Free",
    status: "Essential",
    rating: 4.9,
    featured: true,
  },
  // VPN
  {
    id: "yarrlist-vpn",
    name: "YarrList VPN",
    url: "https://yarrlist.net/list-with-best-vpn-service-2025",
    description: "Top VPN services for privacy, streaming, and torrenting",
    categoryId: "vpn",
    tags: ["vpn", "privacy", "security", "streaming"],
    pricing: "Freemium",
    status: "Essential",
    rating: 4.8,
    featured: true,
  },
  // Piradex backup
  {
    id: "piradex",
    name: "Piradex",
    url: "https://piradex.com/",
    description: "Comprehensive piracy resource directory and knowledge base",
    categoryId: "torrents",
    tags: ["directory", "wiki", "resources", "guides"],
    pricing: "Free",
    status: "Verified",
    rating: 4.9,
    featured: true,
  },
];