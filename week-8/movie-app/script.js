/*
  Pragmatic JavaScript
  Chapter 4
  Programming Assignment

  Author: Pat M
  Date: 12/13/26
  Filename: script.js
*/

"use strict";

// list of movies
const movies = [
  {
    title: "Inception",
    director: "Christopher Nolan",
    releaseYear: 2010,
    synopsis: "A thief who steals secrets through dreams is given one last job: planting an idea in someone's mind."
  },
  {
    title: "The Matrix",
    director: "The Wachowskis",
    releaseYear: 1999,
    synopsis: "A hacker learns the world he lives in is a computer simulation and joins the fight to free humanity."
  },
  {
    title: "Interstellar",
    director: "Christopher Nolan",
    releaseYear: 2014,
    synopsis: "A group of astronauts travels through a wormhole to find a new home for people on a dying Earth."
  },
  {
    title: "Jaws",
    director: "Steven Spielberg",
    releaseYear: 1975,
    synopsis: "A police chief, a scientist, and a fisherman team up to hunt a great white shark off a beach town."
  },
  {
    title: "Toy Story",
    director: "John Lasseter",
    releaseYear: 1995,
    synopsis: "A cowboy doll feels pushed aside when a new space ranger toy shows up in his owner's room."
  }
];

// finds a movie after a short delay, like a network request
function fetchMovie(title) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const movie = movies.find(m => m.title.toLowerCase() === title.trim().toLowerCase());

      if (movie) {
        resolve(movie);
      } else {
        reject(`Sorry, "${title}" was not found. Please try another title.`);
      }
    }, 1000);
  });
}

// waits for the movie, then shows it on the page
async function displayMovie() {
  const title = document.getElementById("title-input").value;
  const movieInfo = document.getElementById("movie-info");
  const errorMessage = document.getElementById("error-message");

  // clear the last result
  movieInfo.style.display = "none";
  errorMessage.textContent = "";

  try {
    const movie = await fetchMovie(title);

    document.getElementById("movie-title").textContent = movie.title;
    document.getElementById("movie-director").textContent = `Director: ${movie.director}`;
    document.getElementById("movie-year").textContent = `Release Year: ${movie.releaseYear}`;
    document.getElementById("movie-synopsis").textContent = movie.synopsis;

    movieInfo.style.display = "block";
  } catch (error) {
    errorMessage.textContent = error;
  }
}

// run displayMovie when the form is submitted
document.getElementById("movie-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  await displayMovie();
});