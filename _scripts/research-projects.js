// filter the project cards on /research by direction or "ongoing"
{
  const chips = document.querySelectorAll(".pf-chip");
  if (chips.length) {
    const cards = document.querySelectorAll(".proj");
    const apply = (filter) => {
      cards.forEach((card) => {
        const show =
          filter === "all" ||
          (filter === "ongoing" && card.dataset.ongoing === "true") ||
          card.dataset.direction === filter;
        card.toggleAttribute("hidden", !show);
      });
      chips.forEach((chip) =>
        chip.setAttribute("aria-pressed", chip.dataset.filter === filter)
      );
    };
    chips.forEach((chip) =>
      chip.addEventListener("click", () => apply(chip.dataset.filter))
    );
  }
}
