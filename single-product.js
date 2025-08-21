const dollarToRupiah = 16000;

function getProductIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function renderProductDetail(product) {
  const priceIDR = (product.price * dollarToRupiah).toLocaleString("id-ID", {
    style: "currency",
    currency: "IDR"
  });

  return `
    <div id="container" class="flex flex-col gap-6 max-w-4xl mx-auto p-4 box-border">
      <img src="${product.image}" alt="${product.title}" id="product-image" class="w-full max-w-xs h-auto rounded-xl shadow-md self-center" />
      
      <div id="details" class="flex-1">
        <h1 class="text-4xl font-bold mb-4 text-gray-900 font-sans">${product.title}</h1>
        <p class="text-gray-600 mb-2 font-semibold font-sans"><strong>Kategori:</strong> ${product.category}</p>
        <p class="text-gray-700 mb-6 leading-relaxed font-sans">${product.description}</p>
        <p class="text-2xl font-bold text-rose-400 mb-6 font-sans">${priceIDR}</p>

        <div id="quantity-controls" class="flex gap-4 items-center mb-8">
          <button id="btn-minus" class="bg-yellow-400 border-none text-2xl font-bold py-2 px-4 rounded-lg cursor-pointer">-</button>
          <input type="text" id="quantity" value="0" readonly class="w-12 text-center text-black text-lg p-2 border border-gray-300 rounded-lg" />
          <button id="btn-plus" class="bg-yellow-400 border-none text-2xl font-bold py-2 px-4 rounded-lg cursor-pointer">+</button>

        </div>

        <button id="add-to-cart" class="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white border-none py-4 w-full font-semibold text-lg rounded-full cursor-pointer">
          Tambah ke Keranjang
        </button>

      </div>
    </div>
  `;
}


function applyResponsiveStyles() {
  const container = document.getElementById('container');
  const image = document.getElementById('product-image');
  const details = document.getElementById('details');

  if (window.innerWidth >= 768) {
    container.style.flexDirection = 'row';
    container.style.alignItems = 'flex-start';
    image.style.width = '320px';
    image.style.height = 'auto';
    details.style.marginLeft = '32px';
  } else {
    container.style.flexDirection = 'column';
    container.style.alignItems = 'center';
    image.style.width = '100%';
    image.style.maxWidth = '320px';
    details.style.marginLeft = '0';
  }
}

async function fetchProductById(id) {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    if (!response.ok) throw new Error('Produk tidak ditemukan');
    const product = await response.json();
    return product;
  } catch (error) {
    console.error(error);
    return null;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const productDetailEl = document.getElementById('product-detail');
  const productId = getProductIdFromURL();

  if (!productId) {
    productDetailEl.innerHTML = '<p style="color:#dc2626; text-align:center; font-size:1.25rem; margin-top:2rem;">ID produk tidak ditemukan di URL.</p>';
    return;
  }

  const product = await fetchProductById(productId);

  if (product) {
    productDetailEl.innerHTML = renderProductDetail(product);
    applyResponsiveStyles();
    window.addEventListener('resize', applyResponsiveStyles);

    const btnPlus = document.getElementById('btn-plus');
    const btnMinus = document.getElementById('btn-minus');
    const quantityInput = document.getElementById('quantity');
    const addToCartBtn = document.getElementById('add-to-cart');

    let quantity = 0;

    btnPlus.addEventListener('click', () => {
      quantity++;
      quantityInput.value = quantity;
    });

    btnMinus.addEventListener('click', () => {
      if (quantity > 0) {
        quantity--;
        quantityInput.value = quantity;
      }
    });

    addToCartBtn.addEventListener('click', () => {
      if (quantity > 0) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        const existingIndex = cart.findIndex(item => item.id === product.id);
        if (existingIndex !== -1) {
          cart[existingIndex].quantity += quantity;
        } else {
          cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: quantity
          });
        }

        localStorage.setItem('cart', JSON.stringify(cart));

        // 🔁 Redirect ke cart.html
        window.location.href = 'cart.html';
      }
    });
  } else {
    productDetailEl.innerHTML = '<p style="color:#dc2626; text-align:center; font-size:1.25rem; margin-top:2rem;">Produk tidak ditemukan.</p>';
  }

  const backBtn = document.getElementById('back-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.href = 'index.html';
    });
  }
});
