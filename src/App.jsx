import { useState } from "react";
import ExpenseForm from "../../Expense Tracker/src/components/ExpenseForm";
import "./App.css";
import Card from "./components/Card";
import MovieForm from "./components/MovieForm";
import MovieItem from "./components/MovieItem";
import MovieList from "./components/MovieList";
import Summary from "./components/summary";
function createId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function App(){
  const [movies,setMovies]=useState([
    {id:createId() ,title:"World",genre:"Action",watched:false},
    {id:createId() ,title:"Love",genre:"Romance",watched:false}
  ])

 const itemsCount=movies.length;
 const Watched=movies.filter(movie => movie.watched);
 const Unwatched=movies.filter(movie =>!movie.watched);

 const WatchedCount = Watched.length;  // 
 const UnwatchedCount = Unwatched.length;

 const CATEGORIES=["Action","Comedy","Romance"];

 

  const [filter, setFilter] = useState("All");
  const visibleMovies =
  filter === "All" 
  ? movies 
  : movies.filter((movie) => {
      if (filter === "Watched") return movie.watched;
      if (filter === "Unwatched") return !movie.watched;
      return true;
    });

  function handleAddMovies(data) {
    const newMovies = {
      id: createId(),
      ...data,
      watched: false 
    };

    setMovies((prev) => [newMovies, ...prev]);
  }

  function handleDeleteMovies(id) {
    console.log("Deleting movie with id:", id);
    setMovies((prev) => prev.filter((e) => e.id !== id));
  }
  function toggleWatched(id) {
    setMovies((prev) =>
      prev.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  }

  return(

  <div className="page">
    <header className="header">
      <div>
        <h1 className="title">Movie Watchlist Manager</h1>
        <p className="subtitle">assignment2</p>
      </div>
    </header>
    <Summary
        itemsCount= {itemsCount}
        WatchedCount= {WatchedCount}
        UnWatchedCount= {UnwatchedCount}
      />
    <Card title={"Add Movies"}>
      <MovieForm onAddMovie={handleAddMovies}></MovieForm>
    </Card>
    <Card 
    title={"Movies"}
    right={
      <select className="input" value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Watched">Watched</option>
        <option value="UnWatched">Unwatched</option>
      </select>
    }
    
    >
      <MovieList movies={visibleMovies} onDeleteMovies={handleDeleteMovies} onToggle={toggleWatched}></MovieList>
    </Card>
  </div>
  )

}