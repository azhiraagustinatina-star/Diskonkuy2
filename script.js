
// Array untuk menyimpan riwayat perhitungan (fitur baru)
let riwayat = [];

// Fitur 1: Function
function hitungDiskon() {
    // Mengambil nilai dari input
    let harga = Number(document.getElementById("harga").value);
    let diskon = Number(document.getElementById("diskon").value);

    // Fitur 2: If-Else
    if (
        document.getElementById("harga").value === "" ||
        document.getElementById("diskon").value === "" ||
        !Number.isFinite(harga) ||
        !Number.isFinite(diskon) ||
        harga <= 0 ||
        diskon < 0 ||
        diskon > 100
    ) {
        alert("Masukkan harga dan diskon dengan benar!");
    } else {
        // Rumus perhitungan diskon
        let potongan = (harga * diskon) / 100;
        let total = harga - potongan;

        // Fitur 3: DOM Manipulation
        document.getElementById("hasil").innerHTML = `
            <h3>Hasil Perhitungan</h3>
            <p>Harga Awal: Rp ${harga.toLocaleString("id-ID")}</p>
            <p>Diskon: ${diskon}%</p>
            <p>Potongan Harga: Rp ${potongan.toLocaleString("id-ID")}</p>
            <p class="total">
                Total Pembayaran: Rp ${total.toLocaleString("id-ID")}
            </p>
        `;

        // Fitur 5: Simpan hasil ke riwayat
        riwayat.unshift({
            harga: harga,
            diskon: diskon,
            total: total
        });

        tampilkanRiwayat();
    }
}

// Fitur 5: Riwayat Perhitungan
function tampilkanRiwayat() {
    let daftar = document.getElementById("riwayat");

    if (riwayat.length === 0) {
        daftar.innerHTML =
            '<li class="kosong">Belum ada riwayat perhitungan.</li>';
        return;
    }

    let isi = "";

    for (let i = 0; i < riwayat.length; i++) {
        let item = riwayat[i];

        isi += `
            <li>
                <span>Rp ${item.harga.toLocaleString("id-ID")} - ${item.diskon}%</span>
                <strong>Rp ${item.total.toLocaleString("id-ID")}</strong>
            </li>
        `;
    }

    daftar.innerHTML = isi;
}

// Fitur 4: Event Listener
document.getElementById("btnHitung").addEventListener("click", hitungDiskon);

// Tombol Reset
document.getElementById("btnReset").addEventListener("click", function () {
    document.getElementById("harga").value = "";
    document.getElementById("diskon").value = "";

    document.getElementById("hasil").innerHTML =
        "<p>Hasil perhitungan Diskonkuy</p>";
});

// Tombol Hapus Riwayat
document.getElementById("btnHapusRiwayat").addEventListener("click", function () {
    riwayat = [];
    tampilkanRiwayat();
});
