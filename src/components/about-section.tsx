"use client"

import { useEffect, useRef, useState } from "react"
import ParallaxBackground from "./parallax-background"
import SectionTransition from "./section-transition"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState<number[]>([])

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

            // Stagger card animations
            const cardIndices = [0, 1, 2]
            cardIndices.forEach((index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 300)
            })
          } else if (entry.boundingClientRect.top > 0) {
            setIsVisible(false)
            setVisibleCards([])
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

  const parallaxMultiplier = isMobile ? 0.1 : 1
  const mouseMultiplier = isMobile ? 0 : 15

  const aboutCards = [
    {
      title: "Our Mission",
      content:
        "To empower businesses with innovative digital solutions that drive growth, enhance efficiency, and create meaningful connections with their customers.",
    },
    {
      title: "Our Vision",
      content:
        "To be the leading technology partner that transforms ideas into powerful digital experiences, setting new standards for innovation and excellence.",
    },
    {
      title: "Our Values",
      content:
        "We believe in transparency, quality craftsmanship, continuous learning, and building long-term partnerships with our clients based on trust and mutual success.",
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`min-h-screen relative overflow-hidden flex items-center justify-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
        }`}
    >
      {/* Section Transitions */}
      {/* <SectionTransition fromColor="rgba(249, 250, 251, 0.8)" toColor="rgba(255, 255, 255, 0.8)" position="top" /> */}
      {/* <SectionTransition fromColor="rgba(249, 250, 251, 0.8)" toColor="rgba(255, 255, 255, 0.8)" position="bottom" /> */}

      {/* Background */}
      {/* <div
        className="absolute inset-0 bg-gray-50"
        style={{
          transform: `translateY(${(scrollY - 1600) * 0.5 * parallaxMultiplier}px)`,
        }}
      /> */}

      <ParallaxBackground sectionOffset={1600}>
        {/* Large Background Elements */}
        <div
          className="absolute top-20 left-1/4 w-64 h-64 bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"
          style={{
            transform: `translateY(${(scrollY - 1600) * 0.3 * parallaxMultiplier}px) translateX(${(scrollY - 1600) * 0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier}px)`,
          }}
        />
        <div
          className="absolute bottom-10 right-1/4 w-48 h-48 bg-gradient-to-l from-indigo-200/30 to-blue-200/30 rounded-full blur-2xl"
          style={{
            transform: `translateY(${(scrollY - 1600) * 0.4 * parallaxMultiplier}px) translateX(${(scrollY - 1600) * -0.15 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.7}px)`,
          }}
        />

        {/* Geometric Elements */}
        <div
          className="absolute top-1/4 right-1/4 w-16 h-16 border-2 border-blue-400/50 rounded-full"
          style={{
            transform: `translateY(${(scrollY - 1600) * 0.6 * parallaxMultiplier}px) translateX(${(scrollY - 1600) * -0.2 * parallaxMultiplier + mousePosition.y * mouseMultiplier * 0.5}px)`,
          }}
        />
        <div
          className="absolute bottom-1/3 left-1/3 w-12 h-12 bg-indigo-300/40 rotate-45"
          style={{
            transform: `translateY(${(scrollY - 1600) * 0.45 * parallaxMultiplier}px) translateX(${(scrollY - 1600) * 0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.8}px) rotate(${45 + (scrollY - 1600) * 0.1}deg)`,
          }}
        />
      </ParallaxBackground>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 animate-slide-in-up">
          About NexInvent Solutions
        </h2>

        <div className="space-y-12">
          {aboutCards.map((card, index) => (
            <div
              key={index}
              className={`glow-card bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 ${visibleCards.includes(index) ? "animate-slide-in-up" : "opacity-0 translate-y-8"
                }`}
              style={{
                transform: `translateY(${(scrollY - 1600) * (0.05 - index * 0.01) * parallaxMultiplier}px) translateX(${mousePosition.x * (isMobile ? 0 : 8 - index * 2)}px)`,
                animationDelay: `${index * 300}ms`,
              }}
            >
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">{card.title}</h3>
              <p className="text-lg text-gray-700 leading-relaxed">{card.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
