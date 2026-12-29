# flickedbydhruv.com

Photography portfolio and booking page. Plain HTML, CSS and JavaScript with no build step.

To see it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Changing things

The one thing still to fill in is the photos. Their note has a dashed outline on the page and `class="tbc"` in `index.html`; delete it once the real ones are in.

- **Photos:** the drawings in `photos/` are stand-ins. Add real files (portrait 4:5, about 1200×1500, JPEG or WebP), then change `src`, `alt` and `data-caption` in the contact sheet in `index.html`. The first six also fill the pile at the top. The first photo is repeated in the hero, and the package artwork uses a few too, so search for `photos/` to catch them all.
- **Portfolio:** `portfolio.html` has one line per photo. Put files in `photos/portfolio/`, set the real `width` and `height`, and set `data-kind` to `grads`, `landscapes`, `cars`, `people` or `nights`. To add a new kind, add a button to the `filter` group too.
- **Packages:** names, contents and prices live in the `packages` section. If you rename one, rename it in the booking form as well (`name="pack"`).
- **Add-ons:** the extras in the booking form (`name="extra"`). Each price is written twice, on the card and in the `value` that goes in the message. The cap toss video has no price yet.
- **Props:** the bring-your-own list is in the `props` section.
- **Booking:** visitors write a message on the page, then copy it into an Instagram DM or email it to photo@flickedbydhruv.com. Nothing is stored or sent by the site.

## Files

- `index.html`: all the words and photos
- `portfolio.html`: the portfolio page
- `css/style.css`: the look, with colours at the top
- `js/main.js`: the photo pile, circling favourites and the message writer
- `js/portfolio.js`: the portfolio filters and full-size viewer
- `fonts/`: Shrikhand and Instrument Sans, with their open licences
