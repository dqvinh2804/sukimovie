import { type CarouselApi } from "@/components/ui/carousel";
import { useCallback, useEffect, useState } from "react";

interface UseCarouselNavigationProps {
  itemsPerSlide: number;
  totalItems: number;
}

export const useCarouselNavigation = ({ 
  itemsPerSlide, 
  totalItems 
}: UseCarouselNavigationProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const totalSlides = Math.ceil(totalItems / itemsPerSlide);

  const scrollPrev = useCallback(() => {
    if (!api) return;
    const current = api.selectedScrollSnap();
    const targetIndex = Math.max(0, current - itemsPerSlide);
    api.scrollTo(targetIndex);
  }, [api, itemsPerSlide]);

  const scrollNext = useCallback(() => {
    if (!api) return;
    const current = api.selectedScrollSnap();
    const targetIndex = Math.min(totalItems - 1, current + itemsPerSlide);
    api.scrollTo(targetIndex);
  }, [api, itemsPerSlide, totalItems]);

  const goToSlide = useCallback(
    (index: number) => {
      if (!api) return;
      const slideIndex = index * itemsPerSlide;
      api.scrollTo(slideIndex);
    },
    [api, itemsPerSlide]
  );

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      const current = api.selectedScrollSnap();
      setCurrentSlide(Math.floor(current / itemsPerSlide));
    };

    api.on("select", onSelect);
    onSelect();

    return () => {
      api.off("select", onSelect);
    };
  }, [api, itemsPerSlide]);

  // Reset slide khi totalItems thay đổi
  useEffect(() => {
    setCurrentSlide(0);
  }, [totalItems]);

  return {
    currentSlide,
    totalSlides,
    api,
    setApi,
    scrollPrev,
    scrollNext,
    goToSlide,
  };
};