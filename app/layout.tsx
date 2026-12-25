import type { Metadata, Viewport } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Aura Global TV | Entertainment for US by US",
  description: "Aura Global TV — Entertainment for US by US. Draft Day 2nd Annual Celebrity Charity Basketball Game.",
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
