function register(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    const user = { name, email, password};
    localStorage.setItem("user", JSON.stringify(user));
    alert("Created account Successful");
    window.location.href = "login.html";
  }
  
  function login(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
  
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === password) {
      alert("Logged in successfully");
      window.location.href = "index.html";
  } else {
      alert("Invalid data");
  }
  }

  function updateAuthLinks() {
    const authLinks = document.getElementById("auth-links");
    const user = JSON.parse(localStorage.getItem("user"));
  
    if (user) {
      authLinks.innerHTML = `
        <span>Hi, ${ user.name   }</span>
        <button onclick="logout()">Logout</button>
      `;
  } else {
      authLinks.innerHTML = `
        <a href="login.html">Login</a>
        <a href="register.html">Create an account</a>
      `;
  }
  }
  
  function logout() {
    localStorage.removeItem("user");
    alert("Logout Successful");
    window.location.href = "index.html";
  }
  
  updateAuthLinks();


  function updateAuthLinks() {
  const authLinks = document.getElementById("auth-links");
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    authLinks.innerHTML = `
      <span>Hi, ${user.name}</span>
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