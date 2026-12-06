// News scrolls inside its column on wider screens. While there is more below, the list fades out
// at the bottom and an "Older news" button under it scrolls down by most of a screenful. At the end
// of the list, or when everything fits, the fade and the button go (.is-end).

const list = document.querySelector<HTMLElement>("#news .news");
const more = document.querySelector<HTMLButtonElement>("#news .news-more");

if (list) {
  const update = () =>
    list.classList.toggle(
      "is-end",
      list.scrollTop + list.clientHeight >= list.scrollHeight - 2,
    );
  list.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();

  more?.addEventListener("click", () =>
    list.scrollBy({ top: list.clientHeight * 0.8, behavior: "smooth" }),
  );
}
