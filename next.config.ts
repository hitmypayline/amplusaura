import type { NextConfig } from "next"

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
      destination: `/?ref=${code}`,
      permanent: false,
    }))
  },
}

export default nextConfig
