
// Konversi dollar ke rupiah
const dollarToRupiah = 16000;

// Fungsi untuk buat ID acak
function generateRandomOrderId(length = 6) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return 'ORD-' + result;
}

// Load konten saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderSummary = document.getElementById('order-summary');
  const totalCostEl = document.getElementById('total-cost');
  const orderIdEl = document.getElementById('order-id');
  const shipping = 10000;
  let subtotal = 0;

  const orderId = generateRandomOrderId();
  orderIdEl.textContent = orderId;

  if (cart.length === 0) {
    orderSummary.innerHTML = "<p class='text-gray-500'>Keranjang Anda kosong.</p>";
  } else {
    cart.forEach(item => {
      // konversi harga dolar ke rupiah
      const productPriceRupiah = item.price * dollarToRupiah;
      const productTotal = productPriceRupiah * item.quantity;
      subtotal += productTotal;

      const productEl = document.createElement('div');
      productEl.classList = 'flex justify-between items-start border-b pb-2';

      productEl.innerHTML = `
        <div>
          <p class="font-medium">${item.title}</p>
          <p class="text-sm text-gray-600">Harga: Rp${productPriceRupiah.toLocaleString('id-ID')}</p>
          <p class="text-sm text-gray-600">Jumlah: ${item.quantity}</p>
        </div>
        <div class="text-right">
          <p class="text-sm font-semibold">Rp${productTotal.toLocaleString('id-ID')}</p>
        </div>
      `;
      orderSummary.appendChild(productEl);
    });

    const total = subtotal + shipping;
    totalCostEl.textContent = `Rp${total.toLocaleString('id-ID')}`;
  }
});

// Event submit form
document.getElementById('checkout-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const city = document.getElementById('city').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if (!name || !email || !address || !city || !phone) {
    alert('Mohon isi semua data pembeli.');
    return;
  }

  const checkoutData = {
    orderId: document.getElementById('order-id').textContent,
    name,
    email,
    address,
    city,
    phone,
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    total: document.getElementById('total-cost').textContent
  };

  localStorage.setItem('checkoutData', JSON.stringify(checkoutData));

  // Arahkan ke halaman sukses
  window.location.href = 'order-success.html';
});

// Event klik tombol "Selesaikan Pesanan"
document.getElementById('complete-order').addEventListener('click', () => {
  // Hapus isi cart
  localStorage.removeItem('cart');

  // Tampilkan alert dan arahkan ke halaman sukses
  alert('Terima kasih! Pesanan kamu sudah selesai ✅');
  window.location.href = 'order-success.html';
});
