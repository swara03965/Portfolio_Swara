/* cursor */
const cur = $("#cur");
if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce) {
  addEventListener("mousemove", (e) => {
    cur.style.transform = `translate(${e.clientX - 7}px,${e.clientY - 7}px)`;
  });
  document.addEventListener("mouseover", (e) =>
    cur.classList.toggle("big2", !!e.target.closest("a,button,.tag,.a")),
  );
}
