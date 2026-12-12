# Swara Pawar — Portfolio

Plain HTML/CSS/JS. No install, no frameworks. Open `index.html` in a browser (or VS Code "Live Server").

## Edit by section
| Section | HTML (content) | CSS | JS |
|---|---|---|---|
| Head / SEO | sections/00-head.html | css/00-base.css (colours, fonts) | |
| Navigation + loader | sections/01-nav.html | css/01-loader.css, 02-nav.css | js/05-loader.js, 06-nav.js |
| Hero | sections/02-home.html | css/03-hero.css | |
| Profile snapshot | sections/03-about.html | css/04-about.css | |
| Projects | sections/04-work.html | css/06-work.css | js/02-projects.js (all project data) |
| Coding profiles | sections/05-coding.html | css/12-coding.css | js/09-coding.js (live GitHub / LeetCode) |
| Skills | sections/06-skills.html | css/05-skills.css | js/01-skills.js |
| Experience + achievements | sections/07-experience.html | css/07-experience.css, 08-achievements.css | js/03-achievements.js |
| Currently exploring | sections/08-learning.html | css/09-marquee.css | js/04-marquee.js |
| Contact + footer | sections/09-contact.html, 99-tail.html | css/10-contact.css | |
| Animations / cursor | | css/11-motion.css | js/07-reveal.js, 08-cursor.js |

After editing a file in `sections/`, run `node build.js` to regenerate `index.html`. CSS and JS edits only need a browser refresh.

## Things only you can fill in
- **LeetCode:** set `LEETCODE_USER` at the top of `js/09-coding.js`. The card stays hidden until you do.
- **Projects:** in `js/02-projects.js` add `repo`, `live` and `img` (screenshot path in `assets/`) per project. StayNest, FitTrack and Aquarium Management System also need `d` (description) and `s` (stack); empty fields are hidden. Crewly's `repo` is empty and falls back to your GitHub profile.
- **Photo / résumé:** replace `assets/swara.jpg` and `assets/Swara_Pawar_Resume.pdf` (keep the filenames).

## Live data
GitHub stats come from api.github.com and the contribution graph from github-contributions-api.jogruber.de, fetched in the visitor's browser. If either is unreachable the section shows a short fallback message.
