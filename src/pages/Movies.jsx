import React from "react";
import MovieCard from "../components/MovieCard.jsx";
import { movies } from "../data/movies.js";

export default function Movies() {
  return (
    <div>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie_obj={movie} />
      ))}
    </div>
  );
}
