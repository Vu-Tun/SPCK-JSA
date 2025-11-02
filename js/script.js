let newsList = JSON.parse(localStorage.getItem("newsList")) || [];

// Load danh sách bài viết lên trang chủ
function loadNews() {
    const container = document.getElementById("news-list");
    if (!container) return;

    container.innerHTML = "";

    if (newsList.length === 0) {
        container.innerHTML = "<p>Chưa có bài viết nào.</p>";
        return;
    }

    newsList.forEach(news => {
        const col = document.createElement("div");
        col.className = "col-md-4 mb-4";

        col.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title">${news.title}</h5>
                    <p class="card-text">${news.summary}</p>
                    <p><strong>Tác giả:</strong> ${news.author}</p>
                    <a href="detail.html?id=${news.id}" class="btn btn-primary btn-sm">Xem chi tiết</a>
                    <button class="btn btn-warning btn-sm ms-2" onclick="editNews(${news.id})">Chỉnh sửa</button>
                    <button class="btn btn-danger btn-sm ms-2" onclick="deleteNews(${news.id})">Xóa</button>
                </div>
            </div>
        `;

        container.appendChild(col);
    });
}

// Đăng bài viết mới
document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById("newsForm");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const title = document.getElementById("title").value.trim();
            const summary = document.getElementById("summary").value.trim();
            const author = document.getElementById("author").value.trim();
            const content = document.getElementById("content").value.trim();

            if (!title || !summary || !author || !content) {
                alert("Vui lòng điền đầy đủ thông tin!");
                return;
            }

            const newNews = {
                id: Date.now(),
                title,
                summary,
                author,
                content,
                date: new Date().toLocaleDateString('vi-VN')
            };

            newsList.push(newNews);
            localStorage.setItem("newsList", JSON.stringify(newsList));

            alert("Đăng bài thành công!");
            window.location.href = "index.html";
        });
    }

    // Gọi hàm loadNews nếu có container
    if (document.getElementById("news-list")) {
        loadNews();
    }

    // Gọi load chi tiết nếu có bài chi tiết
    if (document.getElementById("news-detail")) {
        loadNewsDetail();
    }
});

// Xóa bài viết
function deleteNews(id) {
    if (confirm("Bạn có chắc chắn muốn xóa bài viết này?")) {
        const index = newsList.findIndex(news => news.id === id);
        if (index !== -1) {
            newsList.splice(index, 1);
            localStorage.setItem("newsList", JSON.stringify(newsList));
            loadNews();
        }
    }
}

// Chỉnh sửa bài viết
function editNews(id) {
    const news = newsList.find(news => news.id === id);
    if (news) {
        const newTitle = prompt("Nhập tiêu đề mới:", news.title);
        const newSummary = prompt("Nhập tóm tắt mới:", news.summary);
        if (newTitle && newSummary) {
            news.title = newTitle;
            news.summary = newSummary;
            localStorage.setItem("newsList", JSON.stringify(newsList));
            loadNews();
        }
    }
}

// Hiển thị bài viết chi tiết
function loadNewsDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));
    const detailDiv = document.getElementById("news-detail");

    const newsList = JSON.parse(localStorage.getItem("newsList")) || [];  // 🔥 Load lại dữ liệu từ localStorage
    const news = newsList.find(item => item.id === id);

    if (!news || !detailDiv) {
        detailDiv.innerHTML = `
            <p style="color: red;">Không tìm thấy bài viết.</p>
            <a href="index.html" class="btn btn-secondary mt-3">← Quay lại Trang chủ</a>
        `;
        return;
    }

    detailDiv.innerHTML = `
        <h2>${news.title}</h2>
        <p><strong>Tác giả:</strong> ${news.author}</p>
        <p><strong>Ngày đăng:</strong> ${news.date || "Không rõ"}</p>
        <p>${news.content}</p>
        <a href="index.html" class="btn btn-secondary mt-3">← Quay lại Trang chủ</a>
    `;
}
function displayNewsDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const newsList = JSON.parse(localStorage.getItem("newsList")) || [];

    const news = newsList[id];
    const container = document.getElementById("news-detail-content");

    if (news) {
        document.title = news.title;
        container.innerHTML = `
            <h2>${news.title}</h2>
            <p class="text-muted">${news.date}</p>
            <p>${news.content}</p>
        `;
    } else {
        container.innerHTML = `<p class="text-danger">Không tìm thấy bài viết.</p>`;
    }
}