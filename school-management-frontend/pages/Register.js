export default function Register() {
  console.debug('Rendering Register component');

  const html = `
    <div class="auth-container">
      <h2>Register</h2>

      <form id="registerForm">
        <input type="text" id="firstName" placeholder="First Name" required />
        <input type="text" id="lastName" placeholder="Last Name" required />
        <input type="email" id="email" placeholder="Email" required />
        <input type="password" id="password" placeholder="Password" required />

        <select id="role">
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="parent">Parent</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Register</button>
      </form>
    </div>
  `;

  // Wait for DOM to render, then attach submit handler
  setTimeout(() => {
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
      registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const firstName = document.getElementById("firstName").value;
        const lastName = document.getElementById("lastName").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;

        try {
          const res = await fetch("http://localhost:5000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name: firstName + " " + lastName,
              email,
              password,
              role,
            }),
          });

          const data = await res.json();

          if (res.ok) {
            localStorage.setItem("token", data.token);
            alert("Registration successful!");
            window.location.href = "/dashboard.html";
          } else {
            alert(data.message);
          }
        } catch (err) {
          console.error(err);
        }
      });
    }
  }, 0); // ensure DOM is rendered

  return html;
}
