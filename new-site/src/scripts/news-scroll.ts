// News scrolls inside its column on wider screens and fades out at the bottom while there is more
// below. Once the list is scrolled to its end, or fits without scrolling, the fade goes.

const list = document.querySelector<HTMLElement>("#news .news");

if (list) {
  const update = () =>
    list.classList.toggle(
      "is-end",
      list.scrollTop + list.clientHeight >= list.scrollHeight - 2,
    );
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();
}
