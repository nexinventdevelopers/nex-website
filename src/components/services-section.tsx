"use client"

import { useEffect, useRef, useState } from "react"
import { Code, Database, Smartphone, Users } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import ParallaxBackground from "./parallax-background"
import SectionTransition from "./section-transition"
import StructuredData from "./structured-data"

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  const services = [
    {
      icon: Code,
      title: "Website Development",
      description:
        "Custom, responsive websites built with modern technologies and best practices for optimal performance and user experience.",
      features: ["Responsive Design", "SEO Optimization", "Performance Optimization", "Modern Frameworks"],
      keywords: ["web development", "responsive design", "React", "Next.js", "custom websites"],
    },
    {
      icon: Database,
      title: "System Development",
      description:
        "Robust backend systems and APIs designed to scale with your business needs and handle complex operations efficiently.",
      features: ["Scalable Architecture", "API Development", "Database Design", "Cloud Integration"],
      keywords: ["system development", "backend development", "API", "database", "cloud solutions"],
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that deliver seamless user experiences across all devices.",
      features: ["iOS Development", "Android Development", "Cross-platform", "App Store Optimization"],
      keywords: ["mobile app development", "iOS", "Android", "React Native", "Flutter"],
    },
    {
      icon: Users,
      title: "IT Consultancy",
      description:
        "Strategic technology consulting to help you make informed decisions and optimize your digital infrastructure.",
      features: ["Technology Strategy", "Digital Transformation", "Process Optimization", "Technical Audits"],
      keywords: ["IT consultancy", "technology consulting", "digital transformation", "technical strategy"],
    },
  ]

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
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 200)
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
  const mouseMultiplier = isMobile ? 0 : 20

  return (
    <>
      {/* Structured Data for Services */}
      {services.map((service, index) => (
        <StructuredData
          key={index}
          type="service"
          data={{
            name: service.title,
            description: service.description,
            features: service.features,
          }}
        />
      ))}

      <section
        ref={sectionRef}
        id="services"
        className={`min-h-screen relative overflow-hidden flex items-center justify-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
          }`}
      >
        {/* Section Transitions */}
        {/* <SectionTransition fromColor="rgba(255, 255, 255, 0.8)" toColor="rgba(238, 242, 255, 0.8)" position="top" /> */}
        {/* <SectionTransition fromColor="rgba(255, 255, 255, 0.8)" toColor="rgba(249, 250, 251, 0.8)" position="bottom" /> */}

        {/* Background */}
        {/* <div className="absolute inset-0 bg-white" /> */}

        <ParallaxBackground sectionOffset={800}>
          {/* Large Background Shapes */}
          <div
            className="absolute top-10 right-10 w-40 h-40 bg-blue-100/40 rounded-full blur-2xl"
            style={{
              transform: `translateY(${(scrollY - 800) * 0.3 * parallaxMultiplier}px) translateX(${(scrollY - 800) * -0.1 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.5}px)`,
            }}
          />
          <div
            className="absolute bottom-20 left-20 w-56 h-56 bg-indigo-100/30 rounded-full blur-3xl"
            style={{
              transform: `translateY(${(scrollY - 800) * 0.4 * parallaxMultiplier}px) translateX(${(scrollY - 800) * 0.2 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.3}px)`,
            }}
          />

          {/* Additional Geometric Shapes */}
          <div
            className="absolute top-1/3 left-1/4 w-12 h-12 bg-blue-300/30 rotate-45"
            style={{
              transform: `translateY(${(scrollY - 800) * 0.5 * parallaxMultiplier}px) translateX(${(scrollY - 800) * 0.15 * parallaxMultiplier + mousePosition.y * mouseMultiplier * 0.4}px) rotate(${45 + (scrollY - 800) * 0.1}deg)`,
            }}
          />
          <div
            className="absolute bottom-1/4 right-1/3 w-8 h-32 bg-indigo-200/40 rounded-full"
            style={{
              transform: `translateY(${(scrollY - 800) * 0.35 * parallaxMultiplier}px) translateX(${(scrollY - 800) * -0.15 * parallaxMultiplier + mousePosition.x * -mouseMultiplier * 0.6}px) rotate(${(scrollY - 800) * 0.05}deg)`,
            }}
          />
        </ParallaxBackground>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6  lg:px-8 w-full">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-slide-in-up">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-slide-in-up delay-200">
              Comprehensive digital solutions tailored to meet your unique business requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border-gray-200 hover:shadow-blue-500/10 glow-card ${visibleCards.includes(index) ? "animate-slide-in-up" : "opacity-0 translate-y-8"
                  }`}
                style={{
                  transform: `translateY(${(scrollY - 800) * (0.05 + index * 0.01) * parallaxMultiplier}px) translateX(${mousePosition.x * (isMobile ? 0 : 5 + index * 2)}px)`,
                  animationDelay: `${index * 200}ms`,
                }}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-600 transition-colors duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/30">
                    <service.icon className="h-8 w-8 text-indigo-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
