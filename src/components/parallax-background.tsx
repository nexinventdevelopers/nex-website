"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"

interface ParallaxBackgroundProps {
  sectionOffset: number
  children: React.ReactNode
}

export default function ParallaxBackground({ sectionOffset, children }: ParallaxBackgroundProps) {
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect()
        setMousePosition({
          x: (e.clientX - rect.left - rect.width / 2) / rect.width,
          y: (e.clientY - rect.top - rect.height / 2) / rect.height,
        })
      }
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("resize", checkMobile)
    }
  }, [isMobile])

  const parallaxMultiplier = isMobile ? 0.1 : 1
  const mouseMultiplier = isMobile ? 0 : 20

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Geometric Shapes */}
      <div
        className="absolute top-20 left-10 w-16 h-16 border-2 border-blue-300/30 rotate-45"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.3 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * 0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier}px) rotate(${45 + (scrollY - sectionOffset) * 0.1}deg)`,
        }}
      />

      <div
        className="absolute top-40 right-20 w-12 h-12 bg-indigo-200/20 rounded-full"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.4 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * -0.15 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.5}px)`,
        }}
      />

      <div
        className="absolute bottom-32 left-1/4 w-20 h-20 border border-blue-400/40"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.6 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * 0.2 * parallaxMultiplier + mousePosition.y * mouseMultiplier * 0.3}px) rotate(${(scrollY - sectionOffset) * 0.2}deg)`,
        }}
      />

      <div
        className="absolute top-1/3 right-1/4 w-8 h-8 bg-blue-300/50 rotate-45"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.5 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * -0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.7}px) rotate(${45 + (scrollY - sectionOffset) * 0.15}deg)`,
        }}
      />

      <div
        className="absolute bottom-20 right-10 w-14 h-14 border-2 border-indigo-300/30 rounded-full"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.35 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * -0.2 * parallaxMultiplier + mousePosition.y * -mouseMultiplier * 0.4}px)`,
        }}
      />

      <div
        className="absolute top-1/2 left-10 w-6 h-24 bg-blue-200/30 rounded-full"
        style={{
          transform: `translateY(${(scrollY - sectionOffset) * 0.45 * parallaxMultiplier}px) translateX(${(scrollY - sectionOffset) * 0.15 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.6}px) rotate(${(scrollY - sectionOffset) * 0.1}deg)`,
        }}
      />

      {children}
    </div>
  )
}
