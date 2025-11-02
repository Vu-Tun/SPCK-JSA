const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const showPasswordCheckbox = document.getElementById("show-password");
  const rememberMeCheckbox = document.getElementById("remember-me");
  const errorDiv = document.getElementById("error-message");

  showPasswordCheckbox.addEventListener("change", () => {
    passwordInput.type = showPasswordCheckbox.checked ? "text" : "password";
  });

  window.addEventListener("DOMContentLoaded", () => {
    const savedUsername = localStorage.getItem("rememberedUsername");
    const savedPassword = localStorage.getItem("rememberedPassword");

    if (savedUsername && savedPassword) {
      usernameInput.value = savedUsername;
      passwordInput.value = savedPassword;
      rememberMeCheckbox.checked = true;
    }
  });

  document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (!username || !password) {
      errorDiv.textContent = "Vui lòng nhập đầy đủ thông tin.";
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.username === username && u.password === password);

    if (user) {
      if (rememberMeCheckbox.checked) {
        localStorage.setItem("rememberedUsername", username);
        localStorage.setItem("rememberedPassword", password);
      } 
      else {
        localStorage.removeItem("rememberedUsername");
        localStorage.removeItem("rememberedPassword");
      }

      localStorage.setItem("loggedInUser", JSON.stringify(user));

      alert("Đăng nhập thành công!");
      window.location.href = "index.html";
    } else {
      errorDiv.textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
    }
  });  