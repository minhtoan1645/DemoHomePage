// ----- 1. "Buy Now" → Mở tab thanh toán -----
document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        window.open('payment.html', '_blank');

    });
});

// ----- 2. "Show More" → Hiện thêm sản phẩm -----
const showMoreBtn = document.querySelector('.show-more');
const moreProducts = document.querySelector('.more-products');
if (showMoreBtn && moreProducts) {
    showMoreBtn.addEventListener('click', () => {
        moreProducts.style.display = 'grid';
        showMoreBtn.style.display = 'none';
    });
}

// ----- 3. Nút ">" ở phần Room → Chuyển ảnh tiếp theo -----
let currentRoomIndex = 0;
const roomImages = document.querySelectorAll('.room-img');
const nextRoomBtn = document.querySelector('.next-btn');
function showRoomImage(index) {
    roomImages.forEach((img, i) => {
        img.style.display = i === index ? 'block' : 'none';
    });
}

if (nextRoomBtn && roomImages.length > 0) 
    nextRoomBtn.addEventListener('click', () => {
        currentRoomIndex = (currentRoomIndex + 1) % roomImages.length;
        showRoomImage(currentRoomIndex);
    });
    showRoomImage(currentRoomIndex);

    // ----- 4. Footer → Chuyển trang / Cuộn tới vị trí -----
    document.querySelectorAll('.footer-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('data-target');

            if (target === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                if (target.startsWith('http')) {
                    window.open(target, '_blank');
                } else {
                    const section = document.getElementById(target);
                    if (section) {
                        section.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            }
        });
    });
