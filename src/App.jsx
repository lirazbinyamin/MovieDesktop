import { useEffect, useState} from 'react';
import Search from './components/search';
import Spinner from './components/spinner';
import MovieCard from './components/MovieCard';
import { useDebounce } from 'use-debounce';
import { updateSearchCount } from './appwrite.js';
import { getTrendingMovies } from './appwrite.js';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${API_KEY}`
    },
}
const App = () => {
    // State variables
    const [searchTerm, setSearchTerm] = useState(''); // State for search input
    const [errorMessage, setErrorMessage] = useState(''); // State for error messages
    const [movieList, setMovieList] = useState([]); // State for list of movies
    const [trendingMovies, setTrendingMovies] = useState([]); // State for trending movies
    const [isLoading, setIsLoading] = useState(false); // State for loading status
    const [debouncedSearchTerm] = useDebounce(searchTerm, 500); // Debounced search term to limit API calls
    
    // Fetch movies from TMDb API
    const fetchMovies = async (query = '') => {
        setIsLoading(true);
        setErrorMessage('');
        try {
            // searching for movies based on query or fetching popular movies if no query is provided
            const endpoint = query 
                ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
                : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`; 
            const response = await fetch(endpoint, API_OPTIONS);

            if (!response.ok) {
                throw new Error('Failed to fetch movies');
            }

            const data = await response.json();
            // Check if the API returned an error message
            if (data.Response === 'False') {
                setErrorMessage(data.Error || 'No movies found.');
                setMovieList([]);
                return;
            } 
            // Update state with fetched movies
            setMovieList(data.results || []);

            if (query && data.results.length > 0) {
                // Update search count in Appwrite for the first movie in the results
                await updateSearchCount(query, data.results[0]);
            }
        } catch (error) {
            console.error('Error fetching movies, please try again later.', error);
            setErrorMessage('Failed to fetch movies. Please try again later.');
        }
        //  Set loading to false after fetch is complete
        finally {
            setIsLoading(false);
        }   
    };

    const loadTrendingMovies = async () => {
        try {
            const trending = await getTrendingMovies();
            setTrendingMovies(trending);
        } catch (error) {
            console.error('Error loading trending movies:', error);
        }
    };

    useEffect(() => {
        fetchMovies(debouncedSearchTerm);
    }, [debouncedSearchTerm]);

    useEffect(() => {
        loadTrendingMovies();
    }, []);

  return (
    <main>
        <div className="pattern" />
        <div className="wrapper">
            <header>
                <img src="./top_movies.jpg" alt="Top Movies" className="logo" />
                <h1> Skip The Scrolling. <br /> Find The <span className="text-gradient">Gems. </span></h1>
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            </header>
            {trendingMovies.length > 0 && (
                <section className="trending">
                    <h2>Trending Movies</h2>
                    <ul>
                        {trendingMovies.map((movie,index) => (
                            <li key={movie.$id}>
                                <p>{index + 1}</p>
                                <img src={movie.poster_url} alt={movie.searchTerm}/>
                            </li>
                        ))}
                    </ul>
                </section>
            )}
            <section className="all-movies">
            <h2>All Movies</h2>
            {isLoading ? ( 
                <Spinner />
            ) : errorMessage ? (
                <p className="text-red-500">{errorMessage}</p>
            ) : (
                <ul>
                    {movieList.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </ul>
            )}
            </section>
        </div>

            
    </main>
    );
}

export default App;