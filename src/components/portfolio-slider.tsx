"use client"

import { useEffect, useState, useCallback, useMemo } from "react"
import { ChevronLeft, ChevronRight, Play, Pause, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

const projects: Project[] = [
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A comprehensive online shopping platform with advanced inventory management, secure payment processing, and real-time analytics.",
    fullDescription:
      "This comprehensive e-commerce solution revolutionizes online retail with cutting-edge features including AI-powered product recommendations, advanced inventory management, multi-currency support, and real-time analytics dashboard. The platform handles high-volume transactions with 99.9% uptime and provides seamless user experience across all devices.",
    image: "/placeholder.svg?height=300&width=400&text=E-Commerce+Platform",
    category: "E-Commerce",
    technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redis", "AWS"],
    features: [
      "Multi-vendor support",
      "AI recommendations",
      "Real-time inventory",
      "Payment gateway integration",
      "Analytics dashboard",
      "Mobile responsive",
    ],
    demoUrl: "https://demo.ecommerce.com",
    githubUrl: "https://github.com/nexinvent/ecommerce",
    completionDate: "March 2024",
    client: "RetailCorp Inc.",
  },
  {
    id: "healthcare-system",
    title: "Healthcare Management System",
    description:
      "Digital solution for healthcare providers featuring patient management, appointment scheduling, and electronic health records.",
    fullDescription:
      "A comprehensive healthcare management platform designed to streamline medical operations. Features include patient portal, telemedicine integration, prescription management, billing system, and HIPAA-compliant data storage. The system improves patient care coordination and reduces administrative overhead by 40%.",
    image: "/placeholder.svg?height=300&width=400&text=Healthcare+System",
    category: "Healthcare",
    technologies: ["Vue.js", "Laravel", "MySQL", "Socket.io", "Docker", "HIPAA"],
    features: [
      "Patient portal",
      "Telemedicine",
      "EHR integration",
      "Appointment scheduling",
      "Billing system",
      "HIPAA compliant",
    ],
    demoUrl: "https://demo.healthcare.com",
    completionDate: "January 2024",
    client: "MedCenter Hospital",
  },
  {
    id: "financial-dashboard",
    title: "Financial Dashboard",
    description:
      "Real-time financial analytics platform with interactive charts, reporting tools, and automated insights for business intelligence.",
    fullDescription:
      "Advanced financial analytics platform providing real-time market data, portfolio management, risk assessment, and automated trading capabilities. Features sophisticated charting tools, custom indicators, and AI-powered market predictions with 85% accuracy rate.",
    image: "/placeholder.svg?height=300&width=400&text=Financial+Dashboard",
    category: "Finance",
    technologies: ["Angular", "Python", "PostgreSQL", "D3.js", "TensorFlow", "WebSocket"],
    features: [
      "Real-time data",
      "Portfolio tracking",
      "Risk analysis",
      "Automated trading",
      "Custom indicators",
      "AI predictions",
    ],
    demoUrl: "https://demo.fintech.com",
    githubUrl: "https://github.com/nexinvent/fintech",
    completionDate: "February 2024",
    client: "InvestPro Financial",
  },
  {
    id: "school-management",
    title: "School Management System",
    description:
      "Complete educational platform with student enrollment, grade tracking, attendance management, and parent communication portal.",
    fullDescription:
      "Comprehensive school management solution covering all aspects of educational administration. Includes student information system, learning management system, parent portal, fee management, and detailed reporting. Serves over 5,000 students across multiple campuses.",
    image: "/placeholder.svg?height=300&width=400&text=School+Management",
    category: "Education",
    technologies: ["React", "Express.js", "MongoDB", "WebRTC", "PWA", "Firebase"],
    features: [
      "Student portal",
      "Grade management",
      "Attendance tracking",
      "Parent communication",
      "Fee management",
      "Online classes",
    ],
    demoUrl: "https://demo.school.com",
    completionDate: "December 2023",
    client: "EduTech Academy",
  },
  {
    id: "inventory-system",
    title: "Inventory Management System",
    description:
      "Advanced warehouse management solution with barcode scanning, stock tracking, automated reordering, and supplier integration.",
    fullDescription:
      "State-of-the-art inventory management system with IoT integration, predictive analytics, and automated supply chain optimization. Features include barcode/QR scanning, real-time stock levels, automated reordering, and comprehensive reporting dashboard.",
    image: "/placeholder.svg?height=300&width=400&text=Inventory+System",
    category: "Logistics",
    technologies: ["Next.js", "FastAPI", "Redis", "AWS", "IoT", "Machine Learning"],
    features: [
      "Barcode scanning",
      "Real-time tracking",
      "Automated reordering",
      "Supplier integration",
      "Predictive analytics",
      "Multi-location",
    ],
    demoUrl: "https://demo.inventory.com",
    completionDate: "November 2023",
    client: "LogiFlow Solutions",
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking System",
    description:
      "Comprehensive hospitality platform with room management, reservation system, payment processing, and guest services.",
    fullDescription:
      "Full-featured hotel management platform with integrated booking engine, property management system, and guest experience tools. Includes dynamic pricing, channel management, housekeeping coordination, and comprehensive analytics for revenue optimization.",
    image: "/placeholder.svg?height=300&width=400&text=Hotel+Booking",
    category: "Hospitality",
    technologies: ["React", "Django", "PostgreSQL", "Stripe", "Elasticsearch", "Microservices"],
    features: [
      "Online booking",
      "Room management",
      "Dynamic pricing",
      "Guest services",
      "Housekeeping",
      "Revenue analytics",
    ],
    demoUrl: "https://demo.hotel.com",
    githubUrl: "https://github.com/nexinvent/hotel",
    completionDate: "October 2023",
    client: "Luxury Hotels Group",
  },
  {
    id: "crm-system",
    title: "CRM Management System",
    description:
      "Customer relationship management platform with lead tracking, sales pipeline, automated marketing, and analytics dashboard.",
    fullDescription:
      "Advanced CRM solution with AI-powered lead scoring, automated marketing campaigns, sales pipeline management, and comprehensive customer analytics. Integrates with major email platforms and social media for complete customer engagement tracking.",
    image: "/placeholder.svg?height=300&width=400&text=CRM+System",
    category: "Business",
    technologies: ["Vue.js", "Ruby on Rails", "MySQL", "Redis", "Elasticsearch", "AI/ML"],
    features: [
      "Lead management",
      "Sales pipeline",
      "Marketing automation",
      "Customer analytics",
      "Email integration",
      "Social media tracking",
    ],
    demoUrl: "https://demo.crm.com",
    completionDate: "September 2023",
    client: "SalesPro Enterprise",
  },
  {
    id: "library-system",
    title: "Library Management System",
    description:
      "Digital library solution with book cataloging, member management, borrowing system, and online resource access.",
    fullDescription:
      "Modern library management system with digital catalog, automated check-in/out, fine management, and online resource access. Features include RFID integration, mobile app, reservation system, and comprehensive reporting for library administrators.",
    image: "/placeholder.svg?height=300&width=400&text=Library+System",
    category: "Education",
    technologies: ["React", "Node.js", "MongoDB", "Elasticsearch", "RFID", "Mobile App"],
    features: [
      "Digital catalog",
      "RFID integration",
      "Online reservations",
      "Fine management",
      "Mobile access",
      "Resource sharing",
    ],
    demoUrl: "https://demo.library.com",
    completionDate: "August 2023",
    client: "City Public Library",
  },
  {
    id: "restaurant-pos",
    title: "Restaurant POS System",
    description:
      "Point-of-sale system for restaurants with order management, kitchen display, inventory tracking, and payment processing.",
    fullDescription:
      "Complete restaurant management solution with POS system, kitchen display system, inventory management, and customer loyalty program. Features table management, split billing, staff scheduling, and detailed sales analytics for restaurant optimization.",
    image: "/placeholder.svg?height=300&width=400&text=Restaurant+POS",
    category: "Hospitality",
    technologies: ["React Native", "Express.js", "SQLite", "Stripe", "IoT", "Cloud Sync"],
    features: [
      "POS system",
      "Kitchen display",
      "Table management",
      "Inventory tracking",
      "Staff scheduling",
      "Loyalty program",
    ],
    demoUrl: "https://demo.restaurant.com",
    completionDate: "July 2023",
    client: "Gourmet Restaurant Chain",
  },
]

