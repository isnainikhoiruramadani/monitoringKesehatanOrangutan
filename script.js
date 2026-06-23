// =========================================================
// MONITORING KESEHATAN ORANGUTAN — script.js
// Menangani penambahan kartu catatan baru dari form input
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formMonitoring");
  const grid = document.getElementById("recordsGrid");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const namaInput = document.getElementById("nama");
    const umurInput = document.getElementById("umur");
    const nafsuMakanInput = document.getElementById("nafsuMakan");
    const catatanInput = document.getElementById("catatan");

    const nama = namaInput.value.trim();
    const umur = umurInput.value.trim();
    const nafsuMakan = nafsuMakanInput.value;
    const catatan = catatanInput.value.trim();

    if (nama === "" || umur === "") {
      alert("Nama dan umur orangutan harus diisi!");
      return;
    }

    const statusBaik = nafsuMakan === "Baik";
    const statusLabel = statusBaik ? "Sehat" : "Perlu Pemeriksaan";
    const statusClass = statusBaik ? "status-sehat" : "status-perlu";
    const today = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    const card = buatKartuBaru({
      nama,
      umur,
      nafsuMakan,
      catatan,
      statusLabel,
      statusClass,
      today,
    });

    grid.prepend(card);
    form.reset();
    namaInput.focus();
  });

  function buatKartuBaru(data) {
    const article = document.createElement("article");
    article.className = "record-card is-new";

    const catatanHtml = data.catatan
      ? `<p>${escapeHtml(data.catatan)}</p>`
      : `<p>Belum ada catatan tambahan untuk individu ini.</p>`;

    article.innerHTML = `
      <div class="record-photo">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2C8.7 2 6 4.7 6 8c0 1.5.5 2.9 1.4 4-1.6.9-2.7 2.6-2.9 4.6-.1.9.6 1.7 1.5 1.7h.4c.4 1.6 1.9 2.7 3.6 2.7s3.2-1.1 3.6-2.7h.4c.9 0 1.6-.8 1.5-1.7-.2-2-1.3-3.7-2.9-4.6.9-1.1 1.4-2.5 1.4-4 0-3.3-2.7-6-6-6Z"/>
        </svg>
        <span class="status-chip ${data.statusClass}">${data.statusLabel}</span>
      </div>
      <div class="record-body">
        <h3>${escapeHtml(data.nama)}</h3>
        <dl class="record-stats">
          <div><dt>Umur</dt><dd>${escapeHtml(data.umur)} tahun</dd></div>
          <div><dt>Nafsu makan</dt><dd>${escapeHtml(data.nafsuMakan)}</dd></div>
          <div><dt>Dicatat</dt><dd>${data.today}</dd></div>
        </dl>
        <details class="record-story">
          <summary>Lihat catatan</summary>
          ${catatanHtml}
        </details>
      </div>
    `;

    return article;
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }
});
