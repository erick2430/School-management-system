// app.js
import Login from './pages/Login.js';
import Register from './pages/Register.js';

// Main container
const app = document.getElementById('app');

// Optional header
const header = document.createElement('div');
header.id = 'header';
header.innerHTML = `<h1 style="text-align:center; margin: 20px 0;">School Management System</h1>`;
document.body.prepend(header);

// Temporary navigation buttons
const nav = document.createElement('div');
nav.style.textAlign = 'center';
nav.style.marginBottom = '20px';
nav.innerHTML = `
  <button id="goLogin" style="margin-right: 10px; padding: 0.5rem 1rem;">Login</button>
  <button id="goRegister" style="padding: 0.5rem 1rem;">Register</button>
`;
document.body.insertBefore(nav, app);

// Simple page loader (without router)
function loadPage(page) {
  if (page === 'register') app.innerHTML = Register();
  else app.innerHTML = Login();
}

// Render default page: Login
loadPage('login');

// Attach click events for navigation
document.getElementById('goLogin').addEventListener('click', () => loadPage('login'));
document.getElementById('goRegister').addEventListener('click', () => loadPage('register'));
