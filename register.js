document.getElementById('register-form').addEventListener('submit', function(e) {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const errorDiv = document.getElementById('error');

      if (username.length < 6 || username.length > 18) {
        errorDiv.textContent = "Tên đăng nhập phải từ 6 đến 18 ký tự.";
        return;
      }

      if (password.length < 6 || password.length > 18) {
        errorDiv.textContent = "Mật khẩu phải từ 6 đến 18 ký tự.";
        return;
      }

      let users = JSON.parse(localStorage.getItem("users")) || [];

      // Kiểm tra trùng tên đăng nhập
      if (users.some(u => u.username === username)) {
        errorDiv.textContent = "Tên đăng nhập đã tồn tại.";
        return;
      }

      users.push({ username, password });
      localStorage.setItem("users", JSON.stringify(users));

      alert("Đăng ký thành công!");
      window.location.href = "login.html";
    });