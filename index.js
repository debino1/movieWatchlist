const searchInput = document.getElementById("site-search");
const searchBtn = document.getElementById("search-button");
const movieContainer = document.getElementById("movie-container");
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || []; // Array of IMDb IDs

searchBtn.addEventListener("click", function (e) {
  e.preventDefault();
  const query = searchInput.value;
  if (query) {
    fetch(
      `https://www.omdbapi.com/?apikey=6fcad93c&s=${encodeURIComponent(query)}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.Response === "True") {
          displayMovies(data.Search);
        } else {
          movieContainer.innerHTML = `<div class="no-data"><p>No movies found.</p></div>`;
        }
      });
  }
});

function displayMovies(movies) {
  // Fetch full details for each movie using its imdbID
  Promise.all(
    movies.map((movie) =>
      fetch(`https://www.omdbapi.com/?apikey=6fcad93c&i=${movie.imdbID}`).then(
        (res) => res.json()
      )
    )
  ).then((fullMovies) => {
    movieContainer.innerHTML = fullMovies
      .map(
        (movie) => `
          <div class="movie-card">
              <img src="${
                movie.Poster !== "N/A" ? movie.Poster : "images/movie.svg"
              }" alt="${movie.Title}">
              <div class="movie-details">
                <div class="movie-title-rating">
                    <h3>${movie.Title}</h3>
                    <p><i class="fa-solid fa-star" style="color: #FFD43B;"></i> ${
                      movie.imdbRating
                    }</p>
                </div>
                <div class="movie-info">
                    <p>${movie.Runtime}</p>
                    <p>${movie.Genre}</p>
                    <a href="javascript:void(0);" onclick="addToWatchlist('${
                      movie.imdbID
                    }')">
                        <img src="images/add.svg" alt="add movie to list"> 
                        Watchlist
                    </a>
                </div>
                <p>${
                  movie.Plot !== "N/A"
                    ? movie.Plot
                    : "No description available."
                }</p>
              </div>
          </div>
      `
      )
      .join("");
  });
}

function addToWatchlist(imdbID) {
  if (!watchlist.includes(imdbID)) {
    watchlist.push(imdbID);
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    alert("Added to watchlist!");
  } else {
    alert("Already in watchlist!");
  }
}

// Make function available globally
window.addToWatchlist = addToWatchlist;
