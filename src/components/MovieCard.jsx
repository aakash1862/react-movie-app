import REact from 'react';

const MovieCard = ({ movie: { title, vote_average, poster_path, release_date, original_language } }) => {
    return (
        <div className="movie-card">
            <img src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : 'No-Poster.png'} alt={title} />
            <div className="mt-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                <div className="content">
                    <div className="rating">
                        <img src='logo.png' alt="Star Icon" className="inline-block w-4 h-4 mr-1" />
                        <p>{vote_average ? vote_average.toFixed(1) : 'N/A'}</p>
                    </div>
                    <span className="text-white">•</span>
                    <p className="lang text-white">{original_language}</p>
                    <span className="text-white">•</span>
                    <p className="year text-white">{release_date ? release_date.split('-')[0] : 'N/A'}</p>
                </div>
            </div>            
        </div>
    )
}

export default MovieCard;