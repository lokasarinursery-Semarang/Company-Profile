document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("plant-grid");
  const search = document.getElementById("plant-search");
  const category = document.getElementById("category-filter");
  const empty = document.getElementById("catalog-empty");
  if (!grid || !search || !category || !empty) return;

  let plants = [];
  const render = () => {
    const query = search.value.trim().toLocaleLowerCase("id");
    const selectedCategory = category.value;
    const filtered = plants.filter((plant) => {
      const matchesName = `${plant.nama || ""} ${plant.kategori || ""}`.toLocaleLowerCase("id").includes(query);
      return matchesName && (!selectedCategory || plant.kategori === selectedCategory);
    });

    empty.hidden = filtered.length !== 0;
    grid.innerHTML = filtered.map((plant) => {
      const available = plant.stok === true;
      const unavailable = plant.stok === false;
      const stockLabel = available ? "Tersedia" : unavailable ? "Stok habis" : "Tanyakan stok";
      const actionLabel = unavailable ? "Tanya ketersediaan" : "Pesan via WhatsApp";
      const price = typeof plant.harga === "number" ? formatPrice(plant.harga) : "Tanyakan harga";
      const message = `Halo Lokasari Nursery & Garden, saya ingin bertanya tentang ${plant.nama || "tanaman"}.`;
      return `
        <article class="plant-card${plant.contoh ? " is-example" : ""}">
          <div class="plant-image-wrap">
            <img src="${escapeAttribute(plant.foto || "")}" alt="${escapeAttribute(plant.alt || plant.nama || "Foto tanaman")}" loading="lazy">
            ${plant.contoh ? '<span class="example-badge">CONTOH DATA</span>' : ""}
          </div>
          <div class="plant-content">
            <div class="plant-title-row"><div><p class="plant-category">${escapeHtml(plant.kategori || "Tanaman")}</p><h2>${escapeHtml(plant.nama || "")}</h2></div><span class="stock-badge${unavailable ? " stock-out" : ""}">${stockLabel}</span></div>
            <p class="plant-price">${price}</p>
            <dl class="plant-details">
              <div><dt>Ukuran</dt><dd>${escapeHtml(plant.ukuran || "Tanyakan detail")}</dd></div>
              <div><dt>Cahaya</dt><dd>${escapeHtml(plant.cahaya || "Tanyakan detail")}</dd></div>
              <div><dt>Air</dt><dd>${escapeHtml(plant.air || "Tanyakan detail")}</dd></div>
              <div class="care-note"><dt>Perawatan</dt><dd>${escapeHtml(plant.perawatan || "Tanyakan detail")}</dd></div>
            </dl>
            <a class="button plant-button${unavailable ? " button-muted" : ""}" href="https://wa.me/6281225781175?text=${encodeURIComponent(message)}" target="_blank" rel="noopener noreferrer">${actionLabel}<span aria-hidden="true">↗</span></a>
          </div>
        </article>`;
    }).join("");
  };

  search.addEventListener("input", render);
  category.addEventListener("change", render);

  fetch("tanaman.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Gagal memuat tanaman (${response.status}).`);
      return response.json();
    })
    .then((data) => {
      if (!Array.isArray(data)) throw new Error("Format tanaman.json harus berupa array.");
      plants = data;
      [...new Set(plants.map((plant) => plant.kategori).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, "id"))
        .forEach((name) => {
          const option = document.createElement("option");
          option.value = name;
          option.textContent = name;
          category.append(option);
        });
      grid.innerHTML = "";
      render();
    })
    .catch((error) => {
      console.error(error);
      grid.innerHTML = '<p class="loading-message">Etalase gagal dimuat. Pastikan situs dijalankan melalui server lokal, bukan dibuka langsung sebagai file.</p>';
    });
});

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
