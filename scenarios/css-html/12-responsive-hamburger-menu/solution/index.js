/**
 * Menu toggle (already done, you only write the CSS).
 * It flips aria-expanded on the button. The CSS reads that attribute to show or hide the menu.
 * Escape closes the menu, and so does picking a link.
 */
const button = document.querySelector(".nav-toggle");
const menu = document.getElementById("main-menu");

function setOpen(open) {
  button.setAttribute("aria-expanded", String(open));
  console.log("1. menu open:", open);
}

button.addEventListener("click", () => {
  const isOpen = button.getAttribute("aria-expanded") === "true";
  setOpen(!isOpen);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setOpen(false);
});

menu.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
});
