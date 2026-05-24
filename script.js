const searchBtn =
document.getElementById("searchBtn");
const movieInput =
document.getElementById("movieInput");
const movieContainer =
document.getElementById("movieContainer");
 
const API_KEY = "9f23b07f";

searchBtn.addEventListener("click", ()  =>  {

    const movieName = movieInput.value;


    fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=9f23b07f`)
    .then(response => response.json())
    .then(data => {


        movieContainer.innerHTML = `
        <div class="movie-card">
        <img src="${data.Poster}"
        alt="">
        <h2>${data.Title}</h2>
        <p>Year: ${data.Year}</p>
        <p>Genre: ${data.Genre}</p>
        </div>
        `;
    });

});