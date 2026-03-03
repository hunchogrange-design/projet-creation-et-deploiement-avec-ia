const movies = [
  {
    title: "Inception",
    year: 2010,
    description: "Un voleur qui infiltre les rêves.",
    image: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg"
  },
  {
    title: "Interstellar",
    year: 2014,
    description: "Exploration spatiale pour sauver l'humanité.",
    image: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
  },
  {
    title: "The Dark Knight",
    year: 2008,
    description: "Batman affronte le Joker.",
    image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    title: "Avatar",
    year: 2009,
    description: "Une aventure sur Pandora.",
    image: "https://image.tmdb.org/t/p/w500/6EiRUJpuoeQPghrs3YNktfnqOVh.jpg"
  }
];

function displayMovies(list) {
  const container = document.getElementById("movie-list");
  container.innerHTML = "";

  list.forEach(movie => {
    container.innerHTML += `
      <div class="card">
        <img src="${movie.image}">
        <h3>${movie.title} (${movie.year})</h3>
        <p>${movie.description}</p>
      </div>
    `;
  });
}

function searchMovie() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = movies.filter(movie =>
    movie.title.toLowerCase().includes(value)
  );
  displayMovies(filtered);
}

displayMovies(movies);