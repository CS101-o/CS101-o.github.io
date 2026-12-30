# Kaan Oktem: blog and portfolio

My personal site. Each project and each role has its own article, written in Markdown. The site is built with [Eleventy](https://www.11ty.dev/) and published to GitHub Pages automatically whenever `main` changes.

## Write a new article

1. Copy `article-template.md` into the right folder:
   - `src/projects/` for projects
   - `src/experience/` for roles
   - `src/writing/` for essays and posts
2. Rename it. The file name becomes the address, so `src/projects/my-robot.md` is published at `/projects/my-robot.html`.
3. Fill in the details at the top (title, summary, dates, the key number, links) and write the article below them.
4. Commit and push. The site rebuilds in about a minute.

You can do all of this in the GitHub website: open the folder, choose **Add file → Create new file**, paste the template, and commit.

### Demos and the moving tiles

Every card and article opens with a moving tile. Set these in an article's details:

- `visual:` picks the live sketch drawn when there's no clip: `tracker`, `clusters`, `motion`, `skin`, `telemetry`, `airfoil`, `pipes`, `graph`, `nli`, `spikes`, `hack` or `rank`. They live in `src/assets/js/site.js`.
- `demo: drive:` a Google Drive file id. The article shows a "Watch the demo" button that plays the video from Drive. The file must be shared as "Anyone with the link".
- `demo: clip:` a short, muted, looping video (6–10 seconds, MP4, ideally under 3 MB) that plays on the card in place of the sketch. Put it in `src/assets/video/`.
- `demo: video:` a full video with controls, shown at the top of the article instead of the Drive player.
- `demo: poster:` a still image shown before a video loads.

Any article with a `demo` gets a "Demo" badge and appears under the "With demos" filter on the home page.

To make a looping clip from a longer recording (needs ffmpeg):

```bash
ffmpeg -ss 00:00:05 -t 8 -i demo.mp4 -an -vf "scale=960:-2,fps=30" -c:v libx264 -crf 28 -preset veryfast -movflags +faststart src/assets/video/my-loop.mp4
```

### Drafts

Add `draft: true` to an article's details to keep it off the published site. It still shows when you preview locally, with a "Draft" label. Delete the line when it's ready.

### Pictures

Put images in `src/assets/img/` and link them from an article with a relative path:

```markdown
![The tracker following a hand](../assets/img/hand-tracking.png)
```

### Linking between articles

Use relative links, for example `[my dissertation](../projects/event-camera-tracking.html)` from another article.

## What goes where on the home page

- **Selected work:** articles with `featured: true`, in `weight` order, shown as large rows with their `glance` lines. Keep it to three to five.
- **Experience:** every article in `src/experience/`, in `timeline` order.
- **More projects:** projects without `featured: true`, in `weight` order.
- **Writing:** posts in `src/writing/`, newest first.

Every article also shows its `glance` lines (the problem, what I did, the result) in a box under the title, and an "On this page" list built from its `##` headings.

## Preview on your computer

Needs Node.js 18 or newer.

```bash
npm install
npm start
```

Then open the address it prints (usually http://localhost:8080). Pages reload as you edit.

## Publish on GitHub Pages (one-time setup)

1. Create a repository named `CS101-o.github.io` and push this folder to its `main` branch.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push. It will be live at https://cs101-o.github.io.

## Where things live

| Path | What it is |
| --- | --- |
| `src/projects/`, `src/experience/`, `src/writing/` | The articles |
| `src/index.njk` | The home page |
| `src/lists/` | The Projects, Experience and Writing index pages |
| `src/_data/site.json` | Name, intro, email and links used across the site |
| `src/_includes/` | Page layouts, header, footer and card designs |
| `src/assets/` | Styles, the sketches and page script (`js/site.js`), images, videos and the CV |
