const products = [
  { id: 1, name: "Apel Merah", price: 15000, image: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_Apple.jpg" },
  { id: 2, name: "Jeruk", price: 12000, image: "https://upload.wikimedia.org/wikipedia/commons/c/c4/Orange-Fruit-Pieces.jpg" },
  { id: 3, name: "Pisang", price: 10000, image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Banana-Single.jpg" },
  { id: 6, name: "Mangga", price: 18000, image: "https://upload.wikimedia.org/wikipedia/commons/9/90/Hapus_Mango.jpg" },
  { id: 7, name: "Nanas", price: 17000, image: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Pineapple_and_cross_section.jpg" },

  
  { id: 8, name: "Strawberry", price: 22000, image: "https://upload.wikimedia.org/wikipedia/commons/2/29/PerfectStrawberry.jpg" },
  { id: 9, name: "Kiwi", price: 23000, image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Kiwi_aka.jpg" }
];

let cart = [];

const productList = document.getElementById("product-list");


products.forEach(p => {
  const card = document.createElement("div");
  card.className = "col-md-3 mb-4";
  card.innerHTML = `
    <div class="card text-center shadow-sm">
      <img src="${p.image}" class="card-img-top" alt="${p.name}" height="180" style="object-fit: cover;">
      <div class="card-body">
        <h5 class="card-title">${p.name}</h5>
        <p class="card-text text-success fw-bold">Rp ${p.price.toLocaleString()}</p>
        <input type="number" id="qty-${p.id}" value="1" min="1" class="form-control mb-2 text-center">
        <button class="btn btn-warning w-100" onclick="addToCart(${p.id})">
          <i class="bi bi-cart-plus"></i> Tambah ke Keranjang
        </button>
      </div>
    </div>
  `;
  productList.appendChild(card);
});


function addToCart(id) {
  const qty = parseInt(document.getElementById(`qty-${id}`).value);
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) item.qty += qty;
  else cart.push({ ...product, qty });
  updateCart();
}


function updateCart() {
  document.getElementById("cart-count").textContent =
    cart.reduce((sum, i) => sum + i.qty, 0);
}


function showCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(i => {
    const sub = i.price * i.qty;
    total += sub;
    cartItems.innerHTML += `
      <tr>
        <td>${i.name}</td>
        <td>${i.qty}</td>
        <td>Rp ${i.price.toLocaleString()}</td>
        <td>Rp ${sub.toLocaleString()}</td>
      </tr>
    `;
  });
  document.getElementById("total").textContent = "Rp " + total.toLocaleString();
  new bootstrap.Modal(document.getElementById("cartModal")).show();
}


function checkout() {
  alert("Terima kasih telah berbelanja di Toko Buah Afifah 🍉!");
  cart = [];
  updateCart();
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("total").textContent = "Rp 0";
}
