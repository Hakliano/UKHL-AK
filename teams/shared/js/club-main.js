/**
 * Společná logika klubových stránek MHL — očekává window.CLUB_SITE_DATA
 * (stejný tvar jako ITSOKITNA_DATA + club { … } pro texty stránky).
 */
(function () {
  const data = window.CLUB_SITE_DATA;
  if (!data || !data.logo) return;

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

  function formatNum(n) {
    if (n === null || n === undefined || n === "") return "—";
    return String(n);
  }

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
        ${escapeHtml(m.home)} vs ${escapeHtml(m.away)}
        <span class="score">${escapeHtml(m.score || "—")}</span>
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
          <img src="${escapeAttr(m.image)}" alt="" loading="lazy" decoding="async" />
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
        <img class="gallery-image" src="${escapeAttr(g.image)}" alt="${escapeAttr(g.caption)}" loading="lazy" decoding="async" />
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

  function renderNews() {
    const el = document.getElementById("news-grid");
    if (!el || !data.news || !data.news.length) return;
    el.innerHTML = data.news
      .map(
        (n) => `
      <article class="card">
        <h3>${escapeHtml(n.title)}</h3>
        <p class="meta">${escapeHtml(formatDate(n.date))}</p>
        <p>${escapeHtml(n.excerpt)}</p>
      </article>`
      )
      .join("");
  }

  function rowHtml(p) {
    return `
              <tr>
                <td>${escapeHtml(p.pos)}</td>
                <td>${escapeHtml(p.first)}</td>
                <td>${escapeHtml(p.last)}</td>
                <td>${escapeHtml(formatNum(p.num))}</td>
                <td>${escapeHtml(p.state)}</td>
              </tr>`;
  }

  function renderRoster() {
    const el = document.getElementById("roster-tbody");
    if (!el || !data.roster) return;
    const r = data.roster;
    const fl = r.forwardLabel || "Útočníci / křídla";
    const dl = r.defenseLabel || "Obránci";
    const gl = r.goalieLabel || "Brankáři";
    let html = "";
    if (r.forwards && r.forwards.length) {
      html += `<tr class="roster-group"><td colspan="5">${escapeHtml(fl)}</td></tr>`;
      html += r.forwards.map(rowHtml).join("");
    }
    if (r.defense && r.defense.length) {
      html += `<tr class="roster-group"><td colspan="5">${escapeHtml(dl)}</td></tr>`;
      html += r.defense.map(rowHtml).join("");
    }
    if (r.goalies && r.goalies.length) {
      html += `<tr class="roster-group"><td colspan="5">${escapeHtml(gl)}</td></tr>`;
      html += r.goalies.map(rowHtml).join("");
    }
    el.innerHTML = html;
  }

  function renderMatchesPage() {
    const pastEl = document.getElementById("matches-past");
    const futureEl = document.getElementById("matches-future");
    if (!pastEl || !futureEl) return;

    const past = data.matches
      .filter((m) => m.type === "past")
      .sort((a, b) => b.date.localeCompare(a.date));
    const future = data.matches
      .filter((m) => m.type === "future")
      .sort((a, b) => a.date.localeCompare(b.date));

    pastEl.innerHTML = past
      .map(
        (m) => `
      <div class="match-row past">
        <div class="when">${formatDate(m.date)}</div>
        <div class="teams">${escapeHtml(m.home)} — ${escapeHtml(m.away)}</div>
        <div class="result">${escapeHtml(m.score || "—")}</div>
      </div>`
      )
      .join("");

    futureEl.innerHTML = future
      .map(
        (m) => `
      <div class="match-row future">
        <div class="when">${formatDate(m.date)}</div>
        <div class="teams">${escapeHtml(m.home)} — ${escapeHtml(m.away)}</div>
        <div class="result">${m.score ? escapeHtml(m.score) : "Program"}</div>
      </div>`
      )
      .join("");
  }

  function bindClubCopy() {
    const c = data.club;
    if (!c) return;
    document.querySelectorAll("[data-club-name]").forEach((el) => {
      el.textContent = c.name;
    });
    const tag = document.querySelector("[data-club-tagline]");
    if (tag && c.tagline) tag.textContent = c.tagline;
    const eyeb = document.querySelector("[data-club-eyebrow]");
    if (eyeb && c.heroEyebrow) eyeb.textContent = c.heroEyebrow;
    const sub = document.querySelector("[data-club-brand-sub]");
    if (sub && c.brandSub) sub.textContent = c.brandSub;
    const fs = document.querySelector("[data-club-fanshop-lead]");
    if (fs && c.fanshopLead) fs.textContent = c.fanshopLead;
    const gal = document.querySelector("[data-club-gallery-lead]");
    if (gal && c.galleryLead) gal.textContent = c.galleryLead;
    const pills = document.querySelectorAll("[data-club-pill]");
    pills.forEach((pill, i) => {
      if (!c.pills || !c.pills[i]) return;
      const lab = pill.querySelector(".hero-pill-label");
      const val = pill.querySelector(".hero-pill-value");
      if (lab) lab.textContent = c.pills[i].label;
      if (val) val.textContent = c.pills[i].value;
    });
    const fn = document.querySelector("[data-club-footer-name]");
    if (fn && c.footerName) fn.textContent = c.footerName;
    const fc = document.querySelector("[data-club-footer-club]");
    if (fc && c.footerClubLine) fc.textContent = c.footerClubLine;
    const sp = document.querySelector("[data-club-sponsor]");
    if (sp && c.sponsorName) sp.textContent = c.sponsorName;
    const spd = document.querySelector("[data-club-sponsor-detail]");
    if (spd && c.sponsorDetail) spd.textContent = c.sponsorDetail;
  }

  const logoUrl = data.logo;
  const logoAlt = data.club && data.club.name ? `${data.club.name} — znak klubu` : "Znak klubu";

  document.querySelectorAll("[data-logo-src]").forEach((img) => {
    img.src = logoUrl;
    img.alt = logoAlt;
  });

  bindClubCopy();
  renderNews();
  renderRoster();
  renderMerch();
  renderGallery();
  renderMarquee();
  renderMatchesPage();
})();
