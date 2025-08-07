import movieApiRequest from '@/apiRequests/movie';
import { IMovieDetails } from '@/models/interfaces';
import React from 'react';
import WatchMoviePlayer from './components/watch-movie-player';

interface WatchMovieProps {
    params: Promise<{ id: string }>
}

const WatchMovie: React.FC<WatchMovieProps> = async ({ params }) => {
    const { id } = await params
    let movie: IMovieDetails | null = null
    try {
        const res = await movieApiRequest.getMovieDetails(Number(id))
        movie = res.payload
    } catch { }
    if (!movie) return <div>This movie cannot access to play</div>
    console.log('movie',movie)
    return (
        <div>
            <WatchMoviePlayer movie={movie}/>
        </div>
    );
};

export default WatchMovie;