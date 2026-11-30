const jadwalTerpakai = [
    { ruangan: "Lab Komputer 1", tanggal: "2026-12-01" },
    { ruangan: "Aula Utama", tanggal: "2026-12-05" }
];

function cekKetersediaanJadwal(ruanganDipilih, tanggalDipilih) {
    const bentrok = jadwalTerpakai.some(
        item => item.ruangan === ruanganDipilih && item.tanggal === tanggalDipilih
    );

    if (bentrok) {
        return false;
    }
    return true;
}
