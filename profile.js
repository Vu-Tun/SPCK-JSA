// Lấy user hiện tại và danh sách users
    function getUsers(){return JSON.parse(localStorage.getItem("users"))||[]}
    function setUsers(arr){localStorage.setItem("users",JSON.stringify(arr))}

    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const usernameInput=document.getElementById("username");
    const emailInput=document.getElementById("email");

    function populateForm(){
      if(!loggedInUser){alert("Bạn chưa đăng nhập!");window.location.href="login.html";return;}
      usernameInput.value=loggedInUser.username;
      emailInput.value=loggedInUser.email||"";
    }

    // Gọi khi trang load
    populateForm();

    // Lắng nghe thay đổi localStorage từ tab khác
    window.addEventListener("storage",(e)=>{
      if(e.key==="loggedInUser"){loggedInUser=JSON.parse(e.newValue);populateForm();}
    });

    // Nút Cập nhật mới nhất
    function refreshProfile(){
      loggedInUser=JSON.parse(localStorage.getItem("loggedInUser"));
      populateForm();
      alert("Đã tải thông tin mới nhất!");
    }

    // Lưu thông tin
    document.getElementById("profileForm").addEventListener("submit",function(e){
      e.preventDefault();
      const newUsername=usernameInput.value.trim();
      const newEmail=emailInput.value.trim();
      const currentPassword=document.getElementById("currentPassword").value;
      const newPassword=document.getElementById("newPassword").value;
      const confirmPassword=document.getElementById("confirmPassword").value;

      let users=getUsers();
      const idx=users.findIndex(u=>u.username===loggedInUser.username&&u.password===loggedInUser.password);
      if(idx===-1){alert("Không tìm thấy người dùng.");return;}

      users[idx].username=newUsername;
      users[idx].email=newEmail;

      if(currentPassword||newPassword||confirmPassword){
        if(!currentPassword||!newPassword||!confirmPassword){alert("Điền đủ các trường đổi mật khẩu.");return;}
        if(currentPassword!==users[idx].password){alert("Mật khẩu hiện tại không đúng.");return;}
        if(newPassword!==confirmPassword){alert("Xác nhận mật khẩu không khớp.");return;}
        users[idx].password=newPassword;
      }

      setUsers(users);
      loggedInUser={...users[idx]};
      localStorage.setItem("loggedInUser",JSON.stringify(loggedInUser));
      if(localStorage.getItem("rememberedUsername")){
        localStorage.setItem("rememberedUsername",loggedInUser.username);
      }
      alert("Lưu thông tin thành công!");
      populateForm();
      document.getElementById("currentPassword").value="";
      document.getElementById("newPassword").value="";
      document.getElementById("confirmPassword").value="";
    });