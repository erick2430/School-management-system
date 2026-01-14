import { setToken } from "../utils/helpers.js"; // optional helper to store token

export default function Login() {
  // Return the HTML
  const html = `
    <div class="auth-container">
      <h2>Login</h2>

      <form id="loginForm">
        <input type="email" id="email" placeholder="Email" required />
        <input type="password" id="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  `;

  // Wait for DOM to render, then attach event listener
  setTimeout(() => {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
          const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
          });

          const data = await res.json();

          if (res.ok) {
            // Store token in localStorage
            localStorage.setItem("token", data.token);

            alert("Login successful!");
            window.location.href = "/dashboard.html"; // redirect to dashboard
          } else {
            alert(data.message);
          }
        } catch (err) {
          console.error(err);
        }
      });
    }
  }, 0); // ensures DOM is ready

  return html;
}
