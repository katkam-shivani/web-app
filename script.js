// Product Data
const products = [
  { id: 1, name: "Wireless Headphones", price: 1999, img: "https://www.leafstudios.in/cdn/shop/files/1_a43c5e0b-3a47-497d-acec-b4764259b10e_1024x1024.png?v=1750486829" },
  { id: 2, name: "Smart Watch", price: 2999, img: "https://images-cdn.ubuy.co.in/653dca4638b3b6351c03b03e-smart-watch-for-android-and-iphone.jpg" },
  { id: 3, name: "Gaming Mouse", price: 1299, img: "https://m.media-amazon.com/images/I/61qN9d08hgL._UF1000,1000_QL80_.jpg" },
  { id: 4, name: "Bluetooth Speaker", price: 1599, img: "https://m.media-amazon.com/images/I/41o5Ypw49vL._SR290,290_.jpg" },
  { id: 5, name: "Laptop Stand", price: 899, img: "https://smiledrive.in/cdn/shop/products/5_16d3fecc-d496-47f8-97ca-d4ffa2fb64ac.jpg" },
  { id: 6, name: "Mechanical Keyboard", price: 2299, img: "https://m.media-amazon.com/images/I/61P7MvyRbUL.jpg" },
  { id: 7, name: "USB Hub", price: 699, img: "https://m.media-amazon.com/images/I/618Cnb3N0qL.jpg" },
];

// DOM Elements
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const cartCount = document.getElementById("cart-count");

// Cart Array
let cart = [];

// Render Products
function renderProducts(list) {
  if (list.length === 0) {
    productList.innerHTML = `<p style="text-align:center; color:#555;">No products found 😢</p>`;
    return;
  }

  productList.innerHTML = list.map(product => `
    <div class="product-card">
      <img src="${product.img}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="price">₹${product.price}</p>
        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

// Initial render
renderProducts(products);

// Add to Cart
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  cartCount.textContent = cart.length;
  alert(`${item.name} added to cart!`);
}

// Search / Filter Functionality
searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
});
