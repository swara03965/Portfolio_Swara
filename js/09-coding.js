// ---- Coding profiles: live data, nothing hardcoded ----
const GH_USER = "swara03965";
const LEETCODE_USER = ""; // <- put your LeetCode username here to show the LeetCode card
const getJSON = (u, ms = 8000) => {
  const c = new AbortController(),
    t = setTimeout(() => c.abort(), ms);
  return fetch(u, { signal: c.signal })
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .finally(() => clearTimeout(t));
};
const stat = (n, l) => `<div><b>${n}</b><span class="lbl">${l}</span></div>`;
async function loadGitHub() {
  const stats = $("#gh-stats"),
    heat = $("#heat"),
    note = $("#gh-note"),
    langs = $("#gh-langs");
  try {
    const [u, repos] = await Promise.all([
      getJSON(`https://api.github.com/users/${GH_USER}`),
      getJSON(`https://api.github.com/users/${GH_USER}/repos?per_page=100`),
    ]);
    stats.innerHTML =
    stats.innerHTML = stat(u.public_repos, "Public Repositories");
    const cnt = {};
    repos
      .filter((r) => !r.fork && r.language)
      .forEach((r) => (cnt[r.language] = (cnt[r.language] || 0) + 1));
    const top = Object.entries(cnt)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5),
      max = top.length ? top[0][1] : 1;
    langs.innerHTML = top.length
      ? '<li class="lbl" style="display:block">Languages by repository count</li>' +
        top
          .map(
            ([l, c]) =>
              `<li><span>${l}</span><b style="width:${Math.round((c / max) * 100)}%"></b><span>${c}</span></li>`,
          )
          .join("")
      : "";
  } catch (e) {
    stats.innerHTML = "Live GitHub stats are unavailable right now.";
  }
  try {
    const d = await getJSON(
      `https://github-contributions-api.jogruber.de/v4/${GH_USER}?y=last`,
    );
    const days = d.contributions,
      pad = new Date(days[0].date + "T00:00:00").getDay();
    heat.innerHTML =
      '<i class="e"></i>'.repeat(pad) +
      days
        .map(
          (c) =>
            `<i class="l${c.level}" title="${c.count} contributions on ${c.date}"></i>`,
        )
        .join("");
    const total = d.total && (d.total.lastYear ?? Object.values(d.total)[0]);
    note.textContent = `${total} contributions in the last year`;
  } catch (e) {
    $("#heat-wrap").hidden = true;
    note.innerHTML = "Contribution graph unavailable right now.";
  }
}
async function loadLeetCode() {
  if (!LEETCODE_USER) return;
  $("#lc").hidden = false;
  $("#lc-link").href = `https://leetcode.com/u/${LEETCODE_USER}/`;
  try {
    const d = await getJSON(
      `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USER}`,
    );
    if (d.status !== "success") throw 0;
    $("#lc-stats").innerHTML =
      stat(d.totalSolved, "Solved") +
      stat(d.easySolved, "Easy") +
      stat(d.mediumSolved, "Medium") +
      stat(d.hardSolved, "Hard");
  } catch (e) {
    $("#lc-stats").textContent =
      "Live LeetCode stats are unavailable right now.";
  }
}
const loadCoding = () => {
  loadGitHub();
  loadLeetCode();
};
if ("IntersectionObserver" in window) {
  const o = new IntersectionObserver(
    (es) => {
      if (es[0].isIntersecting) {
        o.disconnect();
        loadCoding();
      }
    },
    { rootMargin: "400px" },
  );
  o.observe($("#coding"));
} else loadCoding();
