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
  const nav = [["index.html", "Home", "home"], ["library.html", "Technique Library", "library"], ["behind-the-score.html", "Behind the score", "sheets"], ["staff.html", "Staff", "staff"]];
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
        <div><h3>${esc(e.name)}</h3><p>${esc(e.blurb)}</p></div>
        <div class="meta${n ? "" : " soon"}">${n ? `${n} skills<span aria-hidden="true">→</span>` : "Coming soon"}</div>
      </a>`;
    }).join("");
  }

  /* home: show of the month (a "coming soon" card until it has a video) */
  const sotmEl = document.getElementById("sotm");
  const sm = D.showOfTheMonth;
  if (sotmEl && sm) {
    const vid = ytId(sm.video);
    const items = (a) => (a || []).filter(Boolean);
    const look = items(sm.lookFor), favs = items(sm.favorites);
    const title = vid ? (sm.guard || sm.show || "This month's show") : "Coming soon";
    const sub = !vid ? "" : [sm.guard && sm.show ? `<em>${esc(sm.show)}</em>` : "", esc(sm.year || "")].filter(Boolean).join(" · ");
    const block = (h, a) => a.length ? `<div class="sotm-note"><h3>${h}</h3><ul>${a.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>` : "";
    sotmEl.innerHTML = `
      <div class="sotm-card glass">
        <div class="sotm-top">
          <div class="player">${playerHTML(vid, `${title}${sm.show && sm.guard ? `, ${sm.show}` : ""}`)}</div>
          <div class="sotm-txt">
            <div class="eyebrow">${esc(sm.label || "Show of the month")}${sm.month ? ` · ${esc(sm.month)}` : ""}</div>
            <h2>${esc(title)}</h2>
            ${sub ? `<p class="sotm-sub">${sub}</p>` : ""}
            <p class="sotm-lede">${vid ? "Watch this one on your own sometime this month. Here are a few notes from staff to go with it." : "Each month staff will pick a show for you to watch on your own, with a few notes to go with it."}</p>
            ${vid && sm.about ? `<p class="sotm-about">${esc(sm.about)}</p>` : ""}
          </div>
        </div>
        ${vid && (look.length || favs.length) ? `<div class="sotm-notes">${block("What to watch for", look)}${block("Staff favorites", favs)}</div>` : ""}
      </div>`;
    sotmEl.hidden = false;
  }

  const blockEl = document.getElementById("block-player");
  if (blockEl) mountPlayer(blockEl, D.block);

  /* equipment page */
  if (page === "equipment") {
    const id = new URLSearchParams(location.search).get("e") || "flag";
    const eq = D.equipment.find((x) => x.id === id) || D.equipment[0];
    document.body.dataset.set = eq.id; /* picks this equipment's drill chart wallpaper */
    document.title = `${eq.name} | KCG Technique Library`;
    document.getElementById("eq-name").textContent = eq.name;

    const tabs = document.querySelectorAll(".levels button");
    const groupsEl = document.getElementById("groups");
    const slug = (s) => String(s).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const wide = window.matchMedia("(min-width: 960px)");
    let level = 0, skills = [], openIdx = -1, pushed = false, lastFocus = null;

    /* the skill panel: a side panel on wide screens, a bottom sheet on phones */
    const scrim = document.createElement("div");
    scrim.className = "sheet-scrim";
    const panel = document.createElement("aside");
    panel.className = "sheet";
    panel.id = "skill-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-labelledby", "sheet-title");
    panel.hidden = scrim.hidden = true;
    document.body.append(scrim, panel);

    const list = (items, cls, tag = "ul") => items && items.length
      ? `<${tag} class="${cls}">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</${tag}>` : "";

    const fill = (i) => {
      const s = skills[i], prev = skills[i - 1], next = skills[i + 1];
      const focus = (s.focus || []).filter(Boolean);
      panel.innerHTML = `
        <div class="sheet-grab" aria-hidden="true"><span></span></div>
        <div class="sheet-head">
          <div>
            <div class="sheet-eyebrow">${esc(eq.name)} · Level ${level} · ${esc(s.group)}</div>
            <h2 id="sheet-title">${esc(s.name)}</h2>
          </div>
          <button type="button" class="sheet-close" aria-label="Close">${svg('<path d="M6 6l12 12M18 6L6 18"/>', 20)}</button>
        </div>
        <div class="sheet-body">
          <div class="sheet-video"></div>
          ${s.counts ? `<p class="sheet-counts"><span>Counts</span>${esc(s.counts)}</p>` : ""}
          <section><h3>What to focus on</h3>${focus.length ? list(focus, "tips", "ol") : `<p class="sheet-soon">Coming soon</p>`}</section>
          <nav class="sheet-nav" aria-label="More skills">
            ${prev ? `<button type="button" data-go="${i - 1}"><small>Previous</small>${esc(prev.name)}</button>` : "<span></span>"}
            ${next ? `<button type="button" data-go="${i + 1}" class="next"><small>Next</small>${esc(next.name)}</button>` : ""}
          </nav>
        </div>`;
      mountPlayer(panel.querySelector(".sheet-video"), s);
      panel.querySelector(".sheet-close").addEventListener("click", close);
      panel.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => open(+b.dataset.go)));
      panel.querySelector(".sheet-body").scrollTop = 0;
      groupsEl.querySelectorAll(".skill").forEach((c) => {
        const on = +c.dataset.i === i;
        c.classList.toggle("active", on);
        c.querySelector("button").setAttribute("aria-expanded", on);
      });
    };

    const show = (i) => {
      if (!skills[i]) return hide();
      const wasOpen = openIdx >= 0;
      openIdx = i;
      fill(i);
      if (!wasOpen) {
        panel.hidden = scrim.hidden = false;
        panel.setAttribute("aria-modal", !wide.matches);
        document.body.classList.add("sheet-open");
        requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("sheet-in")));
        panel.querySelector(".sheet-close").focus({ preventScroll: true });
      }
    };
    const hide = () => {
      if (openIdx < 0) return;
      openIdx = -1;
      document.body.classList.remove("sheet-in");
      groupsEl.querySelectorAll(".skill.active").forEach((c) => { c.classList.remove("active"); c.querySelector("button").setAttribute("aria-expanded", "false"); });
      const done = () => { if (openIdx < 0) { panel.hidden = scrim.hidden = true; panel.innerHTML = ""; document.body.classList.remove("sheet-open"); } };
      matchMedia("(prefers-reduced-motion: reduce)").matches ? done() : setTimeout(done, 320);
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    };

    /* the address bar tracks the open skill (#level-2/vertical-double), so the
       phone's back button closes the panel and staff can share a link to one skill */
    const open = (i) => {
      const url = `#level-${level}/${slug(skills[i].name)}`;
      if (openIdx < 0) { history.pushState({ sheet: 1 }, "", url); pushed = true; }
      else history.replaceState(history.state, "", url);
      show(i);
    };
    function close() {
      if (pushed) { pushed = false; history.back(); }
      else { history.replaceState(null, "", `#level-${level}`); hide(); }
    }

    scrim.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && openIdx >= 0) close(); });
    wide.addEventListener("change", () => panel.setAttribute("aria-modal", !wide.matches));

    /* swipe the sheet down to close it (phones) */
    let y0 = null, dy = 0, t0 = 0;
    panel.addEventListener("pointerdown", (e) => {
      if (wide.matches || !e.target.closest(".sheet-grab, .sheet-head") || e.target.closest("button")) return;
      y0 = e.clientY; dy = 0; t0 = Date.now(); panel.classList.add("dragging"); panel.setPointerCapture(e.pointerId);
    });
    panel.addEventListener("pointermove", (e) => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); panel.style.transform = `translateY(${dy}px)`; });
    const endDrag = () => {
      if (y0 === null) return;
      y0 = null; panel.classList.remove("dragging"); panel.style.transform = "";
      if (dy > 110 || (dy > 40 && dy / (Date.now() - t0) > 0.6)) close();
    };
    panel.addEventListener("pointerup", endDrag);
    panel.addEventListener("pointercancel", endDrag);

    const render = (lv) => {
      level = lv;
      tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.level == lv));
      skills = eq.levels[lv] || [];
      if (!skills.length) { groupsEl.innerHTML = `<div class="empty-state">Level ${lv} ${esc(eq.name.toLowerCase())} videos are coming soon.</div>`; return; }
      const groups = [];
      skills.forEach((s, i) => { let g = groups.find((x) => x.name === s.group); if (!g) groups.push(g = { name: s.group, items: [] }); g.items.push({ ...s, i }); });
      groupsEl.innerHTML = groups.map((g) => `
        <section>
          <div class="group-h"><h2>${esc(g.name)}</h2><span>${g.items.length} ${g.items.length === 1 ? "skill" : "skills"}</span></div>
          <div class="cards">${g.items.map((s) => {
            const has = ytId(s.front) || ytId(s.side);
            return `<article class="skill" data-i="${s.i}">
              <button type="button" aria-expanded="false" aria-controls="skill-panel">
                <span class="thumb"><span class="dot">${PLAY}</span><span class="tag">${has ? "2 views" : "Soon"}</span></span>
                <span class="name">${esc(s.name)}</span>
                <span class="chev">${svg('<path d="M9 6l6 6-6 6"/>', 20)}</span>
              </button>
            </article>`;
          }).join("")}</div>
        </section>`).join("");
      groupsEl.querySelectorAll(".skill > button").forEach((btn) => {
        btn.addEventListener("click", () => { lastFocus = btn; open(+btn.parentElement.dataset.i); });
      });
    };

    const sync = () => {
      const m = location.hash.match(/^#level-([123])(?:\/([\w-]+))?$/);
      const lv = m ? +m[1] : 1, sk = m && m[2];
      if (lv !== level) { hide(); render(lv); }
      const i = sk ? skills.findIndex((s) => slug(s.name) === sk) : -1;
      if (i >= 0) show(i); else hide();
    };
    tabs.forEach((t) => t.addEventListener("click", () => {
      if (openIdx >= 0) hide();
      pushed = false;
      history.replaceState(null, "", "#level-" + t.dataset.level);
      sync();
    }));
    window.addEventListener("popstate", () => { pushed = !!(history.state && history.state.sheet); sync(); });
    sync();
  }
}

/* home screen app: register the service worker (it never caches the staff page) */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

/* home page: a quiet hint to add the site to your home screen */
(() => {
  const box = document.getElementById("install");
  if (!box) return;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  let dismissed = false;
  try { dismissed = localStorage.getItem("kcg-install-dismissed") === "1"; } catch (e) {}
  if (standalone || dismissed) return;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const show = (text, button) => {
    box.innerHTML = `<img src="assets/icons/apple-touch-icon.png" alt=""><p><b>Keep it on your home screen</b>${text}</p>${button || ""}<button type="button" class="x" aria-label="Dismiss">&times;</button>`;
    box.hidden = false;
    box.querySelector(".x").addEventListener("click", () => { box.hidden = true; try { localStorage.setItem("kcg-install-dismissed", "1"); } catch (e) {} });
  };
  if (ios) { show("In Safari, tap Share, then Add to Home Screen."); return; }
  window.addEventListener("beforeinstallprompt", (ev) => {
    ev.preventDefault();
    show("Open the library like an app, right from your phone.", '<button type="button" class="btn light">Add</button>');
    box.querySelector(".btn").addEventListener("click", () => { ev.prompt(); ev.userChoice.finally(() => { box.hidden = true; }); });
  });
})();
