export type TicketCategoryId =
  | "general-admission"
  | "vip-courtside"
  | "meet-n-greet"
  | "memorabilia"
  | "vendor-booths"
  | "sponsorship-packages"

export interface TicketCategory {
  id: TicketCategoryId
  label: string
}

export interface TicketTier {
  id: string
  name: string
  price: number | null
  category: TicketCategoryId
  description?: string
  badge?: string
}

export const TICKET_CATEGORIES: TicketCategory[] = [
  { id: "general-admission", label: "General admission" },
  { id: "vip-courtside", label: "VIP courtside access" },
  { id: "meet-n-greet", label: "Meet & greet passes" },
  { id: "memorabilia", label: "Memorabilia" },
  { id: "vendor-booths", label: "Vendor booths" },
  { id: "sponsorship-packages", label: "Sponsorship packages" },
]

export const EVENT_INFO = {
  title: "Unfinished Business: Draft Day",
  subtitle: "2nd Annual Celebrity Charity Game",
  host: "Hosted by Marcus Jordan",
  matchup: "The MonSTARRS vs The League • Nas Amplus vs Rob Blocco",
  date: "January 23rd, 2027 • 5-9 PM",
  venue: "Glendale Community Center",
  address: "11901 Glendale Blvd, Bowie, MD",
  description:
    "Join Marcus Jordan, Nas Amplus, and Rob Blocco for the 2nd Annual Celebrity Charity Basketball Game at Glendale Community Center. Grab your seats, VIP courtside access, meet & greet passes, or sponsorship packages now.",
  posterSrc: "/draft-day-poster.jpg",
  universeEmbedUrl:
    "https://www.universe.com/events/unfinished-business-draft-day-celebrity-basketball-game-tickets-P5MGXT?buttonColor=%233A66E5&buttonText=Get%20Tickets",
  universeTriggerUrl:
    "https://www.universe.com/events/unfinished-business-draft-day-celebrity-basketball-game-tickets-P5MGXT?unii-trigger-open=P5MGXT",
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: "ga-early-bird",
    name: "General Admission (Early Bird)",
    price: 25.0,
    category: "general-admission",
    badge: "Early Bird",
    description: "Standard general admission entry at early bird pricing.",
  },
  {
    id: "ga-standard",
    name: "General Admission",
    price: 35.0,
    category: "general-admission",
    description: "Standard general admission entry to the event.",
  },
  {
    id: "vip-courtside",
    name: "VIP Courtside",
    price: 75.0,
    category: "vip-courtside",
    badge: "VIP",
    description: "Premium courtside seating close to all the action.",
  },
  {
    id: "vip-locker-room",
    name: "VIP Locker Room Access",
    price: 200.0,
    category: "vip-courtside",
    badge: "VIP",
    description: "Exclusive behind-the-scenes locker room access.",
  },
  {
    id: "all-access",
    name: "All Access",
    price: 750.0,
    category: "vip-courtside",
    badge: "Ultimate",
    description:
      "Signed memorabilia, (2) courtside seating, camera entry, logo on flier, and jersey.",
  },
  {
    id: "meet-n-greet",
    name: "Meet & Greet",
    price: 110.0,
    category: "meet-n-greet",
    description: "Photo opportunity with the players.",
  },
  {
    id: "media-pass",
    name: "Media Pass (Cameras)",
    price: 100.0,
    category: "meet-n-greet",
    description: "Authorized camera and media access for the event.",
  },
  {
    id: "halftime-performance",
    name: "Halftime Performance",
    price: 199.99,
    category: "meet-n-greet",
    description: "Showcase slot during the halftime show.",
  },
  {
    id: "halftime-all-access",
    name: "Halftime Performance All Access",
    price: 289.0,
    category: "meet-n-greet",
    description: "Halftime performance slot with full all-access privileges.",
  },
  {
    id: "signed-jersey",
    name: "Signed Jersey",
    price: 299.0,
    category: "memorabilia",
    description: "Official event jersey signed by Nas and Rob.",
  },
  {
    id: "game-ball-signed",
    name: "Game Ball Signed by Everyone",
    price: 500.0,
    category: "memorabilia",
    badge: "Limited (4)",
    description: "1 per quarter — only 4 available.",
  },
  {
    id: "vendor-booth",
    name: "Vendor Booth",
    price: 120.0,
    category: "vendor-booths",
    description: "Dedicated vendor booth space at the venue.",
  },
  {
    id: "vendor-booth-platinum",
    name: "Vendor Booth Platinum",
    price: 350.0,
    category: "vendor-booths",
    badge: "Platinum",
    description:
      "Vendor booth with microphone access during halftime and before the game begins.",
  },
  {
    id: "sponsorship-bronze",
    name: "Sponsorship (Bronze)",
    price: null,
    category: "sponsorship-packages",
    badge: "Sponsor",
    description: "Logo on event fliers, and announcement of sponsorship.",
  },
  {
    id: "sponsorship-silver",
    name: "Sponsorship (Silver)",
    price: 350.0,
    category: "sponsorship-packages",
    badge: "Sponsor",
    description:
      "Logo on event fliers, jerseys, a take-home jersey, and microphone access during halftime.",
  },
  {
    id: "sponsorship-platinum",
    name: "Sponsorship (Platinum)",
    price: 399.0,
    category: "sponsorship-packages",
    badge: "Platinum",
    description:
      "Logo on events, fliers, ticketing page, jersey, vendor booth, and halftime microphone access.",
  },
]
