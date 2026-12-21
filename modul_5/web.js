  const search = document.getElementById("search");
const cards = document.querySelectorAll(".alumni-card");

search.addEventListener("input", function () {
  const q = search.value.toLowerCase();
  cards.forEach(card => {
    const teks = card.querySelector(".nama").textContent.toLowerCase() + " " +
                 card.querySelector(".jurusan").textContent.toLowerCase();
    card.style.display = teks.includes(q) ? "" : "none";
  });
});

const dataAlumni = [
  { nama: "Dwi Febriyanti", jurusan: "Desain Komunikasi Visual" },
  { nama: "Aldi Nur Akbar", jurusan: "Sistem Informasi" },
  { nama: "Ardika Surya Pratama", jurusan: "Sistem Informasi" },
  { nama: "Cindy Komalasari", jurusan: "Sistem Informasi" },
  { nama: "Delcio Da Silva", jurusan: "Teknik Informatika" },
  { nama: "Enggar Bintang Maha Putra", jurusan: "Teknik Sipil" },
  { nama: "Fabian Febri Satrio", jurusan: "Teknik Informatika" },
  { nama: "Reinna Valogina", jurusan: "Sistem Informasi" },
  { nama: "Rizal Fadilah", jurusan: "Teknik Informatika" },
  { nama: "Novita Lestari", jurusan: "Sistem Informasi" },
 
];

const searchInput = document.getElementById("search");
const hasil = document.getElementById("hasil");

searchInput.addEventListener("keydown", function (e) {
  if (e.key !== "Enter") return;

  const keyword = searchInput.value.trim().toLowerCase();
  hasil.innerHTML = "";

  if (keyword === "") {
    hasil.innerHTML = "<p>Ketik nama atau jurusan dulu.</p>";
    return;
  }

  const cocok = dataAlumni.filter(a =>
    a.nama.toLowerCase().includes(keyword) ||
    a.jurusan.toLowerCase().includes(keyword)
  );

  if (cocok.length === 0) {
    hasil.innerHTML = "<p>Alumni tidak ditemukan.</p>";
    return;
  }

  cocok.forEach(a => {
    const link = document.createElement("a");
    link.href = "detail.alumni.html?nama=" + encodeURIComponent(a.nama);
    link.className = "alumni-link";
    link.innerHTML = `
      <div class="alumni-card">
        <h3 class="nama">${a.nama}</h3>
        <p class="jurusan">${a.jurusan}</p>
      </div>
    `;
    hasil.appendChild(link);
  });
});
      $('.gallery img').hide().fadeIn(1500);

      $('.gallery img').on('click', function () {
        $('#modal-img').attr({ src: $(this).attr('src'), alt: $(this).attr('alt') });
        $('#modal').css('display', 'flex').hide().fadeIn(300);
      });

      $('#close-btn').on('click', function () {
        $('#modal').fadeOut(300);
      });

      $('#modal').on('click', function (e) {
        if (!$(e.target).closest('#modal-img, #close-btn').length) {
          $('#modal').fadeOut(300);
        }
      });

