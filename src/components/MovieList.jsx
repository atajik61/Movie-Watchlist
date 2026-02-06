import MovieItem from "./MovieItem";

function MovieList({movies, onDeleteMovies,onToggle}){
  if (movies.length === 0) {
    return <p className="empty">No movies yet. Add your first movies ✅</p>;
  }
    return(
        <ul className="list">
        {movies.map((movie)=>(
          <MovieItem key={movie.id}
           movie={movie}
            onDelete={onDeleteMovies}
             onToggle={onToggle}></MovieItem>
        ))}
      </ul>
    )
}
export default MovieList;