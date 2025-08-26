const products = [
    {
        id:1,
        title:"Golden Starfish earring",
        p:"Price: $400",
        category: "Category: Necklace",
        imageurl: "images/8.jpg"
    },
    {
        id:2,
        title:"Beigh Heels",
        p:"Price: $450",
        category: "Category: Heels",
        imageurl: "images/5.jpg"
    },
    {
        id:3,
        title:"Tiger Sunglasses",
        p:"Price: $300",
        category: "Category: Sunglasses",
        imageurl: "images/4.jpg"
    },
    {
        id:4,
        title:"White Bag",
        p:"Price: $300",
        category: "Category: Bages",
        imageurl: "images/3.jpg"
    },
    {
        id:5,
        title:"Golden Bracelet",
        p:"Price: $500",
        category: "Category: Bracelet",
        imageurl: "images/2.jpg"
    },
    {
        id:6,
        title:"Classic Watch",
        p:"Price: $450",
        category: "Category: Watches",
        imageurl: "images/6.jpg"
    },
    {
        id:7,
        title:"Waist belt",
        p:"Price: $250",
        category: "Category: Belts",
        imageurl: "images/7.jpg"
    },
    {
        id:8,
        title:"Selver rings",
        p:"Price: $2450",
        category: "Category: rings",
        imageurl: "images/9.jpg"
    },
    {
        id:9,
        title:"Golden Bangle",
        p:"Price: $400",
        category: "Category: Bangle",
        imageurl: "images/1.jpg"
    },
  ];
  
  const productList = document.getElementById("product-list");
  
  function renderProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
      const card = document.createElement("div");
      card.className = "product_item card";
      card.setAttribute("data-name", product.title.toLowerCase());
      card.setAttribute("data-category", product.category.replace("Category: ", "").toLowerCase());
  
      card.innerHTML = `
        <img src="${product.imageurl}" alt="${product.title}" />
        <h3>${product.title}</h3>
        <p>${product.p}</p>
        <p>${product.category}</p>
        <button onclick="addToCart(${product.id})">🛒 Add To Cart</button>
        <button onclick="addToFavorite(${product.id})">❤️</button>
      `;
      productList.appendChild(card);
   });
  }
  
  function isLoggedIn() {
    return localStorage.getItem("user");
  }
  
  function addToCart(id) {
    if (!isLoggedIn()) {
      alert("Please login first");
      window.location.href = "register.html";
      return;
  }
  
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
  }
  
  function addToFavorite(id) {
    if (!isLoggedIn()) {
      alert("Please login first");
      window.location.href = "register.html";
      return;
  }
  
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    favs.push(id);
    localStorage.setItem("favorites", JSON.stringify(favs));
  }
  
  function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-count").textContent = cart.length;
  }
  
  renderProducts();
  updateCartCount();

  function updateAuthLinks() {
  const authLinks = document.getElementById("auth-links");
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    authLinks.innerHTML = `
      <span>Hi, ${ user.name   }</span>
      <button onclick="logout()"> Logout </button>
    `;
} else {
    authLinks.innerHTML = `
      <a href="login.html">Login </a>
      <a href="register.html"> Create an account</a>
    `;
}
}

function logout() {
  localStorage.removeItem("user");
  alert("Logout Successful");
  window.location.href = "index.html";
}

updateAuthLinks();



function performSearch() {
  const type = document.getElementById("searchType").value;
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const products = document.querySelectorAll(".product_item");
  products.forEach(product => {
    const name = product.getAttribute("data-name").toLowerCase();
    const category =product.getAttribute("data-category").toLowerCase();

   
    let match = false;
    if (type === "product" && name.includes(query)) {
      match = true;
} else if (type === "category" && category.includes(query)) {
      match = true;
}

    product.style.display = match? "block": "none";
});
}