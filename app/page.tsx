import { headers } from "next/headers"
import { HomeView } from "@/components/home/home-view"
import { TicketsLanding } from "@/components/tickets/tickets-landing"

export default async function Home() {
  const host = (await headers()).get("host")?.toLowerCase() ?? ""

  if (host.includes("amplusaura.com")) {
    return <HomeView />
  }

  return <TicketsLanding />
}
