# The Diary of a Researcher

The source of Omer Rehman's website: **<https://balo-97.github.io/>**

My research spans autonomous systems, sensor fusion, digital twins, and optimization for renewable-powered transportation. The site links to my projects, says a little about me, and holds my CV.

| Project | Live | Source |
|---|---|---|
| Campus Live 3D | <https://balo-97.github.io/campus-live-3d/> | [campus-live-3d](https://github.com/Balo-97/campus-live-3d) |
| The Hallways of Time (VR museum) | <https://balo-97.github.io/hallways-of-time/vr/> | [hallways-of-time](https://github.com/Balo-97/hallways-of-time) |
| Local AI Readiness Index (ARI Studio) | <https://balo-97.github.io/AI-Readiness-Index-APH-Studio/> | [AI-Readiness-Index-APH-Studio](https://github.com/Balo-97/AI-Readiness-Index-APH-Studio) |
| Axelrod's IPD Lab | <https://balo-97.github.io/axelrodIPD-tournament-lab/> | [axelrodIPD-tournament-lab](https://github.com/Balo-97/axelrodIPD-tournament-lab) |
| A Map of Time | <https://balo-97.github.io/hallways-of-time/> | [hallways-of-time](https://github.com/Balo-97/hallways-of-time) |

## What is in this repository

```
index.html            home page: projects, about, link to the CV
cv.html               the CV (its "Print or save as PDF" button gives a clean A4 document)
404.html              shown for addresses that don't exist
assets/css/site.css   all the styles: light and dark themes, small screens, print
assets/js/site.js     the light/dark toggle, the print button and the footer year
assets/img/           project screenshots and the link-preview image (og.jpg)
assets/favicon.svg    the tab icon
.nojekyll             tells GitHub Pages to serve the files as they are
```

It is plain HTML and CSS with no build step. Edit a file on GitHub (or locally, then commit and push) and GitHub Pages republishes the site within a minute or two.

## Preview it on your computer

```sh
python -m http.server 8000
```

Then open <http://localhost:8000/>.
