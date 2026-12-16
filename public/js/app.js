const API = '/api';

function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  renderNavbar();
}

function addToCart(product) {
  const cart = getCart();
  const found = cart.find((i) => i._id === product._id);
  if (found) {
    found.quantity += 1;
  } else {
    cart.push({
      _id: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });
  }
  saveCart(cart);
  alert(product.name + ' added to cart');
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    return null;
  }
}

function getToken() {
  return localStorage.getItem('token');
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

function renderNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const count = getCart().reduce((sum, i) => sum + i.quantity, 0);
  const user = getUser();

  const userLinks = user
    ? `<a href="orders.html">My Orders</a>
       <span>Hi, ${user.name}</span>
       <button onclick="logout()">Logout</button>`
    : `<a href="login.html">Login / Register</a>`;

  nav.innerHTML = `
    <a class="logo" href="index.html">🛒 My Store</a>
    <div class="links">
      <a href="index.html">Home</a>
      <a href="cart.html">Cart (${count})</a>
      ${userLinks}
    </div>`;
}

document.addEventListener('DOMContentLoaded', renderNavbar);