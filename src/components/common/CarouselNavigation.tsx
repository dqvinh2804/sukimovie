import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";
import React from "react";

interface CarouselNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
  className?: string;
  showDots?: boolean;
  showArrows?: boolean;
  dotClassName?: string;
  buttonClassName?: string;
}

const CarouselNavigation: React.FC<CarouselNavigationProps> = ({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  onDotClick,
  className = "",
  showDots = true,
  showArrows = true,
  dotClassName = "",
  buttonClassName = "",
}) => {
  const isPrevDisabled = currentSlide === 0;
  const isNextDisabled = currentSlide === totalSlides - 1;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Previous Button */}
      {showArrows && (
        <Button
          onClick={onPrevious}
          variant="outline"
          size="icon"
          className={`cursor-pointer transition-colors duration-200 ease-linear hover:bg-primary ${buttonClassName}`}
          disabled={isPrevDisabled}
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
      )}

      {/* Dots Navigation */}
      {showDots && totalSlides > 1 && (
        <div className="flex gap-1">
          {Array.from({ length: totalSlides }, (_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentSlide
                  ? 'w-8 bg-primary'
                  : 'w-6 bg-gray-400 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-400'
              } ${dotClassName}`}
              onClick={() => onDotClick(index)}
              role="button"
              tabIndex={0}
              aria-label={`Go to slide ${index + 1}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onDotClick(index);
                }
              }}
            />
          ))}
        </div>
      )}

      {/* Next Button */}
      {showArrows && (
        <Button
          onClick={onNext}
          variant="outline"
          size="icon"
          className={`cursor-pointer transition-colors duration-200 ease-linear hover:bg-primary ${buttonClassName}`}
          disabled={isNextDisabled}
        >
          <ArrowRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
};

export default CarouselNavigation;