
// MOBILE MENU
function toggleMenu() {
    document.getElementById('navMenu')
        .classList.toggle('active');
}

// FILTER PROJECT
function filterProject(category, button) {

    const cards = document.querySelectorAll('.project-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // Hapus status aktif dari semua tombol
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });

    // Aktifkan tombol yang dipilih
    button.classList.add('active');

    // Tampilkan project sesuai kategori
    cards.forEach(card => {

        if (
            category === 'all' ||
            card.dataset.category === category
        ) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }

    });
}

// SCROLL REVEAL ANIMATION
const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }

    });

}, {
    threshold: 0.15
});

// Jalankan animasi pada setiap section
document.querySelectorAll('.reveal').forEach(element => {
    observer.observe(element);
});

// CLOSE MOBILE MENU AFTER CLICK
document.querySelectorAll('#navMenu a').forEach(link => {

    link.addEventListener('click', () => {

        document.getElementById('navMenu')
            .classList.remove('active');

    });

});
