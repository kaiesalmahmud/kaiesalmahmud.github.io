# kaiesalmahmud.github.io

My personal site. It is a plain Jekyll site that GitHub Pages builds by
itself: push to `master` and the live site updates in about a minute. There
is nothing to install for text changes.

## Where things are

| To change | Edit |
|---|---|
| Name, email, profile links, internship availability | `_config.yml` |
| Home page | `index.html` |
| News | `_data/news.yml` (the home page shows the first four) |
| Research page | `research.html` |
| Projects page | `_data/projects.yml` (`home: true` also shows a project on the home page) |
| Publications | `_data/publications.yml` (`selected: true` also shows it on the home page) |
| Talks on the Publications page | `_data/activities.yml` |
| Journey page | `_data/journey.yml` |
| CV preview and download | replace `assets/pdf/Kaies_Al_Mahmud_CV.pdf`, without a phone number |
| Gallery | `_data/gallery.yml` |
| Menu | `_data/nav.yml` |
| Colors, type and layout | `assets/css/main.css` (colors are at the top) |

## Add or replace a photo

1. Put the photo in `_images/` with a short name, for example
   `_images/radiometer-field.jpg`. To replace a photo, keep its name.
2. Run the script. It makes the sizes that phones and laptops need, and it
   removes the location and camera data.

   ```
   python -m pip install pillow
   python tools/images.py
   ```

3. Use the photo by its name, without `.jpg`:
   - in the gallery: `photo: radiometer-field` in `_data/gallery.yml`
   - for a project: `photo: radiometer-field` in `_data/projects.yml`
   - inside a page:
     `{% include img.html name="radiometer-field" alt="What it shows" %}`
4. Commit everything, including `assets/images/` and `_data/images.json`.

`assets/share.jpg` is the picture that shows when someone shares a link to
the site.

## Add a video

Upload it to YouTube, then add an entry to `_data/gallery.yml` with
`youtube: VIDEO_ID` (the part after `watch?v=`) and `photo:` set to a still
from the video.

## Add a project

Add an entry to `_data/projects.yml` with a title, two or three neutral
sentences, a short role and links to what is public, such as a paper, code or a video. The notes at the
top of that file explain each field. Cards for teaching tools open the first
URL in their list.

The longer write-ups in `_projects/` are hidden (`output: false` in
`_config.yml`), and `redirect_from` in `projects.html` sends their addresses
to the Projects page.

## CV preview

The preview and both CV links use the same PDF. The CV page uses the legacy browser build from Mozilla's `pdfjs-dist` 6.5.438. To upgrade, copy `legacy/build/pdf.min.mjs`, `legacy/build/pdf.worker.min.mjs` and `LICENSE` from the same package version into `assets/js/pdfjs/`. Use the `.js` extension for both modules and check the preview after upgrading.

## Preview on your own computer (optional)

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

Font: Archivo, SIL Open Font License (`assets/fonts/OFL-LICENSE.txt`).
