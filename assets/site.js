{
  const D = window.KCG;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const page = document.body.dataset.page;

  const ICONS = {
    flag: '<path d="M5 21V3"/><path d="M5 4c4-2 7 2 11 0v9c-4 2-7-2-11 0"/>',
    rifle: '<path d="M4 20 18 6"/><path d="M15 3l6 6"/><path d="M7 14l3 3"/>',
    sabre: '<path d="M5 19 19 5"/><path d="M16 4l4 4"/><path d="M4 16l4 4"/><path d="M3 21l2-2"/>',
    dance: '<circle cx="13" cy="4" r="2"/><path d="M13 7v6l4 7"/><path d="M13 13l-5 7"/><path d="M8 9l5-2 5 3"/>'
  };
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
        <div class="ico" aria-hidden="true">${esc(e.name.charAt(0))}</div>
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
