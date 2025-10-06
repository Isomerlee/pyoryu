'use client'

import { useState, useEffect } from 'react'

interface LetterRevealProps {
  text: string
  delay?: number
  speed?: number
  onComplete?: () => void
  className?: string
}

export default function LetterReveal({
  text,
  delay = 0,
  speed = 30,
  onComplete,
  className = ''
}: LetterRevealProps) {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex >= text.length) {
      if (onComplete) onComplete()
      return
    }

    const timer = setTimeout(() => {
      setDisplayedText(text.slice(0, currentIndex + 1))
      setCurrentIndex(currentIndex + 1)
    }, currentIndex === 0 ? delay : speed)

    return () => clearTimeout(timer)
  }, [currentIndex, text, delay, speed, onComplete])

  return <span className={className} dangerouslySetInnerHTML={{ __html: displayedText.replace(/\n/g, '<br />') }} />
}
