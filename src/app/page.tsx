import movieApiRequest from "@/apiRequests/movie";
import HomeWrapper from "./_home/components/home-wrapper";
import MovieCarousel from "./_home/components/movie-carousel";
import ShowBanner from "./_home/components/show-banner";

export default async function Home() {
  const res = await movieApiRequest.getPopularMovies()
  const movies = res.payload.results;
  return (
    <main className="space-y-20">
      <ShowBanner movies={movies} />
      <div className="px-20">
        <HomeWrapper title="Movies">
          <MovieCarousel movies={movies} />
        </HomeWrapper>
      </div>
    </main>
  );
}
