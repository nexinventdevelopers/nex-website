"use client"

interface SectionTransitionProps {
  fromColor: string
  toColor: string
  position: "top" | "bottom"
}

export default function SectionTransition({ fromColor, toColor, position }: SectionTransitionProps) {
  return (
    <div
      className={`absolute ${position === "top" ? "top-0" : "bottom-0"} left-0 right-0 h-32 pointer-events-none z-20`}
      style={{
        background: `linear-gradient(${position === "top" ? "to bottom" : "to top"}, ${fromColor}, transparent)`,
        filter: "blur(8px)",
      }}
    />
  )
}
