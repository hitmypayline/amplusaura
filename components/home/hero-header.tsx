"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Eye,
  CheckCircle2,
  User,
  ChevronDown,
  Volume2,
  VolumeX,
} from "lucide-react"
import {
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaSpotify,
  FaEnvelope,
} from "react-icons/fa6"
import { Button } from "@/components/ui/button"
import { ProfileAvatar } from "./profile-avatar"
import { UserSubscription } from "./types"

interface HeroHeaderProps {
  subscription: UserSubscription
  isMuted: boolean
  onToggleMute: () => void
  onOpenMemberModal: () => void
}

export function HeroHeader({
  subscription,
  isMuted,
  onToggleMute,
  onOpenMemberModal,
}: HeroHeaderProps) {
  const [viewCount, setViewCount] = useState<number | null>(null)
  const hasCountedRef = useRef(false)

  useEffect(() => {
    if (hasCountedRef.current) return
    hasCountedRef.current = true

    fetch("/api/views", { method: "POST" })
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.count === "number") {
          setViewCount(data.count)
        }
      })
      .catch(() => {})
  }, [])

  const isSubscribed = subscription.tier !== "free"

  return (
    <header className="relative w-full min-h-[100dvh] flex flex-col justify-between items-center px-4 pt-6 pb-6 z-10">
      <div className="w-full max-w-2xl flex items-center justify-between">
        <Button
          variant="outline"
          size="icon"
          onClick={onToggleMute}
          aria-label={isMuted ? "Unmute video sound" : "Mute video sound"}
          className="size-8.5 rounded-full cursor-pointer bg-transparent hover:bg-white/10 border border-white/25 text-white shadow-xs flex items-center justify-center transition-all"
        >
          {isMuted ? (
            <VolumeX className="size-3.5 text-white/80" />
          ) : (
            <Volume2 className="size-3.5 text-white/80" />
          )}
        </Button>

        <div className="flex items-center gap-2">
          {isSubscribed ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenMemberModal}
              className="gap-1.5 cursor-pointer text-xs rounded-full bg-transparent hover:bg-white/10 border border-white/25 text-white shadow-xs"
            >
              <CheckCircle2 className="size-3 text-emerald-400" />
              <span className="capitalize">{subscription.tier} Member</span>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={onOpenMemberModal}
              className="gap-1.5 cursor-pointer text-xs rounded-full bg-transparent hover:bg-white/10 border border-white/25 text-white shadow-xs"
            >
              <User className="size-3.5 text-white/80" />
              <span>Sign In</span>
            </Button>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center text-center space-y-4 max-w-md w-full">
        <ProfileAvatar size={96} />

        <div className="flex flex-col items-center justify-center">
          <h1 className="sr-only">Amplus Aura</h1>
          <Image
            src="/logos/amplus-aura-chrome.png"
            alt="Amplus Aura"
            width={1600}
            height={320}
            unoptimized
            priority
            className="h-9 w-auto max-w-[260px] object-contain brightness-110 sm:h-11 sm:max-w-[320px]"
          />
        </div>

        <div className="flex items-center gap-2.5 py-1">
          <Link
            href="mailto:Amplus@auraglobaltv.com"
            aria-label="Email"
            className="p-2.5 rounded-full bg-transparent hover:bg-white/10 border border-white/20 text-white/90 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          >
            <FaEnvelope className="size-4" />
          </Link>
          <Link
            href="https://youtube.com/@amirandace?si=ybj4E8DLIpYBluZv"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="p-2.5 rounded-full bg-transparent hover:bg-white/10 border border-white/20 text-white/90 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          >
            <FaYoutube className="size-4" />
          </Link>
          <Link
            href="https://www.instagram.com/amirandace_?cnvx=eXZiN2Rqa3hweGRw&utm_source=qr"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-full bg-transparent hover:bg-white/10 border border-white/20 text-white/90 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          >
            <FaInstagram className="size-4" />
          </Link>
          <Link
            href="https://www.tiktok.com/@amirandace?_r=1&_t=ZP-9CZUG4Xulhe"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="p-2.5 rounded-full bg-transparent hover:bg-white/10 border border-white/20 text-white/90 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          >
            <FaTiktok className="size-4" />
          </Link>
          <Link
            href="https://open.spotify.com/artist/2VGP1rTUtke2n33PD7lGsV?si=v82iXimsSt-wsFX5QIosAA"
            target="_blank"
            rel="noreferrer"
            aria-label="Spotify"
            className="p-2.5 rounded-full bg-transparent hover:bg-white/10 border border-white/20 text-white/90 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center"
          >
            <FaSpotify className="size-4" />
          </Link>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-white/90 bg-transparent px-3 py-1 rounded-full border border-white/20">
          <Eye className="size-3.5" />
          <span className="font-mono">
            {viewCount !== null ? viewCount.toLocaleString() : "—"}
          </span>
          <span>views</span>
        </div>
      </div>

      <button
        onClick={() => {
          const el = document.getElementById("media-catalog-section")
          el?.scrollIntoView({ behavior: "smooth" })
        }}
        className="group flex flex-col items-center gap-1.5 text-xs text-white/80 hover:text-white transition-colors cursor-pointer pb-2"
      >
        <span className="font-medium tracking-wide drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
          Scroll to unlock vault
        </span>
        <ChevronDown className="size-4 animate-bounce text-white/70 group-hover:text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]" />
      </button>
    </header>
  )
}
