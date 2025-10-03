"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      // Determine active section
      const sections = ["home", "services", "about", "portfolio", "contact"]
      const scrollPosition = window.scrollY + 200

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i])
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i])
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
      <nav
        className={`
        backdrop-blur-lg bg-indigo-50/10  bg-indigo-50/20 shadow-lg transition-all duration-3000
        ${isScrolled ? "bg-indigo-50/90 border shadow-xl shadow-indigo-300/10" : "bg-indigo-50/70 shadow-indigo-300/5"}
        ${isMenuOpen ? "md:rounded-full rounded-2xl" : "rounded-full"}
      `}
      >
        <div className="px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2 flex-shrink-0">
              <img
                src="/NEX LOGO.png"
                alt="NexInvent Solutions"
                className="h-10 w-auto transition-transform duration-300 hover:scale-105"
              />
              <span className="text-xl font-normal uppercase">NexInvent Solutions</span>
            </div>


            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1">
                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`
                      px-4 py-2 rounded-full text-sm font-medium cursor-pointer transition-all duration-300 relative
                      ${activeSection === item.href.slice(1)
                        ? "text-blue-600 bg-blue-50/70 shadow-md shadow-blue-500/20"
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50/50"
                      }
                    `}
                  >
                    {item.name}
                    {activeSection === item.href.slice(1) && (
                      <div className="absolute inset-0 bg-blue-100/30 rounded-full animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:bg-blue-50/50 rounded-full"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-200/50 mt-2 animate-fade-in">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-lg rounded-b-2xl -mx-6 px-6">
                {menuItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`
                      block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
                      ${activeSection === item.href.slice(1)
                        ? "text-blue-600 bg-blue-50/70 shadow-sm"
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50/50"
                      }
                    `}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </div>
  )
}
