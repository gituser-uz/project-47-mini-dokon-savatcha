const products = [
  { id: 1, name: "AirPods Pro", price: 199, img: "https://picsum.photos/300?1" },
  { id: 2, name: "iPhone 15", price: 999, img: "https://picsum.photos/300?2" },
  { id: 3, name: "MacBook Air", price: 1299, img: "https://picsum.photos/300?3" },
  { id: 4, name: "Apple Watch", price: 399, img: "https://picsum.photos/300?4" },
  { id: 5, name: "Samsung S24", price: 899, img: "https://picsum.photos/300?5" },
];

const productList = document.getElementById("productList");
const cartPanel = document.getElementById("cartPanel");
const cartToggle = document.getElementById("cartToggle");
const cartItemsEl = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const cartCountEl = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCart");
const searchInput = document.getElementById("searchInput");

let cart = JSON.parse(localStorage.getItem("mini-cart")) || [];

// mahsulotlarni chiqarish
function renderProducts(list) {
  productList.innerHTML = "";
  list.forEach((p) => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <img src="${p.img}">
      <h3>${p.name}</h3>
      <p class="price">$${p.price}</p>
      <button onclick="addToCart(${p.id})">Savatchaga</button>
    `;
    productList.appendChild(div);
  });
}

// savatchaga qo‘shish
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  saveCart();
  updateCartUI();
}

// savatchani yangilash
function updateCartUI() {
  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button onclick="removeItem(${index})">❌</button>
    `;
    cartItemsEl.appendChild(li);
  });

  totalPriceEl.textContent = total;
  cartCountEl.textContent = cart.length;
}

// o‘chirish
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

// localStorage
function saveCart() {
  localStorage.setItem("mini-cart", JSON.stringify(cart));
}

// savatchani ochish
cartToggle.onclick = () => {
  cartPanel.classList.toggle("active");
};

// tozalash
clearCartBtn.onclick = () => {
  cart = [];
  saveCart();
  updateCartUI();
};

// qidirish
searchInput.oninput = (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(value)
  );
  renderProducts(filtered);
};

renderProducts(products);
updateCartUI();
