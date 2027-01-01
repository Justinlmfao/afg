# Drafts

Pages being tried out. Nothing here is published: a normal build leaves this folder out.

To look at them, run `DRAFTS=1 npx astro dev` and open `/drafts/home-1`, `/drafts/home-2` or `/drafts/home-3`.

Three versions of the home page, with the same words and sections as the current one:

1. **The classroom** (`home/home-1.astro`): a full-width classroom photo, then the headline on chalkboard green.
2. **Guess first** (`home/home-2.astro`): opens with the guessing game, as a hundred homes at night.
3. **Two halves** (`home/home-3.astro`): pick Teaching or Policy and the page shows that half.

`home/Part.astro` holds the sections they share. Once one is chosen, move it to `src/pages/index.astro`, move its styles to `src/styles/pages/home.css`, make the Chinese versions, and delete this folder.
