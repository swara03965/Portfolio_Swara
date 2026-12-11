const ach = [
  ["Organizer", "LOOP - National Level Hacakthon", "Hackathon"],
  ["Selected contributor", "Social Summer of Code", "Season 5"],
  ["Participant", "Smart India Hackathon", "National"],
  ["Participant", "IIT Bombay e-Yantra", "2025"],
];
$("#ach").innerHTML = ach
  .map(
    ([b, t, s], i) =>
      `<div class="a rv"><div><span class="lbl badge">${b}</span><h3>${t}</h3><p class="lbl" style="margin:8px 0 0">${s}</p></div><div class="n">0${i + 1}</div></div>`,
  )
  .join("");
