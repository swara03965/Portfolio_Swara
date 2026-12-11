// Repo links per project name. Add Crewly's repo URL here when ready.
const links = {
  "Smart Campus Connect": "https://github.com/swara03965/Campus_connect",
  DevGlow: "https://github.com/swara03965/Devtool",
};
const projects = [
  [
    "01",
    "Crewly",
    "Creator economy marketplace & operations platform",
    "A full-stack platform connecting content creators with social media managers, video editors, designers, agencies, and other creative professionals.",
    [
      "Multi-role authentication and authorization",
      "Creator and service provider discovery",
      "Collaboration requests and proposals",
      "Project and task management",
      "Content calendar and collaboration workflows",
      "Role-specific dashboards",
    ],
    [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "JWT",
    ],
  ],
  [
    "02",
    "Smart Campus Connect",
    "Campus event management platform",
    "A centralized platform designed to simplify event management and coordination between students, clubs, and administrators.",
    [
      "JWT-based authentication",
      "Role-based access control",
      "Event creation and approval workflows",
      "Student registrations",
      "Notifications and analytics dashboards",
    ],
    ["Next.js", "Spring Boot", "PostgreSQL"],
  ],
  [
    "03",
    "DevGlow",
    "VS Code developer productivity extension",
    "A developer-focused VS Code extension designed to introduce useful utilities and streamline everyday coding workflows.",
    [
      "Custom commands",
      "Developer utilities",
      "VS Code integration",
      "VSIX packaging and distribution",
    ],
    ["JavaScript", "TypeScript", "VS Code Extension API"],
  ],
];
$("#projects").innerHTML = projects
  .map(
    ([n, t, k, d, f, s]) =>
      `<article class="proj"><a class="pv rv" href="${links[t] || GH}" target="_blank" rel="noopener noreferrer" aria-label="View ${t} on GitHub"><span class="num" data-par="0.06">${n}</span><span class="tx lbl"><span>${t}</span><span>View project ↗</span></span></a><div class="pi rv"><span class="lbl" style="color:var(--rose)">Project ${n}</span><h3>${t}</h3><p class="kick">${k}</p><p>${d}</p><ul>${f.map((x) => `<li>${x}</li>`).join("")}</ul><div class="stack">${s.map((x) => `<span>${x}</span>`).join("")}</div><a class="btn" href="${links[t] || GH}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div></article>`,
  )
  .join("");
