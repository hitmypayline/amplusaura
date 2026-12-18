"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { CalendarDays, MapPin, Minus, Plus, Ticket, X } from "lucide-react"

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

import { EVENT_INFO, TICKET_TIERS, type TicketTier } from "./tickets-data"

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`
}

function UniverseInlineWidget() {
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
    script.setAttribute(
      "data-state",
      "buttonColor=%233A66E5&buttonText=Get%20Tickets"
    )
    container.appendChild(script)
    return () => {
      container.innerHTML = ""
    }
  }, [])

  return <div ref={containerRef} className="min-h-[120px] w-full" />
}

export function TicketsLanding() {
  const [posterModalOpen, setPosterModalOpen] = useState(true)
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null)
  const [quantity, setQuantity] = useState(1)

  function handleOpenTicketModal(tier: TicketTier) {
    setSelectedTier(tier)
    setQuantity(1)
  }

  function handlePosterBuyClick() {
    setPosterModalOpen(false)
    handleOpenTicketModal(TICKET_TIERS[0])
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Script src="https://www.universe.com/embed2.js" strategy="afterInteractive" />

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
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Ticket className="size-4 shrink-0 text-muted-foreground" />
            <span className="truncate text-sm font-medium tracking-tight">
              <span className="sm:hidden">Draft Day</span>
              <span className="hidden sm:inline">{EVENT_INFO.title}</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              className="whitespace-nowrap"
              onClick={() => setPosterModalOpen(true)}
            >
              <span className="sm:hidden">Poster</span>
              <span className="hidden sm:inline">View Event Poster</span>
            </Button>
            <Link
              href="/home"
              className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:px-3"
            >
              <span className="sm:hidden">Original</span>
              <span className="hidden sm:inline">Original Page</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="grid gap-8 lg:grid-cols-[340px_1fr] lg:items-start">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <Image
              src={EVENT_INFO.posterSrc}
              alt={EVENT_INFO.title}
              width={800}
              height={1000}
              priority
              className="h-auto w-full object-contain"
            />
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Badge variant="secondary">{EVENT_INFO.subtitle}</Badge>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {EVENT_INFO.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {EVENT_INFO.host} • {EVENT_INFO.matchup}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {EVENT_INFO.description}
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-foreground/70" />
                <span>{EVENT_INFO.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-foreground/70" />
                <span>
                  {EVENT_INFO.venue}, {EVENT_INFO.address}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                onClick={() => {
                  const el = document.getElementById("tickets-section")
                  el?.scrollIntoView({ behavior: "smooth" })
                }}
              >
                Buy Tickets
              </Button>
            </div>
          </div>
        </section>

        <section id="tickets-section" className="mt-12 space-y-6">
          <div className="border-b border-border pb-4">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Tickets &amp; Sponsorships
            </h2>
            <p className="text-sm text-muted-foreground">
              Select your pass, memorabilia, vendor booth, or sponsorship tier.
            </p>
          </div>

          <div
            id="universe-widget"
            className="rounded-lg border border-border bg-card/50 p-4"
          >
            <UniverseInlineWidget />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TICKET_TIERS.map((tier) => (
              <Card key={tier.id} className="flex flex-col justify-between">
                <CardHeader className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base leading-snug">
                      {tier.name}
                    </CardTitle>
                    {tier.badge ? (
                      <Badge variant="secondary" className="shrink-0">
                        {tier.badge}
                      </Badge>
                    ) : null}
                  </div>
                  {tier.price !== null ? (
                    <div className="text-2xl font-semibold tracking-tight">
                      {formatPrice(tier.price)}
                    </div>
                  ) : null}
                </CardHeader>

                <CardContent className="flex-1">
                  {tier.description ? (
                    <CardDescription className="text-sm leading-relaxed">
                      {tier.description}
                    </CardDescription>
                  ) : null}
                </CardContent>

                <CardFooter className="pt-2">
                  <Button
                    className="w-full"
                    onClick={() => handleOpenTicketModal(tier)}
                  >
                    Buy Ticket
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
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
                    <div className="pt-1">
                      <p className="text-base font-bold tracking-tight">
                        universe
                      </p>
                      <p className="text-[10px] italic text-muted-foreground">
                        a ticketmaster company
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
                    const el = document.getElementById("universe-widget")
                    el?.scrollIntoView({ behavior: "smooth" })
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
