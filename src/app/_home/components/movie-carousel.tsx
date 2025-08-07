"use client";
import { envConfig } from "@/app/config";
import CarouselHeader from "@/components/common/CarouselNavigationHeader";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useCarouselNavigation } from "@/hooks/useCarouselNavigation";
import { Eye, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface IMovie {
    adult: boolean;
    backdrop_path: string | null;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string | null;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}

interface MovieCarouselProps {
    movies: IMovie[];
    title?: string;
    itemsPerSlide?: number;
}

const MovieCarousel: React.FC<MovieCarouselProps> = ({
    movies,
    title = "Danh sách movies",
    itemsPerSlide = 5
}) => {
    const {
        currentSlide,
        totalSlides,
        setApi,
        scrollPrev,
        scrollNext,
        goToSlide,
    } = useCarouselNavigation({
        itemsPerSlide,
        totalItems: movies.length,
    });

    return (
        <div className="w-full max-w-6xl mx-auto">
            <CarouselHeader
                title={title}
                currentSlide={currentSlide}
                totalSlides={totalSlides}
                onPrevious={scrollPrev}
                onNext={scrollNext}
                onDotClick={goToSlide}
                navigationProps={{
                    buttonClassName: "hover:bg-primary"
                }}
            />

            <Carousel
                setApi={setApi}
                opts={{
                    align: "start",
                    dragFree: false,
                    skipSnaps: true,
                    containScroll: "trimSnaps",
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                    {movies.map((movie) => (
                        <CarouselItem key={movie.id} className="basis-1/5 pl-2 md:pl-4">
                            <div className="group relative w-full h-80 rounded-lg overflow-hidden shadow-lg">
                                <Image
                                    src={
                                        movie.poster_path
                                            ? `${envConfig.NEXT_PUBLIC_TMDB_IMG_URL}${movie.poster_path}`
                                            : "/images/placeholder.png"
                                    }
                                    alt={movie.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                    placeholder="blur"
                                    blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R+Kcp9Sfs="
                                />
                                {/* Overlay hiển thị khi hover */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Thông tin chi tiết hiển thị khi hover */}
                                <div className="absolute bottom-0 left-0 right-0 p-4 text-white translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-lg font-bold mb-2 line-clamp-2">{movie.title}</h3>

                                    {/* Rating và năm phát hành */}
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center space-x-2">
                                            <div className="flex items-center">
                                                <span className="text-yellow-400">⭐</span>
                                                <span className="text-sm ml-1">{movie.vote_average.toFixed(1)}</span>
                                            </div>
                                            <span className="text-xs text-gray-300">
                                                ({movie.vote_count.toLocaleString()} votes)
                                            </span>
                                        </div>
                                        {movie.release_date && (
                                            <span className="text-sm text-gray-300">
                                                {new Date(movie.release_date).getFullYear()}
                                            </span>
                                        )}
                                    </div>

                                    {/* Ngôn ngữ và độ phổ biến */}
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs bg-gray-700 px-2 py-1 rounded uppercase">
                                            {movie.original_language}
                                        </span>
                                        <span className="text-xs text-gray-300">
                                            Popularity: {movie.popularity.toFixed(0)}
                                        </span>
                                    </div>

                                    {/* Overview */}
                                    {movie.overview && (
                                        <p className="text-xs text-gray-300 mb-3 line-clamp-2">
                                            {movie.overview}
                                        </p>
                                    )}

                                    {/* Adult rating */}
                                    {movie.adult && (
                                        <div className="mb-2">
                                            <span className="text-xs bg-primary px-2 py-1 rounded">18+</span>
                                        </div>
                                    )}
                                    <Link href={`/watch-movie/${movie.id}`} >
                                        <Button
                                            className="cursor-pointer mt-2 bg-primary/90 text-white hover:bg-primary px-3 py-1 rounded-md text-sm flex items-center space-x-1 w-full"
                                            size="sm"
                                        >
                                            <Play className="w-4 h-4 fill-white" />
                                            <span>Watch Now</span>
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    );
};

export default MovieCarousel