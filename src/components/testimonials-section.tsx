"use client"

import { useEffect, useState, useCallback } from "react"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface Testimonial {
  id: string
  name: string
  position: string
  company: string
  content: string
  rating: number
  avatar: string
  projectType: string
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    position: "CEO",
    company: "RetailCorp Inc.",
    content:
      "NexInvent Solutions transformed our e-commerce platform beyond our expectations. The new system increased our sales by 150% and improved customer satisfaction dramatically. Their attention to detail and technical expertise is unmatched.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=SJ",
    projectType: "E-Commerce Platform",
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    position: "Chief Medical Officer",
    company: "MedCenter Hospital",
    content:
      "The healthcare management system has revolutionized our operations. Patient wait times reduced by 40%, and our staff efficiency improved significantly. The HIPAA-compliant solution gives us complete peace of mind.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=MC",
    projectType: "Healthcare System",
  },
  {
    id: "3",
    name: "Robert Williams",
    position: "CTO",
    company: "InvestPro Financial",
    content:
      "The financial dashboard provides real-time insights that have transformed our investment strategies. The AI-powered predictions have an 85% accuracy rate, giving us a significant competitive advantage.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=RW",
    projectType: "Financial Dashboard",
  },
  {
    id: "4",
    name: "Emily Davis",
    position: "Principal",
    company: "EduTech Academy",
    content:
      "Our school management system has streamlined all our administrative processes. Parents love the communication portal, and teachers find the grade management incredibly intuitive. Student engagement has increased by 30%.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=ED",
    projectType: "School Management",
  },
  {
    id: "5",
    name: "James Martinez",
    position: "Operations Director",
    company: "LogiFlow Solutions",
    content:
      "The inventory management system with IoT integration has reduced our operational costs by 25%. Real-time tracking and automated reordering have eliminated stockouts completely.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=JM",
    projectType: "Inventory System",
  },
  {
    id: "6",
    name: "Lisa Thompson",
    position: "General Manager",
    company: "Luxury Hotels Group",
    content:
      "Our hotel booking system has increased direct bookings by 60% and improved guest satisfaction scores. The dynamic pricing feature has optimized our revenue management perfectly.",
    rating: 5,
    avatar: "/placeholder.svg?height=80&width=80&text=LT",
    projectType: "Hotel Booking",
  },
]

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleTransition = useCallback(
    (newIndex: number) => {
      if (isTransitioning) return

      setIsTransitioning(true)
      setCurrentIndex(newIndex)

      setTimeout(() => {
        setIsTransitioning(false)
      }, 500)
    },
    [isTransitioning],
  )

  const nextTestimonial = useCallback(() => {
    handleTransition((currentIndex + 1) % testimonials.length)
  }, [currentIndex, handleTransition])

  const prevTestimonial = useCallback(() => {
    handleTransition((currentIndex - 1 + testimonials.length) % testimonials.length)
  }, [currentIndex, handleTransition])

  useEffect(() => {
    if (!isAutoPlaying || isTransitioning) return

    const interval = setInterval(nextTestimonial, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, isTransitioning, nextTestimonial])

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200/20 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-indigo-200/15 rounded-full blur-2xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from our satisfied clients about their experience working with NexInvent Solutions
          </p>
        </div>

        <div className="relative">
          {/* Main Testimonial Card */}
          <Card
            className={`max-w-4xl mx-auto shadow-2xl transition-all duration-500 ease-out ${
              isTransitioning ? "opacity-90 scale-95" : "opacity-100 scale-100"
            }`}
          >
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <img
                    src={currentTestimonial.avatar || "/placeholder.svg"}
                    alt={currentTestimonial.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-8 w-8 text-blue-600 mb-4 mx-auto md:mx-0" />

                  <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 italic">
                    "{currentTestimonial.content}"
                  </blockquote>

                  {/* Rating */}
                  <div className="flex justify-center md:justify-start mb-4">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`h-5 w-5 ${
                          index < currentTestimonial.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Author Info */}
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">{currentTestimonial.name}</p>
                    <p className="text-gray-600">{currentTestimonial.position}</p>
                    <p className="text-blue-600 font-medium">{currentTestimonial.company}</p>
                    <p className="text-sm text-gray-500 mt-1">Project: {currentTestimonial.projectType}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-8 space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              disabled={isTransitioning}
              className="rounded-full bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleTransition(index)}
                  disabled={isTransitioning}
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    index === currentIndex ? "bg-blue-600" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              disabled={isTransitioning}
              className="rounded-full bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Auto-play Toggle */}
          <div className="text-center mt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="text-gray-500 hover:text-blue-600"
            >
              {isAutoPlaying ? "Pause Auto-play" : "Resume Auto-play"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
