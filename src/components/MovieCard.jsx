import React from "react";
import { Link } from "react-router";

export default function MovieCard({ movie_obj }) {
  return (
    <div>
      <Link to={`/movies/${movie_obj.id}`}>{movie_obj.title}</Link>
      <p>{movie_obj.year}</p>
      <p>{movie_obj.genre}</p>
    </div>
  );
}
