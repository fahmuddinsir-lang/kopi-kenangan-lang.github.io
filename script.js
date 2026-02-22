document.addEventListener('DOMContentLoaded', () => {

  /* =======================
     1. MOBILE MENU TOGGLE
  ======================= */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });
  }

  // Tutup menu setelah klik link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  /* =======================
     2. FILTER MENU
  ======================= */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.dataset.target;

      menuCards.forEach(card => {
        if (target === 'all' || card.dataset.category === target) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });


  /* =======================
     3. SHOPPING CART
  ======================= */
  let cart = [];

  window.addToCart = function(name, price) {
    cart.push({ name, price });
    updateCartUI();
    showToast(`Tambah ke keranjang: ${name}`);
  };

  function updateCartUI() {
    const cartSummary = document.getElementById('cart-summary');
    const totalPriceEl = document.getElementById('totalPrice');

    if (!cartSummary || !totalPriceEl) return;

    cartSummary.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
      cartSummary.innerHTML = '<p>Keranjang masih kosong</p>';
    } else {
      cart.forEach(item => {
        total += item.price;
        const div = document.createElement('div');
        div.classList.add('cart-item');
        div.innerHTML = `<span>${item.name}</span><span>Rp ${item.price.toLocaleString()}</span>`;
        cartSummary.appendChild(div);
      });
    }

    totalPriceEl.textContent = total.toLocaleString();
  }


  /* =======================
     4. ORDER FORM
  ======================= */
  const orderForm = document.getElementById('orderForm');

  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (cart.length === 0) {
        alert('Pilih menu dulu!');
        return;
      }

      const nama = document.getElementById('nama').value;
      const total = document.getElementById('totalPrice').textContent;

      alert(`Terima kasih ${nama}!\nTotal pesanan Rp ${total}`);

      orderForm.reset();
      cart = [];
      updateCartUI();
    });
  }


  /* =======================
     5. TOAST NOTIFICATION
  ======================= */
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

});
function logout(){
  localStorage.removeItem("login");
  window.location.href = "login.html";
}