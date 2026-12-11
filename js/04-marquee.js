const learn = [
  "Java Backend Development",
  "Spring Boot",
  "Data Structures & Algorithms",
  "DevOps Fundamentals",
  "Cloud Technologies",
  "System Design",
];
$$(".m").forEach((m) => {
  const h = learn.map((x) => `<span>${x}</span>`).join("");
  m.innerHTML = h + h;
});
