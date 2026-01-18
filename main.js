let searchForm = document.querySelector('.search-form');
let navbar = document.querySelector('.navbar');
let searchBox = document.querySelector('#search-box');

// 1. Xử lý hiện/ẩn thanh tìm kiếm
document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    navbar.classList.remove('active');
    searchBox.focus(); // Tự động đưa con trỏ vào ô nhập
}

// 2. Xử lý menu trên điện thoại
let menuBtn = document.querySelector('#menu-btn');
menuBtn.onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
}

window.onscroll = () => {
    searchForm.classList.remove('active');
    navbar.classList.remove('active');
}

// --- 3. CHỨC NĂNG TÌM KIẾM THỰC ĐƠN ---
function performSearch() {
    let filter = searchBox.value.toLowerCase().trim();
    let menuBoxes = document.querySelectorAll('.menu .box, .products .box'); // Tìm trong cả thực đơn và sản phẩm
    let found = false;

    if (filter === "") {
        alert("Vui lòng nhập tên món cần tìm!");
        return;
    }

    menuBoxes.forEach(box => {
        let name = box.querySelector('h3').innerText.toLowerCase();
        
        if (name.includes(filter)) {
            // Cuộn màn hình đến món ăn đó
            box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hiệu ứng làm nổi bật món ăn được tìm thấy
            box.style.border = "2px solid #d3ad7f";
            box.style.transform = "scale(1.05)";
            
            // Xóa hiệu ứng sau 3 giây
            setTimeout(() => {
                box.style.border = "var(--border)";
                box.style.transform = "scale(1)";
            }, 3000);
            
            found = true;
            searchForm.classList.remove('active'); // Đóng thanh tìm kiếm sau khi tìm thấy
        }
    });

    if (!found) {
        alert("Không tìm thấy món: " + filter);
    }
}

// Bắt sự kiện nhấn phím Enter trong ô tìm kiếm
searchBox.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Bắt sự kiện nhấn vào icon kính lúp trong thanh tìm kiếm
document.querySelector('.search-form label').onclick = () => {
    performSearch();
}

// --- 4. XỬ LÝ THÔNG BÁO GIỎ HÀNG ---
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.onclick = (e) => {
        let productName = button.getAttribute('data-name');
        alert('Bạn đã thêm "' + productName + '" vào giỏ hàng!');
        localStorage.setItem('lastAddedItem', productName);
        showNotice(productName);
    }
});

function showNotice(name) {
    let oldNotice = document.querySelector('.cart-notice');
    if (oldNotice) oldNotice.remove();

    let notice = document.createElement('div');
    notice.className = 'cart-notice';
    notice.style.cssText = `
        background: #d3ad7f;
        color: #fff;
        padding: 1.5rem 3rem;
        text-align: center;
        font-size: 1.8rem;
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        z-index: 10000;
        border-radius: .5rem;
        box-shadow: 0 .5rem 1rem rgba(0,0,0,.3);
    `;
    notice.innerHTML = `<i class="fas fa-check"></i> Đã thêm: ${name}`;
    document.body.appendChild(notice);

    setTimeout(() => {
        if (notice) notice.remove();
    }, 3000);
}

window.onload = () => {
    let lastItem = localStorage.getItem('lastAddedItem');
    if (lastItem && window.location.pathname.includes('sanpham.html')) {
        showNotice(lastItem);
        localStorage.removeItem('lastAddedItem');
    }
}