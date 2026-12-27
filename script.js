const grid = document.querySelector("#grid");
const search = document.querySelector("#search");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const errorBox = document.querySelector("#error");
const dialog = document.querySelector("#player-dialog");
const player = document.querySelector("#player");
const playerTitle = document.querySelector("#player-title");

let movies = [];

function makeFallback() {
  const fallback = document.createElement("span");
  fallback.className = "poster-fallback";
  fallback.textContent = "F";
  return fallback;
}

function render(items) {
  grid.replaceChildren();
  count.textContent = `${items.length} film`;

  for (const movie of items) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "movie-card";

    const poster = document.createElement("div");
    poster.className = "poster";
    if (movie.poster) {
      const img = document.createElement("img");
      img.src = movie.poster;
      img.alt = "";
      img.loading = "lazy";
      img.onerror = () => {
        poster.replaceChildren(makeFallback());
        const play = document.createElement("span");
        play.className = "play-chip";
        play.textContent = "▶";
        poster.append(play);
      };
      poster.append(img);
    } else {
      poster.append(makeFallback());
    }

    const playChip = document.createElement("span");
    playChip.className = "play-chip";
    playChip.textContent = "▶";
    poster.append(playChip);

    const info = document.createElement("div");
    info.className = "movie-info";
    const title = document.createElement("p");
    title.className = "movie-title";
    title.textContent = movie.title || "Névtelen film";
    const year = document.createElement("div");
    year.className = "movie-year";
    year.textContent = movie.year || "Film";
    info.append(title, year);
    card.append(poster, info);

    card.addEventListener("click", async () => {
      if (!movie.linkFile) return;
      playerTitle.textContent = movie.title || "Film";
      player.src = "about:blank";
      dialog.showModal();
      try {
        const response = await fetch(movie.linkFile);
        if (!response.ok) throw new Error(`Nem található: ${movie.linkFile}`);
        const url = (await response.text()).trim();
        if (!/^https?:\/\//i.test(url)) throw new Error("A linkfájlban nincs érvényes http(s) URL.");
        player.src = url;
      } catch (error) {
        console.error(error);
        playerTitle.textContent = "A lejátszó nem tölthető be";
      }
    });

    grid.append(card);
  }
  empty.hidden = items.length > 0;
}

fetch("films.json")
  .then(response => {
    if (!response.ok) throw new Error("A films.json nem található.");
    return response.json();
  })
  .then(data => {
    if (!Array.isArray(data)) throw new Error("A films.json formátuma hibás: tömbnek kell lennie.");
    movies = data;
    render(movies);
  })
  .catch(err => {
    console.error(err);
    count.textContent = "Hiba";
    errorBox.hidden = false;
  });

search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("hu");
  render(movies.filter(movie =>
    `${movie.title || ""} ${movie.year || ""}`.toLocaleLowerCase("hu").includes(query)
  ));
});

function closePlayer() {
  dialog.close();
  player.src = "about:blank";
}
document.querySelector("#close-player").addEventListener("click", closePlayer);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closePlayer();
});
dialog.addEventListener("close", () => { player.src = "about:blank"; });
