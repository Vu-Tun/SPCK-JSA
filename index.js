function loadNews() {
  const newsList = JSON.parse(localStorage.getItem("newsList")) || [];
  const container = document.getElementById("news-list");

  // if (newsList.length === 0) {
  //   container.innerHTML = "<p>Chưa có tin tức nào.</p>";
  //   return;
  // }

  newsList.forEach((news, index) => {
    const card = document.createElement("div");
    card.className = "col-md-4 ";
    card.innerHTML = `
                  <div class="card h-100">
                      <div class="card-body">
                          <h5 class="card-title">${news.title}</h5>
                          <p class="card-text text-muted">${news.date}</p>
                          <a href="news-detail.html?id=${index}" class="btn btn-primary">Xem chi tiết</a>
                      </div>
                  </div>
              `;
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadNews);
// ✅ Hàm tìm kiếm tin tức
function searchNews(keyword) {
  const container = document.getElementById("news-list");
  let newsList = JSON.parse(localStorage.getItem("newsList")) || [];

  // Lọc theo từ khóa nếu có
  if (keyword.trim() !== "") {
    const lowerKeyword = keyword.toLowerCase();
    newsList = newsList.filter(
      (news) =>
        news.title.toLowerCase().includes(lowerKeyword) ||
        news.content.toLowerCase().includes(lowerKeyword)
    );
  }

  container.innerHTML = ""; // Xóa tin cũ

  if (newsList.length === 0) {
    container.innerHTML = `<p>Không tìm thấy tin tức phù hợp.</p>`;
    return;
  }

  // Hiển thị tin đã lọc
  newsList.forEach((news, index) => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${news.title}</h5>
          <p class="card-text">${news.summary || news.content.slice(0, 100)}...</p>
          <a href="news-detail.html?id=${index}" class="btn btn-primary btn-sm">Xem chi tiết</a>
        </div>
        <div class="card-footer text-muted">${news.date || ""}</div>
      </div>
    `;

    container.appendChild(col);
  });
}

// // ✅ Gắn sự kiện cho ô tìm kiếm (khi người dùng gõ)
// document.getElementById("searchInput").addEventListener("input", function () {
//   const keyword = this.value;
//   searchNews(keyword);
// });

// ✅ Gọi lại loadNews khi trang vừa mở (để hiển thị tất cả tin)
document.addEventListener("DOMContentLoaded", () => {
  loadNews();
});


document.addEventListener("DOMContentLoaded", () => {
  loadNews();
});
document.getElementById("output").innerHTML = 
fetch(
  "https://gnews.io/api/v4/search?q=BBC&lang=en&max=5&apikey=e42f711c661415e7927ba3376075c624"
)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);

    // Xử lý dữ liệu ở đây
  })
  .catch((error) => {
    console.error("Lỗi khi lấy dữ liệu:", error);
  });
// fetch("https://serpapi.com/searches/0657603b69d762be/68dfd9ef3d06ea6d21b91e3e.json", {
//     method: "POST",
//     body: JSON.stringify({
//         title: "Tiêu đề tin tức",
//         content: "Nội dung tin tức",
//         date: "3/10/2025",
//         userId: 1
//     }),
//         headers: {
//             "Content-Type": "application/json; charset=UTF-8"
//         }
//     })
//     .then((response) => response.json())
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((error) => {
//         console.error("Lỗi khi gửi dữ liệu:", error);
//     });
//     document.getElementById('LoadData').addEventListener('click', function() {
//         fetch("https://serpapi.com/searches/0657603b69d762be/68dfd9ef3d06ea6d21b91e3e.json")
//         .then(response => response.json())
//         .then(data => {let userList = document.getElementById('userList');
//             userList.innerHTML = '';// Xóa dữ liệu cũ
//             data.forEach(user => {
//                 let li = document.createElement('li');
//                 li.textContent = user.name; // Giả sử dữ liệu có thuộc tính 'name'
//                 userList.appendChild(li);
//             });
//         })
//         .catch(error => console.error('Lỗi khi lấy dữ liệu:', error));
//     });
