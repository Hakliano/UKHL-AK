(function () {
  const LOGO =
    "https://haklweb.b-cdn.net/ULOV_KLIENTA/Itsokitna%20znak.png";
  const data = window.ITSOKITNA_DATA;
  if (!data) return;

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  }

  function formatPrice(amount) {
    return new Intl.NumberFormat("cs-CZ").format(amount) + " Kč";
  }

  function formatDate(iso) {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("cs-CZ", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
  }

  /** Poslední ~30 dní pro banner */
  function recentMatches() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    return data.matches.filter((m) => {
      if (m.type !== "past") return false;
      const md = new Date(m.date + "T12:00:00");
      return md >= cutoff;
    });
  }

  function renderMarquee() {
    const el = document.getElementById("match-marquee");
    if (!el) return;
    const list = recentMatches();
    const items = list.length ? list : data.matches.filter((m) => m.type === "past").slice(-8);
    const html = items
      .map(
        (m) => `
      <div class="match-chip">
        <span class="date">${formatDate(m.date)}</span>
        ${m.home} vs ${m.away}
        <span class="score">${m.score || "—"}</span>
      </div>`
      )
      .join("");
    el.innerHTML = html + html;
  }

  function renderMerch() {
    const el = document.getElementById("merch-grid");
    if (!el || !data.merch || !data.merch.length) return;
    el.innerHTML = data.merch
      .map(
        (m) => `
      <div class="card merch-item">
        <div class="merch-media">
          <img src="${m.image}" alt="" loading="lazy" decoding="async" />
        </div>
        <h3>${escapeHtml(m.title)}</h3>
        <p class="price">${formatPrice(m.price)}</p>
        <button type="button" class="btn">Objednat</button>
      </div>`
      )
      .join("");
  }

  function renderGallery() {
    const el = document.getElementById("gallery-grid");
    if (!el || !data.gallery || !data.gallery.length) return;
    el.innerHTML = data.gallery
      .map((g) => {
        const cap = escapeHtml(g.caption);
        if (g.image) {
          const label = escapeAttr(`Zobrazit celou fotku: ${g.caption}`);
          return `
      <div class="gallery-item has-image" role="button" tabindex="0" aria-label="${label}">
        <img class="gallery-image" src="${g.image}" alt="${escapeAttr(g.caption)}" loading="lazy" decoding="async" />
        <span class="gallery-caption">${cap}</span>
      </div>`;
        }
        return `
      <div class="gallery-item">
        <span class="gallery-caption">${cap}</span>
      </div>`;
      })
      .join("");

    initGalleryLightbox(el);
  }

  function initGalleryLightbox(galleryEl) {
    const root = document.getElementById("gallery-lightbox");
    const imgEl = document.getElementById("gallery-lightbox-img");
    const capEl = document.getElementById("gallery-lightbox-caption");
    const closeBtn = root && root.querySelector(".gallery-lightbox__close");
    if (!root || !imgEl || !capEl || !closeBtn) return;

    function openLightbox(src, captionText) {
      imgEl.src = src;
      imgEl.alt = captionText;
      capEl.textContent = captionText;
      root.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      root.hidden = true;
      imgEl.src = "";
      imgEl.alt = "";
      capEl.textContent = "";
      document.body.style.overflow = "";
    }

    galleryEl.addEventListener("click", (e) => {
      const item = e.target.closest(".gallery-item.has-image");
      if (!item) return;
      e.preventDefault();
      const thumb = item.querySelector(".gallery-image");
      if (!thumb) return;
      openLightbox(thumb.currentSrc || thumb.src, thumb.alt || "");
    });

    galleryEl.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const item = e.target.closest(".gallery-item.has-image");
      if (!item || !galleryEl.contains(item)) return;
      e.preventDefault();
      const thumb = item.querySelector(".gallery-image");
      if (!thumb) return;
      openLightbox(thumb.currentSrc || thumb.src, thumb.alt || "");
    });

    root.addEventListener("click", (e) => {
      if (e.target.closest("[data-lightbox-close]") || e.target === closeBtn) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !root.hidden) closeLightbox();
    });
  }

  function renderMatchesPage() {
    const pastEl = document.getElementById("matches-past");
    const futureEl = document.getElementById("matches-future");
    if (!pastEl || !futureEl) return;

    const past = data.matches.filter((m) => m.type === "past").sort((a, b) => b.date.localeCompare(a.date));
    const future = data.matches.filter((m) => m.type === "future").sort((a, b) => a.date.localeCompare(b.date));

    pastEl.innerHTML = past
      .map(
        (m) => `
      <div class="match-row past">
        <div class="when">${formatDate(m.date)}</div>
        <div class="teams">${m.home} — ${m.away}</div>
        <div class="result">${m.score || "—"}</div>
      </div>`
      )
      .join("");

    futureEl.innerHTML = future
      .map(
        (m) => `
      <div class="match-row future">
        <div class="when">${formatDate(m.date)}</div>
        <div class="teams">${m.home} — ${m.away}</div>
        <div class="result">${m.score ? m.score : "Program"}</div>
      </div>`
      )
      .join("");
  }

  document.querySelectorAll("[data-logo-src]").forEach((img) => {
    img.src = LOGO;
    img.alt = "Itsokitna Lions — znak klubu";
  });

  renderMerch();
  renderGallery();
  renderMarquee();
  renderMatchesPage();
})();
