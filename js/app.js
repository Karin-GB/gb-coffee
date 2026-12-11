// 1. Dữ liệu 12 sản phẩm thuộc 4 danh mục: Cà phê, Trà, Đá xay, Bánh ngọt
const PRODUCTS = [
    // Cà phê (3 món)
    {
        id: 1,
        name: "Cà Phê Đen đá",
        category: "Cà phê",
        price: 29000,
        featured: true,
        img: "https://thecoffeeholic.vn/storage/photos/2/H2M/cf/15.png",
        desc: "Cà phê phin truyền thống đậm đà hòa quyện cùng đá viên mát lạnh.",
        detail: "Hạt Robusta Buôn Ma Thuột rang mộc 100%, pha phin chậm giữ trọn hương thơm nồng nàn."
    },
    {
        id: 2,
        name: "Cà Phê Sữa Đá",
        category: "Cà phê",
        price: 32000,
        featured: false,
        img: "https://product.hstatic.net/200000745755/product/4_ccceb5085680488b824d1e1308b49921_master.jpg",
        desc: "Cà phê phin truyền thống đậm đà hòa quyện cùng sữa đặc ngọt béo và đá viên mát lạnh.",
        detail: "Lựa chọn lý tưởng cho người thích vị béo ngậy của sữa và chút hương cà phê nhẹ nhàng."
    },
    {
        id: 3,
        name: "Cappuchino",
        category: "Cà phê",
        price: 49000,
        featured: true,
        img: "https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipe%20Ramp%20Up%2F2022-07-Cappuccino%2FCappuccino",
        desc: "Thức uống cà phê nổi tiếng có nguồn gốc từ Ý, kết hợp hài hòa giữa espresso, sữa nóng và lớp bọt sữa mịn",
        detail: "Gồm cà phê espresso, sữa nóng và bọt sữa. Nhiều nơi rắc nhẹ bột ca cao, sô cô la hoặc bột quế lên trên."
    },

    // Trà (3 món)
    {
        id: 4,
        name: "Trà Đào Cam Sả",
        category: "Trà",
        price: 42000,
        featured: true,
        img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80",
        desc: "Trà đen ủ lạnh thanh mát kết hợp miếng đào giòn ngọt, cam vàng và hương sả.",
        detail: "Thức uống giải nhiệt bán chạy nhất tại GB Coffee với miếng đào ngâm giòn rụm."
    },
    {
        id: 5,
        name: "Trà Ô Long Vải Nhài",
        category: "Trà",
        price: 45000,
        featured: false,
        img: "https://eggyolk.vn/wp-content/uploads/2025/06/Cach-lam-tra-vai-nha-dam-ngot-mat-thanh-nhiet.jpg",
        desc: "Trà Ô Long hương hoa nhài dịu nhẹ hòa cùng quả vải thiều tươi mọng nước.",
        detail: "Trà Ô Long Bảo Lộc ủ đúng nhiệt độ 85°C giữ vị chát nhẹ, hậu ngọt sâu."
    },
    {
        id: 6,
        name: "Trà Chanh Mật Ong Bạc Hà",
        category: "Trà",
        price: 32000,
        featured: false,
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80",
        desc: "Vị chua thanh từ chanh tươi, ngọt dịu mật ong rừng và lá bạc hà tươi.",
        detail: "Giàu Vitamin C giúp tăng cường đề kháng và sảng khoái tức thì."
    },

    // Đá xay (3 món)
    {
        id: 7,
        name: "Matcha Đá Xay",
        category: "Đá xay",
        price: 55000,
        featured: true,
        img: "https://ilota.vn/wp-content/uploads/2025/12/Link-des-bang-2025-12-24T094126.571-e1766544066530-448x800.png",
        desc: "Bột trà xanh Uji Nhật Bản xay mịn cùng sữa tươi và lớp kem whipping béo ngậy.",
        detail: "Hương vị trà xanh chuẩn Nhật thơm mát, không gắt, phủ lớp kem tươi mịn màng."
    },
    {
        id: 8,
        name: "Cookie Đá Xay",
        category: "Đá xay",
        price: 52000,
        featured: false,
        img: "https://classiccoffee.com.vn/upload/pO5v1o2PI8kBPixUYYjdvy6oyOWkTjUi70O.jpg",
        desc: "Sô-cô-la đen nguyên chất xay cùng bánh quy Oreo giòn tan và kem tươi.",
        detail: "Đậm vị cacao nguyên chất kết hợp vụn bánh cookie giòn rụm tạo cảm giác thú vị."
    },
    {
        id: 9,
        name: "Cà Phê Đá Xay",
        category: "Đá xay",
        price: 48000,
        featured: false,
        img: "https://simexcodl.com.vn/wp-content/uploads/2024/01/cach-lam-ca-phe-da-xay-2.jpg",
        desc: "Cốt dừa Bến Tre xay tuyết mịn hòa quyện cùng cà phê phin đậm đà.",
        detail: "Sự kết hợp đặc sản giữa vị béo thơm của nước cốt dừa và vị đắng nhẹ của cà phê."
    },

    // Bánh ngọt (3 món)
    {
        id: 10,
        name: "Bánh Tiramisu Cà Phê",
        category: "Bánh ngọt",
        price: 39000,
        featured: false,
        img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80",
        desc: "Bánh lạnh Ý mềm mịn thấm đẫm hương cà phê Espresso và phô mai Mascarpone.",
        detail: "Lớp bánh ladyfinger mềm ẩm phủ bột cacao nguyên chất, tan ngay đầu lưỡi."
    },
    {
        id: 11,
        name: "Bánh Croissant",
        category: "Bánh ngọt",
        price: 30000,
        featured: false,
        img: "https://sgeviet.vn/wp-content/uploads/2025/07/cach-lam-banh-croissant2-800x800.jpg",
        desc: "Bánh sừng bò ngàn lớp giòn rụm bên ngoài, thơm ngậy bơ lạt bên trong.",
        detail: "Nướng mới mỗi sáng tại lò GB Bakery, tuyệt hảo khi dùng kèm Cà phê sữa hoặc Latte."
    },
    {
        id: 12,
        name: "Bánh Mousse Chanh Dây",
        category: "Bánh ngọt",
        price: 42000,
        featured: false,
        img: "https://file.hstatic.net/200000721249/file/b_nh_mousse_chanh_d_y_ee6dccf925604d3fbe3282e48a5ae4db.jpg",
        desc: "Lớp kem mousse mềm mát phủ sốt chanh dây tươi chua ngọt hài hòa.",
        detail: "Vị chua thanh của chanh dây giúp cân bằng vị giác khi thưởng thức cùng các loại trà."
    }
];


