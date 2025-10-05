'use client'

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
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        absolute bottom-6 sm:bottom-8 right-4 sm:right-6 z-50
        px-6 py-3 rounded-full
        font-semibold text-base
        transition-all duration-300
        pointer-events-auto
        ${
          disabled || isLoading
            ? 'bg-gray-600/30 border-gray-600/50 text-gray-500 cursor-not-allowed'
            : 'bg-white/10 hover:bg-white/20 border border-white/30 text-white hover:scale-105 active:scale-95 cursor-pointer'
        }
        ${isLoading ? 'animate-pulse' : ''}
      `}
    >
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span>흘러가는 중...</span>
        </div>
      ) : (
        children
      )}
    </button>
  )
}