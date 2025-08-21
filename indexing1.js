// Fungsi update navbar sesuai login status
    function updateNavbar() {
      const navRight = document.getElementById("nav-right");
      const mobileSignIn = document.getElementById("mobile-signin");
      const username = localStorage.getItem("username");

      if (username) {
        // Jika sudah login, tampilkan nama dan logout
        navRight.innerHTML = `
          <span class="text-sm font-medium text-gray-700">Hi, <strong>${username}</strong></span>
          <button id="logout-btn" class="ml-4 text-sm font-medium text-primary hover:underline">Logout</button>
        `;
        if (mobileSignIn) {
          mobileSignIn.textContent = `Hi, ${username}`;
          mobileSignIn.href = "index.html";
        }
        // Logout event
        document.getElementById("logout-btn").addEventListener("click", () => {
          localStorage.removeItem("username");
          location.reload();
        });
      }};

    // Inisialisasi halaman
    updateNavbar();

   // Simulasi proses login (saat form disubmit)
  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.getElementById("email").value;
    // Ambil username dari email (contoh: bagian sebelum @)
    const username = emailInput.split("@")[0];
    // Simpan ke localStorage
    localStorage.setItem("username", username);
    // Arahkan ke index.html
    window.location.href = "index.html";
  });
