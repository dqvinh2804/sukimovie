'use client';
import { IMovie } from '@/models/interfaces';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useState } from 'react';
import { Play, Info, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { envConfig } from '@/app/config';

interface ShowBannerProps {
  movies: IMovie[];
}

const ShowBanner: React.FC<ShowBannerProps> = ({ movies }) => {
  const [selectedMovie, setSelectedMovie] = useState<IMovie>(movies[2]);
  const [selectedIndex, setSelectedIndex] = useState(2);
  const itemsToShow = 5; // Số lượng item hiển thị
  const [startIndex, setStartIndex] = useState(0);

  // Chọn movie từ carousel
  const handleMovieSelect = (movie: IMovie, index: number) => {
    setSelectedMovie(movie);
    setSelectedIndex(index);

    // Cập nhật startIndex để giữ movie được chọn gần trung tâm và xoay vòng
    const centerPosition = Math.floor(itemsToShow / 2);
    const newStartIndex = (index - centerPosition + movies.length) % movies.length;
    setStartIndex(newStartIndex);
  };

  // Lấy danh sách movie hiển thị với xoay vòng
  const getVisibleMovies = () => {
    const visibleMovies = [];
    for (let i = 0; i < itemsToShow; i++) {
      const index = (startIndex + i) % movies.length; // Xoay vòng
      visibleMovies.push(movies[index]);
    }
    return visibleMovies;
  };

  // Tính toán kiểu dáng cho từng item dựa trên vị trí
  const getItemStyle = (index: number) => {
    const position = index - Math.floor(itemsToShow / 2); // Vị trí tương đối so với trung tâm

    let scale = 0.7;
    let rotateY = position * 30; // Góc xoay mặc định
    let zIndex = 1;
    let translateZ = 0;
    let opacity = 0.6;

    if (position === 0) { // Item trung tâm
      scale = 1.2;
      rotateY = 0;
      zIndex = 10;
      translateZ = 150;
      opacity = 1;
    } else if (Math.abs(position) === 1) { // Item liền kề
      scale = 0.9;
      rotateY = position * 20;
      zIndex = 5;
      translateZ = 50;
      opacity = 0.9;
    } else if (Math.abs(position) === 2) { // Item rìa ngoài, hiển thị ngang
      scale = 0.7;
      rotateY = 0; // Hiển thị ngang
      zIndex = 1;
      translateZ = -50;
      opacity = 0.7;
    }

    return {
      scale,
      rotateY,
      zIndex,
      translateZ,
      opacity,
      x: position * 120, // Khoảng cách giữa các item
    };
  };

  return (
    <div className="w-full h-[700px] relative overflow-hidden">
      {/* Background Image with Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedMovie.id}
          className="w-full h-full relative"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }} // Giảm từ 0.8 xuống 0.4
        >
          <Image
            src={
              selectedMovie.backdrop_path
                ? `${envConfig.NEXT_PUBLIC_TMDB_IMG_URL}${selectedMovie.backdrop_path}`
                : '/images/placeholder.png'
            }
            alt={selectedMovie.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-black/95 via-black/60 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-between">
        <div className="flex-1 flex items-end p-6 md:p-12">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedMovie.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.3, delay: 0.1 }} // Giảm từ 0.6 xuống 0.3
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl leading-tight">
                  {selectedMovie.title}
                </h1>
                <p className="text-white/90 text-base md:text-lg mb-6 leading-relaxed drop-shadow-lg max-w-xl">
                  {selectedMovie.overview.length > 200
                    ? selectedMovie.overview.substring(0, 200) + '...'
                    : selectedMovie.overview}
                </p>
                <div className="flex items-center mb-8 space-x-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(selectedMovie.vote_average / 2)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center space-x-4 text-white">
                    <span className="bg-yellow-600 px-2 py-1 text-sm font-bold rounded">
                      {selectedMovie.original_language.toUpperCase()}
                    </span>
                    <span className="font-bold">{selectedMovie.vote_average.toFixed(1)}</span>
                  </div>
                </div>
                <div className="flex space-x-4">
                  <Button
                    className="cursor-pointer bg-primary text-white hover:opacity-90 px-6 py-3 rounded-md font-semibold flex items-center space-x-2 transition-all hover:scale-105"
                  >
                    <Play className="w-5 h-5 fill-white" />
                    <span>Watch Movie</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="cursor-pointer border-foreground text-white hover:bg-transparent hover:opacity-90 px-6 py-3 rounded-md font-semibold flex items-center space-x-2 backdrop-blur-sm transition-all hover:scale-105"
                  >
                    <Info className="w-5 h-5" />
                    <span>More Info</span>
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 3D Carousel */}
        <div className="absolute bottom-20 right-1/4">
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-6xl mx-auto" style={{ perspective: '1200px' }}>
              <div className="relative flex items-center justify-center h-64 overflow-visible">
                {getVisibleMovies().map((movie, index) => {
                  const globalIndex = (startIndex + index) % movies.length; // Xoay vòng
                  const style = getItemStyle(index);

                  return (
                    <motion.div
                      key={movie.id}
                      className="cursor-pointer absolute"
                      style={{ transformStyle: 'preserve-3d' }}
                      animate={{
                        scale: style.scale,
                        rotateY: style.rotateY,
                        zIndex: style.zIndex,
                        x: style.x,
                        z: style.translateZ,
                        opacity: style.opacity,
                      }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }} // Giảm từ 0.6 xuống 0.3
                      whileHover={{ scale: style.scale * 1.1, transition: { duration: 0.2 } }}
                      onClick={() => handleMovieSelect(movie, globalIndex)}
                    >
                      <div
                        className={`relative w-28 h-40 md:w-36 md:h-52 ${
                          globalIndex === selectedIndex ? 'border-2 border-solid border-primary' : ''
                        } rounded-xl overflow-hidden shadow-lg`}
                      >
                        <Image
                          src={
                            movie.poster_path
                              ? `${envConfig.NEXT_PUBLIC_TMDB_IMG_URL}${movie.poster_path}`
                              : '/images/placeholder.png'
                          }
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          alt={movie.title}
                          fill
                          className="object-cover transition-all duration-300"
                          placeholder="blur"
                          blurDataURL="..."
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/90 to-transparent transform translate-y-full hover:translate-y-0 transition-transform duration-300">
                          <h3 className="text-white text-xs md:text-sm font-medium">{movie.title}</h3>
                          <p className="text-white/70 text-xs">⭐ {movie.vote_average.toFixed(1)}</p>
                        </div>
                        {globalIndex === selectedIndex && (
                          <div className="absolute top-2 right-2 w-3 h-3 bg-[--primary] rounded-full shadow-lg" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowBanner;