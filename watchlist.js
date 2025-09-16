const watchlistContainer = document.getElementById("watchlist-container");
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

if (watchlist.length === 0) {
  watchlistContainer.innerHTML = `
        <div class="no-data">
            <p>Your watchlist is looking a little empty</p>
                <a href="index.html"><img src="images/add.svg" alt="movie film icon"> Let's add some movies!</a>
        </div>
    `;
} else {
  Promise.all(
    watchlist.map((id) =>
      fetch(`https://www.omdbapi.com/?apikey=6fcad93c&i=${id}`).then((res) =>
        res.json()
      )
    )
  ).then((movies) => {
    watchlistContainer.innerHTML = movies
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
                    <a href="javascript:void(0);" onclick="removeFromWatchlist('${
                      movie.imdbID
                    }')">
                        <img src="images/remove.svg" alt="remove movie from list"> 
                        Remove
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

function removeFromWatchlist(imdbID) {
  let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
  watchlist = watchlist.filter((id) => id !== imdbID);
  localStorage.setItem("watchlist", JSON.stringify(watchlist));
  location.reload();
}

window.removeFromWatchlist = removeFromWatchlist;
