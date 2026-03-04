import React from 'react'

const MovieCard = ( {movie : { title, vote_average,poster_path,release_date, original_language }}) => {
  return (
    <div className="movie-card">
        <img src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : '/no-movie.png'} alt={title} />
        <div className="mt-4">
            <h3>{title}</h3> 
            <div className="content">
                <div className="rating">
                    <svg className="size-4 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                    <p> {vote_average ? vote_average.toFixed(1) : "N/A"}</p>
                </div>
                <span>•</span>
                <p className="lang">{original_language}</p>
                <span>•</span>
                <p className="year">{release_date ? new Date(release_date).getFullYear() : "N/A"}</p>
            </div>
        </div>  
    </div>
    )
}

export default MovieCard