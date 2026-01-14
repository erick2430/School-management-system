export default function Login() {
  return `
    <div class="auth-container">
      <h2>Login</h2>

      <form id="loginForm">
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button type="submit">Login</button>
      </form>
    </div>
  `;
}
