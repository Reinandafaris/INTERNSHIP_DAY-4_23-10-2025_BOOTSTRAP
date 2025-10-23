// script.js

// Pesan sederhana untuk memastikan file script.js terhubung
console.log("Mini E-Commerce Script Loaded!");

// Menambahkan event listener ke semua tombol "Tambahkan ke Keranjang"
document.addEventListener("DOMContentLoaded", function () {
  // Ambil semua tombol dengan kelas 'add-to-cart-btn'
  const cartButtons = document.querySelectorAll(".add-to-cart-btn");

  // Loop setiap tombol
  cartButtons.forEach((button) => {
    // Tambahkan 'click' event listener
    button.addEventListener("click", function (event) {
      // Mencegah link default (href="#") berpindah halaman
      event.preventDefault();

      // Ambil nama item dari card title
      // (Mencari elemen .card-title terdekat di dalam .card-body)
      const cardBody = event.target.closest(".card-body");
      const titleElement = cardBody.querySelector(".card-title");
      const itemName = titleElement ? titleElement.innerText : "Item";

      // Tampilkan alert
      alert(itemName + " telah ditambahkan ke keranjang!");
    });
  });
});
