// A click on the contact address also copies it and shows "Copied" beside it for a moment. The
// link itself still opens the mail app, and selecting the text to copy it by hand still works.

document.querySelectorAll<HTMLAnchorElement>("a[data-copy]").forEach((link) => {
  const note = link.parentElement?.querySelector<HTMLElement>(".copy-note");
  let timer: number | undefined;
  link.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(link.dataset.copy!);
    } catch {
      return; // No clipboard access: the mail link alone does its job.
    }
    if (!note) return;
    note.textContent = "Copied";
    note.classList.add("is-shown");
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      note.classList.remove("is-shown");
      // Empty the live region once it has faded, so the next copy is announced again.
      window.setTimeout(() => (note.textContent = ""), 250);
    }, 1800);
  });
});
