
// form pemesanan
document.addEventListener('DOMContentLoaded', function() {
    const formPeminjaman = document.getElementById('form-peminjaman');
    if (formPeminjaman) {
        formPeminjaman.addEventListener('submit', function(event) {
            event.preventDefault();
            const nama = document.getElementById('nama-peminjam').value;
            console.log("Nama peminjam:", nama);
            alert(`Terima kasih, ${nama}! Pesanan Anda sedang kami proses. Tim kami akan segera menghubungi Anda untuk konfirmasi.`);
            const modalElement = document.getElementById('modalPemesanan');
            const modalInstance = bootstrap.Modal.getInstance(modalElement);
            if (modalInstance) {
                modalInstance.hide();
                console.log("Modal berhasil ditutup.");
            } else {
                console.log("Gagal mendapatkan instance modal untuk ditutup.");
            }
            formPeminjaman.reset();
            console.log("Form berhasil di-reset.");
        });
    } else {
        // console.log("PERINGATAN: Formulir dengan id 'form-peminjaman' tidak ditemukan di halaman ini.");
    }
});

const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// button kembali ke atas
const tombolKembaliAtas = document.getElementById('tombol-kembali-atas');
if (tombolKembaliAtas) {
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            tombolKembaliAtas.classList.add('tampil');
        } else {
            tombolKembaliAtas.classList.remove('tampil');
        }
    });
    tombolKembaliAtas.addEventListener('click', function(event) {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