// Định dạng tiền VNĐ
function formatMoney(num) {
    return num.toLocaleString('vi-VN') + 'đ';
}

// Quản lý Giỏ hàng bằng localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('gb_coffee_cart')) || [];
}
function saveCart(cart) {
    localStorage.setItem('gb_coffee_cart', JSON.stringify(cart));
    updateCartBadge();
}
function updateCartBadge() {
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelectorAll('#cartCount').forEach(el => el.textContent = totalQty);
}

// Thêm sản phẩm vào giỏ
function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty });
    }
    saveCart(cart);
    alert(`Đã thêm "${product.name}" (x${qty}) vào giỏ hàng!`);
}

// Tạo HTML thẻ sản phẩm
function createProductCard(p) {
    return `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}" class="product-img" onclick="openProductModal(${p.id})">
            <div class="product-info">
                <span class="product-cat">${p.category}</span>
                <h3 class="product-title" onclick="openProductModal(${p.id})">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-price">${formatMoney(p.price)}</div>
                <div class="card-actions">
                    <button class="btn-detail" onclick="openProductModal(${p.id})">Chi tiết</button>
                    <button class="btn-add" onclick="addToCart(${p.id})">+ Giỏ hàng</button>
                </div>
            </div>
        </div>
    `;
}

// Mở Modal Chi tiết sản phẩm
function openProductModal(productId) {
    const p = PRODUCTS.find(item => item.id === productId);
    const modal = document.getElementById('productModal');
    const body = document.getElementById('modalBody');
    if (!p || !modal || !body) return;

    body.innerHTML = `
        <div class="modal-grid">
            <img src="${p.img}" alt="${p.name}">
            <div>
                <span class="product-cat">${p.category}</span>
                <h2 style="color:#4a2c2a; margin:6px 0;">${p.name}</h2>
                <div class="product-price">${formatMoney(p.price)}</div>
                <p style="margin-bottom:10px;">${p.desc}</p>
                <p style="font-size:14px; color:#6b5b55; margin-bottom:16px;"><strong>Đặc điểm:</strong> ${p.detail}</p>
                <div style="display:flex; gap:10px; align-items:center;">
                    <input type="number" id="modalQty" value="1" min="1" max="20" style="width:70px; padding:9px; border-radius:6px; border:1px solid #ccc;">
                    <button class="btn btn-primary" onclick="addToCart(${p.id}, parseInt(document.getElementById('modalQty').value) || 1); closeProductModal();">🛒 Thêm vào giỏ</button>
                </div>
            </div>
        </div>
    `;
    modal.classList.add('open');
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) modal.classList.remove('open');
}

