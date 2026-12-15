document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("product-search");
  const productCards = document.querySelectorAll("[data-product-card]");
  const emptyMessage = document.getElementById("search-empty");
  const searchStatus = document.getElementById("search-status");

  if (!searchInput || !productCards.length) {
    return;
  }

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase("uk");

    let visibleCount = 0;

    productCards.forEach((card) => {
      const productName =
        card.querySelector(".card-title")?.textContent
          .toLocaleLowerCase("uk") || "";

      const productDescription =
        card.querySelector(".product-description")?.textContent
          .toLocaleLowerCase("uk") || "";

      const matches =
        productName.includes(query) ||
        productDescription.includes(query);

      card.hidden = !matches;

      if (matches) {
        visibleCount++;
      }
    });

    emptyMessage.hidden = visibleCount !== 0;

    searchStatus.textContent =
      `Знайдено товарів: ${visibleCount}`;
  });
});
