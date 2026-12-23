import { useRef, useState } from 'react'

interface MobileCarouselProps {
  children: React.ReactNode[]
  className?: string
}

function MobileCarousel({ children, className = '' }: MobileCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const touchStart = useRef({ x: 0, y: 0 })

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % children.length)
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + children.length) % children.length)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    const { clientX, clientY } = e.touches[0]
    touchStart.current = { x: clientX, y: clientY }
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const { clientX, clientY } = e.changedTouches[0]
    const distanceX = clientX - touchStart.current.x
    const distanceY = clientY - touchStart.current.y

    // Only a mostly sideways swipe changes the card, so scrolling the page never does.
    if (Math.abs(distanceX) < 50 || Math.abs(distanceX) < Math.abs(distanceY)) return

    if (distanceX < 0) {
      goToNext()
    } else {
      goToPrev()
    }
  }

  return (
    <div className={className}>
      {/* Mobile carousel */}
      <div className="md:hidden">
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-300 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {children.map((child, index) => (
              <div key={index} className="w-full shrink-0 px-1 pb-6 *:h-full" inert={index !== currentIndex}>
                {child}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={goToPrev}
            className="focus-ring rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            aria-label="Previous"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Dots indicator */}
          <div className="flex gap-2">
            {children.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 bg-blue-600 dark:bg-blue-400'
                    : 'w-2 bg-gray-300 dark:bg-gray-600'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goToNext}
            className="focus-ring rounded-full bg-blue-600 p-3 text-white shadow-lg hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            aria-label="Next"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop grid */}
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {children}
      </div>
    </div>
  )
}

export default MobileCarousel
