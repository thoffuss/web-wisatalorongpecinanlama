/* Lorong Pecinan Lama - pure JavaScript, offline-friendly */
(function () {
  "use strict";
  const body = document.body;
  const modeBar = document.getElementById("mode-lansia");

  function applySavedPreferences() {
    const size = localStorage.getItem("pecinan-font-size") || "normal";
    const contrast = localStorage.getItem("pecinan-high-contrast") === "true";
    body.classList.remove("font-small", "font-large");
    if (size === "small") body.classList.add("font-small");
    if (size === "large") body.classList.add("font-large");
    body.classList.toggle("high-contrast", contrast);
    const contrastButton = document.getElementById("toggle-kontras");
    if (contrastButton) {
      contrastButton.setAttribute("aria-pressed", String(contrast));
      contrastButton.textContent = contrast ? "Kontras Tinggi: Aktif" : "Kontras Tinggi";
    }
  }

  if (modeBar) {
    modeBar.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-font]");
      if (button) {
        const value = button.dataset.font;
        localStorage.setItem("pecinan-font-size", value);
        applySavedPreferences();
      }
      if (event.target.closest("#toggle-kontras")) {
        const next = body.classList.contains("high-contrast");
        localStorage.setItem("pecinan-high-contrast", String(!next));
        applySavedPreferences();
      }
    });
  }
  applySavedPreferences();

  const calculator = document.getElementById("kalkulator-wisata");
  if (calculator) {
    const category = document.getElementById("kategori-peserta");
    const packageSelect = document.getElementById("pilihan-paket");
    const participantInput = document.getElementById("jumlah-peserta");
    const totalElement = document.getElementById("total-estimasi");
    const detailsElement = document.getElementById("detail-estimasi");
    const whatsappButton = document.getElementById("pesan-whatsapp");

    const packages = {
      "heritage": { name: "Tur Jejak Heritage", price: 50000 },
      "kuliner": { name: "Tur Kuliner Pecinan", price: 85000 },
      "kombinasi": { name: "Heritage & Kuliner", price: 120000 },
      "sekolah": { name: "Tur Edukasi Rombongan Sekolah", price: 40000 }
    };

    function rupiah(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency", currency: "IDR", maximumFractionDigits: 0
      }).format(value);
    }

    function selectedCategory() {
      return category.options[category.selectedIndex].text;
    }

    function updateEstimate() {
      const key = packageSelect.value;
      const chosen = packages[key];
      let count = Number.parseInt(participantInput.value, 10);
      if (!Number.isFinite(count) || count < 1) count = 1;
      if (count > 100) count = 100;
      participantInput.value = String(count);
      const total = chosen.price * count;
      totalElement.textContent = rupiah(total);
      detailsElement.textContent = chosen.name + " • " + count + " peserta • " +
        rupiah(chosen.price) + " per peserta.";
      whatsappButton.dataset.total = String(total);
      whatsappButton.dataset.count = String(count);
      whatsappButton.dataset.package = chosen.name;
    }

    [category, packageSelect, participantInput].forEach(function (element) {
      element.addEventListener("input", updateEstimate);
      element.addEventListener("change", updateEstimate);
    });
    updateEstimate();

    whatsappButton.addEventListener("click", function () {
      const total = Number(whatsappButton.dataset.total);
      const count = Number(whatsappButton.dataset.count);
      const packageName = whatsappButton.dataset.package;
      const message = [
        "Halo pengelola Lorong Pecinan Lama, saya ingin memesan tur.",
        "Kategori peserta: " + selectedCategory(),
        "Paket: " + packageName,
        "Jumlah peserta: " + count,
        "Estimasi total: " + rupiah(total),
        "Mohon informasi ketersediaan jadwal. Terima kasih."
      ].join("\n");
      const url = "https://wa.me/6287849842399?text=" + encodeURIComponent(message);
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  const contactForm = document.getElementById("form-kontak");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = document.getElementById("nama-pengunjung").value.trim();
      const email = document.getElementById("email-pengunjung").value.trim();
      const message = document.getElementById("pesan-pengunjung").value.trim();
      const subject = encodeURIComponent("Pertanyaan wisata Lorong Pecinan Lama");
      const bodyText = encodeURIComponent("Nama: " + name + "\nEmail: " + email + "\n\n" + message);
      window.location.href = "mailto:pecinan.glodok@gmail.com?subject=" + subject + "&body=" + bodyText;
    });
  }
})();
