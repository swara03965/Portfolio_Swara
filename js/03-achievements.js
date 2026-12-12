const ach = [
  ["Oragnizer", "LOOP - National level Hackathon"],
  ["Participant", "Smart India Hackathon"],
  ["Participant", "IIT Bombay e-Yantra 2025"],
   ["Editorial Head", "ITSA - IT Department"],
];

$("#ach").innerHTML = ach
  .map(
    ([badge, title], index) =>
      `<div class="a rv"><div><span class="lbl badge">${badge}</span><h3>${title}</h3></div><div class="n">0${index + 1}</div></div>`,
  )
  .join("");
