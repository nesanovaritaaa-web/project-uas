document.addEventListener("DOMContentLoaded",()=>{
 const draft=JSON.parse(localStorage.getItem("sangkarasaDraft")||"null"),panel=document.querySelector("#paymentPanel");
 if(!draft){panel.innerHTML=`<h2>Tidak ada pesanan aktif.</h2><p>Silakan buat pesanan terlebih dahulu.</p><a class="btn btn-primary" href="menu.html">Pilih Paket</a>`;return;}
 document.querySelector("#payId").textContent=draft.id;document.querySelector("#payPackage").textContent=draft.packageName;document.querySelector("#payQty").textContent=`${draft.quantity} porsi`;document.querySelector("#payTotal").textContent=formatRupiah(draft.total);
 let html="";
 if(draft.paymentMethod==="BCA"){
  html=`<p class="eyebrow">PAYMENT METHOD · BCA</p><h2>Transfer Bank <em>BCA.</em></h2><p class="muted">Informasi berikut adalah data rekening demo untuk presentasi UAS.</p><div class="bank-demo"><div class="bank-logo">BCA</div><p class="demo-warning">REKENING DEMO — BUKAN UNTUK TRANSFER NYATA</p><span class="demo-label">Nomor rekening</span><strong class="demo-value">0000000000</strong><span class="demo-label">Atas nama</span><strong class="demo-value">Sangkarasa Catering</strong><div class="demo-total"><span>Total pembayaran</span><strong>${formatRupiah(draft.total)}</strong></div></div><h3>Petunjuk pembayaran</h3><ol class="instruction-list"><li>Periksa nama penerima dan nominal pembayaran.</li><li>Dalam sistem nyata, transfer dilakukan ke rekening merchant resmi.</li><li>Untuk demonstrasi UAS, tekan tombol simulasi di bawah.</li></ol><button class="btn btn-primary" id="confirmPayment">Simulasikan Pembayaran Berhasil ✓</button>`;
 }else if(draft.paymentMethod==="QRIS"){
  html=`<p class="eyebrow">PAYMENT METHOD · QRIS</p><h2>Pembayaran <em>QRIS.</em></h2><p class="muted">QR di bawah hanya ilustrasi visual dan tidak dapat dipindai.</p><div class="bank-demo"><div class="qr-demo"></div><p class="qr-caption">QR DEMO · TIDAK VALID UNTUK TRANSAKSI</p><div class="demo-total"><span>Total pembayaran</span><strong>${formatRupiah(draft.total)}</strong></div></div><h3>Petunjuk pembayaran</h3><ol class="instruction-list"><li>Pada pembayaran nyata, gunakan QRIS merchant resmi.</li><li>Periksa nama merchant dan nominal pada aplikasi pembayaran.</li><li>Untuk demonstrasi UAS, tekan tombol simulasi di bawah.</li></ol><button class="btn btn-primary" id="confirmPayment">Simulasikan Pembayaran Berhasil ✓</button>`;
 }else{
  html=`<p class="eyebrow">PAYMENT METHOD · COD</p><h2>Bayar di <em>tempat.</em></h2><div class="cod-demo"><h3>Cash on Delivery</h3><p>Pembayaran dilakukan kepada petugas saat pesanan diterima di alamat tujuan.</p><div class="demo-total"><span>Total yang dibayarkan</span><strong>${formatRupiah(draft.total)}</strong></div></div><h3>Informasi pesanan COD</h3><ol class="instruction-list"><li>Pastikan alamat dan nomor WhatsApp sudah benar.</li><li>Siapkan uang sesuai total pesanan.</li><li>Status pembayaran menunggu sampai pesanan diterima.</li></ol><button class="btn btn-primary" id="confirmPayment">Konfirmasi Pesanan COD ✓</button>`;
 }
 panel.innerHTML=html;
 document.querySelector("#confirmPayment").addEventListener("click",()=>{
  const orders=getSavedOrders();
  draft.paymentStatus=draft.paymentMethod==="COD"?"Bayar saat pesanan diterima":"Lunas (simulasi)";
  draft.status="Pesanan tercatat";draft.confirmedAt=new Date().toISOString();
  orders.unshift(draft);localStorage.setItem(ORDER_STORAGE_KEY,JSON.stringify(orders));localStorage.removeItem("sangkarasaDraft");
  location.href=`sukses.html?id=${encodeURIComponent(draft.id)}`;
 });
});