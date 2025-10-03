"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import ParallaxBackground from "./parallax-background"
import ParticleSystem from "./particle-system"
import SectionTransition from "./section-transition"

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)

    const handleScroll = () => setScrollY(window.scrollY)
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMobile && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect()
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            entry.target.classList.add("animate-fade-in-up")
          } else if (entry.boundingClientRect.top > 0) {
            setIsVisible(false)
            entry.target.classList.remove("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.3, rootMargin: "-10% 0px -10% 0px" },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const element = document.querySelector("#contact")
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  const parallaxMultiplier = isMobile ? 0.1 : 1
  const mouseMultiplier = isMobile ? 0 : 30

  return (
    <section
      ref={sectionRef}
      id="home"
      className={`min-h-screen relative overflow-hidden flex items-center justify-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
        }`}
    >
      {/* Particle System */}
      <ParticleSystem />

      {/* Parallax Background */}
      {/* <div
        className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100"
        style={{
          transform: `translateY(${scrollY * 0.5 * parallaxMultiplier}px)`,
        }}
      /> */}

      <ParallaxBackground sectionOffset={0}>
        {/* Large Floating Shapes */}
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-xl"
          style={{
            transform: `translateY(${scrollY * 0.3 * parallaxMultiplier}px) translateX(${scrollY * 0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier}px)`,
          }}
        />
        <div
          className="absolute top-40 right-20 w-48 h-48 bg-indigo-200/15 rounded-full blur-2xl"
          style={{
            transform: `translateY(${scrollY * 0.4 * parallaxMultiplier}px) translateX(${-scrollY * 0.15 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.5}px)`,
          }}
        />
        <div
          className="absolute bottom-20 left-1/4 w-24 h-24 bg-blue-300/30 rounded-full blur-lg"
          style={{
            transform: `translateY(${scrollY * 0.6 * parallaxMultiplier}px) translateX(${scrollY * 0.2 * parallaxMultiplier + mousePosition.y * mouseMultiplier * 0.3}px)`,
          }}
        />

        {/* Geometric Shapes */}
        <div
          className="absolute top-1/4 right-1/3 w-16 h-16 border-2 border-blue-400/40 rotate-45"
          style={{
            transform: `translateY(${scrollY * 0.35 * parallaxMultiplier}px) translateX(${scrollY * -0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.7}px) rotate(${45 + scrollY * 0.1}deg)`,
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-20 h-20 bg-indigo-300/20 clip-triangle"
          style={{
            transform: `translateY(${scrollY * 0.45 * parallaxMultiplier}px) translateX(${scrollY * -0.2 * parallaxMultiplier + mousePosition.y * -mouseMultiplier * 0.4}px) rotate(${scrollY * 0.15}deg)`,
          }}
        />
      </ParallaxBackground>

      {/* Section Transition */}
      {/* <SectionTransition fromColor="rgba(238, 242, 255, 0.8)" toColor="rgba(255, 255, 255, 0.8)" position="bottom" /> */}

      {/* Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{
          transform: `translateY(${mousePosition.y * (isMobile ? 0 : 10)}px)`,
        }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-slide-in-up">
          Building Smart Digital Solutions
          <span className="bg-linear-to-r from-indigo-500 to-blue-500 bg-clip-text text-5xl font-extrabold text-transparent block animate-slide-in-up delay-200">
            for the Future
          </span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed animate-slide-in-up delay-400">
          We create innovative websites, robust systems, and cutting-edge mobile applications that transform your
          business ideas into powerful digital realities.
        </p>
        <Button
          onClick={scrollToContact}
          size="lg"
          className="bg-indigo-600 hover:bg-blue-700 text-white m-6 px-8 py-4 text-lg font-semibold rounded-none shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 glow-effect animate-slide-in-up delay-600"
          style={{
            transform: `translateY(${mousePosition.y * (isMobile ? 0 : 5)}px)`,
          }}
        >
          Connect with us
        </Button>
      </div>
    </section>
  )
}
