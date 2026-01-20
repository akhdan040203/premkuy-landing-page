// Main JS - Permanent Dark Theme with Vanta GLOBE

// Inisialisasi efek Vanta GLOBE
const initVanta = () => {
    if (typeof VANTA !== 'undefined') {
        vantaEffect = VANTA.GLOBE({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0x0ea5e9, // Warna biru soft yang sedikit lebih kontras (Sky Blue 500)
            color2: 0xbebebe, // Warna sekunder
            size: 0.9,
            backgroundColor: 0x0 // Background hitam pekat
        });
    }
};

// Inisialisasi saat DOM siap
document.addEventListener('DOMContentLoaded', () => {
    initVanta();

    // Smooth scroll untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efek navbar saat scroll
    const navbar = document.querySelector('nav');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('py-2', 'shadow-2xl', 'bg-black/95');
                navbar.classList.remove('py-4', 'bg-black/80');
            } else {
                navbar.classList.add('py-4', 'bg-black/80');
                navbar.classList.remove('py-2', 'shadow-2xl', 'bg-black/95');
            }
        });
    }
});
