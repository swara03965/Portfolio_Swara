const learn = [
  "Java Backend",
  "DSA",
  "DevOps",
  "Cloud",
  "Full-Stack",
  "Meaningful Software",
];
$$(".m").forEach((m) => {
  const h = learn.map((x) => `<span>${x}</span>`).join("");
  m.innerHTML = h + h;
});
const radar = [
  [
    "Building Java backend applications",
    "Spring Boot, REST APIs and the architecture behind them.",
  ],
  [
    "Practising DSA and problem-solving",
    "Sharpening the fundamentals, one problem at a time.",
  ],
  [
    "Exploring DevOps and cloud",
    "Learning how software is shipped, run and scaled.",
  ],
  [
    "Improving full-stack skills",
    "React and Next.js up front, Node and Spring behind.",
  ],
  [
    "Working on meaningful software",
    "Projects that solve real problems for real people.",
  ],
];
$("#radar").innerHTML = radar
  .map(
    ([t, d], i) =>
      `<li class="rv"><span class="lbl">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`,
  )
  .join("");
const words = [
    "building Java backend applications.",
    "practising DSA problems.",
    "exploring DevOps and cloud.",
    "improving my full-stack skills.",
  ],
  cyc = $("#cyc");
cyc.textContent = words[0];
if (!reduce) {
  let i = 0;
  setInterval(() => {
    cyc.classList.add("swap");
    setTimeout(() => {
      i = (i + 1) % words.length;
      cyc.textContent = words[i];
      cyc.classList.remove("swap");
    }, 350);
  }, 2800);
}
