// =====================================
// 1. DARK MODE TOGGLE
// =====================================

const themeButton = document.getElementById("theme-toggle");

// Fungsi untuk mengubah tema
const changeTheme = () => {
    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
};

// Tombol Dark Mode diklik
themeButton.addEventListener("click", changeTheme);


// =====================================
// 2. FORM HANDLING
// =====================================

const contactForm = document.getElementById("contact-form");

const confirmationMessage = document.getElementById(
    "confirmation-message"
);

// Saat form dikirim
contactForm.addEventListener("submit", function (event) {

    // Mencegah halaman reload
    event.preventDefault();

    // Mengambil nama dari form
    const userName = document.getElementById("nama").value.trim();

    // Menampilkan pesan konfirmasi
    confirmationMessage.textContent =
        Halo ${userName}, pesan Anda berhasil terkirim!;

    // Memunculkan pesan di halaman
    confirmationMessage.style.display = "block";

    // Mengosongkan form
    contactForm.reset();
});


// =====================================
// 3. SMOOTH SCROLL
// =====================================

const navigationLinks = document.querySelectorAll(".nav-links a");

// Semua link navigasi
navigationLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            // Mencegah perpindahan langsung
            event.preventDefault();

            // Berpindah secara halus
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
