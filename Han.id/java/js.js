document.addEventListener('DOMContentLoaded', () => {

    // ==================== HALAMAN FORM ====================
    const form = document.getElementById('profilForm');
    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const data = {
                nim: form.nim.value.trim(),
                nama: form.nama.value.trim(),
                alamat: form.alamat.value.trim(),
                hobi: form.hobi.value.trim(),
                instagram: form.instagram.value.trim()
            };

            // Simpan ke localStorage
            localStorage.setItem('profilData', JSON.stringify(data));

            // Pindah ke halaman hasil TANPA data di URL
            window.location.href = 'profil-tampil.html';
        });
    }

    // ==================== HALAMAN PROFIL TERSIMPAN ====================
    const result = document.getElementById('profilResult');
    if (result) {
        const savedData = localStorage.getItem('profilData');

        if (!savedData) {
            result.innerHTML = `
                <p>Data belum tersedia. Silakan isi formulir terlebih dahulu.</p>
            `;
            return;
        }

        const data = JSON.parse(savedData);

        const sanitize = (text) => {
            if (!text) return '-';
            return String(text)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/\n/g, '<br>');
        };

        result.innerHTML = `
            <ul>
                <li><strong>NIM:</strong> ${sanitize(data.nim)}</li>
                <li><strong>Nama:</strong> ${sanitize(data.nama)}</li>
                <li><strong>Alamat:</strong><br>${sanitize(data.alamat)}</li>
                <li><strong>Hobi:</strong> ${sanitize(data.hobi)}</li>
                <li><strong>Instagram:</strong> 
                    ${data.instagram ? 
                        `<a href="https://instagram.com/${data.instagram.replace('@','')}" target="_blank">${sanitize(data.instagram)}</a>` 
                        : '-'}
                </li>
            </ul>
        `;
    }
});