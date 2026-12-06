// News and its "Older news" button. Above 768px the list scrolls inside its column: while there is
// more below, it fades out at the bottom and the button scrolls down by most of a screenful; at the
// end of the list, or when everything fits, the fade and the button go (.is-end). On phones the list
// shows its three latest items and the button opens the rest (.is-open), then goes.

const list = document.querySelector<HTMLElement>("#news .news");
const more = document.querySelector<HTMLButtonElement>("#news .news-more");
const wide = window.matchMedia("(min-width: 768px)");

if (list) {
  const update = () =>
    list.classList.toggle(
      "is-end",
      list.scrollTop + list.clientHeight >= list.scrollHeight - 2,
    );
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();

  more?.addEventListener("click", () => {
    if (wide.matches) {
      list.scrollBy({ top: list.clientHeight * 0.8, behavior: "smooth" });
      return;
    }
    list.classList.add("is-open");
    // Keyboard users land on the first item that just appeared.
    list
      .querySelector<HTMLAnchorElement>(".news-row:nth-child(4) a")
      ?.focus({ preventScroll: true });
  });
}
