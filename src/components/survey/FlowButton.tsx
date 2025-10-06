'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface FlowButtonProps {
  onClick: () => void
  disabled?: boolean
  isLoading?: boolean
  children: React.ReactNode
}

export default function FlowButton({
  onClick,
  disabled = false,
  isLoading = false,
  children
}: FlowButtonProps) {
  return (
    <AnimatePresence>
      {!disabled && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          onClick={onClick}
          disabled={isLoading}
          className={`
            absolute bottom-6 sm:bottom-8 right-4 sm:right-6 z-50
            px-6 py-3 rounded-full
            font-semibold text-base
            transition-all duration-300
            pointer-events-auto
            bg-white/10 hover:bg-white/20 hover:brightness-125 border border-white/30 text-white hover:scale-110 active:scale-95 cursor-pointer
          `}
        >
          {isLoading ? (
            <motion.span
              animate={{
                y: [0, -4, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              흘러가는 중...
            </motion.span>
          ) : (
            children
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}