"use client"

import { useEffect, useState } from "react"

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-200/30 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-indigo-200/20 rounded-full blur-2xl animate-pulse delay-300" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-blue-300/40 rotate-45 animate-spin" />
      </div>

      {/* Loading Content */}
      <div className="relative z-10 text-center">
        <div className="mb-8">
          <img
            src="/NEX LOGO.png?height=60&width=180&text=NexInvent+Logo"
            alt="NexInvent Solutions"
            className="h-15 w-auto mx-auto animate-pulse"
          />
        </div>

        {/* Progress Bar */}
        <div className="w-64 h-2 bg-white/30 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-gray-600 text-sm animate-pulse">Loading amazing experiences...</p>
        {/* <p className="text-gray-600 text-sm animate-pulse">Loading amazing experiences...</p> */}
      </div>
    </div>
  )
}
