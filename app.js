// Format rupiah 
const formatIDR = n =>
  new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n)

// Produk
const products = [
  {id:'brownies-classic',name:'Brownies Classic',price:45000,img:'images/Menu/Brownies.png',desc:'Brownies cokelat lembut dengan premium cocoa.'},
  {id:'brownies-cokelat', name:'Brownies Cokelat', price: 17000, img:'images/Menu/BrowniesCokelat.png',desc:'Brownies cokelat lembut dengan premium cocoa dan tambahan selai cokelat diatasnya.'},
  {id:'brownies-lotus', name:'Brownies Lotus', price: 17000, img:'images/Menu/BrowniesLotus.png',desc:'Brownies cokelat lembut dengan premium cocoa dan tambahan lotus dan juga selai lotus diatasnya.'},
  {id:'mille-crepes',name:'Mille Crepes',price:22000,img:'images/Menu/MilleCrepes.png',desc:'Crepes tipis renyah dengan chesee cream dan berbagai macam topping.'},
  {id:'chiffon-cake',name:'Chiffon Cake',price:38000,img:'images/Menu/ChiffonCake.png',desc:'Chiffon cake lembut, harum, dan fluffy, dibalut dengan chesee cream dan berbagai macam topping.'},
  {id:'tiny-chiffon-cake',name:'Tiny Chiffon Cake',price:22000,img:'images/Menu/TinyChiffonCake.jpg',desc:'Chiffon cake lembut, harum, dan fluffy, dilapisi dengan chesee cream dan berbagai macam topping.'},
  {id:'milk-berries',name:'Milk Berries',price:15000,img:'images/Menu/Minuman.jpg',desc:'Chiffon cake lembut, harum, dan fluffy, dilapisi dengan chesee cream dan berbagai macam topping.'},
  {id:'chiffon-cake-fullCream',name:'Chiffon Cake Full Cream',price:45000,img:'images/Menu/ChiffonCakeFullCream.jpg',desc:'Chiffon cake lembut, harum, dan fluffy, dibalut dengan full chesee cream dan berbagai macam topping.'},
  {id:'ichigo-daifuku',name:'Ichigo Daifuku',price:18000,img:'images/Menu/IchigoDaifuku.png',desc:'Mochi Jepang yang chewy dengan selai colat sebagai pelengkap.'}
]

// Testimoni
const testimonials = [
  {name:'Anisa',text:'Dessert terenak di Cirebon! Ichigo daifuku-nya fresh dan lembut.',avatar:'A'},
  {name:'Difa',text:'Brownies-nya fudgy banget, cocok untuk hadiah.',avatar:'D'},
  {name:'Putra',text:'Tempatnya rapi, pelayanan ramah. Crepes favorit!',avatar:'P'},
  {name:'Khansa Lubna',text:'Cocok untuk kaum Gen Z, karena tempat dan makanannya sangat aeshtethic',avatar:'KL'},
]

// State keranjang
let cart = JSON.parse(localStorage.getItem('cart')||'[]')

// Elemen
const app = document.getElementById('app')
const cartCount = document.getElementById('cartCount')
const cartLines = document.getElementById('cartLines')
const cartTotal = document.getElementById('cartTotal')
const drawer = document.getElementById('drawer')

// Render keranjang
function renderCart() {
  cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);

  if (!cart.length) {
    cartLines.innerHTML = `
      <div class="cart-empty">
        🛒<br>Keranjang masih kosong
      </div>
    `;
    cartTotal.textContent = formatIDR(0);
    return;
  }

  cartLines.innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return `
      <div class="cart-line">
        <div>
          <strong>${p.name}</strong><br>
          <small>${item.qty} × ${formatIDR(p.price)}</small>
        </div>
        <div><strong>${formatIDR(p.price * item.qty)}</strong></div>
      </div>
    `;
  }).join('');

  cartTotal.textContent = formatIDR(cart.reduce((s, i) => {
    const p = products.find(x => x.id === i.id);
    return s + p.price * i.qty;
  }, 0));

  localStorage.setItem('cart', JSON.stringify(cart));
}

renderCart();

// Tambah ke keranjang
function addToCart(id){
  const found = cart.find(i=>i.id===id)
  if(found) found.qty++
  else cart.push({id,qty:1})
  renderCart()
}

