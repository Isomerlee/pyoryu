'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface RotatingCirclesProps {
  initialRotation?: number
}

export default function RotatingCircles({ initialRotation = 0 }: RotatingCirclesProps) {
  const [rotation, setRotation] = useState(initialRotation)

  useEffect(() => {
    // Update rotation every frame for smooth animation
    const startTime = Date.now() - (initialRotation / 360) * 60000

    const animate = () => {
      const elapsed = Date.now() - startTime
      const newRotation = (elapsed / 60000) * 360 // 60 seconds = 1 full rotation
      setRotation(newRotation % 360)
      requestAnimationFrame(animate)
    }

    const animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [initialRotation])

  // Calculate triangle center and circle positions
  // Circle centers: [397, 367], [0, 285], [264, 0] relative to container
  const circles = [
    { x: 397, y: 367 },
    { x: 0, y: 285 },
    { x: 264, y: 0 },
  ]

  // Calculate centroid of triangle
  const centerX = (circles[0].x + circles[1].x + circles[2].x) / 3
  const centerY = (circles[0].y + circles[1].y + circles[2].y) / 3

  return (
    <div className="absolute top-[129px] left-[-99px] w-[717px] h-[687px]" aria-hidden="true">
      {circles.map((circle, index) => {
        // Calculate radius from center to each circle
        const dx = circle.x - centerX
        const dy = circle.y - centerY
        const radius = Math.sqrt(dx * dx + dy * dy)

        // Calculate initial angle
        const initialAngle = Math.atan2(dy, dx) * (180 / Math.PI)

        // Calculate new position based on rotation
        const currentAngle = initialAngle + rotation
        const newX = centerX + radius * Math.cos((currentAngle * Math.PI) / 180)
        const newY = centerY + radius * Math.sin((currentAngle * Math.PI) / 180)

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
            className="absolute w-80 h-80 bg-[#d9d9d9] rounded-[160px]"
            style={{
              left: `${newX}px`,
              top: `${newY}px`,
              transform: 'translate(-50%, -50%)',
            }}
          />
        )
      })}
    </div>
  )
}
