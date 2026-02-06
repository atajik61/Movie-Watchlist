export default function MovieItem({movie, onDelete,onToggle}){
    return(
        <li className="item">
            <div>
                <div className="itemTitle">
                    {movie.title}
                </div>
                
            </div>
            <div className="amount">
                {movie.genre}
            </div>
            <div className="watched-status">
                {movie.watched ? "Watched" : "Unwatched"}
            </div>
            <button onClick={() => onToggle(movie.id)}>
                Toggle Watched
            </button>
            <button onClick={() => onDelete(movie.id)}>Delete</button>

        </li>
    )
}