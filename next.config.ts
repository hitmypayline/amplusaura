import type { NextConfig } from "next"

const UNIVERSE_EVENT_URL =
  "https://www.universe.com/events/unfinished-business-draft-day-celebrity-basketball-game-tickets-P5MGXT"

const AFFILIATE_CODES = [
  "blocco",
  "khadijah",
  "dlo",
  "legends",
  "wizskins",
  "blacksamm",
  "coachjeffries",
  "konfuzionhoops",
  "breyonce",
]

const nextConfig: NextConfig = {
  async redirects() {
    return AFFILIATE_CODES.map((code) => ({
      source: `/${code}`,
      destination: `${UNIVERSE_EVENT_URL}?ref=${code}`,
      permanent: false,
    }))
  },
}

export default nextConfig
