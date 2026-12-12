const skills = [
  [
    "Frontend",
    [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  ],
  ["Backend", ["Java", "Spring Boot", "Node.js", "Express.js", "REST APIs"]],
  ["Database", ["MongoDB", "PostgreSQL", "MySQL"]],
  [
    "Tools & technologies",
    ["Git", "GitHub", "VS Code", "Postman", "Linux", "Docker","Adobe Illustrator"],
  ],
  [
    "Currently learning",
    ["DevOps", "Cloud Fundamentals", "Advanced Java Backend", "DSA"],
    1,
  ],
];
$("#sk").innerHTML = skills
  .map(
    ([k, v, l]) =>
      `<div class="row rv${l ? " learn" : ""}"><div class="lbl">${k}</div><div class="tags">${v.map((t) => `<span class="tag">${t}</span>`).join("")}</div></div>`,
  )
  .join("");
