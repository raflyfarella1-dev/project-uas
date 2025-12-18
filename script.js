/*
Nama file      : script.js
Tanggal ngoding: 18 Desember 2025
Kelas          : TI-1A
Kelompok       : Individu
Anggota        : Muhammad Rafly Farella
Deskripsi      : File JavaScript untuk interaktivitas website
*/

function toggleCode() {
  const code = document.getElementById("code");
  code.style.display = (code.style.display === "none") ? "block" : "none";
}

function validasiForm() {
  if (
    document.getElementById("nama").value === "" ||
    document.getElementById("email").value === "" ||
    document.getElementById("pesan").value === ""
  ) {
    alert("Semua field wajib diisi!");
    return false;
  }
  alert("Pesan berhasil dikirim!");
  return true;
}
