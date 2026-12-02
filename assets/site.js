{
  const D = window.KCG;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;

  const ICONS = {
    flag: '<path d="M17.2 60.5 26.6 6.2l2.2.4-9.4 54.3z"/><path d="M26.9 7.5c6-2.6 10.4-.4 15.3 1.4 4.4 1.6 9 2.4 14.6.3-2.3 5.1-3.4 10.6-3.6 16.4-5.6 2-10.2 1.2-14.6-.4-4.9-1.8-9.3-3.9-15.1-1.4z"/>',
    rifle: '<g transform="rotate(-45 32 32)"><path d="M-2 29h37.5l2.5-2h25.5l2.5 1.4v4.4l-2.5 1.2H38.8L36 32.2H25l-2.6 2.4H14l-3.8 5H1.4C-.6 39.6-2 38.2-2 36.2z"/><path d="M13.6 35.4c9.2 4.4 19.2 4.6 29.4.6l.6 1.3c-10.4 4.2-20.8 4-30.5-.6z"/><rect x="44" y="25.6" width="4" height="1.6" rx=".5"/></g>',
    sabre: '<path d="M49.5 2.5c1.6 15.6-5.8 30.6-19.6 40.4l-3.2-3C39.6 30.4 47 17.4 49.5 2.5z"/><path d="M24.3 37.8l7.6 7.2-1.6 1.6-7.6-7.2z"/><path d="M27.2 43.6l2.6 2.4-9.6 10.2c-.8.9-2.2.9-3.1.1-.9-.8-.9-2.2-.1-3.1z"/><path d="M23.4 39.2c-4.6 4.6-7.6 9.8-7.8 13.6-.2 3.2 1.4 5.2 4.4 5.4 3.8.2 8.6-2.8 13.2-7.4l-1.8-1.8c-3.8 3.8-7.8 6.4-10.8 6.4-1.6 0-2.4-1-2.3-2.8.2-3 2.8-7.4 6.8-11.6z"/>',
    dance: '<circle cx="30" cy="9.5" r="4.4"/><path d="M27.6 15.4c2.4-.8 4.8.5 5.4 3l2.6 10.4 3.4 12-2.2 18.6c-.2 1.4-1.4 2.4-2.8 2.2-1.4-.2-2.4-1.4-2.2-2.8l1.8-15.8-1.6-5.4-19.8 6.6c-1.3.4-2.7-.3-3.1-1.6-.4-1.3.3-2.7 1.6-3.1l17.2-5.8-1.4-6-11 8.2c-1.1.8-2.6.6-3.4-.5-.8-1.1-.6-2.6.5-3.4l13-9.8z"/><path d="M33.2 19.6l12.6-9.2c1.1-.8 2.6-.6 3.4.5.8 1.1.6 2.6-.5 3.4l-14 10.2z"/>'
  };
  const glyph = (id) => `<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">${ICONS[id] || ""}</svg>`;
  const svg = (paths, size = 26) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
  const PLAY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

  /* header + footer */
  const nav = [["index.html", "Home", "home"], ["library.html", "Technique Library", "library"], ["staff.html", "Staff", "staff"]];
  const current = ["equipment", "block"].includes(page) ? "library" : page;
  document.getElementById("top").innerHTML = `
    <div class="wrap"><div class="top-inner">
      <a class="brand" href="index.html"><img src="assets/knight-shield.png" alt="Kamiak Knights shield"><span>Kamiak Color Guard</span></a>
      <button class="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">${svg('<path d="M4 7h16M4 12h16M4 17h16"/>', 22)}</button>
      <nav class="nav" id="nav">${nav.map(([h, l, k]) => `<a href="${h}"${k === current ? ' aria-current="page"' : ""}>${l}</a>`).join("")}</nav>
    </div></div>`;
  const mb = document.querySelector(".menu-btn"), nv = document.getElementById("nav");
  mb.addEventListener("click", () => { const o = nv.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

  document.getElementById("foot").innerHTML = `
    <div class="wrap">
      <div class="brandline"><img src="assets/knight-shield.png" alt=""><div><strong>Kamiak High School Color Guard</strong><small>Mukilteo, WA · Go Knights</small></div></div>
      <small>Questions? Ask your section tech.</small>
    </div>`;

  /* YouTube */
  const ytId = (v) => {
    if (!v) return "";
    const m = String(v).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : "");
  };
  const playerHTML = (id, label) => id
    ? `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1" title="${esc(label)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`
    : `<div class="empty"><span class="play">${PLAY}</span>Video coming soon</div>`;

  /* builds a player with a Front | Side toggle inside el */
  const mountPlayer = (el, item) => {
    const views = [["Front", ytId(item.front)], ["Side", ytId(item.side)]];
    el.innerHTML = `<div class="player"></div>
      <div class="views" role="group" aria-label="Camera angle">${views.map(([l], i) => `<button type="button" aria-pressed="${i === 0}">${l} view</button>`).join("")}</div>`;
    const box = el.querySelector(".player"), btns = el.querySelectorAll(".views button");
    const show = (i) => { box.innerHTML = playerHTML(views[i][1], `${item.name}, ${views[i][0].toLowerCase()} view`); btns.forEach((b, j) => b.setAttribute("aria-pressed", i === j)); };
    btns.forEach((b, i) => b.addEventListener("click", () => show(i)));
    show(0);
  };

  const countSkills = (e) => [1, 2, 3].reduce((n, l) => n + (e.levels[l] || []).length, 0);

  /* home + library tiles */
  const tilesEl = document.getElementById("tiles");
  if (tilesEl) {
    tilesEl.innerHTML = D.equipment.map((e) => {
      const n = countSkills(e);
      return `<a class="tile" href="equipment.html?e=${e.id}">
        ${glyph(e.id)}
        <div><h3>${esc(e.name)}</h3><p>${esc(e.blurb)}</p></div>
        <div class="meta${n ? "" : " soon"}">${n ? `${n} skills<span aria-hidden="true">→</span>` : "Coming soon"}</div>
      </a>`;
    }).join("");
  }

  const blockEl = document.getElementById("block-player");
  if (blockEl) mountPlayer(blockEl, D.block);

  /* equipment page */
  if (page === "equipment") {
    const id = new URLSearchParams(location.search).get("e") || "flag";
    const eq = D.equipment.find((x) => x.id === id) || D.equipment[0];
    document.title = `${eq.name} | KCG Technique Library`;
    document.getElementById("eq-name").textContent = eq.name;

    const tabs = document.querySelectorAll(".levels button");
    const groupsEl = document.getElementById("groups");

    const render = (level) => {
      tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.level == level));
      const skills = eq.levels[level] || [];
      if (!skills.length) { groupsEl.innerHTML = `<div class="empty-state">Level ${level} ${esc(eq.name.toLowerCase())} videos are coming soon.</div>`; return; }
      const groups = [];
      skills.forEach((s, i) => { let g = groups.find((x) => x.name === s.group); if (!g) groups.push(g = { name: s.group, items: [] }); g.items.push({ ...s, i }); });
      groupsEl.innerHTML = groups.map((g) => `
        <section>
          <div class="group-h"><h2>${esc(g.name)}</h2><span>${g.items.length} ${g.items.length === 1 ? "skill" : "skills"}</span></div>
          <div class="cards">${g.items.map((s) => {
            const has = ytId(s.front) || ytId(s.side);
            return `<article class="skill" data-i="${s.i}">
              <button type="button" aria-expanded="false" aria-controls="sk-${s.i}">
                <span class="thumb"><span class="dot">${PLAY}</span><span class="tag">${has ? "2 views" : "Soon"}</span></span>
                <span><span class="name">${esc(s.name)}</span><span class="focus" style="display:block">${esc(s.focus)}</span></span>
                <span class="chev">${svg('<path d="M6 9l6 6 6-6"/>', 20)}</span>
              </button>
              <div class="body" id="sk-${s.i}"></div>
            </article>`;
          }).join("")}</div>
        </section>`).join("");
      groupsEl.querySelectorAll(".skill").forEach((card) => {
        const btn = card.querySelector("button"), body = card.querySelector(".body");
        btn.addEventListener("click", () => {
          const open = card.classList.toggle("open");
          btn.setAttribute("aria-expanded", open);
          if (open) mountPlayer(body, skills[card.dataset.i]); else body.innerHTML = "";
        });
      });
    };

    const fromHash = () => { const m = location.hash.match(/^#level-([123])$/); return m ? +m[1] : 1; };
    tabs.forEach((t) => t.addEventListener("click", () => { history.replaceState(null, "", "#level-" + t.dataset.level); render(+t.dataset.level); }));
    window.addEventListener("hashchange", () => render(fromHash()));
    render(fromHash());
  }
}
