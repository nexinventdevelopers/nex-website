"use client"

import { Facebook, Twitter, Instagram, Linkedin, Github, Mail, Phone, MapPin, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/nexinvent", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/nexinvent", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com/nexinvent", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com/company/nexinvent", label: "LinkedIn" },
    { icon: Github, href: "https://github.com/nexinvent", label: "GitHub" },
  ]

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ]

  const services = [
    "Website Development",
    "Mobile App Development",
    "System Development",
    "IT Consultancy",
    "Cloud Solutions",
    "Digital Marketing",
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600 to-indigo-600" />
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-xl opacity-10" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-white rounded-full blur-2xl opacity-10" />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <img
                  src="NEX LOGO.png?height=50&width=150&text=NexInvent+Logo"
                  alt="NexInvent Solutions"
                  className="h-18 w-auto filter brightness-0 invert mb-4"
                />
                <p className="text-gray-300 leading-relaxed">
                  Building smart digital solutions for the future. We transform your business ideas into powerful
                  digital realities.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-400" />
                  <a href="mailto:info@nexinvent.co.ke" className="text-gray-300 hover:underline">
                    info@nexinvent.co.ke
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-blue-400" />
                  <a href="tel:+254721352572" className="text-gray-300 hover:underline">
                    +(254) 721 352 572
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-blue-400" />
                  <a
                    href="https://maps.google.com/?"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:underline"
                  >
                    Nyahururu, Kenya
                  </a>
                </div>
              </div>

            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer duration-300 text-left"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-white">Our Services</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-gray-300 hover:text-blue-400 transition-colors duration-300 cursor-pointer">
                      {service}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter & Social */}
            <div>
              <h3 className="text-xl font-semibold mb-6 text-white">Stay Connected</h3>
              <p className="text-gray-300 mb-6">Subscribe to our newsletter for the latest updates and insights.</p>

              {/* Newsletter Signup */}
              <div className="mb-6">
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 rounded-l-lg h-full focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                  />
                  <Button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-l-none h-full border border-gray-700 border-l-0">
                    Subscribe
                  </Button>
                </div>
              </div>


              {/* Social Media Links */}
              <div>
                <p className="text-gray-300 mb-4">Follow us on social media:</p>
                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-800 hover:bg-blue-600 p-3 rounded-full transition-colors duration-300 group"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5 text-gray-300 group-hover:text-white" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-gray-400 text-sm">© {currentYear} NexInvent Solutions. All rights reserved.</div>

              <div className="flex items-center space-x-6">
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300">
                  Cookie Policy
                </a>
              </div>

              {/* Back to Top Button */}
              <Button
                onClick={scrollToTop}
                variant="outline"
                size="sm"
                className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-blue-600 hover:border-blue-600 hover:text-white rounded-full"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
