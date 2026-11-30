function tampilkanNotifikasi(status, pesan) {
    if (status === "sukses") {
        alert("BERHASIL: " + pesan);
    } else {
        alert("GAGAL: " + pesan);
    }
}
