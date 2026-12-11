const skills = [
  ["Programming", ["Java", "JavaScript", "TypeScript", "SQL"]],
  ["Frontend", ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"]],
  ["Backend", ["Spring Boot", "Node.js", "Express.js", "REST APIs"]],
  ["Databases", ["MongoDB", "PostgreSQL", "MySQL"]],
  ["Tools", ["Git", "GitHub", "Docker", "VS Code Extension API"]],
  [
    "Core concepts",
    ["OOP", "DSA", "JWT Authentication", "RBAC", "MVC Architecture"],
  ],
];
$("#sk").innerHTML = skills
  .map(
    ([k, v]) =>
      `<div class="row rv"><div class="lbl">${k}</div><div class="tags">${v.map((t) => `<span class="tag">${t}</span>`).join("")}</div></div>`,
  )
  .join("");