interface PortfolioSliderProps {
  onProjectClick: (project: Project) => void
}

export default function PortfolioSlider({ onProjectClick }: PortfolioSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const itemsPerPage = 3
  const totalPages = Math.ceil(projects.length / itemsPerPage)

  // Memoize visible projects to prevent unnecessary re-renders
  const visibleProjects = useMemo(() => {
    const startIndex = currentIndex * itemsPerPage
    return projects.slice(startIndex, startIndex + itemsPerPage)
  }, [currentIndex, itemsPerPage])

  // Optimized auto-play with cleanup
  useEffect(() => {
    if (!isAutoPlaying || isTransitioning) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages)
    }, 5000) // Increased to 5 seconds for better UX

    return () => clearInterval(interval)
  }, [isAutoPlaying, isTransitioning, totalPages])

  // Smooth transition handler
  const handleTransition = useCallback(
    (newIndex: number) => {
      if (isTransitioning) return

      setIsTransitioning(true)
      setCurrentIndex(newIndex)

      setTimeout(() => {
        setIsTransitioning(false)
      }, 600) // Match CSS transition duration
    },
    [isTransitioning],
  )

  const nextSlide = useCallback(() => {
    handleTransition((currentIndex + 1) % totalPages)
  }, [currentIndex, totalPages, handleTransition])

  const prevSlide = useCallback(() => {
    handleTransition((currentIndex - 1 + totalPages) % totalPages)
  }, [currentIndex, totalPages, handleTransition])

  const toggleAutoPlay = useCallback(() => {
    setIsAutoPlaying((prev) => !prev)
  }, [])

  return (
    <div className="relative">
      {/* Slider Controls */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex space-x-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleTransition(index)}
              disabled={isTransitioning}
              className={`h-3 rounded-full transition-all duration-500 ease-out ${
                index === currentIndex ? "bg-blue-600 w-8" : "bg-gray-300 w-3 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={toggleAutoPlay}
            className="text-gray-600 hover:text-blue-600 transition-colors duration-300 bg-transparent"
          >
            {isAutoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            <span className="ml-1 hidden sm:inline">{isAutoPlaying ? "Pause" : "Play"}</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            disabled={isTransitioning}
            className="text-gray-600 hover:text-blue-600 bg-transparent transition-colors duration-300"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            disabled={isTransitioning}
            className="text-gray-600 hover:text-blue-600 bg-transparent transition-colors duration-300"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Projects Grid with optimized transitions */}
      <div className="overflow-hidden">
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-600 ease-in-out ${
            isTransitioning ? "opacity-90 transform translate-y-2" : "opacity-100 transform translate-y-0"
          }`}
        >
          {visibleProjects.map((project, index) => (
            <Card
              key={project.id}
              className="group hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-2 overflow-hidden glow-card hover:shadow-blue-500/10 cursor-pointer animate-slide-in-up"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
              onClick={() => onProjectClick(project)}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute top-2 right-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {project.category}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2">
                      <Eye className="h-4 w-4 text-gray-700" />
                    </div>
                  </div>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">Client: {project.client}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Enhanced Progress Bar */}
      <div className="mt-8 w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${((currentIndex + 1) / totalPages) * 100}%`,
          }}
        />
      </div>
    </div>
  )
}
