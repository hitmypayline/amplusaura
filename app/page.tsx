import { headers } from "next/headers"
import { HomeView } from "@/components/home/home-view"
import { TicketsLanding } from "@/components/tickets/tickets-landing"

interface HomeProps {
  searchParams: Promise<{ ref?: string | string[] }>
}

export default async function Home({ searchParams }: HomeProps) {
  const host = (await headers()).get("host")?.toLowerCase() ?? ""

  if (host.includes("amplusaura.com")) {
    return <HomeView />
  }

  const params = await searchParams
  const rawRef = Array.isArray(params.ref) ? params.ref[0] : params.ref
  const refCode = rawRef?.trim() ?? ""

  return <TicketsLanding refCode={refCode} />
}
