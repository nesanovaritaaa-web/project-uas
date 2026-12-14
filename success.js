document.addEventListener("DOMContentLoaded",()=>{
 const id=new URLSearchParams(location.search).get("id"),order=getSavedOrders().find(item=>item.id===id),target=document.querySelector("#successDetails");
 if(!order){target.innerHTML="<p>Detail pesanan tidak ditemukan. Silakan periksa riwayat pesanan.</p>";return;}
 const method=order.paymentMethod==="BCA"?"Transfer Bank BCA":order.paymentMethod==="QRIS"?"QRIS":"COD (Bayar di Tempat)";
 const rows=[["Nomor pesanan",order.id],["Nama pemesan",order.customerName],["Paket",order.packageName],["Jumlah porsi",`${order.quantity} porsi`],["Total pembayaran",formatRupiah(order.total)],["Metode pembayaran",method],["Status pembayaran",order.paymentStatus],["Tanggal pengiriman",`${formatDate(order.deliveryDate)} · ${order.deliveryTime}`]];
 target.innerHTML=rows.map(([label,value])=>`<div class="success-row"><span>${escapeHTML(label)}</span><strong>${escapeHTML(value)}</strong></div>`).join("");
});