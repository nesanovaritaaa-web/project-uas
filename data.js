// Data paket dibuat dalam bentuk array of objects agar mudah dikelola.
const cateringPackages = [
  {
    id: "box-nusantara", name: "Nusantara Box", category: "Nasi Box",
    price: 28000, unit: "porsi", tag: "BEST SELLER", featured: true,
    description: "Paket nasi box praktis dengan lauk khas rumahan yang akrab di lidah.",
    contents: ["Nasi putih", "Ayam goreng berbumbu", "Tumis buncis dan wortel", "Sambal", "Kerupuk"],
    suitableFor: "Rapat, seminar, pelatihan, dan acara keluarga.",
    minimumOrder: "10 box",
    image: "assets/menu-images/nusantara-box.png"
  },
  {
    id: "box-premium", name: "Signature Box", category: "Nasi Box",
    price: 42000, unit: "porsi", tag: "SIGNATURE", featured: true,
    description: "Nasi box dengan pilihan lauk lebih lengkap untuk menjamu tamu.",
    contents: ["Nasi putih", "Ayam bakar", "Telur balado", "Capcay sayuran", "Sambal dan kerupuk", "Buah potong"],
    suitableFor: "Tamu undangan, acara formal, rapat penting, dan perayaan.",
    minimumOrder: "10 box",
    image: "assets/menu-images/daily-comfort.png"
  },
  {
    id: "daily-meal", name: "Daily Comfort", category: "Harian",
    price: 25000, unit: "porsi", tag: "DAILY MENU", featured: true,
    description: "Menu rumahan sederhana dan mengenyangkan untuk makan sehari-hari.",
    contents: ["Nasi putih", "Ayam kecap", "Sayur sop", "Tempe goreng", "Sambal"],
    suitableFor: "Makan siang karyawan, konsumsi harian, dan bekal kegiatan.",
    minimumOrder: "10 porsi",
    image: "assets/menu-images/signature-box.png"
  },
  {
    id: "family-feast", name: "Family Feast", category: "Prasmanan",
    price: 65000, unit: "orang", tag: "FOR SHARING", featured: false,
    description: "Paket prasmanan dengan variasi hidangan untuk dinikmati bersama.",
    contents: ["Nasi putih", "Dua pilihan lauk utama", "Sayuran", "Sambal", "Kerupuk dan pelengkap"],
    suitableFor: "Arisan, ulang tahun, syukuran, dan kumpul keluarga.",
    minimumOrder: "10 orang",
    image: "assets/menu-images/family-feast.png"
  },
  {
    id: "office-lunch", name: "Office Lunch", category: "Harian",
    price: 32000, unit: "porsi", tag: "OFFICE FAVORITE", featured: false,
    description: "Paket makan siang praktis dengan lauk dan sayuran seimbang.",
    contents: ["Nasi putih", "Ayam panggang", "Tumis sayuran", "Tahu", "Buah potong"],
    suitableFor: "Makan siang kantor, konsumsi rapat, dan kegiatan komunitas.",
    minimumOrder: "10 porsi",
    image: "assets/menu-images/office-lunch.png"
  },
  {
    id: "grand-buffet", name: "Grand Celebration", category: "Prasmanan",
    price: 85000, unit: "orang", tag: "EVENT SERIES", featured: false,
    description: "Paket prasmanan premium untuk acara dengan sajian lebih beragam.",
    contents: ["Nasi putih", "Dua pilihan lauk spesial", "Sayuran", "Sup", "Sambal dan kerupuk", "Hidangan penutup"],
    suitableFor: "Pernikahan, gathering, acara kantor, dan perayaan besar.",
    minimumOrder: "10 orang",
    image: "assets/menu-images/grand-celebration.png"
  }
];

const ORDER_STORAGE_KEY = "sangkarasaOrders";

function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount || 0);
}

function getSavedOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Gagal membaca data pesanan:", error);
    return [];
  }
}

// Mengambil satu paket berdasarkan ID yang dipilih pelanggan.
function getPackageById(id) {
  return cateringPackages.find(item => item.id === id);
}

// Mengamankan teks input sebelum ditampilkan kembali sebagai HTML.
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

// Mengubah tanggal ISO menjadi format tanggal Indonesia.
function formatDate(value) {
  if (!value) return "—";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  }).format(date);
}
