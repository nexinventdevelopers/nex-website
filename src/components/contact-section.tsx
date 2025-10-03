"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import ParallaxBackground from "./parallax-background"
import SectionTransition from "./section-transition"

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollY, setScrollY] = useState(0)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", message: "" })
    alert("Thank you for your message! We'll get back to you soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const parallaxMultiplier = isMobile ? 0.1 : 1
  const mouseMultiplier = isMobile ? 0 : 10

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`min-h-screen relative overflow-hidden flex items-center justify-center transition-all duration-1000 ${isVisible ? "opacity-100" : "opacity-0"
        }`}
    >
      {/* Section Transition */}
      {/* <SectionTransition fromColor="rgba(249, 250, 251, 0.8)" toColor="rgba(255, 255, 255, 0.8)" position="top" /> */}

      {/* Background */}
      {/* <div
        className="absolute inset-0 bg-gray-50"
        style={{
          transform: `translateY(${(scrollY - 3200) * 0.5 * parallaxMultiplier}px)`,
        }}
      /> */}

      <ParallaxBackground sectionOffset={3200}>
        {/* Background Elements */}
        <div
          className="absolute top-10 right-1/4 w-60 h-60 bg-gradient-to-bl from-blue-200/30 to-indigo-200/30 rounded-full blur-3xl"
          style={{
            transform: `translateY(${(scrollY - 3200) * 0.3 * parallaxMultiplier}px) translateX(${(scrollY - 3200) * -0.1 * parallaxMultiplier + mousePosition.x * -mouseMultiplier}px)`,
          }}
        />
        <div
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-tr from-indigo-200/40 to-blue-200/40 rounded-full blur-2xl"
          style={{
            transform: `translateY(${(scrollY - 3200) * 0.4 * parallaxMultiplier}px) translateX(${(scrollY - 3200) * 0.15 * parallaxMultiplier + mousePosition.x * mouseMultiplier * 0.8}px)`,
          }}
        />
      </ParallaxBackground>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-slide-in-up">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-slide-in-up delay-200">
            Ready to start your next project? Contact us today for a free consultation
          </p>
        </div>

        <Card
          className="shadow-xl glow-card hover:shadow-blue-500/10 animate-slide-in-up delay-400"
          style={{
            transform: `translateY(${(scrollY - 3200) * 0.05 * parallaxMultiplier}px) translateX(${mousePosition.x * (isMobile ? 0 : 8)}px)`,
          }}
        >
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-center text-gray-900">Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                  Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                  Message
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1 focus:ring-blue-500 focus:border-blue-500"
                  rows={5}
                  placeholder="Tell us about your project..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 glow-effect"
              >
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
