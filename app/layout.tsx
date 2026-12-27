import type { Metadata, Viewport } from "next"
import { headers } from "next/headers"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
})

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host")?.toLowerCase() ?? ""
  const isAmplusAura = host.includes("amplusaura.com")

  if (isAmplusAura) {
    return {
      title: "Amplus Aura | Welcome to the Upgrade",
      description:
        "Amplus Aura is the creator, artist, and visionary behind Draft Day. Bridging the worlds of music, sports, entertainment, and culture. Welcome to the upgrade.",
      icons: {
        icon: "/amplus-icon.png",
        apple: "/amplus-apple-icon.png",
      },
      openGraph: {
        title: "Amplus Aura | Welcome to the Upgrade",
        description:
          "Amplus Aura is the creator, artist, and visionary behind Draft Day. Bridging the worlds of music, sports, entertainment, and culture.",
        images: ["/amplus-icon.png"],
      },
    }
  }

  return {
    title: "Aura Global TV | Entertainment for US by US",
    description:
      "Aura Global TV — Entertainment for US by US. Draft Day 2nd Annual Celebrity Charity Basketball Game.",
    icons: {
      icon: "/aura-icon.png",
      apple: "/aura-apple-icon.png",
    },
    openGraph: {
      title: "Aura Global TV | Entertainment for US by US",
      description:
        "Aura Global TV — Entertainment for US by US. Draft Day 2nd Annual Celebrity Charity Basketball Game.",
      images: ["/aura-icon.png"],
    },
  }
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} dark h-full antialiased overflow-x-hidden`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased font-sans selection:bg-foreground selection:text-background overflow-x-hidden w-full">
        {children}
      </body>
    </html>
  )
}
