"use client"

import { forwardRef, useEffect, useRef } from "react"

interface VideoBackgroundProps {
  isMuted?: boolean
}

export const VideoBackground = forwardRef<HTMLVideoElement, VideoBackgroundProps>(
  function VideoBackground({ isMuted = true }, ref) {
    const localRef = useRef<HTMLVideoElement | null>(null)

    useEffect(() => {
      const video = localRef.current
      if (!video) return
      video.defaultMuted = true
      video.muted = isMuted
      video.setAttribute("muted", "")
      video.setAttribute("playsinline", "")
      video.setAttribute("webkit-playsinline", "")
      video.play().catch(() => {})

      const resume = () => {
        video.play().catch(() => {})
      }

      document.addEventListener("touchstart", resume, { once: true, passive: true })
      document.addEventListener("click", resume, { once: true, passive: true })

      return () => {
        document.removeEventListener("touchstart", resume)
        document.removeEventListener("click", resume)
      }
    }, [isMuted])

    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black">
        <video
          ref={(node) => {
            localRef.current = node
            if (typeof ref === "function") {
              ref(node)
            } else if (ref) {
              ref.current = node
            }
          }}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          controls={false}
          disablePictureInPicture
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        >
          <source src="https://wck2rhqn5tmgiskj.public.blob.vercel-storage.com/Video%20Apr%2003%202026%2C%2011%2007%2048%20Pm.mp4" type="video/mp4" />
        </video>
      </div>
    )
  }
)
