# flickedbydhruv.com

Photography portfolio and booking page. Plain HTML, CSS and JavaScript with no build step.

To see it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Changing things

- **Home page photos:** `photos/home/` holds 4:5 crops (960×1200 WebP) for the pile at the top. The collage below it uses those and the small copies in `photos/portfolio/`, placed by the numbers on each line. Some also appear in the package artwork, so search for a file name before removing it.
- **Portfolio:** `portfolio.html` has one line per photo. Small copies (1200px) go in `photos/portfolio/` and big ones (2200px) in `photos/portfolio/full/`. Set the small copy's real `width` and `height`, and give `data-kind` one or more of `grads`, `portraits`, `events`, `landscapes`, `cityscapes`, `cars`, `people`, `nights`. To add a new kind, add a button to the `filter` group too. Strip location data from photos before adding them, because this repository is public.
- **Packages:** names, contents and prices live in the `packages` section. If you rename one, rename it in the booking form as well (`name="pack"`).
- **Add-ons:** the extras in the booking form (`name="extra"`). Prices are shown on the cards only; the `value` goes in the booking message and must not contain a price.
- **Search engines:** the title, description, canonical link and business details are at the top of each page, and `sitemap.xml` lists the pages. Add any new page there. The icons (`favicon.ico`, `icon-*.png`, `apple-touch-icon.png`) are made from `favicon.svg`. Google doesn't list SVG as a supported icon format, so keep the others, at the same addresses.
- **Props:** the bring-your-own list is in the `props` section.
- **Booking:** visitors write a message on the page, then copy it into an Instagram DM or email it to photo@flickedbydhruv.com. Nothing is stored or sent by the site.

## Files

- `index.html`: all the words and photos
- `portfolio.html`: the portfolio page
- `css/style.css`: the look, with colours at the top
- `js/main.js`: the photo pile, the message writer
- `js/portfolio.js`: the portfolio filters and full-size viewer
- `fonts/`: Shrikhand and Instrument Sans, with their open licences
