/* nav */
const nav = $("#nav"),
  burger = $("#burger"),
  menu = $("#menu");
const onScroll = () => {
  nav.classList.toggle("solid", scrollY > 40);
  if (!reduce)
    $$("[data-par]").forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      e.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * parseFloat(e.dataset.par)}px)`;
    });
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();
const setMenu = (o) => {
  menu.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", o);
  document.body.style.overflow = o ? "hidden" : "";
};
burger.onclick = () => setMenu(!menu.classList.contains("open"));
$$("a", menu).forEach((a) => (a.onclick = () => setMenu(false)));
addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
const ids = [
  "home",
  "about",
  "work",
  "coding",
  "skills",
  "experience",
  "contact",
];
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        $$(".links a").forEach((a) =>
          a.classList.toggle(
            "on",
            a.getAttribute("href") === "#" + e.target.id,
          ),
        );
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
ids.forEach((i) => spy.observe(document.getElementById(i)));
