document.addEventListener("DOMContentLoaded", () => {
  const menuGrid = document.querySelector("#menuGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const modal = document.querySelector("#packageModal");
  const modalPanel = modal.querySelector(".package-modal-panel");
  let lastFocusedElement = null;

  function renderPackages(category = "all") {
    const selectedPackages = cateringPackages.filter(
      item => category === "all" || item.category === category
    );

    menuGrid.innerHTML = selectedPackages.map(item => `
      <article class="package-card" data-package-id="${escapeHTML(item.id)}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHTML(item.name)}">
        <div class="package-image" style="background-image:url('${item.image}')">
          <span class="image-tag">${escapeHTML(item.tag)}</span>
          <span class="image-hint">Lihat detail</span>
        </div>
        <div class="package-info">
          <p class="card-category">${escapeHTML(item.category)}</p>
          <h3>${escapeHTML(item.name)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <div class="card-bottom">
            <strong>${formatRupiah(item.price)} <small>/ ${escapeHTML(item.unit || "porsi")}</small></strong>
            <button class="menu-detail-button" type="button" data-open-package="${escapeHTML(item.id)}">Lihat Detail</button>
          </div>
        </div>
      </article>
    `).join("");

    if (!selectedPackages.length) {
      menuGrid.innerHTML = `<p class="empty-state">Belum ada paket pada kategori ini.</p>`;
    }
  }

  function openPackageDetails(id) {
    const item = getPackageById(id);
    if (!item) return;

    lastFocusedElement = document.activeElement;
    document.querySelector("#modalImage").style.backgroundImage = `url('${item.image}')`;
    document.querySelector("#modalCategory").textContent = item.category;
    document.querySelector("#modalTitle").textContent = item.name;
    document.querySelector("#modalDescription").textContent = item.description;
    document.querySelector("#modalSuitable").textContent = item.suitableFor;
    document.querySelector("#modalMinimum").textContent = item.minimumOrder;
    document.querySelector("#modalPrice").textContent = `${formatRupiah(item.price)} / ${item.unit || "porsi"}`;
    document.querySelector("#modalContents").innerHTML = item.contents
      .map(content => `<li>${escapeHTML(content)}</li>`).join("");
    document.querySelector("#modalOrderButton").href = `pesan.html?paket=${encodeURIComponent(item.id)}`;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".package-modal-close").focus();
  }

  function closePackageDetails() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  menuGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-open-package]");
    const card = event.target.closest("[data-package-id]");
    const id = button?.dataset.openPackage || card?.dataset.packageId;
    if (id) openPackageDetails(id);
  });

  menuGrid.addEventListener("keydown", event => {
    const card = event.target.closest("[data-package-id]");
    if (!card || event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openPackageDetails(card.dataset.packageId);
    }
  });

  modal.addEventListener("click", event => {
    if (event.target.closest("[data-modal-close]")) closePackageDetails();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closePackageDetails();
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderPackages(button.dataset.filter);
    });
  });

  renderPackages();
});