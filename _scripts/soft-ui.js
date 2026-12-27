/*
  soft-ui skin: one raised thumb in the menu track. it rests on the current
  page's link and slides to whichever link is hovered. styles: _styles/soft-ui.css
*/

window.addEventListener("load", () => {
  const nav = document.querySelector(".home-header .hp-nav");
  if (!nav) return;
  const links = [...nav.querySelectorAll("a")];
  const here = links.find(
    (a) => a.pathname !== "/" && location.pathname.startsWith(a.pathname)
  );
  if (here) here.classList.add("su-here");

  const thumb = document.createElement("span");
  thumb.className = "su-thumb";
  nav.prepend(thumb);

  const moveTo = (a) => {
    thumb.style.opacity = a ? 1 : 0;
    if (!a) return;
    thumb.style.width = a.offsetWidth + "px";
    thumb.style.height = a.offsetHeight + "px";
    thumb.style.transform = `translate(${a.offsetLeft}px, ${a.offsetTop}px)`;
  };
  links.forEach((a) => a.addEventListener("mouseenter", () => moveTo(a)));
  nav.addEventListener("mouseleave", () => moveTo(here));
  window.addEventListener("resize", () => moveTo(here));
  document.fonts.ready.then(() => moveTo(here));
  moveTo(here);
});
