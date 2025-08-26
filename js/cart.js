


// المنتجات المتاحة في الموقع
const products = [
    { id: 1, title: "Golden Starfish earring", price: 400, category: "Necklace", imageurl: "images/8.jpg"},
    { id: 2, title: "Beigh Heels", price: 450, category: "Heels", imageurl: "images/5.jpg"},
    { id: 3, title: "Tiger Sunglasses", price: 300, category: "Sunglasses", imageurl: "images/4.jpg"},
    { id: 4, title: "White Bag", price: 300, category: "Bages", imageurl: "images/3.jpg"},
    { id: 5, title: "Golden Bracelet", price: 500, category: "Bracelet", imageurl: "images/2.jpg"},
    { id: 6, title: "Classic Watch", price: 450, category: "Watches", imageurl: "images/6.jpg"},
    { id: 7, title: "Waist belt", price: 250, category: "Belts", imageurl: "images/7.jpg"},
    { id: 8, title: "Selver Rings", price: 2450, category: "Rings", imageurl: "images/9.jpg"},
    { id: 9, title: "Golden Bangle", price: 400, category: "Bangle", imageurl: "images/1.jpg"}
  ];
  
  // عرض السلة
  function renderCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const container = document.getElementById("cart-container");
    container.innerHTML = "";
  
    const grouped = cart.reduce((acc, id) => {
      acc[id] = (acc[id]  ||0) + 1;
      return acc;
  }, {});
  
    let total = 0;
  
    for (let id in grouped) {
      const product = products.find(p => p.id == id);
      const quantity = grouped[id];
      const itemTotal = product.price * quantity;
      total += itemTotal;
  
      const item = document.createElement("div");
      item.className = "cart-item";
      item.innerHTML = `
        <img src="${product.imageurl}" alt="${product.title}" width="100" />
        <div class="item-details">
          <h3>${product.title}</h3>
          <p>Category: ${product.category}</p>
          <p>Price: $${product.price}</p>
          <p>
            Quantity:
            <button onclick="decreaseQuantity(${product.id})">➖</button>
            ${quantity}
            <button onclick="increaseQuantity(${product.id})">➕</button>
          </p>
          <p>Total: $${itemTotal}</p>
          <button onclick="removeItem(${product.id})">🗑 Delete</button>
        </div>
        <hr />
      `;
      container.appendChild(item);
  }
  
    document.getElementById("total-price").textContent = total.toFixed(2);
  }
  
  // زيادة الكمية
  function increaseQuantity(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
  
  // تقليل الكمية
  function decreaseQuantity(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const index = cart.indexOf(id);
    if (index!== -1) {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
  }
  }
  
  // حذف المنتج بالكامل
  function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(itemId => itemId!== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  }
  
  // تأكيد الطلب
  function confirmOrder() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
      alert("The basket is empty");
      return;
  }
    window.location.href = "confirm.html";
  }
  
  // تحميل السلة عند فتح الصفحة
  document.addEventListener("DOMContentLoaded", renderCart);
  function renderFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const container = document.getElementById("favorite-grid");
    container.innerHTML = "";
  
    favorites.forEach(id => {
      const product = products.find(p => p.id == id);
      if (!product) return;
  
      const item = document.createElement("div");
      item.className = "favorite-item";
      item.innerHTML = `
        <img src="${product.imageurl}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>Category: ${product.category}</p>
        <button onclick="removeFavorite(${product.id})">❤️</button>
      `;
      container.appendChild(item);
  });
  }
  function removeFavorite(id) {
  let favs = JSON.parse(localStorage.getItem("favorites")) || [];
  favs = favs.filter(itemId => itemId!== id);
  localStorage.setItem("favorites", JSON.stringify(favs));
  renderFavorites();
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  renderFavorites();
});