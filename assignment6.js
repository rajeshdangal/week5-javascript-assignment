let movies = [];
let count = Number(prompt("How many movies do you want to rate?"));

for (let i = 0; i < count; i++) {
  let title = prompt("Enter movie title:");
  let rating = Number(prompt("Enter rating (1-5):"));
  movies.push({ title: title, rating: rating });
}

movies.sort(function(a, b){ return b.rating - a.rating; });

let text = "Movies sorted by rating:\n";
for (let m of movies) {
  text += m.title + " - Rating: " + m.rating + "\n";
}

if (movies.length > 0) {
  text += "\nHighest Rated Movie: " + movies[0].title + " (" + movies[0].rating + ")";
}

document.getElementById("result").textContent = text;
console.log(movies);
