/* =========================================================
   Our work: an auto-playing slider, one project per slide.
   The projects written in index.html are the default (search engines read them, and the
   page works when the API is down). If the API answers, the slides are rebuilt from it.
   ========================================================= */
(() => {
  const wc = document.querySelector(".wc");
  const stage = wc.querySelector(".wc-stage");
  const fill = wc.querySelector(".wc-fill");
  const scrub = wc.querySelector(".wc-scrub");
  const tip = wc.querySelector(".wc-tip");
  const playBtn = wc.querySelector(".wc-play");
  const timer = wc.querySelector(".wc-timer i");
  const upName = wc.querySelector(".wc-upnext-name");
  let slides = [...stage.children];
  let N = slides.length;
  let current = 0;
  let projects = null; // set once the API has answered
  const nameOf = (i) => slides[i].querySelector(".wk-name").textContent;

  /* long descriptions stop after three lines; View more shows only where text was cut */
  const descOf = (btn) => document.getElementById(btn.getAttribute("aria-controls"));
  const label = (btn) => { btn.textContent = t(btn.getAttribute("aria-expanded") === "true" ? "wkLess" : "wkMore"); };
  const collapse = (btn) => { btn.setAttribute("aria-expanded", "false"); descOf(btn).classList.remove("is-open"); label(btn); };
  const readmore = () => [...wc.querySelectorAll(".wk-readmore")];
  function checkClamp() {
    readmore().forEach((btn) => {
      if (btn.getAttribute("aria-expanded") === "true") return;
      const d = descOf(btn);
      btn.hidden = d.scrollHeight <= d.clientHeight + 1;
    });
  }
  stage.addEventListener("click", (e) => {
    const btn = e.target.closest(".wk-readmore");
    if (!btn) return;
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    descOf(btn).classList.toggle("is-open", open);
    wc.classList.toggle("is-reading", open); // someone reading should not be moved on
    label(btn);
  });

  /* moving: the old slide leaves the way you are going, the new one arrives from the other side */
  const restartTimer = () => { timer.classList.remove("run"); void timer.offsetWidth; timer.classList.add("run"); };
  function go(i, way) {
    const next = (i + N) % N;
    if (next === current) return;
    const dir = way || (next > current ? 1 : -1);
    const from = slides[current];
    const to = slides[next];
    slides.forEach((s) => s.classList.remove("enter-next", "enter-prev", "leave-next", "leave-prev"));
    from.classList.remove("is-active");
    from.classList.add(dir > 0 ? "leave-next" : "leave-prev");
    from.inert = true;
    from.querySelectorAll(".wk-readmore").forEach(collapse);
    to.style.transform = "";
    to.classList.add("is-active", dir > 0 ? "enter-next" : "enter-prev");
    to.inert = false;
    current = next;
    wc.classList.remove("is-reading");
    render();
    checkClamp();
    restartTimer();
  }
  stage.addEventListener("animationend", (e) => {
    const s = e.target;
    if (s.parentElement !== stage) return;
    s.classList.remove("leave-next", "leave-prev", "enter-next", "enter-prev");
    s.style.transform = "";
  });

  function render() {
    fill.style.transform = `scaleX(${(current + 1) / N})`;
    scrub.setAttribute("aria-valuenow", current + 1);
    scrub.setAttribute("aria-valuetext", `${current + 1} / ${N}: ${nameOf(current)}`);
    upName.textContent = nameOf((current + 1) % N);
  }

  // one pair of arrows in the bar on wide screens, one on the picture on phones
  wc.querySelectorAll(".wc-prev").forEach((b) => b.addEventListener("click", () => go(current - 1, -1)));
  wc.querySelectorAll(".wc-next").forEach((b) => b.addEventListener("click", () => go(current + 1, 1)));
  wc.querySelector(".wc-upnext").addEventListener("click", () => go(current + 1, 1));
  wc.addEventListener("keydown", (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); const w = d * (isRtl() ? -1 : 1); go(current + w, w); }
    if (e.key === "Home") { e.preventDefault(); go(0, -1); }
    if (e.key === "End") { e.preventDefault(); go(N - 1, 1); }
  });

  /* the scrub line: tap to jump, drag to scrub, point to see which project is there */
  const indexAt = (x) => {
    const r = scrub.getBoundingClientRect();
    let f = (x - r.left) / r.width;
    if (isRtl()) f = 1 - f;
    return Math.max(0, Math.min(N - 1, Math.floor(f * N)));
  };
  let scrubbing = false;
  scrub.addEventListener("pointerdown", (e) => { scrubbing = true; scrub.setPointerCapture(e.pointerId); go(indexAt(e.clientX)); });
  scrub.addEventListener("pointermove", (e) => {
    const i = indexAt(e.clientX);
    const r = scrub.getBoundingClientRect();
    tip.textContent = nameOf(i);
    tip.style.left = `${Math.max(0, Math.min(r.width, e.clientX - r.left))}px`;
    if (scrubbing) go(i);
  });
  const stopScrub = () => { scrubbing = false; };
  scrub.addEventListener("pointerup", stopScrub);
  scrub.addEventListener("pointercancel", stopScrub);

  /* drag or swipe the slide itself */
  let drag = null;
  stage.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target.closest("a, button")) return;
    drag = { x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, locked: null };
  });
  stage.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (drag.locked === null && Math.hypot(dx, dy) > 6) {
      drag.locked = Math.abs(dx) > Math.abs(dy); // sideways moves the slider, up-down scrolls the page
      if (drag.locked) { stage.setPointerCapture(e.pointerId); wc.classList.add("is-dragging"); }
    }
    if (!drag.locked) return;
    drag.dx = dx;
    const s = slides[current];
    s.style.transform = `translateX(${dx * 0.6}px) rotate(${dx * 0.004}deg)`;
    s.style.opacity = String(1 - Math.min(Math.abs(dx) / stage.offsetWidth, 0.5));
  });
  const end = () => {
    if (!drag) return;
    const { dx, t: t0, locked } = drag;
    drag = null;
    wc.classList.remove("is-dragging");
    if (!locked) return;
    const s = slides[current];
    s.style.opacity = "";
    const fast = Math.abs(dx) / Math.max(1, performance.now() - t0) > 0.5;
    if ((fast && Math.abs(dx) > 30) || Math.abs(dx) > stage.offsetWidth * 0.18) {
      const w = (dx < 0 ? 1 : -1) * (isRtl() ? -1 : 1);
      go(current + w, w);
    } else {
      s.classList.add("snap-back"); // not far enough: spring back into place
      s.style.transform = "";
      setTimeout(() => s.classList.remove("snap-back"), 400);
    }
  };
  stage.addEventListener("pointerup", end);
  stage.addEventListener("pointercancel", end);

  /* auto-play: the timer line fills, then the next project comes in */
  let playing = !reduceMotion.matches;
  function setPlaying(on) {
    playing = on;
    wc.classList.toggle("is-paused", !on);
    playBtn.setAttribute("aria-pressed", String(!on));
    playBtn.setAttribute("aria-label", t(on ? "wkPause" : "wkPlay"));
    if (on) restartTimer();
  }
  playBtn.addEventListener("click", () => setPlaying(!playing));
  timer.addEventListener("animationend", () => { if (playing) go(current + 1, 1); });
  // pause while pointed at, used from the keyboard, or off screen
  wc.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") wc.classList.add("is-hover"); });
  wc.addEventListener("pointerleave", () => wc.classList.remove("is-hover"));
  wc.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) wc.classList.add("is-focus"); });
  wc.addEventListener("focusout", (e) => { if (!wc.contains(e.relatedTarget)) wc.classList.remove("is-focus"); });
  new IntersectionObserver(([e]) => wc.classList.toggle("is-seen", e.isIntersecting), { threshold: 0.35 }).observe(wc);

  /* slides rebuilt from the API */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const field = (p, key) => { // the Arabic text when there is some, else the English
    const v = lang === "ar" ? p[`${key}_ar`] : null;
    return v?.length ? v : p[`${key}_en`];
  };
  function slideHtml(p, i) {
    const name = field(p, "name");
    const badge = field(p, "badge");
    const href = /^https?:\/\//.test(p.url) ? p.url : "#";
    const img = p.image
      ? `<img class="wc-shot" src="${esc(new URL(p.image, apiBase))}" width="1600" height="1000"${i ? ' loading="lazy"' : ""} alt="${esc(name)}" draggable="false" />`
      : "";
    const film = p.slug === "tahselly"
      ? `<button class="text-link more-link" type="button" id="filmOpen"><svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5v9l7-4.5z"/></svg><span>${t("film")}</span></button>`
      : "";
    return `<li class="wc-slide${i === current ? " is-active" : ""}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${projects.length}"${i === current ? "" : " inert"}>
      <div class="wc-media">${img}</div>
      <div class="wk-brief">
        <p class="wk-meta wc-in"><span>${esc(field(p, "meta"))}</span>${badge ? ` <span class="wk-tag">${esc(badge)}</span>` : ""}</p>
        <h3 class="wk-name wc-in">${esc(name)}</h3>
        <div class="wk-desc-wrap wc-in"><p class="wk-desc" id="wk-d-${i}">${esc(field(p, "description"))}</p>
          <button class="wk-readmore" type="button" aria-expanded="false" aria-controls="wk-d-${i}" hidden></button></div>
        <ul class="gets wk-gets wc-in">${(field(p, "highlights") || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        <div class="wk-actions wc-in"><a class="text-link more-link" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(`${t("visit")}: ${name}`)}"><span>${t("visit")}</span> <svg class="btn-arrow btn-arrow-out" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11l6-6M6 5h5v5"/></svg></a>${film}</div>
      </div></li>`;
  }
  function mount() {
    stage.innerHTML = projects.map(slideHtml).join(""); // built first, so a bad record leaves the default slides alone
    slides = [...stage.children];
    N = slides.length;
    readmore().forEach(label);
    scrub.setAttribute("aria-valuemax", N);
    wc.classList.toggle("is-single", N < 2);
    render();
    checkClamp();
  }

  let resizeTimer;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(checkClamp, 150); });
  document.fonts?.ready.then(checkClamp);
  langListeners.push(() => {
    if (projects) mount();
    else { readmore().forEach(collapse); render(); checkClamp(); }
    setPlaying(playing);
  });
  slides.forEach((s, i) => { s.inert = i !== 0; });
  readmore().forEach(label);
  render();
  setPlaying(playing);

  api("/projects")
    .then((r) => (r.ok ? r.json() : []))
    .then((list) => {
      if (!Array.isArray(list) || !list.length) return;
      projects = list;
      current = 0;
      mount();
      restartTimer();
    })
    .catch(() => {}); // the projects in index.html stay
})();
