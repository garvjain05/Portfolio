<div align="center">

# Garvit Jain · Portfolio

**Personal portfolio of a B.Tech Computer Science student: C++, Python, DSA and web projects.**

[**Live site →**](https://portfolio-swart-two-94.vercel.app) &nbsp;·&nbsp; [GitHub](https://github.com/garvjain05) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/garvit-jain-a9a575324)

![Home page of the portfolio](docs/preview-home.jpg)

</div>

## What's inside

A small multi-page site with a dark, monospace look and an amber accent.

| Page | What it shows |
| --- | --- |
| **Home** | Intro, typed role line, key numbers, featured work |
| **About** | Background, education, certifications, strengths |
| **Skills** | Languages, web, database, tools and core CS topics |
| **Projects** | Alzheimer Detection, Campus Satthi, Stock Market Information Portal, AI Diet Plan Generator |
| **Experience** | Software Developer Intern at JPLoft Solutions, plus campus activities |
| **Connect** | Email (send or copy) and social links |

![Projects page of the portfolio](docs/preview-projects.jpg)

## Details

- **Entry doors:** the home page opens with a pair of office doors and a name plate, once per visit. Click to open early, or add `?door` to the address to replay it.
- **Responsive:** sidebar on desktop, top bar with a menu button on phones.
- **Accessible motion:** with "reduce motion" turned on, the doors only fade and the typing and scroll effects are skipped.
- **Link previews:** Open Graph tags and a share image, so links look good when posted in chats.
- **No build step:** plain HTML, CSS and a little JavaScript. No framework, no dependencies.

## Project structure

```
index.html  about.html  skills.html  projects.html  experience.html  connect.html
404.html            page shown for unknown addresses
styles.css          all styling, including the entry doors
site.js             shared sidebar, menu, copy-email button, typing and reveal effects
favicon.svg         site icon
images/             profile photo and share image
docs/               screenshots used in this README
```

The sidebar links live in one list at the top of `site.js`. To add a page, create the HTML file and add one line there.

## Run it locally

```bash
python3 -m http.server 4173
```

Then open <http://localhost:4173>.

## Deploy

The site is hosted on Vercel and connected to this repository: every push to `main` is published automatically within a minute or two. No build settings are needed (framework preset: **Other**).

## Contact

**Garvit Jain** · Pune / Jaipur, India · [garvjain6367@gmail.com](mailto:garvjain6367@gmail.com)

---

© 2026 Garvit Jain. All rights reserved. The photo and written content are personal and not licensed for reuse.
