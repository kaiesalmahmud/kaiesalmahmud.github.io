# kaiesalmahmud.github.io

Notes to myself for updating https://kaiesalmahmud.github.io. It is a Jekyll
site on GitHub Pages: anything merged or pushed to `master` is live in about a
minute. For a text change, edit the file on github.com and commit. If a page
doesn't change, look for a failed run in the Actions tab.

## What to edit

| To change | Edit |
|---|---|
| Internship line, email, profile links | `_config.yml` |
| Home page text, including "From robotics to radiometry" | `index.html` |
| News | `_data/news.yml` (home shows the first four) |
| Research | `research.html` |
| Projects | `_data/projects.yml` (`home: true` also shows it on the home page) |
| Publications | `_data/publications.yml` (`selected: true` also shows it on the home page) |
| Talks | `talks` in `_data/activities.yml` |
| Gallery | `_data/gallery.yml` |
| Journey | `_data/journey.yml` (oldest first) |
| CV | replace `assets/pdf/Kaies_Al_Mahmud_CV.pdf`, same name, no phone number |
| Menu | `_data/nav.yml` |
| Colors and layout | `assets/css/main.css` |

The files in `_data/` start with notes on their fields. To add an entry, copy
one that is already there. Keep the indentation, and put quotes around any
one-line text that contains a colon.

## When something new happens

- **Paper published:** add it to `publications.yml` and `news.yml`, then add
  the link to its project in `projects.yml` and to `research.html`.
- **Talk or award:** `news.yml`, and `activities.yml` for a talk.
- **Field campaign:** `news.yml`, photos in `gallery.yml`, the numbers in
  `research.html` and `projects.yml`, and the year's entry in `journey.yml`.
- **New CV:** replace the PDF, and check that the site agrees with it.
- **Plans change:** `status` in `_config.yml`. Set it to `""` to hide the line.

## Photos

1. Put the photo in `_images/` with a short name, such as
   `radiometer-field.jpg`. To replace a photo, use the same name.
2. Run the script. It makes the smaller sizes and removes location and camera
   data.

   ```
   python -m pip install pillow
   python tools/images.py
   ```

3. Use the name without `.jpg`: `photo: radiometer-field` in a data file, or
   `{% include img.html name="radiometer-field" alt="What it shows" %}` in a page.
4. Commit everything, including `assets/images/` and `_data/images.json`.

If a photo is cropped badly, set `focus` on its entry. The notes in each data
file list the choices.

The two photos on the home page are `radiometer-field` (top) and `portrait`
(headshot).

`assets/share.jpg` (1200 × 630) is the preview picture for shared links. The
script does not touch it.

## Videos

Upload to YouTube, then add an entry to `gallery.yml` with `youtube:` (the part
of the address after `watch?v=`) and `photo:` for the still that people click.

## Preview before publishing (optional)

Needs Ruby. Run this, then open http://localhost:4000:

```
bundle install
bundle exec jekyll serve
```

## Good to know

- `_projects/` holds longer project write-ups that are not published. To bring
  them back, set `output: true` in `_config.yml` and remove `redirect_from`
  from `projects.html`, which sends their old addresses to the Projects page.
  The Projects page would also need links to them again. They are older than
  the text on the site, so reread them first.
- `_data/cv.yml` is old CV text that no page uses.
- The CV page draws the PDF with Mozilla's `pdfjs-dist` 6.5.438 (legacy build).
  To upgrade, copy `pdf.min.mjs`, `pdf.worker.min.mjs` and `LICENSE` into
  `assets/js/pdfjs/`, rename the two modules to `.js`, and check the CV page.
- The font is Archivo (`assets/fonts/OFL-LICENSE.txt`).
