// Edit project data here. Leave a field empty ('') to hide it.
// repo = GitHub repo URL (falls back to your profile) · live = demo URL · img = screenshot path, e.g. 'assets/crewly.jpg'
const projects = [
  {
    n: "01",
    t: "Crewly",
    k: "Creator economy marketplace & operations platform",
    d: "Creators juggle editors, managers and agencies across scattered tools. Crewly brings discovery, proposals, tasks and content calendars into one role-based platform.",
    f: [
      "Multi-role authentication and authorization",
      "Creator and service provider discovery",
      "Collaboration requests and proposals",
      "Project and task management",
      "Content calendar and collaboration workflows",
      "Role-specific dashboards",
    ],
    s: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "JWT",
    ],
    repo: "https://github.com/swara03965/Crewly.git",
    live: "",
    img: "images/crewly.png",
  },
  {
    n: "02",
    t: "Smart Campus Connect",
    k: "Campus event management platform",
    d: "Coordinating events between students, club heads and administrators is messy. Smart Campus Connect centralises creation, approvals, registrations and notifications.",
    f: [
      "JWT-based authentication",
      "Role-based access control",
      "Event creation and approval workflows",
      "Student registrations",
      "Notifications and analytics dashboards",
    ],
    s: ["Next.js", "Spring Boot", "PostgreSQL", "REST APIs", "JWT"],
    repo: "https://github.com/swara03965/Campus_connect",
    live: "https://campus-frontend-six.vercel.app/",
    img: "images/smart-campus.png",
  },
  {
    n: "03",
    t: "DevGlow",
    k: "VS Code developer productivity extension",
    d: "Everyday coding is full of small repeated steps. DevGlow adds developer utilities and custom commands inside VS Code, packaged as a distributable VSIX.",
    f: [
      "Custom commands",
      "Developer utilities",
      "VS Code integration",
      "VSIX packaging and distribution",
    ],
    s: ["JavaScript", "TypeScript", "VS Code Extension API"],
    repo: "https://github.com/swara03965/Devtool",
    img: "images/devglow.png",
  },
  
  { n: "04", t: "FitTrack", d: "A fitness tracking web application built with React and Vite to help users manage workouts, monitor fitness activities, and track their progress through a clean, responsive interface.", s: ["React", "JavaScript", "Vite", "React Router", "Axios", "HTML5", "CSS3", "Node.js"], repo: "https://github.com/swara03965/Fitness-Tracker.git", live: "https://fitnessracker.netlify.app" },

  { n: "05", t: "Weather App", d: "A responsive weather application that provides real-time weather updates for different locations. Users can check current weather conditions, temperature, and other weather details through an intuitive and user-friendly interface.", s: ["HTML5", "CSS3", "JavaScript", "Weather API"], repo: "https://github.com/swara03965/weather-app.git" },
  {
    n: "06",
    t: "ATM Simulator",
    d: "An ATM Simulator application that replicates basic banking operations, allowing users to securely access their accounts, check balances, deposit and withdraw money, and manage transactions through a simple and interactive interface.",
    s: ["Python", "Object-Oriented Programming", "File Handling"],
    repo: "https://github.com/swara03965/ATM_simulator.git"
  },
];

const link = (p) => p.repo || GH;
const ext = 'target="_blank" rel="noopener noreferrer"';
$("#projects").innerHTML = projects
  .slice(0, 3)
  .map(
    (p) =>
      `<article class="proj"><a class="pv rv" href="${link(p)}" ${ext} aria-label="View ${p.t} on GitHub">${p.img ? `<img class="shot" src="${p.img}" alt="${p.t} preview" loading="lazy">` : `<span class="num" data-par="0.06">${p.n}</span>`}<span class="tx lbl"><span>${p.t}</span><span>View project ↗</span></span></a><div class="pi rv"><span class="lbl" style="color:var(--rose)">Project ${p.n}</span><h3>${p.t}</h3><p class="kick">${p.k}</p><p>${p.d}</p><ul>${p.f.map((x) => `<li>${x}</li>`).join("")}</ul><div class="stack">${p.s.map((x) => `<span>${x}</span>`).join("")}</div><div class="cta-row"><a class="btn" href="${link(p)}" ${ext}>GitHub ↗</a>${p.live ? `<a class="btn ghost" href="${p.live}" ${ext}>Live demo ↗</a>` : ""}</div></div></article>`,
  )
  .join("");
$("#more").innerHTML =
  '<h3 class="lbl more-h rv">More builds</h3>' +
  projects
    .slice(3)
    .map(
      (p) =>
        `<a class="mr rv" href="${link(p)}" ${ext} aria-label="${p.t} on GitHub"><span class="lbl">${p.n}</span><div><h3>${p.t}</h3>${p.d ? `<p>${p.d}</p>` : ""}</div><span class="ms">${p.s.join(" · ")}</span><span class="lbl go">GitHub ↗</span></a>`,
    )
    .join("");
