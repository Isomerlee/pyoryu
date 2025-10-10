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
          className="absolute z-50 font-semibold transition-all duration-300 pointer-events-auto bg-white/10 hover:bg-white/20 hover:brightness-125 border border-white/30 text-white hover:scale-110 active:scale-95 cursor-pointer"
          style={{
            bottom: '3.30vmin', // 24px (bottom-6) to 4.40vmin (32px) (bottom-8)
            right: '2.20vmin', // 16px (right-4) to 3.30vmin (24px) (right-6)
            paddingLeft: '3.30vmin', // 24px (px-6)
            paddingRight: '3.30vmin',
            paddingTop: '1.65vmin', // 12px (py-3)
            paddingBottom: '1.65vmin',
            borderRadius: '999px', // rounded-full
            fontSize: '1.76vmin' // 16px
          }}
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
