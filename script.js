// 1. Ambil elemen textarea dan text counter dari HTML
const messageInput = document.getElementById('message-input');
const charCount = document.getElementById('char-count');

// 2. Tentukan batas maksimal karakter (sesuai spesifikasi proyek)
const maxLength = 250;

// 3. Tambahkan event listener 'input' yang mendeteksi setiap ketikan secara live
messageInput.addEventListener('input', () => {
    // A. Hitung jumlah karakter yang sudah diketik saat ini
    const currentLength = messageInput.value.length;
    
    // B. Perbarui angka counter di layar secara real-time
    charCount.textContent = currentLength;
    
    // C. Jika jumlah karakter mencapai batas maksimal (250)
    if (currentLength >= maxLength) {
        // Tambahkan kelas CSS agar border textarea berubah menjadi merah
        messageInput.classList.add('limit-reached');
    } else {
        // Hapus kelas CSS jika karakter masih di bawah batas maksimal
        messageInput.classList.remove('limit-reached');
    }
});