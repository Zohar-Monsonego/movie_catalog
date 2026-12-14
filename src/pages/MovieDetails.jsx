import React from "react";
import { movies } from "../data/movies.js";
import { useParams } from "react-router";
import MovieCard from "../components/MovieCard.jsx";
import NotFound from "./NotFound.jsx";
import { useNavigate } from "react-router";

export default function MovieDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const movie = movies.find((movie) => movie.id === Number(id));
  return (
    <>
      {movie ? <MovieCard movie_obj={movie} /> : <NotFound />}
      <button onClick={() => navigate(-1)}>Back</button>
    </>
  );
}
