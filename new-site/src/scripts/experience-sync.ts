// The CV timeline and the role and degree lists below it point at each other. Hovering a bar, or
// reaching it with the keyboard, marks its entry and dims the rest; hovering an entry does the same
// to the bars. Both carry the same `data-exp` key. The styles are in v2.css (.has-active,
// .is-active).

const section = document.getElementById("experience");

if (section) {
  const linked = [...section.querySelectorAll<HTMLElement>("[data-exp]")];
  const disclosures = [
    ...section.querySelectorAll<HTMLDetailsElement>("details.exp-earlier"),
  ];
  let hovered: string | null = null;
  let focused: string | null = null;

  const render = () => {
    const key = hovered ?? focused;
    section.classList.toggle("has-active", key !== null);
    linked.forEach((element) =>
      element.classList.toggle("is-active", element.dataset.exp === key),
    );
    // An older role sits in a closed disclosure: its summary takes the mark instead.
    disclosures.forEach((details) =>
      details.classList.toggle(
        "is-active",
        key !== null &&
          !details.open &&
          details.querySelector(`[data-exp="${key}"]`) !== null,
      ),
    );
  };

  linked.forEach((element) => {
    const key = element.dataset.exp!;
    element.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      hovered = key;
      render();
    });
    element.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      hovered = null;
      render();
    });
    // Only keyboard focus marks an entry, so a clicked bar does not stay highlighted.
    element.addEventListener("focusin", () => {
      if (!element.matches(":focus-visible")) return;
      focused = key;
      render();
    });
    element.addEventListener("focusout", () => {
      focused = null;
      render();
    });
  });

  // A bar links to its entry. An older role's entry is inside the disclosure, which opens first.
  section.querySelectorAll<HTMLAnchorElement>("a.tl-row").forEach((link) => {
    link.addEventListener("click", () => {
      const details = document
        .getElementById(link.hash.slice(1))
        ?.closest("details");
      if (details) details.open = true;
    });
  });
}
