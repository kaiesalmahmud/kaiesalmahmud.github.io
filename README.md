# kaiesalmahmud.github.io

My personal site. It is a plain Jekyll site that GitHub Pages builds by
itself: push to `master` and the live site updates in about a minute. There
is nothing to install for text changes.

## Where things are

| To change | Edit |
|---|---|
| Name, email, profile links, "PhD expected ... open to ..." line | `_config.yml` |
| Home page | `index.html` |
| News | `_data/news.yml` (the home page shows the first five) |
| Research page | `research.html` |
| A project page | one file per project in `_projects/` |
| Side projects | `_data/side_projects.yml` |
| Publications | `_data/publications.yml` (`selected: true` also shows it on the home page) |
| Talks, training, awards, service | `_data/activities.yml` |
| Journey page | `_data/journey.yml` |
| CV page | `_data/cv.yml` |
| CV download | replace `assets/pdf/Kaies_Al_Mahmud_CV.pdf`, without a phone number |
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
   - in the gallery: `photo: radiometer-field` in `_data/gallery.yml`. Add
     `project:` with the `key` of a project to also show it on that page.
   - as the main photo of a project: `image: radiometer-field` and `image_alt:` at
     the top of the project file.
   - inside a page:
     `{% include figure.html name="radiometer-field" alt="What it shows" caption="A caption." %}`
4. Commit everything, including `assets/images/` and `_data/images.json`.

`assets/share.jpg` is the picture that shows when someone shares a link to
the site.

## Add a video

Upload it to YouTube, then add an entry to `_data/gallery.yml` with
`youtube: VIDEO_ID` (the part after `watch?v=`) and `photo:` set to a still
from the video.

## Add a project

Copy a file in `_projects/`, rename it, and edit the fields at the top.
`group` is `phd` or `earlier`, and `order` sets the position in the list.
A `phd` project needs an `image`. `cover_class: small` is for photos under
1200 pixels wide, and `focus` (`top`, `high`, `mid`, `lower` or `low`) moves the crop.

## Preview on your own computer (optional)

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

Font: Archivo, SIL Open Font License (`assets/fonts/OFL-LICENSE.txt`).
