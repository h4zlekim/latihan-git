const productList = document.getElementById("product-list");
const dollarToRupiah = 16000;

function renderProducts(products) {
  productList.innerHTML = "";

  products.forEach(product => {
    const priceIDR = (product.price * dollarToRupiah).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
    });

    const rating = product.rating?.rate || 4.2;
    const count = product.rating?.count || 120;

    const productHTML = `
    <div class="bg-white rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div class="relative overflow-hidden rounded-t-xl">
        <img 
          src="${product.image}" 
          alt="${product.title}" 
          loading="lazy" 
          class="w-full h-52 object-contain bg-gray-50 transition-transform duration-300 hover:scale-105"
        />
        <span class="absolute top-2 left-2 bg-yellow-400 text-xs font-semibold text-gray-800 px-2 py-1 rounded-full shadow">
          ${product.category}
        </span>
      </div>
      <a href="single-product-page.html?id=${product.id}" class="flex-grow p-4 flex flex-col">
        <h2 class="text-md font-semibold text-gray-900 line-clamp-2 mb-2">${product.title}</h2>
        <div class="flex items-center mb-4 space-x-1">
          <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.969a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.39 2.46a1 1 0 00-.364 1.118l1.286 3.969c.3.922-.755 1.688-1.54 1.118l-3.39-2.46a1 1 0 00-1.175 0l-3.39 2.46c-.784.57-1.838-.196-1.54-1.118l1.286-3.969a1 1 0 00-.364-1.118L2.045 9.396c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.969z"/></svg>
          <span class="text-sm font-medium text-gray-700">${rating.toFixed(1)}</span>
          <span class="text-xs text-gray-400">(${count})</span>
        </div>
        <div class="mt-auto flex items-center justify-between">
          <span class="text-lg font-extrabold text-red-600">${priceIDR}</span>
          <button 
            data-id="${product.id}" 
            class="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm px-3 py-1 rounded-md shadow-md transition focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
            aria-label="Tambah ke keranjang ${product.title}"
          >
            + Keranjang
          </button>
        </div>
      </a>
    </div>
    `;

    const wrapper = document.createElement("div");
    wrapper.innerHTML = productHTML;
    productList.appendChild(wrapper.firstElementChild);
  });

   // Tambahkan event listener untuk semua tombol setelah produk dirender
    const buttons = document.querySelectorAll('.add-to-cart-btn');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            alert(`Produk "${product.name}" telah ditambahkan ke keranjang!`);
        });
    });
}



let productsCache = [];

productList.addEventListener('click', function(event) {
  if (event.target.tagName === 'BUTTON' && event.target.dataset.id) {
    const id = parseInt(event.target.dataset.id);
    addToCart(id);
  }
});

async function init() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();
    productsCache = products;
    renderProducts(products);
  } catch (error) {
    productList.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}

init();