// Khởi chạy các chức năng theo từng trang
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();

    // Menu mobile toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
    }

    // Đóng modal
    const closeModalBtn = document.getElementById('closeModal');
    const productModal = document.getElementById('productModal');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);
    if (productModal) {
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) closeProductModal();
        });
    }

    // Trang chủ: Render 4 sản phẩm nổi bật
    const featuredBox = document.getElementById('featuredProducts');
    if (featuredBox) {
        featuredBox.innerHTML = PRODUCTS.filter(p => p.featured).map(createProductCard).join('');
    }

    // Trang Thực đơn: Tìm kiếm + Lọc danh mục + Lọc theo giá
    const menuBox = document.getElementById('menuProducts');
    if (menuBox) {
        let currentCat = new URLSearchParams(window.location.search).get('cat') || 'Tất cả';
        const tabBtns = document.querySelectorAll('.tab-btn');
        const searchInput = document.getElementById('searchInput');
        const priceFilter = document.getElementById('priceFilter');
        const resultCount = document.getElementById('resultCount');

        // Active tab theo URL nếu bấm từ Trang chủ
        tabBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.cat === currentCat);
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCat = btn.dataset.cat;
                filterAndRenderMenu();
            });
        });

        function filterAndRenderMenu() {
            const keyword = searchInput.value.trim().toLowerCase();
            const priceRange = priceFilter.value;

            const filtered = PRODUCTS.filter(p => {
                const matchCat = currentCat === 'Tất cả' || p.category === currentCat;
                const matchName = p.name.toLowerCase().includes(keyword) || p.desc.toLowerCase().includes(keyword);
                let matchPrice = true;
                if (priceRange === 'under35') matchPrice = p.price < 35000;
                else if (priceRange === '35to50') matchPrice = p.price >= 35000 && p.price <= 50000;
                else if (priceRange === 'above50') matchPrice = p.price > 50000;

                return matchCat && matchName && matchPrice;
            });

            resultCount.textContent = `Hiển thị ${filtered.length} sản phẩm`;
            menuBox.innerHTML = filtered.length > 0
                ? filtered.map(createProductCard).join('')
                : '<p style="grid-column:1/-1; text-align:center; padding:30px;">Không tìm thấy món phù hợp với bộ lọc hiện tại.</p>';
        }

        searchInput.addEventListener('input', filterAndRenderMenu);
        priceFilter.addEventListener('change', filterAndRenderMenu);
        filterAndRenderMenu();
    }

    // Trang Giỏ hàng & Đặt hàng
    const cartContainer = document.getElementById('cartItemsContainer');
    if (cartContainer) {
        function renderCartPage() {
            const cart = getCart();
            const subTotalEl = document.getElementById('subTotal');
            const shippingEl = document.getElementById('shippingFee');
            const grandTotalEl = document.getElementById('grandTotal');

            if (cart.length === 0) {
                cartContainer.innerHTML = '<p style="padding:20px 0; color:#6b5b55;">Giỏ hàng của bạn đang trống. Hãy sang trang <a href="menu.html">Thực đơn</a> để chọn món nhé!</p>';
                subTotalEl.textContent = '0đ';
                shippingEl.textContent = '0đ';
                grandTotalEl.textContent = '0đ';
                return;
            }

            let subTotal = 0;
            cartContainer.innerHTML = cart.map((item, index) => {
                const itemTotal = item.price * item.qty;
                subTotal += itemTotal;
                return `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <p style="color:#b45309; font-weight:700;">${formatMoney(item.price)} x ${item.qty} = ${formatMoney(itemTotal)}</p>
                        </div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                            <strong>${item.qty}</strong>
                            <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                            <button class="btn-text-danger" style="margin-left:8px;" onclick="removeItem(${index})">Xóa</button>
                        </div>
                    </div>
                `;
            }).join('');

            const shipping = subTotal >= 100000 ? 0 : 15000;
            subTotalEl.textContent = formatMoney(subTotal);
            shippingEl.textContent = shipping === 0 ? 'Miễn phí (Đơn ≥ 100k)' : formatMoney(shipping);
            grandTotalEl.textContent = formatMoney(subTotal + shipping);
        }

        window.changeQty = function (index, delta) {
            const cart = getCart();
            cart[index].qty += delta;
            if (cart[index].qty <= 0) cart.splice(index, 1);
            saveCart(cart);
            renderCartPage();
        };

        window.removeItem = function (index) {
            const cart = getCart();
            cart.splice(index, 1);
            saveCart(cart);
            renderCartPage();
        };

        document.getElementById('clearCartBtn').addEventListener('click', () => {
            saveCart([]);
            renderCartPage();
        });

        document.getElementById('orderForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const cart = getCart();
            if (cart.length === 0) return alert('Giỏ hàng đang trống, vui lòng chọn món trước khi đặt hàng!');

            const name = document.getElementById('cusName').value.trim();
            const phone = document.getElementById('cusPhone').value.trim();
            const address = document.getElementById('cusAddress').value.trim();
            const method = document.getElementById('payMethod').value;
            const total = document.getElementById('grandTotal').textContent;

            const successBox = document.getElementById('orderSuccessBox');
            successBox.style.display = 'block';
            successBox.innerHTML = `
                <strong>🎉 Đặt hàng thành công!</strong><br>
                Cảm ơn <strong>${name}</strong> (${phone}). Đơn hàng trị giá <strong>${total}</strong> (${method}) sẽ được giao tới: <em>${address}</em>.
            `;
            saveCart([]);
            renderCartPage();
            e.target.reset();
        });

        renderCartPage();
    }

    // Trang Liên hệ
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('ctName').value.trim();
            const subject = document.getElementById('ctSubject').value;
            const box = document.getElementById('contactSuccessBox');
            box.style.display = 'block';
            box.innerHTML = `✅ Cảm ơn <strong>${name}</strong>! Tin nhắn về chủ đề <em>"${subject}"</em> đã được gửi thành công tới GB Coffee.`;
            e.target.reset();
        });
    }
});
