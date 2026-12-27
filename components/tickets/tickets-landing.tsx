"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Script from "next/script"
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  MapPin,
  Minus,
  Plus,
  X,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"

import {
  EVENT_INFO,
  TICKET_CATEGORIES,
  TICKET_TIERS,
  type TicketCategoryId,
  type TicketTier,
} from "./tickets-data"

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`
}

function UniverseInlineWidget({ refCode }: { refCode: string }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ""
    const script = document.createElement("script")
    script.src = "https://www.universe.com/embed2.js"
    script.async = true
    script.setAttribute("data-widget-type", "universe-ticket")
    script.setAttribute("data-target-type", "time-slots")
    script.setAttribute("data-target-id", "P5MGXT")
    const stateValue = refCode
      ? `buttonColor=%233A66E5&buttonText=Get%20Tickets&ref=${encodeURIComponent(refCode)}`
      : "buttonColor=%233A66E5&buttonText=Get%20Tickets"
    script.setAttribute("data-state", stateValue)
    container.appendChild(script)
    return () => {
      container.innerHTML = ""
    }
  }, [refCode])

  return <div ref={containerRef} className="min-h-[120px] w-full" />
}

export function TicketsLanding({ refCode = "" }: { refCode?: string }) {
  const [posterModalOpen, setPosterModalOpen] = useState(true)
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [openCategory, setOpenCategory] = useState<TicketCategoryId | null>(null)
  const universeTriggerRef = useRef<HTMLAnchorElement>(null)

  const checkoutUrl = refCode
    ? `${EVENT_INFO.universeEmbedUrl}&ref=${encodeURIComponent(refCode)}`
    : EVENT_INFO.universeEmbedUrl

  function openUniverseCheckout(e?: React.MouseEvent) {
    if (e) e.preventDefault()
    if (universeTriggerRef.current) {
      universeTriggerRef.current.click()
      return
    }
    window.location.href = checkoutUrl
  }

  function handlePosterBuyClick() {
    setPosterModalOpen(false)
    openUniverseCheckout()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Script src="https://www.universe.com/embed2.js" data-state="" strategy="afterInteractive" />
      <a
        ref={universeTriggerRef}
        href={checkoutUrl}
        className="unii-listing-button sr-only"
        tabIndex={-1}
        aria-hidden="true"
      >
        Get Tickets
      </a>

      <style>{`
        a.unii-listing-button {
          display: inline-block;
          margin-bottom: 0;
          text-align: center;
          vertical-align: middle;
          box-sizing: border-box;
          text-decoration: none;
          font-family: sans-serif;
        }
        a.unii-medium {
          padding: 11px 19px;
          font-size: 17.5px;
          border-radius: 6px;
          line-height: 20px;
        }
        a.unii-small {
          padding: 6px 10px;
          font-size: 13px;
          border-radius: 3px;
          line-height: 16px;
        }
        a.unii-custom {
          cursor: pointer;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,0.2),
            0 1px 2px rgba(0,0,0,0.05);
          color: #fff;
          text-shadow: 0 -1px 0 rgba(0,0,0,0.25);
          background-color: #3A66E5;
          background-repeat: repeat-x;
          border-color: rgba(0,0,0,0.1) rgba(0,0,0,0.1) rgba(0,0,0,0.25);
        }
        a.Light { color: #FFF; }
        a.Light:hover { color: #FFF; }
        a.Dark { color: #000; }
        a.Dark:hover { color: #000; }
      `}</style>

      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3 sm:gap-5">
            <a href="#top" className="shrink-0">
              <Image
                src="/logos/draft-day-main.png"
                alt="Draft Day - 2nd Annual Celebrity Charity Game"
                width={2000}
                height={666}
                unoptimized
                className="h-5 w-auto object-contain sm:h-6"
              />
            </a>
            <a
              href="#aura-global-tv"
              className="hidden text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
            >
              Aura Global TV
            </a>
            <a href="https://www.amplusaura.com" className="shrink-0">
              <Image
                src="/logos/amplus-aura.png"
                alt="Amplus Aura"
                width={140}
                height={28}
                unoptimized
                className="h-4 w-auto object-contain brightness-125 sm:h-5"
              />
            </a>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              className="whitespace-nowrap"
              onClick={() => setPosterModalOpen(true)}
            >
              Get Tickets
            </Button>
            <a
              href="https://www.amplusaura.com"
              className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-3"
            >
              <span className="sm:hidden">Original</span>
              <span className="hidden sm:inline">Original Page</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="mx-auto flex max-w-lg flex-col items-center space-y-4 text-center">
          <Image
            src="/logos/draft-day-main.png"
            alt="Draft Day - 2nd Annual Celebrity Charity Game"
            width={2000}
            height={666}
            unoptimized
            priority
            className="h-auto w-full max-w-[360px] object-contain"
          />

          <div className="space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-muted-foreground">
              Hosted By
            </p>
            <Image
              src="/logos/marcus-heir-jordan.png"
              alt="Marcus Heir Jordan"
              width={1600}
              height={533}
              unoptimized
              className="mx-auto h-auto w-full max-w-[260px] object-contain brightness-125 contrast-110"
            />
            <Image
              src="/logos/xxiii.png"
              alt="XXIII"
              width={2000}
              height={670}
              unoptimized
              className="mx-auto h-8 w-auto object-contain sm:h-9"
            />
          </div>

          <div className="relative flex w-full flex-col items-center">
            <div className="relative z-0 grid w-full grid-cols-3 gap-1.5 rounded-xl border border-purple-400/35 bg-black/60 p-1.5 shadow-[0_0_24px_rgba(168,85,247,0.18)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/players/nasir-core-cropped.jpg"
                  alt="Nasir Core"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/players/marcus-jordan.jpg"
                  alt="Marcus Jordan"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <Image
                  src="/players/rob-colon.jpg"
                  alt="Rob Colon"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>

            <div className="relative z-10 -mt-6 flex flex-col items-center sm:-mt-8">
              <div className="pointer-events-none absolute inset-x-0 top-4 bottom-2 rounded-full bg-purple-600/25 blur-2xl" />
              <div className="relative h-[145px] w-[200px] overflow-hidden sm:h-[165px] sm:w-[225px]">
                <Image
                  src="/players/lance-stephenson-clean.png"
                  alt="Lance Stephenson"
                  width={1206}
                  height={992}
                  unoptimized
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <Image
              src="/logos/unfinished-business.png"
              alt="Unfinished Business"
              width={600}
              height={360}
              unoptimized
              className="relative z-20 mx-auto mt-1 h-auto w-full max-w-[235px] object-contain sm:max-w-[260px]"
            />
          </div>

          <div className="w-full space-y-2.5">
            <Image
              src="/logos/monstarrs-vs-league.png"
              alt="The MonSTARRS vs The League"
              width={1400}
              height={340}
              unoptimized
              className="mx-auto h-auto w-full max-w-[420px] object-contain"
            />
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              <span>Nasir Core</span>
              <span>Lance Stephenson</span>
            </div>
          </div>

          <Separator className="max-w-sm" />

          <div className="space-y-1">
            <p className="text-base font-bold uppercase tracking-wide text-white">
              {EVENT_INFO.date}
            </p>
            <p className="text-sm font-medium text-foreground/90">
              {EVENT_INFO.venue}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {EVENT_INFO.address}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById("tickets-section")
              el?.scrollIntoView({ behavior: "smooth" })
            }}
            className="mx-auto w-[80%] max-w-[280px] cursor-pointer pt-1 transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Image
              src="/logos/get-tickets.png"
              alt="Get Tickets"
              width={500}
              height={110}
              unoptimized
              className="h-auto w-full object-contain"
            />
          </button>
        </section>

        <section className="mx-auto mt-12 max-w-xl space-y-3 border-t border-border pt-10 text-center">
          <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-foreground">
            The Showdown
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Marcus Jordan brings the Jordan touch to the DMV for a{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              5-on-5 showdown
            </span>{" "}
            between{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              Nasir Core
            </span>{" "}
            and{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              Lance Stephenson
            </span>{" "}
            featuring{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              Rob Colon
            </span>
            ,{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              Whit3 Iverson
            </span>
            ,{" "}
            <span className="font-semibold text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.75)]">
              Amplus
            </span>
            , and your favorite celebrities, top high schoolers, middle
            schoolers, and college players across the country.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Experience the action. Secure your seats, VIP courtside access,
            meet-and-greet passes or sponsorship packages.
          </p>
        </section>

        <section className="mx-auto mt-10 max-w-xl overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0812] bg-[radial-gradient(circle_at_50%_30%,rgba(147,51,234,0.22)_0%,rgba(11,8,18,0.98)_70%)] px-5 py-8 text-center sm:px-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-purple-300">
            The Vision Behind Draft Day
          </p>

          <div className="relative mx-auto mt-4 flex max-w-[260px] flex-col items-center">
            <div className="pointer-events-none absolute inset-x-4 top-6 bottom-10 rounded-full bg-purple-600/25 blur-2xl" />
            <div className="relative h-[220px] w-[190px] overflow-hidden sm:h-[250px] sm:w-[215px]">
              <Image
                src="/players/amplus-aura-portrait.png"
                alt="Amplus Aura"
                width={1333}
                height={2000}
                unoptimized
                className="h-full w-full object-cover object-top"
              />
            </div>
            <Image
              src="/logos/amplus-aura-chrome.png"
              alt="Amplus Aura"
              width={1600}
              height={320}
              unoptimized
              className="relative z-10 -mt-10 h-auto w-full max-w-[300px] object-contain brightness-110"
            />
          </div>

          <div className="mt-4 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-300">
              Welcome to the Upgrade.
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
              Artist • Visionary • Creator
            </p>
          </div>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/90">
            Amplus Aura is the creator, artist, and visionary behind Draft Day.
            Bridging the worlds of music, sports, entertainment, and culture, his
            vision extends far beyond the court. This is more than a game. This
            is the beginning of a movement.
          </p>

          <a
            href="https://www.amplusaura.com"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl border border-purple-400/50 bg-transparent px-6 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-purple-300 hover:bg-purple-500/15"
          >
            Discover Amplus Aura ↗
          </a>
        </section>

        <section id="tickets-section" className="mx-auto mt-12 max-w-xl space-y-6 border-t border-border pt-10">
          <div className="space-y-1 text-center">
            <h2 className="text-xl font-bold uppercase tracking-[0.16em] sm:text-2xl">
              Tickets &amp; Sponsorships
            </h2>
            <p className="text-sm text-muted-foreground">
              Select your experience.
            </p>
          </div>

          <div className="space-y-2.5">
            {TICKET_CATEGORIES.map((category) => {
              const isOpen = openCategory === category.id
              const categoryTiers = TICKET_TIERS.filter(
                (t) => t.category === category.id
              )

              return (
                <div key={category.id} className="space-y-2">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenCategory(isOpen ? null : category.id)
                    }
                    className="flex w-full items-center justify-between rounded-lg border border-border bg-card/60 px-4 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-card"
                  >
                    <span>{category.label}</span>
                    {isOpen ? (
                      <ChevronDown className="size-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="size-4 text-muted-foreground" />
                    )}
                  </button>

                  {isOpen ? (
                    <div className="grid gap-3 pl-2 sm:grid-cols-2">
                      {categoryTiers.map((tier) => (
                        <Card
                          key={tier.id}
                          className="flex flex-col justify-between"
                        >
                          <CardHeader className="space-y-1.5 pb-2">
                            <div className="flex items-start justify-between gap-2">
                              <CardTitle className="text-sm leading-snug">
                                {tier.name}
                              </CardTitle>
                              {tier.badge ? (
                                <Badge variant="secondary" className="shrink-0">
                                  {tier.badge}
                                </Badge>
                              ) : null}
                            </div>
                            {tier.price !== null ? (
                              <div className="text-lg font-semibold tracking-tight">
                                {formatPrice(tier.price)}
                              </div>
                            ) : null}
                          </CardHeader>
                          {tier.description ? (
                            <CardContent className="pb-2">
                              <CardDescription className="text-xs leading-relaxed">
                                {tier.description}
                              </CardDescription>
                            </CardContent>
                          ) : null}
                          <CardFooter className="pt-2">
                            <button
                              type="button"
                              onClick={openUniverseCheckout}
                              className="inline-flex h-8 w-full cursor-pointer items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                              Buy Ticket
                            </button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>

          <div
            id="universe-widget"
            className="rounded-lg border border-border bg-card/50 p-4"
          >
            <UniverseInlineWidget refCode={refCode} />
          </div>

          <div className="pt-4 text-center space-y-1">
            <p className="text-xs text-muted-foreground">Powered by</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="https://www.universe.com"
                target="_blank"
                rel="noreferrer"
                className="font-sans text-xl font-extrabold lowercase tracking-tight text-[#3A66E5] underline-offset-4 hover:underline"
              >
                universe
              </a>
              <span className="text-border">|</span>
              <span className="text-xs italic text-muted-foreground">
                a <span className="font-bold italic text-[#3A66E5]">ticketmaster</span>® company
              </span>
            </div>
          </div>
        </section>

        <footer
          id="aura-global-tv"
          className="mx-auto mt-12 max-w-xl space-y-4 border-t border-border pt-10 text-center"
        >
          <div className="mx-auto flex max-w-sm flex-col items-center gap-2 pb-2 sm:max-w-md">
            <Image
              src="/logos/aura-global-tv.jpg"
              alt="Aura Global TV"
              width={1254}
              height={1254}
              unoptimized
              className="h-auto w-36 object-contain mix-blend-screen sm:w-44"
            />
            <div className="grid w-full grid-cols-2 items-center justify-items-center gap-4 -mt-3">
              <Image
                src="/logos/aura-global-music.jpg"
                alt="Aura Global Music"
                width={1254}
                height={1254}
                unoptimized
                className="h-auto w-36 object-contain mix-blend-screen sm:w-44"
              />
              <Image
                src="/logos/aura-global-sports.jpg"
                alt="Aura Global Sports"
                width={1254}
                height={1254}
                unoptimized
                className="h-auto w-36 object-contain mix-blend-screen sm:w-44"
              />
            </div>
          </div>

          <h2 className="text-base font-bold uppercase tracking-[0.2em] text-foreground">
            Aura Global TV
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Aura Global TV is a minority-owned television network covering sports,
            music, business and entertainment. For the community. By the
            community. In the community.
          </p>

          <div className="flex justify-center pt-1">
            <Image
              src="/logos/amplus-aura-global.jpg"
              alt="Amplus Aura Global"
              width={1254}
              height={1254}
              unoptimized
              className="h-auto w-56 max-w-full object-contain mix-blend-screen sm:w-64"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 pt-2 text-xs text-muted-foreground">
            <a
              href="https://www.universe.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a
              href="https://www.universe.com/terms"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Terms of Use
            </a>
            <span>•</span>
            <a
              href="https://www.universe.com/privacy"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Do Not Sell or Share My Personal Information
            </a>
            <span>•</span>
            <a
              href="https://www.universe.com/cookies"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Cookie Policy
            </a>
            <span>•</span>
            <a
              href="https://www.universe.com/cookies"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground hover:underline"
            >
              Manage My Cookies
            </a>
          </div>
        </footer>
      </main>

      <Dialog open={posterModalOpen} onOpenChange={setPosterModalOpen}>
        <DialogContent
          showCloseButton={false}
          className="!w-[calc(100%-8px)] !max-w-[calc(100%-8px)] max-h-[96dvh] overflow-hidden p-0 gap-0 border-purple-500/15 bg-[#07050c] bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.08)_0%,rgba(7,5,12,0.98)_75%)] sm:!max-w-lg sm:overflow-y-auto"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setPosterModalOpen(false)}
            className="absolute top-2 right-2 z-10 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
          >
            <X className="size-4" />
          </Button>

          <div className="flex flex-col items-center justify-between gap-0.5 px-3 pt-1.5 pb-5 sm:gap-1.5 sm:px-5 sm:pt-4 sm:pb-4">
            <DialogHeader className="w-full items-center space-y-0.5 text-center">
              <DialogTitle className="sr-only">{EVENT_INFO.title}</DialogTitle>
              <DialogDescription className="sr-only">
                {EVENT_INFO.subtitle} • {EVENT_INFO.date} at {EVENT_INFO.venue}, Bowie, MD.
              </DialogDescription>

              <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
                <Image
                  src="/logos/amplus-aura.png"
                  alt="Amplus Aura"
                  width={2000}
                  height={396}
                  unoptimized
                  className="h-auto w-full object-contain brightness-125 contrast-110"
                />
                <span className="text-[11px] text-white/70">×</span>
                <Image
                  src="/logos/marcus-heir-jordan.png"
                  alt="Marcus Heir Jordan"
                  width={1600}
                  height={533}
                  unoptimized
                  className="h-auto w-full object-contain brightness-125 contrast-110"
                />
              </div>

              <div className="-mt-1 flex w-full items-center gap-2.5 sm:mt-0">
                <span className="h-px flex-1 bg-border" />
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-white/80">
                  Presents
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>
            </DialogHeader>

            <Image
              src={EVENT_INFO.posterSrc}
              alt={EVENT_INFO.title}
              width={800}
              height={1000}
              priority
              className="h-[44dvh] max-h-[440px] w-auto max-w-full rounded-lg border border-purple-400/25 object-contain sm:h-[38dvh] sm:max-h-[340px]"
            />

            <div className="-mt-1 w-full space-y-0.5 text-center">
              <Image
                src="/logos/monstarrs-vs-league.png"
                alt="The MonSTARRS vs The League"
                width={500}
                height={120}
                className="mx-auto -my-1 h-auto w-full object-contain sm:my-0 sm:h-24 sm:w-auto"
              />

              <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[10px] font-semibold uppercase tracking-wide text-white sm:text-[11px]">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3 text-purple-300" />
                  January 23rd, 2027 • 5-9 PM
                </span>
                <span className="text-white/60">|</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3 text-purple-300" />
                  Glendale Community Center
                </span>
              </div>

              <div className="flex w-full items-center gap-2.5">
                <span className="h-px flex-1 bg-border" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  11901 Glendale Blvd, Bowie, MD
                </span>
                <span className="h-px flex-1 bg-border" />
              </div>
            </div>

            <DialogFooter className="-mt-1 w-full flex-col gap-0.5 border-0 bg-transparent p-0 sm:mt-0 sm:flex-col sm:justify-stretch">
              <button
                type="button"
                onClick={handlePosterBuyClick}
                className="mx-auto w-[74%] max-w-[260px] cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98] sm:max-w-[240px]"
              >
                <Image
                  src="/logos/get-tickets.png"
                  alt="Get Tickets"
                  width={500}
                  height={110}
                  className="h-auto w-full object-contain"
                />
              </button>
              <p className="text-center text-[10px] text-muted-foreground sm:text-[11px]">
                Powered by{" "}
                <a
                  href="https://www.universe.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#3A66E5] underline-offset-4 hover:underline"
                >
                  universe
                </a>{" "}
                <span className="text-border">|</span>{" "}
                <span className="italic">a ticketmaster® company</span>
              </p>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedTier !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTier(null)
          }
        }}
      >
        <DialogContent className="w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto sm:max-w-md">
          {selectedTier ? (
            <>
              <DialogHeader>
                <DialogTitle>{selectedTier.name}</DialogTitle>
                <DialogDescription>
                  {EVENT_INFO.title} • {EVENT_INFO.date}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 py-2">
                {selectedTier.description ? (
                  <p className="text-sm text-muted-foreground">
                    {selectedTier.description}
                  </p>
                ) : null}

                <div className="rounded-md border border-border bg-muted/40 p-3 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Ticket Price</span>
                    <span className="font-medium">
                      {selectedTier.price !== null
                        ? formatPrice(selectedTier.price)
                        : "Inquiry / Custom"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Quantity</span>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-6 text-center font-medium">
                        {quantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between text-sm font-semibold">
                    <span>Estimated Total</span>
                    <span>
                      {selectedTier.price !== null
                        ? formatPrice(selectedTier.price * quantity)
                        : "Inquiry / Custom"}
                    </span>
                  </div>
                </div>

                <div className="rounded-md border border-border/70 bg-muted/20 px-3 py-4 text-center space-y-3">
                  <div className="space-y-1">
                    <p className="text-[11px] text-muted-foreground">
                      Language: English
                    </p>
                    <div className="pt-1 space-y-0.5">
                      <p className="text-[11px] text-muted-foreground">
                        Powered by
                      </p>
                      <p className="text-base font-bold tracking-tight text-[#3A66E5]">
                        universe
                      </p>
                      <p className="text-[10px] italic text-[#3A66E5]">
                        a ticketmaster® company
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                    <a
                      href="https://www.universe.com/privacy"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-foreground"
                    >
                      Privacy Policy
                    </a>
                    <a
                      href="https://www.universe.com/privacy"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-foreground"
                    >
                      Do Not Sell Or Share My Personal Information
                    </a>
                    <a
                      href="https://www.universe.com/terms"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-foreground"
                    >
                      Terms of Use
                    </a>
                    <a
                      href="https://www.universe.com/cookies"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-foreground"
                    >
                      Cookie Policy
                    </a>
                    <a
                      href="https://www.universe.com/cookies"
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 hover:text-foreground"
                    >
                      Manage My Cookies
                    </a>
                  </div>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setSelectedTier(null)}
                >
                  Close
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    setSelectedTier(null)
                    openUniverseCheckout()
                  }}
                >
                  Continue to Checkout
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}