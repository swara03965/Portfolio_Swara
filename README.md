# Swara Pawar — Portfolio

Plain HTML/CSS/JS. No install, no frameworks.

## Run
Open `index.html` in a browser (or use VS Code "Live Server").

## Edit by section
| Section | HTML (content) | CSS (style) | JS |
|---|---|---|---|
| Head / SEO meta | sections/00-head.html | css/00-base.css (colours, fonts) | |
| Navigation + loader | sections/01-nav.html | css/01-loader.css, 02-nav.css | js/05-loader.js, 06-nav.js |
| Hero | sections/02-home.html | css/03-hero.css | |
| About | sections/03-about.html | css/04-about.css | |
| Skills | sections/04-skills.html | css/05-skills.css | js/01-skills.js (skill lists) |
| Work / Projects | sections/05-work.html | css/06-work.css | js/02-projects.js (project data, links) |
| Experience | sections/06-experience.html | css/07-experience.css | |
| Achievements | sections/07-wins.html | css/08-achievements.css | js/03-achievements.js |
| Currently exploring | sections/08-learning.html | css/09-marquee.css | js/04-marquee.js |
| Contact + footer | sections/09-contact.html, 99-tail.html | css/10-contact.css | |
| Animations / cursor | | css/11-motion.css | js/07-reveal.js, 08-cursor.js |

Colours live at the top of `css/00-base.css` (`--bur`, `--yel`, ...).
Shared helpers + your GitHub URL (`GH`) are in `js/00-core.js`.

## Quick edits
- Project repo links: the `links` object at the top of `js/02-projects.js` (Crewly still points to your GitHub profile).
- Photo: replace `assets/swara.jpg`. Résumé: replace `assets/Swara_Pawar_Resume.pdf` (keep the filename).

## Rebuild index.html after editing a file in /sections
`node build.js`
(Edits to css/ and js/ files need no rebuild — just refresh the browser.)
