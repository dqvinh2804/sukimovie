import React from "react";
import CarouselNavigation from "./CarouselNavigation";

interface CarouselHeaderProps {
  title: string;
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onDotClick: (index: number) => void;
  className?: string;
  titleClassName?: string;
  navigationProps?: {
    showDots?: boolean;
    showArrows?: boolean;
    dotClassName?: string;
    buttonClassName?: string;
  };
}

const CarouselHeader: React.FC<CarouselHeaderProps> = ({
  title,
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  onDotClick,
  className = "",
  titleClassName = "",
  navigationProps = {},
}) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <h1 className={`text-2xl font-bold ${titleClassName}`}>
        {title}
      </h1>
      
      <CarouselNavigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onPrevious={onPrevious}
        onNext={onNext}
        onDotClick={onDotClick}
        {...navigationProps}
      />
    </div>
  );
};

export default CarouselHeader;