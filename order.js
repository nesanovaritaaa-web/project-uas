document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#orderForm");
  const packageSelect = document.querySelector("#packageSelect");
  const quantityInput = document.querySelector("#quantity");
  const dateInput = document.querySelector("#deliveryDate");

  if (!form || !packageSelect || !quantityInput || !dateInput) {
    console.error("Elemen form pemesanan tidak ditemukan.");
    return;
  }

  // Isi pilihan paket dari data paket.
  cateringPackages.forEach(item => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.name} — ${formatRupiah(item.price)}/porsi`;
    packageSelect.appendChild(option);
  });

  const requestedPackage = new URLSearchParams(window.location.search).get("paket");
  if (requestedPackage && getPackageById(requestedPackage)) {
    packageSelect.value = requestedPackage;
  }

  // Tanggal pengiriman minimal hari ini (mengikuti waktu lokal perangkat).
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  dateInput.min = today;

  function updateSummary() {
    const selectedPackage = getPackageById(packageSelect.value);
    const quantity = Math.max(0, Number(quantityInput.value) || 0);
    const price = selectedPackage ? selectedPackage.price : 0;

    document.querySelector("#summaryName").textContent =
      selectedPackage ? selectedPackage.name : "Belum memilih paket";
    document.querySelector("#summaryPrice").textContent = formatRupiah(price);
    document.querySelector("#summaryQty").textContent = `${quantity} porsi`;
    document.querySelector("#summaryTotal").textContent =
      formatRupiah(price * quantity);

    const image = document.querySelector(".summary-image");
    if (image) {
      image.style.backgroundImage = selectedPackage
        ? `url('${selectedPackage.image}')`
        : "none";
    }
  }

  packageSelect.addEventListener("change", updateSummary);
  quantityInput.addEventListener("input", updateSummary);
  updateSummary();

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const selectedPackage = getPackageById(formData.get("packageSelect"));
    const quantity = Number(formData.get("quantity"));
    const deliveryDate = formData.get("deliveryDate");
    const paymentMethod = formData.get("paymentMethod");

    if (!selectedPackage) {
      showToast("Silakan pilih paket katering terlebih dahulu.");
      packageSelect.focus();
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 10 || quantity > 1000) {
      showToast("Jumlah porsi minimal 10 dan maksimal 1.000.");
      quantityInput.focus();
      return;
    }

    if (!deliveryDate || deliveryDate < today) {
      showToast("Pilih tanggal pengiriman hari ini atau setelahnya.");
      dateInput.focus();
      return;
    }

    const draft = {
      id: `SK-${Date.now().toString().slice(-8)}`,
      customerName: String(formData.get("customerName") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      address: String(formData.get("address") || "").trim(),
      packageId: selectedPackage.id,
      packageName: selectedPackage.name,
      price: selectedPackage.price,
      quantity,
      deliveryDate,
      deliveryTime: formData.get("deliveryTime"),
      eventType: formData.get("eventType"),
      notes: String(formData.get("notes") || "").trim(),
      total: selectedPackage.price * quantity,
      paymentMethod: paymentMethod || "BCA",
      paymentStatus: paymentMethod === "COD"
        ? "Bayar saat pesanan diterima"
        : "Menunggu pembayaran",
      status: "Pesanan tercatat",
      createdAt: new Date().toISOString()
    };

    try {
      localStorage.setItem("sangkarasaDraft", JSON.stringify(draft));
      // Navigasi hanya dilakukan setelah draft berhasil tersimpan.
      window.location.assign("pembayaran.html");
    } catch (error) {
      console.error("Gagal menyimpan draft pesanan:", error);
      showToast("Browser tidak dapat menyimpan pesanan. Periksa pengaturan penyimpanan.");
    }
  });
});