// Halaman
const routes = {
  '/': ()=>`
    <section class="hero">
      <h1>Selamat Datang di Sunnyshelz</h1>
      <p class="muted">
        Brownies premium dengan cita rasa autentik, dibuat fresh setiap hari.
        Maniskan harimu bersama dessert favorit di Cirebon!
      </p>
      <div style="margin-top:16px">
        <a class="btn btn-primary" href="#/menu">Lihat Menu</a>
        <a class="btn" href="#/lokasi">Temukan Lokasi</a>
      </div>
    </section>

    <section id="galeri" class="galeri">
      <div class="container">
        <h2>🍪 Gallery Dessert</h2>
        <p>Lihat suasana dan produk dari Sunnyshelz.</p>

        <div class="grid-foto">
          <div class="grid-foto-video">
            <video id="promoVideo" autoplay muted loop playsinline>
              <source src="images/Galeri/Konten.mp4" type="video/mp4">
            </video>
            <button id="muteBtn" class="mute-btn" aria-label="Toggle Suara">🔇</button>

        
          </div>
      
          <img src="images/Galeri/Etalase.jpg" alt="Etalase">
          <img src="images/Galeri/IchigoDaifuku.png" alt="IchigoDaifuku">
          <img src="images/Galeri/ChiffonCake.png" alt="ChiffonCake">
          <img src="images/Galeri/Toko2.jpg" alt="Toko SunnyShelz">
          <img src="images/Galeri/Toko.jpg" alt="Toko SunnyShelz">
          <img src="images/Galeri/Minuman.jpg" alt="Minuman">
          <img src="images/Galeri/Toko3.jpg" alt="Toko">
          <img src="images/Galeri/BundlingBerry.jpg" alt="BundlingBerry">
          <img src="images/Galeri/Brownies.png" alt="Brownies">
        </div>
      </div>
    </section>
  `,

  '/menu': ()=> {
    const html = `
      <h2>Menu Sunnyshelz</h2>
      <p class="muted">Cari dessert favoritmu, lalu tambahkan ke keranjang.</p>

      <div style="margin:12px 0; display:flex; gap:10px; flex-wrap:wrap">
        <input id="searchInput" type="text" placeholder="🔍 Cari produk...">
      </div>

      <div id="menuGrid" class="grid"></div>
    `;

    setTimeout(() => {
      const searchInput = document.getElementById('searchInput');
      const menuGrid = document.getElementById('menuGrid');

      function renderList(term="") {
        const filtered = products.filter(p =>
          p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term)
        );

        menuGrid.innerHTML = filtered.length
          ? filtered.map(p => `
              <div class="card">
                <img src="${p.img}" alt="${p.name}">
                <div class="card-body">
                  <strong>${p.name}</strong>
                  <small class="muted">${p.desc}</small>
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    <span>${formatIDR(p.price)}</span>
                    <button class="btn btn-primary" onclick="addToCart('${p.id}')">Pesan</button>
                  </div>
                </div>
              </div>
            `).join("")
          : '<p class="muted">Produk tidak ditemukan.</p>';
      }

      renderList();
      searchInput.addEventListener("input", e => {
        renderList(e.target.value.toLowerCase());
      });
    });

    return html;
  },

  '/testimoni': ()=>`
    <h1>Testimoni Pelanggan</h1>
    <div style="display:flex;flex-direction:column;gap:16px">
      ${testimonials.map(t=>`
        <div class="card" style="flex-direction:row;align-items:center;gap:12px;padding:12px">
          <div style="background:var(--brand-2);width:40px;height:40px;display:grid;place-items:center;border-radius:50%">${t.avatar}</div>
          <div><strong>${t.name}</strong><br><small>${t.text}</small></div>
        </div>
      `).join('')}
    </div>
  `,
  
  '/lokasi': ()=>`
    <h1>Lokasi Kami</h1>
    <p class="muted">Jl. Sikranji No. 35, Kedawung, Cirebon</p>
    <iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.983882949886!2d108.55004787499616!3d-6.891801967430613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f05b2b94ff93f%3A0x54826c0e3b2f8d8d!2sCirebon!5e0!3m2!1sen!2sid!4v1695894368147!5m2!1sen!2sid" 
      width="100%" height="300" style="border:0" allowfullscreen="" loading="lazy"
      referrerpolicy="no-referrer-when-downgrade">
    </iframe>
    <div style="margin-top:12px">
      <a href="https://maps.app.goo.gl/exDRWdHLLVRfH5Rc8" target="_blank" rel="noopener" class="btn btn-primary">
        📍 Buka di Google Maps
      </a>
    </div>
  `,

