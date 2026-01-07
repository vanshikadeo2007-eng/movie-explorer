const apiKey = "e30d548a";
let moviesData = [];

function searchMovie() {
    const movieName = document.getElementById("movieInput").value;

    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }

    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${"e30d548a"}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);

            if (data.Response === "False") {
                document.getElementById("movieContainer").innerHTML =
                    "<h3>Movie not found ❌</h3>";
                return;
            }

            displayMovies(data.search);
        })
           .catch(err => console.error(err));
     }

function displayMovies(movies) {
    let output = "";

    movies.forEach(movie => {
        fetch(`https://www.omdbapi.com/?s=${movie.imdbID}&apikey=$"{e30d548a"}`)
            .then(res => res.json())
            .then(details => {
                output += `
                <div class="movie-card">
                    <img src="${details.Poster}">
                    <h3>${details.Title}</h3>
                    <p><b>Year:</b> ${details.Year}</p>
                    <p><b>Genre:</b> ${details.Genre}</p>
                    <p><b>Rating:</b> ⭐ ${details.imdbRating}</p>
                    <p>${details.Plot}</p>
                </div>`;
                document.getElementById("movieContainer").innerHTML = output;
            });
    });
}

function applyFilter() {
    const filterValue = document.getElementById("filter").value;

    if (filterValue === "year") {
        moviesData.sort((a, b) => b.Year - a.Year);
    }

    if (filterValue === "rating") {
        moviesData.sort((a, b) => b.imdbRating - a.imdbRating);
    }

    displayMovies(moviesData);
}
