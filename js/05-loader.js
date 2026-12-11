/* loader */
const L = $("#loader");
requestAnimationFrame(() => {
  $("#bar").style.width = "160px";
});
setTimeout(
  () => {
    L.classList.add("out");
    document.body.classList.add("ready");
    document.documentElement.classList.add("ready");
  },
  reduce ? 0 : 1300,
);
