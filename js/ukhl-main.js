(function () {
  const data = window.UKHL_DATA;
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

  function formatDate(iso) {
    const d = new Date(iso + "T12:00:00");
    return d.toLocaleDateString("cs-CZ", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    });
  }

  function renderMatchRow(m) {
    const score =
      m.score != null && String(m.score).trim() !== ""
        ? escapeHtml(m.score)
        : '<span class="ukhl-score-soon">—</span>';
    const note = m.note ? `<span class="ukhl-match-tag">${escapeHtml(m.note)}</span>` : "";
    return `
      <div class="ukhl-match-row">
        <time class="ukhl-match-date" datetime="${escapeHtml(m.date)}">${escapeHtml(formatDate(m.date))}</time>
        <div class="ukhl-match-teams">${escapeHtml(m.home)} — ${escapeHtml(m.away)}</div>
        <div class="ukhl-match-score">${score}</div>
        ${note ? `<div class="ukhl-match-meta">${note}</div>` : ""}
      </div>`;
  }

  function renderArticleCard(a) {
    return `
      <article class="ukhl-article-card">
        <time class="ukhl-article-date" datetime="${escapeHtml(a.date)}">${escapeHtml(formatDate(a.date))}</time>
        <h3 class="ukhl-article-title">${escapeHtml(a.title)}</h3>
        <p class="ukhl-article-excerpt">${escapeHtml(a.excerpt)}</p>
      </article>`;
  }

  function renderHubMatches() {
    const el = document.getElementById("ukhl-hub-matches");
    if (!el || !data.interstateMatches) return;
    el.innerHTML = data.interstateMatches.map(renderMatchRow).join("");
  }

  function renderHubNews() {
    const el = document.getElementById("ukhl-hub-news");
    if (!el || !data.articles) return;
    el.innerHTML = data.articles.map(renderArticleCard).join("");
  }

  function renderMhlMatches() {
    const el = document.getElementById("ukhl-mhl-matches");
    if (!el || !data.mhlMatches) return;
    el.innerHTML = data.mhlMatches.map(renderMatchRow).join("");
  }

  function renderMhlNews() {
    const el = document.getElementById("ukhl-mhl-news");
    if (!el || !data.articles) return;
    el.innerHTML = data.articles.map(renderArticleCard).join("");
  }

  function sortTeams(teams) {
    return [...teams].sort((a, b) => {
      const aw = a.url ? 0 : 1;
      const bw = b.url ? 0 : 1;
      if (aw !== bw) return aw - bw;
      return a.name.localeCompare(b.name, "cs");
    });
  }

  function renderMhlTeams() {
    const el = document.getElementById("ukhl-mhl-teams");
    if (!el || !data.mhlTeams) return;
    const items = sortTeams(data.mhlTeams)
      .map((t) => {
        const logo = t.logo
          ? `<img class="ukhl-team-logo" src="${escapeAttr(t.logo)}" width="48" height="48" alt="" />`
          : `<span class="ukhl-team-logo ukhl-team-logo--placeholder" aria-hidden="true"></span>`;
        const inner = `
          <span class="ukhl-team-tile-inner">
            ${logo}
            <span class="ukhl-team-name">${escapeHtml(t.name)}</span>
          </span>`;
        if (t.url) {
          return `<a class="ukhl-team-tile ukhl-team-tile--link" href="${escapeAttr(t.url)}">${inner}</a>`;
        }
        return `<div class="ukhl-team-tile ukhl-team-tile--disabled" aria-disabled="true">${inner}<span class="ukhl-team-soon">Již brzy</span></div>`;
      })
      .join("");
    el.innerHTML = items;
  }

  const page = document.body && document.body.getAttribute("data-ukhl-page");
  if (page === "hub") {
    renderHubMatches();
    renderHubNews();
  } else if (page === "mhl") {
    renderMhlMatches();
    renderMhlNews();
    renderMhlTeams();
  }
})();
