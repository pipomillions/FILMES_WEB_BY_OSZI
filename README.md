# FILMEK MAMINAK — GitHub Pages

Modern, reszponzív filmes katalógus. A filmkártyák adatai a `films.json` fájlból jönnek, a lejátszó URL-jét pedig a `linkek` mappában lévő TXT fájlokból olvassa ki.

## Borítókép hozzáadása

1. Készítsd elő a film képét JPG, PNG vagy WebP formátumban.
2. Töltsd fel a képet a `kepek` mappába, például `film2.jpg` néven.
3. A `films.json` megfelelő filmjénél állítsd be a `poster` értékét:

```json
"poster": "kepek/film2.jpg"
```

A fájlnévnek és a kis-/nagybetűknek pontosan egyezniük kell. Ha nincs borítókép, a `poster` mező elhagyható.

## Új film hozzáadása

1. A `linkek` mappában hozz létre egy új szövegfájlt, például `film2.txt`.
2. A TXT fájlba csak a videólejátszó vagy közvetlen stream teljes URL-jét másold be.
3. Ha van borítókép, töltsd fel a `kepek` mappába.
4. A `films.json` fájlban vegyél fel egy új objektumot a tömbbe:

```json
[
  {
    "title": "Minta film",
    "year": "2025",
    "poster": "kepek/film1.jpg",
    "linkFile": "linkek/film1.txt"
  },
  {
    "title": "Másik film",
    "year": "2024",
    "poster": "kepek/film2.jpg",
    "linkFile": "linkek/film2.txt"
  }
]
```

A `poster` elhagyható, ha nincs borítókép. A `linkFile` útvonala pontosan egyezzen a TXT fájl nevével.

**Miért van `films.json` is?** A GitHub Pages statikus tárhely, ezért a böngésző nem tudja automatikusan kilistázni a `linkek` mappa fájljait. A `films.json` mondja meg a weboldalnak, melyik TXT fájl tartozik az egyes filmekhez.

## GitHub Pages bekapcsolása

1. Hozz létre egy új GitHub repositoryt.
2. Töltsd fel a ZIP-ben lévő fájlokat és mappákat a repository gyökerébe (ne a ZIP-et töltsd fel).
3. Nyisd meg a repository **Settings → Pages** részét.
4. A **Build and deployment** résznél válaszd: **Deploy from a branch**.
5. Branch: `main`, folder: `/(root)`, majd **Save**.
6. Várd meg a publikálást; a Pages beállításoknál megjelenik az oldal címe.

A weboldal nyilvános lesz. A külső videóforrásnak engedélyeznie kell a beágyazást; egyes szolgáltatók időkorlátos linkeket adhatnak, vagy letilthatják az iframe-et.
