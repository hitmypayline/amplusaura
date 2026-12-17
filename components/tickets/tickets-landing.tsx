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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { EVENT_INFO, TICKET_TIERS, type TicketTier } from "./tickets-data"

type PreviewOption = "option-1" | "option-2" | "option-3"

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
  const [activeOption, setActiveOption] = useState<PreviewOption>("option-1")
  const [selectedTier, setSelectedTier] = useState<TicketTier | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [previewConfirmed, setPreviewConfirmed] = useState(false)

  function handleOpenTicketModal(tier: TicketTier) {
    setSelectedTier(tier)
    setQuantity(1)
    setPreviewConfirmed(false)
  }

  function handlePosterBuyClick() {
    setPosterModalOpen(false)
    if (activeOption === "option-1") {
      handleOpenTicketModal(TICKET_TIERS[0])
      return
    }
    const el = document.getElementById("tickets-section")
    el?.scrollIntoView({ behavior: "smooth" })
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
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={EVENT_INFO.posterSrc}
                alt={EVENT_INFO.title}
                fill
                priority
                className="object-cover"
              />
            </div>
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

            <Separator />

            <div className="rounded-lg border border-border bg-card/50 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">
                    Preview Purchase Flow Options
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Switch between the 3 options below to compare how each looks and works.
                  </p>
                </div>
              </div>

              <Tabs
                value={activeOption}
                onValueChange={(val) => setActiveOption(val as PreviewOption)}
              >
                <TabsList className="grid w-full grid-cols-1 gap-1 !h-auto sm:grid-cols-3">
                  <TabsTrigger value="option-1" className="w-full py-2 text-xs">
                    Option 1: Universe Inline Widget
                  </TabsTrigger>
                  <TabsTrigger value="option-2" className="w-full py-2 text-xs">
                    Option 2: Universe Embed Button
                  </TabsTrigger>
                  <TabsTrigger value="option-3" className="w-full py-2 text-xs">
                    Option 3: Universe Trigger Link
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="option-1" className="pt-3 space-y-3">
                  <p className="text-xs text-muted-foreground">
                    Renders the Universe.com inline ticket widget directly on the page.
                  </p>
                  <UniverseInlineWidget />
                </TabsContent>

                <TabsContent value="option-2" className="pt-3 space-y-3">
                  <p className="text-xs text-muted-foreground">
                    Uses the Universe.com embedded{" "}
                    <span className="font-medium text-foreground">Get Tickets</span>{" "}
                    button with <code className="text-foreground">embed2.js</code>.
                  </p>
                  <div>
                    <a
                      className="unii-listing-button unii-custom unii-medium Light"
                      href={EVENT_INFO.universeEmbedUrl}
                      style={{ backgroundColor: "#3A66E5" }}
                    >
                      Get Tickets
                    </a>
                  </div>
                </TabsContent>

                <TabsContent value="option-3" className="pt-3 space-y-3">
                  <p className="text-xs text-muted-foreground">
                    Uses the Universe.com direct trigger URL (
                    <code className="text-foreground">?unii-trigger-open=P5MGXT</code>)
                    to launch ticket checkout.
                  </p>
                  <div>
                    <a
                      href={EVENT_INFO.universeTriggerUrl}
                      className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Buy Ticket
                    </a>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        <section id="tickets-section" className="mt-12 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                Tickets &amp; Sponsorships
              </h2>
              <p className="text-sm text-muted-foreground">
                Select your pass, memorabilia, vendor booth, or sponsorship tier.
              </p>
            </div>
            <Badge variant="outline">
              {activeOption === "option-1" && "Option 1: Universe Inline Widget"}
              {activeOption === "option-2" && "Option 2: Universe Embed"}
              {activeOption === "option-3" && "Option 3: Universe Trigger"}
            </Badge>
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
                  {activeOption === "option-1" && (
                    <Button
                      className="w-full"
                      onClick={() => handleOpenTicketModal(tier)}
                    >
                      Buy Ticket
                    </Button>
                  )}

                  {activeOption === "option-2" && (
                    <a
                      className="unii-listing-button unii-custom unii-medium Light w-full"
                      href={EVENT_INFO.universeEmbedUrl}
                      style={{ backgroundColor: "#3A66E5" }}
                    >
                      Get Tickets
                    </a>
                  )}

                  {activeOption === "option-3" && (
                    <a
                      href={EVENT_INFO.universeTriggerUrl}
                      className="inline-flex h-9 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Buy Ticket
                    </a>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Dialog open={posterModalOpen} onOpenChange={setPosterModalOpen}>
        <DialogContent
          showCloseButton={false}
          className="w-[calc(100%-2rem)] max-h-[90vh] overflow-y-auto p-0 gap-0 sm:max-w-sm"
        >
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setPosterModalOpen(false)}
            className="absolute top-2.5 right-2.5 z-10 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
          >
            <X className="size-4" />
          </Button>

          <div className="px-5 pt-5">
            <div className="relative mx-auto aspect-[4/5] w-48 overflow-hidden rounded-md border border-border bg-muted sm:w-56">
              <Image
                src={EVENT_INFO.posterSrc}
                alt={EVENT_INFO.title}
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>

          <div className="p-5 space-y-4">
            <DialogHeader className="space-y-1.5 text-left">
              <DialogTitle className="text-base sm:text-lg">
                {EVENT_INFO.title}
              </DialogTitle>
              <DialogDescription className="text-xs leading-relaxed">
                {EVENT_INFO.subtitle} • {EVENT_INFO.host}. {EVENT_INFO.date} at{" "}
                {EVENT_INFO.venue}, Bowie, MD.
              </DialogDescription>
            </DialogHeader>

            <DialogFooter className="sm:justify-stretch">
              {activeOption === "option-2" ? (
                <a
                  className="unii-listing-button unii-custom unii-medium Light w-full"
                  href={EVENT_INFO.universeEmbedUrl}
                  style={{ backgroundColor: "#3A66E5" }}
                  onClick={() => setPosterModalOpen(false)}
                >
                  Buy Ticket
                </a>
              ) : activeOption === "option-3" ? (
                <a
                  href={EVENT_INFO.universeTriggerUrl}
                  className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  onClick={() => setPosterModalOpen(false)}
                >
                  Buy Ticket
                </a>
              ) : (
                <Button className="w-full" onClick={handlePosterBuyClick}>
                  Buy Ticket
                </Button>
              )}
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={selectedTier !== null}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedTier(null)
            setPreviewConfirmed(false)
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

                {previewConfirmed ? (
                  <div className="rounded-md border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
                    Visual preview only: checkout is ready to be connected once you
                    choose your preferred option.
                  </div>
                ) : null}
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
                  onClick={() => setPreviewConfirmed(true)}
                >
                  {previewConfirmed ? "Summary Confirmed" : "Continue to Checkout"}
                </Button>
              </DialogFooter>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
