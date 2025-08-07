"use client";
import { IMovieDetails } from '@/models/interfaces';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

interface WatchMoviePlayerProps {
    movie: IMovieDetails;
}

const WatchMoviePlayer: React.FC<WatchMoviePlayerProps> = ({ movie }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const [showPlayer, setShowPlayer] = useState(false);
    const embedUrl = `https://www.2embed.cc/embed/${movie.imdb_id}`;
    const backdropUrl = movie.backdrop_path 
        ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
        : null;

    // Simulate loading progress
    useEffect(() => {
        if (isLoading) {
            const interval = setInterval(() => {
                setLoadingProgress(prev => {
                    const newProgress = prev + Math.random() * 20;
                    if (newProgress >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setIsLoading(false), 500);
                        return 100;
                    }
                    return Math.min(newProgress, 100); // Giới hạn tối đa 100%
                });
            }, 300);

            return () => clearInterval(interval);
        }
    }, [isLoading]);

    const handlePlayClick = () => {
        setShowPlayer(true);
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-4 sm:p-6">
            {movie.imdb_id ? (
                <div className="relative w-full bg-black rounded-xl overflow-hidden shadow-2xl" style={{ paddingBottom: '56.25%' }}>
                    {/* Always Show Backdrop Image */}
                    {backdropUrl && !showPlayer && (
                        <div 
                            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                            style={{ backgroundImage: `url(${backdropUrl})` }}
                        />
                    )}

                    {/* Dark Overlay */}
                    {!showPlayer && (
                        <div className="absolute inset-0 bg-black/50" />
                    )}

                    {/* Loading Progress Bar with Framer Motion */}
                    <AnimatePresence>
                        {isLoading && !showPlayer && (
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center z-20"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="w-80 max-w-sm">
                                    <div className="w-full bg-muted/50 rounded-full h-3 backdrop-blur-sm">
                                        <motion.div
                                            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full shadow-lg"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${loadingProgress}%` }}
                                            transition={{ duration: 0.3, ease: "easeOut" }}
                                        />
                                    </div>
                                    <div className="text-center text-foreground text-sm mt-2">
                                        {Math.round(loadingProgress)}%
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Play Button */}
                    {!isLoading && !showPlayer && (
                        <div className="absolute inset-0 flex items-center justify-center z-20">
                            <button 
                                onClick={handlePlayClick}
                                className="cursor-pointer group relative focus:outline-none focus:ring-4 focus:ring-primary/50 rounded-full"
                            >
                                {/* Pulse Rings */}
                                <div className="absolute inset-0 rounded-full border-4 border-foreground/0 group-hover:border-foreground/30 group-hover:animate-ping transition-all" />
                                <div className="absolute inset-0 rounded-full border-4 border-foreground/0 group-hover:border-foreground/20 group-hover:animate-ping transition-all" style={{ animationDelay: '0.3s' }} />
                                
                                {/* Main Play Button with Lucide Icon */}
                                <div className="relative w-20 h-20 bg-primary hover:bg-accent rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-200">
                                    <Play className="w-10 h-10 fill text-card-foreground" fill='#FFF'/>
                                </div>
                            </button>
                        </div>
                    )}
                    
                    {/* Single iframe - only loads when needed */}
                    {showPlayer && (
                        <iframe
                            src={embedUrl}
                            className="absolute top-0 left-0 w-full h-full z-30"
                            frameBorder="0"
                            scrolling="no"
                            allowFullScreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            title={`Xem phim ${movie.title || movie.original_title || 'Movie'}`}
                        />
                    )}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-96 bg-gradient-to-br from-muted to-card rounded-xl border-2 border-border">
                    <div className="w-16 h-16 bg-destructive rounded-full flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <p className="text-destructive text-center text-lg font-medium mb-2">
                        Không tìm thấy link phát phim
                    </p>
                    <p className="text-muted-foreground text-center text-sm">
                        Vui lòng kiểm tra lại IMDB ID của phim
                    </p>
                </div>
            )}
        </div>
    );
};

export default WatchMoviePlayer;