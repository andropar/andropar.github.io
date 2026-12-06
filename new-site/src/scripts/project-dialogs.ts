// Research and Software cards (their stretched title buttons) open a project's <dialog>. Escape closes it natively; the
// close button and a click on the backdrop close it too.

document
  .querySelectorAll<HTMLButtonElement>("button[data-dialog]")
  .forEach((button) => {
    const dialog = document.getElementById(
      button.dataset.dialog!,
    ) as HTMLDialogElement | null;
    if (!dialog) return;
    button.addEventListener("click", () => dialog.showModal());
  });

document
  .querySelectorAll<HTMLDialogElement>("dialog.project-dialog")
  .forEach((dialog) => {
    dialog
      .querySelector(".project-dialog-close")
      ?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
