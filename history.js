document.addEventListener("DOMContentLoaded", () => {
  const target = document.querySelector("#historyList");
  const orders = getSavedOrders();

  if (!orders.length) {
    target.innerHTML = `<div class="empty-history"><h3>Belum ada pesanan.</h3><p>Pesanan yang kamu buat akan muncul di sini.</p><a class="btn btn-primary" href="menu.html">Jelajahi Paket</a></div>`;
    return;
  }

  target.innerHTML = orders.map(order => {
    // Demo ini belum memiliki dashboard admin, jadi status yang akurat adalah pesanan tercatat.
    const orderStatus = order.status === "Menunggu konfirmasi"
      ? "Pesanan tercatat"
      : (order.status || "Pesanan tercatat");

    return `<article class="history-card">
      <div class="history-card-top">
        <div><p class="eyebrow">ORDER ID · ${escapeHTML(order.id)}</p><h3>${escapeHTML(order.packageName)}</h3></div>
        <span class="status-pill">${escapeHTML(orderStatus)}</span>
      </div>
      <div class="history-details">
        <div><span>Nama pelanggan</span><strong>${escapeHTML(order.customerName)}</strong></div>
        <div><span>Jumlah porsi</span><strong>${order.quantity} porsi</strong></div>
        <div><span>Pengiriman</span><strong>${formatDate(order.deliveryDate)} · ${escapeHTML(order.deliveryTime)}</strong></div>
        <div><span>Pembayaran</span><strong>${escapeHTML(order.paymentMethod)} · ${escapeHTML(order.paymentStatus)}</strong></div>
      </div>
      <div class="history-card-bottom">
        <div><span>Total pesanan</span><strong>${formatRupiah(order.total)}</strong></div>
        <div class="history-actions">
          <button class="btn btn-outline btn-detail" data-id="${escapeHTML(order.id)}">Lihat Detail</button>
          <a class="btn btn-primary" href="pesan.html?paket=${encodeURIComponent(order.packageId)}">Pesan Ulang</a>
        </div>
      </div>
      <div class="history-extra" id="extra-${escapeHTML(order.id)}" hidden>
        <p><b>Alamat:</b> ${escapeHTML(order.address)}</p>
        <p><b>Catatan:</b> ${escapeHTML(order.notes || "Tidak ada")}</p>
        <p><b>Jenis acara:</b> ${escapeHTML(order.eventType || "—")}</p>
      </div>
    </article>`;
  }).join("");

  target.addEventListener("click", event => {
    const button = event.target.closest(".btn-detail");
    if (!button) return;
    const detail = document.getElementById(`extra-${button.dataset.id}`);
    detail.hidden = !detail.hidden;
    button.textContent = detail.hidden ? "Lihat Detail" : "Tutup Detail";
  });
});