'/checkout': () => {
  if (!cart.length) {
    return `
      <h2>Checkout</h2>
      <p class="muted">Keranjangmu masih kosong. Silakan pilih produk dulu ya 😊</p>
      <a href="#/menu" class="btn btn-primary">Lihat Menu</a>
    `;
  }

  const items = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    return { ...item, product: p };
  });

  const total = items.reduce((s, i) => s + i.product.price * i.qty, 0);

  // kosongkan keranjang + render ulang
  cart = [];
  renderCart();
  drawer.classList.remove('active');

  // return tampilan checkout
  setTimeout(() => {
    const form = document.getElementById("orderForm");
    if (form) {
      form.addEventListener("submit", function(e){
        e.preventDefault();
        const nama = this.nama.value;
        const wa = this.wa.value;   // nomor WA pembeli
        const catatan = this.catatan.value;

        const nomorToko = "6281779145010"; // nomor WA toko (fix)
        const pesan = `Halo Sunnyshelz, saya ${nama}. Saya ingin pesan:\n` +
          `${items.map(it => it.product.name + " × " + it.qty).join(", ")}\n` +
          `Total: ${formatIDR(total)}\n` +
          `Nomor saya: ${wa}\n` +
          (catatan ? "Catatan: " + catatan : "");

        // ganti halaman jadi terima kasih + nota
        app.innerHTML = `
          <section class="thankyou" style="text-align:center;padding:20px">
            <h2 class="pink-title">Terima Kasih, ${nama}! 🎉</h2>

            <p>Pesananmu sudah kami terima.</p>

            <div class="card" style="max-width:500px;margin:20px auto;padding:16px;text-align:left">
              <h3 class="pink-title">Ringkasan Pesanan</h3>
              <p><strong>Nama:</strong> ${nama}</p>
              <p><strong>No. WhatsApp Kamu:</strong> ${wa}</p>
              <p><strong>Catatan:</strong> ${catatan || "-"}</p>
              <hr>
              ${items.map(it => `
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span>${it.product.name} × ${it.qty}</span>
                  <strong>${formatIDR(it.product.price * it.qty)}</strong>
                </div>
              `).join('')}
              <hr>
              <div style="display:flex;justify-content:space-between;font-weight:700">
                <span>Total</span>
                <span>${formatIDR(total)}</span>
              </div>
            </div>

            <div style="margin-top:20px;display:flex;gap:12px;justify-content:center">
              <a href="#/" class="btn btn-secondary">⬅️ Kembali ke Home</a>
              <a href="https://wa.me/${nomorToko}?text=${encodeURIComponent(pesan)}" 
                 target="_blank" class="btn btn-primary">💬 Hubungi via WhatsApp</a>
            </div>
          </section>
        `;
      });
    }
  });

  return `
    <section class="checkout">
      <div style="
        display:grid;
        grid-template-columns: 1fr 1fr;
        gap:24px;
        align-items:flex-start;
        margin-top:20px
      ">
        <!-- Kolom kiri: Form -->
        <div>
          <h2 class="pink-title">Form Pemesanan</h2>
          <p>Isi data di bawah ini untuk konfirmasi pesananmu 😊</p>
          <form id="orderForm" style="display:flex;flex-direction:column;gap:12px;margin-top:12px">
            <label>
              Nama Lengkap
              <input type="text" name="nama" required>
            </label>
            <label>
              Nomor WhatsApp
              <input type="tel" name="wa" placeholder="08xxxx" required>
            </label>
            <label>
              Catatan Pesanan
              <textarea name="catatan" rows="3" placeholder="Contoh: tambahan topping strawberry"></textarea>
            </label>
            <button type="submit" class="btn btn-primary">Kirim Pesanan</button>
          </form>
        </div>

        <!-- Kolom kanan: Nota -->
        <div>
          <h2 class="pink-title">Nota Pesanan</h2>
          <div class="card" style="padding:16px;margin-top:12px">
            <div style="margin-top:10px">
              ${items.map(it => `
                <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                  <span>${it.product.name} × ${it.qty}</span>
                  <strong>${formatIDR(it.product.price * it.qty)}</strong>
                </div>
              `).join('')}
              <hr style="margin:10px 0">
              <div style="display:flex;justify-content:space-between;font-weight:700">
                <span>Total</span>
                <span>${formatIDR(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

  }


// Router
function router(){
  const path = location.hash.slice(1)||'/';
  const view = routes[path];
  app.innerHTML = view ? view() : '<h1>Halaman tidak ditemukan</h1>';

  document.querySelectorAll('.navlinks a').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + path) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('hashchange',router)
router()

// Drawer
document.getElementById('openCart').onclick=()=>drawer.classList.add('active')
drawer.querySelector('.backdrop').onclick=()=>drawer.classList.remove('active')
document.getElementById('clearCart').onclick=()=>{cart=[];renderCart()}

// aktifkan video unmute ketika diklik
const video = document.getElementById('promoVideo');
if (video) {
  video.addEventListener('click', () => {
    video.muted = false;   // nyalakan suara
    video.play();          // pastikan tetap jalan
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("promoVideo");
  const muteBtn = document.getElementById("muteBtn");

  if (video && muteBtn) {
    muteBtn.addEventListener("click", () => {
      video.muted = !video.muted; // toggle mute/unmute
      muteBtn.textContent = video.muted ? "🔇" : "🔊"; // ganti ikon
    });
  }
});
