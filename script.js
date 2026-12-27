const grid = document.querySelector("#grid");
const search = document.querySelector("#search");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const errorBox = document.querySelector("#error");
const dialog = document.querySelector("#player-dialog");
const player = document.querySelector("#player");
const playerTitle = document.querySelector("#player-title");

let movies = [];

function posterCandidates(title) {
  const filename = encodeURIComponent(title);
  return [
    `kepek/${filename}.jpg`,
    `kepek/${filename}.jpeg`,
    `kepek/${filename}.png`,
    `kepek/${filename}.webp`
  ];
}

function setPoster(poster, title) {
  const candidates = posterCandidates(title);
  let index = 0;
  const img = document.createElement("img");
  img.alt = `${title} borítóképe`;
  img.loading = "lazy";
  img.src = candidates[index];

  img.onerror = () => {
    index += 1;
    if (index < candidates.length) {
      img.src = candidates[index];
    } else {
      const fallback = document.createElement("span");
      fallback.className = "poster-fallback";
      fallback.textContent = "F";
      poster.replaceChildren(fallback);
      const play = document.createElement("span");
      play.className = "play-chip";
      play.textContent = "▶";
      poster.append(play);
    }
  };
  poster.append(img);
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
    setPoster(poster, movie.title);

    const playChip = document.createElement("span");
    playChip.className = "play-chip";
    playChip.textContent = "▶";
    poster.append(playChip);

    const info = document.createElement("div");
    info.className = "movie-info";
    const title = document.createElement("p");
    title.className = "movie-title";
    title.textContent = movie.title;
    const year = document.createElement("div");
    year.className = "movie-year";
    year.textContent = movie.year || "Film";
    info.append(title, year);
    card.append(poster, info);

    card.addEventListener("click", () => {
      playerTitle.textContent = movie.title;
      player.src = movie.url;
      dialog.showModal();
    });

    grid.append(card);
  }
  empty.hidden = items.length > 0;
}

async function loadMovies() {
  const response = await fetch("films.json");
  if (!response.ok) throw new Error("A films.json nem található.");
  const linkFiles = await response.json();
  if (!Array.isArray(linkFiles)) throw new Error("A films.json formátuma hibás.");

  const loaded = await Promise.all(linkFiles.map(async (file) => {
    const result = await fetch(file);
    if (!result.ok) throw new Error(`Nem található: ${file}`);

    // A TXT formátuma: VIDEO_URL,Film címe
    const line = (await result.text()).trim();
    const comma = line.indexOf(",");
    if (comma < 1) throw new Error(`${file}: használd a formátumot URL,Film címe`);

    const url = line.slice(0, comma).trim();
    const title = line.slice(comma + 1).trim();

    if (!/^https?:\/\//i.test(url)) throw new Error(`${file}: érvénytelen videólink.`);
    if (!title) throw new Error(`${file}: hiányzik a film címe.`);

    return { url, title, year: "" };
  }));

  movies = loaded;
  render(movies);
}

loadMovies().catch((err) => {
  console.error(err);
  count.textContent = "Hiba";
  errorBox.hidden = false;
});

search.addEventListener("input", () => {
  const query = search.value.trim().toLocaleLowerCase("hu");
  render(movies.filter(movie =>
    movie.title.toLocaleLowerCase("hu").includes(query)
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
