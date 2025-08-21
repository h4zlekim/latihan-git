document.addEventListener('DOMContentLoaded', renderCart);

function renderCart() {
  const cartContainer = document.getElementById('cart-container');
  const cart = JSON.parse(localStorage.getItem('cart')) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div style="display:flex; justify-content:center; align-items:center; height:60vh; color: #9ca3af; font-size: 1.5rem; font-weight: 600; font-family: Arial, sans-serif;">
        Keranjang kamu masih kosong 🛒
      </div>`;
    return;
  }

  let total = 0;
  const cartHTML = cart.map(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    return `
      <div style="
        display: flex;
        flex-direction: column;
        background: #ffffff;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        border-radius: 15px;
        padding: 20px;
        margin-bottom: 24px;
        max-width: 100%;
        transition: box-shadow 0.3s ease;
      " onmouseover="this.style.boxShadow='0 8px 24px rgba(0,0,0,0.15)'" onmouseout="this.style.boxShadow='0 4px 12px rgba(0,0,0,0.1)'">
        <div style="
          display: flex;
          flex-direction: row;
          gap: 24px;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
        ">
          <img src="${item.image}" alt="${item.title}" style="
            width: 160px;
            height: 240px;
            object-fit: contain;
            background-color: #f0f0f0;
            border-radius: 12px;
            flex-shrink: 0;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          " />
          <div style="flex: 1; min-width: 250px; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <h2 style="
                font-size: 1.6rem;
                font-weight: 700;
                color: #111827;
                margin-bottom: 12px;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              ">${item.title}</h2>

              <div style="
                display: inline-flex;
                align-items: center;
                background-color: #e5e7eb;
                border-radius: 9999px;
                padding: 6px 12px;
                gap: 12px;
                user-select: none;
              ">
                <button style="
                  background-color: #dc2626;
                  border: none;
                  border-radius: 50%;
                  width: 36px;
                  height: 36px;
                  font-size: 22px;
                  color: white;
                  cursor: pointer;
                  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
                  transition: background-color 0.2s ease;
                " class="decrease" data-id="${item.id}" onmouseenter="this.style.backgroundColor='#b91c1c'" onmouseleave="this.style.backgroundColor='#dc2626'">−</button>

                <span style="font-weight: 700; font-size: 1.1rem; width: 32px; text-align: center; color: black;">${item.quantity}</span>

                <button style="
                  background-color: #22c55e;
                  border: none;
                  border-radius: 50%;
                  width: 36px;
                  height: 36px;
                  font-size: 22px;
                  color: white;
                  cursor: pointer;
                  box-shadow: 0 2px 6px rgba(0,0,0,0.15);
                  transition: background-color 0.2s ease;
                " class="increase" data-id="${item.id}" onmouseenter="this.style.backgroundColor='#16a34a'" onmouseleave="this.style.backgroundColor='#22c55e'">+</button>
              </div>

              <p style="
                font-size: 0.9rem;
                color: #6b7280;
                margin-top: 14px;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              ">
                Harga satuan: <span style="font-weight: 600; color: #111827;">${(item.price * 16000).toLocaleString("id-ID", { style: "currency", currency: "IDR" })}</span>
              </p>

              <p style="
                font-size: 1rem;
                font-weight: 700;
                margin-top: 8px;
                color: #111827;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              ">
                Subtotal: ${(itemTotal * 16000).toLocaleString("id-ID", { style: "currency", currency: "IDR" })}
              </p>
            </div>

            <button class="remove-item" data-id="${item.id}" style="
              margin-top: 16px;
              background-color: #dc2626;
              border: none;
              color: white;
              padding: 10px 16px;
              border-radius: 12px;
              font-weight: 600;
              cursor: pointer;
              align-self: flex-start;
              box-shadow: 0 2px 6px rgba(0,0,0,0.15);
              transition: background-color 0.2s ease;
            " onmouseenter="this.style.backgroundColor='#b91c1c'" onmouseleave="this.style.backgroundColor='#dc2626'">
              Hapus Produk
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  cartContainer.innerHTML = `
    <div style="max-width: 900px; margin: 0 auto; padding: 40px 20px; font-family: Arial, sans-serif;">
      <h1 class="text-white" style="font-size: 2.4rem; font-weight: 800; text-align: center; margin-bottom: 40px;">🛍️ Keranjang Belanja</h1>
      <div>${cartHTML}</div>
      <div style="
        margin-top: 32px;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
      ">
        <div style="
          font-size: 1.75rem;
          font-weight: 700;
          color:rgb(218, 218, 218);
          user-select: none;
        ">
          Total Belanja: ${(total * 16000).toLocaleString("id-ID", { style: "currency", currency: "IDR" })}
        </div>
        <a href="checkout.html" style="
          text-decoration: none;
          background-color: #3b82f6;
          color: white;
          padding: 14px 28px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          transition: background-color 0.3s ease;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        " onmouseenter="this.style.backgroundColor='#2563eb'" onmouseleave="this.style.backgroundColor='#3b82f6'">
          Checkout Sekarang
        </a>
      </div>
    </div>
  `;

  document.querySelectorAll('.increase').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      const item = cart.find(i => i.id === id);
      if (item) {
        item.quantity++;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
      }
    });
  });

  document.querySelectorAll('.decrease').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      const item = cart.find(i => i.id === id);
      if (item) {
        item.quantity--;
        if (item.quantity <= 0) {
          cart = cart.filter(i => i.id !== id);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
      }
    });
  });

  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart = cart.filter(i => i.id !== id);
      localStorage.setItem('cart', JSON.stringify(cart));
      renderCart();
    });
  });
}

    
