const WHATSAPP_NUMBER = "6281225781175";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
      nav.classList.toggle("is-open", !isOpen);
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
        nav.classList.remove("is-open");
      }
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById("consult-form");
  if (form instanceof HTMLFormElement) setupConsultationForm(form);

  loadProjects();
});

function setupConsultationForm(form) {
  const photoInput = document.getElementById("land-photo");
  const fileHint = document.getElementById("file-hint");
  const status = document.getElementById("form-status");

  if (photoInput instanceof HTMLInputElement && fileHint) {
    photoInput.addEventListener("change", () => {
      const photo = photoInput.files && photoInput.files[0];
      fileHint.textContent = photo ? photo.name : "Pilih foto dari perangkat Anda";
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!(form instanceof HTMLFormElement)) return;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const area = String(data.get("area") || "").trim();
    const location = String(data.get("location") || "").trim();
    const photo = photoInput instanceof HTMLInputElement && photoInput.files
      ? photoInput.files[0]
      : null;
    const message = [
      "Halo Lokasari Nursery & Garden, saya ingin konsultasi pembuatan taman.",
      `Nama: ${name}`,
      `Ukuran lahan: ${area}`,
      `Lokasi: ${location}`,
      photo ? `Saya menyertakan foto lahan: ${photo.name}` : ""
    ].filter(Boolean).join("\n");

    if (photo && navigator.canShare && navigator.share && navigator.canShare({ files: [photo] })) {
      try {
        await navigator.share({ title: "Konsultasi taman Lokasari", text: message, files: [photo] });
        status.textContent = "Pilih WhatsApp dan kontak Lokasari pada menu berbagi untuk mengirim pesan beserta foto.";
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        console.error(error);
        status.textContent = "Foto tidak dapat dibagikan dari perangkat ini. Coba lagi atau lampirkan foto secara manual setelah WhatsApp terbuka.";
      }
      return;
    }

    if (photo && status) {
      status.textContent = "WhatsApp akan dibuka dengan pesan Anda. Lampirkan foto yang dipilih secara manual di chat sebelum mengirim.";
    }
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}

async function loadProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error(`Gagal memuat proyek (${response.status}).`);
    const projects = await response.json();
    if (!Array.isArray(projects)) throw new Error("Format projects.json harus berupa array.");

    const ordered = [...projects].sort((a, b) => Number(isGarden(b)) - Number(isGarden(a)));
    if (ordered.length === 0) {
      grid.innerHTML = '<p class="loading-message">Portofolio proyek akan ditampilkan di sini.</p>';
      return;
    }

    grid.innerHTML = ordered.map((project) => `
      <article class="project-card${project.contoh ? " is-example" : ""}">
        <div class="project-image-wrap">
          <img src="${escapeAttribute(project.foto)}" alt="${escapeAttribute(project.alt || project.nama || "Foto proyek Lokasari")}" loading="lazy">
          <span class="project-category">${escapeHtml(project.kategori || "Proyek")}</span>
          ${project.contoh ? '<span class="example-badge">CONTOH DATA</span>' : ""}
        </div>
        <div class="project-info"><h3>${escapeHtml(project.nama || "")}</h3><p>${escapeHtml(project.deskripsi || "")}</p></div>
      </article>
    `).join("");
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p class="loading-message">Portofolio gagal dimuat. Pastikan situs dijalankan melalui server lokal, bukan dibuka langsung sebagai file.</p>';
  }
}

function isGarden(project) {
  return String(project.kategori || "").toLowerCase().includes("taman");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
