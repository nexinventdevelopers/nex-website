"use client"

import { useEffect, useRef, useState } from "react"
import ParallaxBackground from "./parallax-background"
import SectionTransition from "./section-transition"
import PortfolioSlider from "./portfolio-slider"
import ProjectModal from "./project-modal"

interface Project {
  id: string
  title: string
  description: string
  fullDescription: string
  image: string
  category: string
  technologies: string[]
  features: string[]
  demoUrl?: string
  githubUrl?: string
  completionDate: string
  client: string
}

export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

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

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  const parallaxMultiplier = isMobile ? 0.1 : 1
  const mouseMultiplier = isMobile ? 0 : 12

  return (
    <>
      <section
        ref={sectionRef}
        id="portfolio"
        className={`min-h-screen relative overflow-hidden flex items-center justify-center py-20 transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
          }`}
      >
        {/* Section Transitions */}
        {/* <SectionTransition fromColor="rgba(255, 255, 255, 0.8)" toColor="rgba(249, 250, 251, 0.8)" position="top" /> */}
        {/* <SectionTransition fromColor="rgba(255, 255, 255, 0.8)" toColor="rgba(249, 250, 251, 0.8)" position="bottom" /> */}

        {/* Background */}
        {/* <div className="absolute inset-0 bg-white" /> */}

        <ParallaxBackground sectionOffset={2400}>
          {/* Background Elements */}
          <div
            className="absolute top-16 left-16 w-52 h-52 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-full blur-3xl"
            style={{
              transform: `translateY(${(scrollY - 2400) * 0.25 * parallaxMultiplier}px) translateX(${(scrollY - 2400) * 0.1 * parallaxMultiplier + mousePosition.x * mouseMultiplier}px)`,
            }}
          />
          <div
            className="absolute bottom-16 right-16 w-44 h-44 bg-gradient-to-tl from-indigo-100/40 to-blue-100/40 rounded-full blur-2xl"
            style={{
              transform: `translateY(${(scrollY - 2400) * 0.35 * parallaxMultiplier}px) translateX(${(scrollY - 2400) * -0.12 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.8}px)`,
            }}
          />

          {/* Geometric Shapes */}
          <div
            className="absolute top-1/3 left-1/3 w-14 h-14 border border-blue-400/60 rotate-45"
            style={{
              transform: `translateY(${(scrollY - 2400) * 0.4 * parallaxMultiplier}px) translateX(${(scrollY - 2400) * 0.08 * parallaxMultiplier + mousePosition.y * mouseMultiplier * 0.6}px) rotate(${45 + (scrollY - 2400) * 0.1}deg)`,
            }}
          />
          <div
            className="absolute bottom-1/4 left-1/4 w-10 h-10 bg-indigo-300/50 rounded-full"
            style={{
              transform: `translateY(${(scrollY - 2400) * 0.5 * parallaxMultiplier}px) translateX(${(scrollY - 2400) * 0.15 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.9}px)`,
            }}
          />
        </ParallaxBackground>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-slide-in-up">Our Portfolio</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-slide-in-up delay-200">
              Showcasing our comprehensive management systems and successful digital transformations across various
              industries
            </p>
          </div>

          <PortfolioSlider onProjectClick={handleProjectClick} />
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal project={selectedProject} isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  )
}
