// ===== HomePage =====
// The main landing page displaying trending, now playing, top rated, and upcoming movies.
//
// Syllabus Concepts Used:
// - useState & Multiple States (Module-II)
// - useEffect & Dependency Array (Module-V)
// - useContext (Module-IX/X): accessing WatchlistContext
// - fetch() API calls via tmdb.js (Module-VI)
// - Conditional Rendering: ternary, &&, if-else (Module-II)
// - Lists & Keys (Module-I)
// - Loading/Error/Success views (Module-VIII)
// - Reusable Components (Module-I): MovieCard, HeroSection, MovieRow

import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { getTrending, getNowPlaying, getTopRated, getUpcoming } from '../../api/tmdb';
import HeroSection from '../../components/HeroSection/HeroSection';
import MovieCard from '../../components/MovieCard/MovieCard';
import { SkeletonHero, SkeletonRow } from '../../components/SkeletonLoader/SkeletonLoader';
import SpinnerLoader from '../../components/SpinnerLoader/SpinnerLoader';
import WatchlistContext from '../../context/WatchlistContext';
import './HomePage.css';

// ===== MovieRow — Reusable Component (Module-I) =====
// Displays a horizontal row of movie cards with a title.
// Props:
//   title (string) — section heading
//   movies (array) — list of movie objects
function MovieRow({ title, movies }) {
  // Access watchlist from context (no prop drilling!)
  const { toggleWatchlist, isInWatchlist } = useContext(WatchlistContext);

  return (
    <section className="movie-row">
      <div className="movie-row__header container">
        <h2 className="movie-row__title">
          <span className="movie-row__title-accent" />
          {title}
        </h2>
        <Link to="/" className="movie-row__more">
          Explore More
          <span className="material-icons-round">chevron_right</span>
        </Link>
      </div>
      <div className="movie-row__scroll container">
        <div className="movie-row__grid">
          {/* Rendering a list of MovieCards using map (Module-I) */}
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              onWatchlistToggle={toggleWatchlist}
              isInWatchlist={isInWatchlist(movie.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== HomePage Component =====
function HomePage() {
  // --- Multiple States (Module-II) ---
  const [trending, setTrending] = useState([]);
  const [nowPlaying, setNowPlaying] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // --- Access watchlist from Context (Module-IX/X) ---
  const { toggleWatchlist, isInWatchlist } = useContext(WatchlistContext);

  // --- useEffect: Fetch all movie data on mount (Module-V) ---
  // Empty dependency array [] means this runs ONCE when component mounts.
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all categories in parallel
        const [trendRes, npRes, trRes, upRes] = await Promise.all([
          getTrending(),
          getNowPlaying(),
          getTopRated(),
          getUpcoming(),
        ]);

        // Update state with fetched data (immutable — setting new arrays)
        setTrending(trendRes.results || []);
        setNowPlaying(npRes.results || []);
        setTopRated(trRes.results || []);
        setUpcoming(upRes.results || []);
      } catch (err) {
        console.error('Failed to fetch data:', err);
        setError('Failed to load movies. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // --- Loading View (Module-VIII) ---
  if (loading) {
    return (
      <main className="home-page">
        <SkeletonHero />
        <div className="container">
          <SkeletonRow count={6} title="Loading..." />
          <SkeletonRow count={6} />
        </div>
      </main>
    );
  }

  // --- Error View (Module-VIII) ---
  if (error) {
    return (
      <main className="home-page">
        <div className="home-page__error container">
          <span className="material-icons-round">error_outline</span>
          <h2>Something went wrong</h2>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // --- Success View (Module-VIII) ---
  const heroMovie = trending[0];

  return (
    <main className="home-page" id="home-page">
      {/* Hero Banner — first trending movie */}
      <HeroSection
        movie={heroMovie}
        onWatchlistToggle={toggleWatchlist}
        isInWatchlist={isInWatchlist(heroMovie?.id)}
      />

      {/* Movie Sections — each uses logical && for conditional rendering */}
      <div className="home-page__sections">
        {trending.length > 0 && (
          <MovieRow title="Trending Movies" movies={trending.slice(1, 13)} />
        )}
        {nowPlaying.length > 0 && (
          <MovieRow title="Now Playing" movies={nowPlaying.slice(0, 12)} />
        )}
        {topRated.length > 0 && (
          <MovieRow title="Top Rated" movies={topRated.slice(0, 12)} />
        )}
        {upcoming.length > 0 && (
          <MovieRow title="Coming Soon" movies={upcoming.slice(0, 12)} />
        )}
      </div>
    </main>
  );
}

export default HomePage;
