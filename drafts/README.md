# Drafts

Pages being tried out. Nothing here is published: a normal build leaves this folder out.

To look at them, run `DRAFTS=1 npx astro dev` and open `/drafts/home-1` to `/drafts/home-4`.

Four versions of the top of the home page. Everything from the Policy and Teaching boxes down is the same as the current page.

1. **Full photo** (`home/home-1.astro`): the headline on a full-width class photo.
2. **Front page** (`home/home-2.astro`): a big headline, a lesson photo, and the latest proposals beside it.
3. **Lesson to paper** (`home/home-3.astro`): words on the left, a lesson on the right with the Think First paper over its corner.
4. **Photo row** (`home/home-4.astro`): a centred headline over four photos.

`Words.astro` holds the words at the top, `Rest.astro` and `Part.astro` the rest of the page. Once one is chosen, move it into `src/pages/index.astro` and its styles into `src/styles/pages/home.css`, make the Chinese versions, and delete this folder.
