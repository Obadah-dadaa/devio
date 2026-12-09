/* =========================================================
   Booking: details first (the Contact form), then a calendar, a review, and the booking.
   Open days and times come from the API; a booking is only real once the API answers 201.
   ========================================================= */
(() => {
  const locale = () => (lang === "ar" ? "ar-AE-u-nu-latn" : "en-GB");
  const fmt = (d, o) => new Intl.DateTimeFormat(locale(), o).format(d);
  const key = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const MEETING_MS = 30 * 60 * 1000;

  // the calendar runs on Dubai's date, whatever the visitor's clock says
  const [y, m, d0] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(new Date()).split("-");
  const today = new Date(+y, m - 1, +d0);
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
  const last = new Date(today); last.setDate(last.getDate() + 45);
  // Dubai is UTC+4 all year
  const slotDate = (d, time) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), +time.slice(0, 2) - 4, +time.slice(3)));
  const sameZone = () => new Date().getTimezoneOffset() === -240;

  // one booking per device, kept in this browser until the meeting has passed; the API enforces it per contact
  const KEY = "devio-booking";
  function mine() {
    try {
      const b = JSON.parse(localStorage.getItem(KEY) || "null");
      if (b && slotDate(new Date(b.day), b.t).getTime() + MEETING_MS > Date.now()) return b;
      localStorage.removeItem(KEY);
    } catch (_) {}
    return null;
  }
  const saveMine = (b) => { try { localStorage.setItem(KEY, JSON.stringify(b)); } catch (_) {} };

  /* availability: a Map of "YYYY-MM-DD" -> [{ time, booked }]; days the API leaves out are closed */
  let avail = null;
  let failed = false;
  let pending = null;
  function loadAvail() {
    pending ||= api(`/availability?from=${key(tomorrow)}&to=${key(last)}`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((days) => { avail = new Map(days.map((day) => [day.date, day.slots])); failed = false; })
      .catch(() => { failed = true; })
      .finally(() => { pending = null; });
    return pending;
  }
  const slotsFor = (d) => avail?.get(key(d)) ?? null;
  const freeCount = (slots) => slots.filter((x) => !x.booked).length;
  const status = (d) => {
    const s = slotsFor(d);
    if (!s) return "closed";
    const n = freeCount(s);
    return n === 0 ? "full" : n <= 2 ? "few" : "open";
  };
  function firstFree() {
    for (let d = new Date(tomorrow); d <= last; d.setDate(d.getDate() + 1)) {
      const f = slotsFor(d)?.find((x) => !x.booked);
      if (f) return { day: new Date(d), time: f.time };
    }
    return null;
  }

  const dlg = document.getElementById("booking");
  const $ = (s) => dlg.querySelector(s);
  const calEl = $(".bk-cal"), daysEl = $(".bk-days"), dowEl = $(".bk-dow"), stripEl = $(".bk-strip"), monthEl = $(".bk-month-label");
  const prevBtn = $(".bk-prev"), nextBtn = $(".bk-next-month"), slotsEl = $(".bk-slots"), dayLabel = $(".bk-day-label");
  const scroller = $(".bk-scroll"), body = $(".bk-body"), pickStep = $(".bk-pick"), form = $(".bk-form");
  const doneStep = $(".bk-done"), mineStep = $(".bk-mine:not(.bk-down)"), downStep = $(".bk-down"), alertEl = $(".bk-alert");
  const summary = $(".bk-summary-text");
  let view = new Date(today.getFullYear(), today.getMonth(), 1);
  let picked = null;
  let pickedTime = null;

  const note = (msg) => { alertEl.hidden = !msg; alertEl.textContent = msg || ""; };
  const dayAria = (d, st, s) => `${fmt(d, { weekday: "long", day: "numeric", month: "long" })}, ${
    st === "closed" ? t("closed") : st === "full" ? t("full") : t("free")(freeCount(s))}`;

  function renderMonth() {
    monthEl.textContent = fmt(picked && matchMedia("(max-width: 720px)").matches ? picked : view, { month: "long", year: "numeric" });
    // 1 Jan 2024 was a Monday: the week starts on Monday, as in the UAE
    dowEl.innerHTML = Array.from({ length: 7 }, (_, i) => `<span>${fmt(new Date(2024, 0, 1 + i), { weekday: "short" })}</span>`).join("");
    const lead = (view.getDay() + 6) % 7;
    const count = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    let html = "<span></span>".repeat(lead);
    for (let n = 1; n <= count; n++) {
      const d = new Date(view.getFullYear(), view.getMonth(), n);
      const st = status(d);
      html += `<button type="button" class="bk-day is-${st}${+d === +today ? " is-today" : ""}" data-d="${+d}"
        aria-pressed="${!!picked && +picked === +d}" ${st === "closed" || st === "full" ? "disabled" : ""}
        aria-label="${dayAria(d, st, slotsFor(d))}"><span>${n}</span></button>`;
    }
    daysEl.innerHTML = html;
    prevBtn.disabled = view <= new Date(today.getFullYear(), today.getMonth(), 1);
    nextBtn.disabled = new Date(view.getFullYear(), view.getMonth() + 1, 1) > last;
  }

  // phones get a row of working days to swipe through instead of a month grid
  function renderStrip() {
    let html = "";
    for (let d = new Date(tomorrow); d <= last; d.setDate(d.getDate() + 1)) {
      const st = status(d);
      if (st === "closed") continue;
      html += `<button type="button" class="bk-chip is-${st}" data-d="${+d}" aria-pressed="${!!picked && +picked === +d}"
        ${st === "full" ? "disabled" : ""} aria-label="${dayAria(d, st, slotsFor(d))}">
        <span class="c-dow">${fmt(d, { weekday: "short" })}</span><span class="c-num">${d.getDate()}</span><span class="c-mon">${fmt(d, { month: "short" })}</span></button>`;
    }
    stripEl.innerHTML = html;
    const on = stripEl.querySelector('[aria-pressed="true"]');
    if (on) stripEl.scrollLeft += on.getBoundingClientRect().left - stripEl.getBoundingClientRect().left - (stripEl.clientWidth - on.offsetWidth) / 2;
  }

  function renderSlots() {
    calEl.setAttribute("aria-busy", String(!avail && !failed));
    if (!avail) { dayLabel.textContent = ""; slotsEl.innerHTML = failed ? "" : `<p class="bk-wait" role="status">${t("loading")}</p>`; return; }
    if (!picked) { dayLabel.textContent = ""; slotsEl.innerHTML = ""; return; }
    dayLabel.textContent = fmt(picked, { weekday: "long", day: "numeric", month: "long" });
    slotsEl.innerHTML = slotsFor(picked).map(({ time, booked }) => {
      const local = sameZone() ? "" : `<small>${t("your")} ${fmt(slotDate(picked, time), { hour: "2-digit", minute: "2-digit" })}</small>`;
      return `<button type="button" class="bk-slot" data-t="${time}" ${booked ? "disabled" : ""}><span>${time}</span>${booked ? `<small>${t("booked")}</small>` : local}</button>`;
    }).join("");
  }

  const whenOf = (day, time) => `${fmt(day, { weekday: "short", day: "numeric", month: "short" })} · ${time}`;
  function renderMine() {
    const b = mine();
    const when = $(".bk-mine-when");
    when.hidden = !b;
    if (b) when.textContent = t("at")(whenOf(new Date(b.day), b.t));
  }

  function show(step) {
    dlg.dataset.step = step;
    const panels = { pick: pickStep, form, done: doneStep, mine: mineStep, down: downStep };
    Object.entries(panels).forEach(([k, el]) => { el.hidden = k !== step; });
    body.hidden = step === "mine" || step === "down";
    note();
    const now = panels[step];
    now.classList.remove("bk-enter");
    void now.offsetWidth; // restart the entrance
    now.classList.add("bk-enter");
    scroller.scrollTo({ top: 0 });
  }
  function renderAll() { renderMonth(); renderStrip(); renderSlots(); renderMine(); }

  function pickDay(d) {
    picked = d;
    view = new Date(d.getFullYear(), d.getMonth(), 1);
    renderMonth(); renderStrip(); renderSlots();
    if (dlg.dataset.step !== "pick") show("pick");
  }
  // the review step: the time they picked and the details they gave in Contact
  function fillSummary() {
    summary.textContent = whenOf(picked, pickedTime);
    $(".bk-sum-who").textContent = `${who.name} · ${who.contact}`;
    $(".bk-sum-need").textContent = who.needLabel();
    $(".bk-sum-msg").textContent = who.msg;
    $(".bk-sum-msg-row").hidden = !who.msg;
  }
  function pickTime(time) {
    pickedTime = time;
    fillSummary();
    show("form");
    form.querySelector('button[type="submit"]').focus({ preventScroll: true });
  }

  daysEl.addEventListener("click", (e) => { const b = e.target.closest(".bk-day"); if (b && !b.disabled) pickDay(new Date(+b.dataset.d)); });
  stripEl.addEventListener("click", (e) => { const b = e.target.closest(".bk-chip"); if (b && !b.disabled) pickDay(new Date(+b.dataset.d)); });
  prevBtn.addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); renderMonth(); });
  nextBtn.addEventListener("click", () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); renderMonth(); });
  slotsEl.addEventListener("click", (e) => { const b = e.target.closest(".bk-slot"); if (b && !b.disabled) pickTime(b.dataset.t); });
  $(".bk-change").addEventListener("click", () => show("pick"));
  $(".bk-edit").addEventListener("click", () => { close(); toForm(); });

  /* Contact: details and what they need come first, then the calendar */
  const ctForm = document.getElementById("ctForm");
  let who = null;
  const contactOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^[\d\s+-]{8,20}$/.test(v);
  // label above, error next to the field
  const setErr = (field, errKey) => {
    field.classList.toggle("has-error", !!errKey);
    field.querySelector("input:not([type=radio]), textarea")?.setAttribute("aria-invalid", String(!!errKey));
    const err = field.querySelector(".field-error");
    err.hidden = !errKey;
    err.dataset.key = errKey || "";
    err.textContent = errKey ? t(errKey) : "";
  };
  function toForm() {
    ctForm.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    setTimeout(() => (ctForm.querySelector(".has-error input") || ctForm.elements.ctName).focus({ preventScroll: true }), reduceMotion.matches ? 0 : 500);
  }
  // a time picked from the hero shortcut is held for them while they fill in the form
  const pickedNote = ctForm.querySelector(".ct-picked");
  function renderPicked() {
    pickedNote.hidden = !pickedTime;
    if (pickedTime) pickedNote.querySelector(".ct-picked-t").textContent = `${t("held")} ${whenOf(picked, pickedTime)}`;
  }
  pickedNote.querySelector("button").addEventListener("click", () => { pickedTime = null; renderPicked(); });
  ctForm.addEventListener("input", (e) => {
    const field = e.target.closest(".field");
    if (field?.classList.contains("has-error")) setErr(field, null);
  });
  ctForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = ctForm.elements.ctName;
    const contact = ctForm.elements.ctContact;
    const need = ctForm.querySelector('input[name="ctNeed"]:checked');
    setErr(name.closest(".field"), name.value.trim() ? null : "errName");
    setErr(contact.closest(".field"), contactOk(contact.value.trim()) ? null : "errContact");
    setErr(ctForm.querySelector(".ct-need"), need ? null : "errNeed");
    const bad = ctForm.querySelector(".has-error input");
    if (bad) { bad.focus(); return; }
    who = {
      name: name.value.trim(), contact: contact.value.trim(), msg: ctForm.elements.ctMsg.value.trim(),
      need: need.value, // always the English value, whatever the page language
      needLabel: () => need.nextElementSibling.textContent, gotcha: ctForm.elements._gotcha.value,
    };
    // the held time may have gone while they typed; then they simply pick again
    const held = pickedTime && slotsFor(picked)?.some((x) => x.time === pickedTime && !x.booked);
    open(held ? "confirm" : "pick");
  });

  // confirm: busy while the API answers; only a 201 counts as booked
  async function refreshAfter(msg) {
    await loadAvail();
    pickedTime = null;
    renderAll();
    if (failed) { show("down"); return; }
    show("pick");
    note(msg);
  }
  function showBooked() {
    saveMine({ day: +picked, t: pickedTime, contact: who.contact });
    $(".bk-done-text").textContent = t("done")(who.contact, whenOf(picked, pickedTime));
    // the booking card, laid out like a calendar page
    $(".t-dow").textContent = fmt(picked, { weekday: "short" });
    $(".t-day").textContent = picked.getDate();
    $(".t-mon").textContent = fmt(picked, { month: "short" });
    $(".t-time").textContent = pickedTime;
    show("done");
    ctForm.reset();
    who = null;
    pickedTime = null;
    renderPicked();
    loadAvail().then(refresh);
  }
  function showInvalid(errors) {
    const fields = { name: ["ctName", "errName"], contact: ["ctContact", "errContact"] };
    const inForm = Object.keys(errors).filter((k) => k in fields || k === "need");
    if (!inForm.length) return refreshAfter(t("taken")); // date or time: the slot is no longer open
    inForm.forEach((k) => (k === "need"
      ? setErr(ctForm.querySelector(".ct-need"), "errNeed")
      : setErr(ctForm.elements[fields[k][0]].closest(".field"), fields[k][1])));
    close();
    toForm();
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    if (btn.disabled) return; // one press, one booking
    if (mine()) { show("mine"); renderMine(); return; }
    if (!who) { close(); toForm(); return; }
    const label = btn.querySelector("span");
    const was = label.textContent;
    btn.disabled = true;
    label.textContent = t("busy");
    try {
      const res = await api("/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: who.name, contact: who.contact, need: who.need, message: who.msg, date: key(picked), time: pickedTime, _gotcha: who.gotcha }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 201) showBooked();
      else if (res.status === 409 && /already/i.test(data.message)) { show("mine"); renderMine(); }
      else if (res.status === 409) await refreshAfter(t("taken"));
      else if (res.status === 422 && data.errors) await showInvalid(data.errors);
      else if (res.status === 429) note(t("tooMany"));
      else show("down");
    } catch (_) {
      show("down"); // no answer at all
    } finally {
      btn.disabled = false;
      label.textContent = was;
    }
  });

  // open from every Book button; close with a short exit
  function open(step = "pick") {
    if (!mine()) {
      const f = firstFree();
      if (!picked && f) picked = f.day;
      if (picked) view = new Date(picked.getFullYear(), picked.getMonth(), 1);
    }
    dlg.classList.remove("is-closing", "is-settled");
    dlg.style.transform = "";
    dlg.showModal();
    document.documentElement.classList.add("nx-lock");
    renderAll();
    if (mine()) show("mine");
    else if (failed) show("down");
    else if (step === "confirm" && pickedTime) { fillSummary(); show("form"); }
    else show("pick");
    (dlg.querySelector('.bk-day[aria-pressed="true"]') || dlg.querySelector(".bk-close")).focus({ preventScroll: true });
    loadAvail().then(refresh);
  }
  // fresh availability arrived: update the hero line and, if the calendar is open, the calendar
  function refresh() {
    renderNext();
    if (!dlg.open) return;
    const step = dlg.dataset.step;
    if (failed && (step === "pick" || step === "form")) { show("down"); return; }
    if (!picked || !slotsFor(picked)) {
      picked = firstFree()?.day ?? null;
      if (picked) view = new Date(picked.getFullYear(), picked.getMonth(), 1);
    }
    renderAll();
  }
  function close() {
    if (!dlg.open || dlg.classList.contains("is-closing")) return;
    dlg.classList.remove("is-settled");
    dlg.classList.add("is-closing");
    setTimeout(() => { dlg.close(); dlg.classList.remove("is-closing"); }, reduceMotion.matches ? 0 : 200);
  }
  // once the entrance has played, hand transform to the swipe
  dlg.addEventListener("animationend", (e) => { if (e.target === dlg && !dlg.classList.contains("is-closing")) dlg.classList.add("is-settled"); });
  dlg.addEventListener("close", () => { document.documentElement.classList.remove("nx-lock"); dlg.classList.remove("is-settled"); });
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  dlg.querySelectorAll(".bk-close, .bk-done-btn").forEach((b) => b.addEventListener("click", close));
  document.addEventListener("click", (e) => {
    const cta = e.target.closest('a.btn-primary[href="#contact"], .bk-quick');
    if (!cta || dlg.contains(cta)) return;
    e.preventDefault();
    setMenu(false);
    if (mine()) { open(); return; } // already booked: show their booking
    if (cta.classList.contains("bk-quick")) {
      const f = firstFree();
      if (f) { picked = f.day; pickedTime = f.time; renderPicked(); }
    }
    toForm(); // details first, then the calendar
  });

  // phones: drag the sheet down by its handle or header to close it
  const sheet = matchMedia("(max-width: 720px)");
  let startY = null, dy = 0, t0 = 0;
  [$(".bk-grab"), $(".bk-head")].forEach((zone) => {
    zone.addEventListener("pointerdown", (e) => {
      if (!sheet.matches || e.target.closest("button")) return;
      startY = e.clientY; dy = 0; t0 = performance.now();
      zone.setPointerCapture(e.pointerId);
      dlg.style.transition = "none";
    });
    zone.addEventListener("pointermove", (e) => {
      if (startY === null) return;
      dy = Math.max(0, e.clientY - startY);
      dlg.style.transform = `translateY(${dy}px)`;
    });
    const end = () => {
      if (startY === null) return;
      startY = null;
      const fast = dy / Math.max(1, performance.now() - t0) > 0.6;
      dlg.style.transition = "transform .25s var(--ease-out)";
      if (dy > 120 || (fast && dy > 30)) {
        dlg.style.transform = "translateY(100%)";
        setTimeout(() => { dlg.close(); dlg.style.transform = ""; dlg.style.transition = ""; }, 250);
      } else {
        dlg.style.transform = "";
        setTimeout(() => { dlg.style.transition = ""; }, 250);
      }
    };
    zone.addEventListener("pointerup", end);
    zone.addEventListener("pointercancel", end);
  });

  // under the hero Book button: the next free time (one tap holds it), or this device's booking
  const quick = document.querySelector(".bk-quick");
  function renderNext() {
    const b = mine();
    const f = firstFree();
    quick.textContent = b ? `${t("mine")} ${whenOf(new Date(b.day), b.t)}`
      : f ? `${t("next")} ${fmt(f.day, { weekday: "short", day: "numeric", month: "short" })}, ${f.time}` : "";
    quick.parentElement.hidden = !quick.textContent;
    quick.parentElement.classList.toggle("is-mine", !!b);
  }
  // Contact: copy the email address; if the browser refuses, select it so a long-press or Ctrl+C works
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ct-copy");
    if (!btn) return;
    const done = () => {
      btn.textContent = t("copied");
      btn.classList.add("is-done");
      setTimeout(() => { btn.textContent = t("copy"); btn.classList.remove("is-done"); }, 2000);
    };
    const select = () => getSelection().selectAllChildren(btn.closest(".ct-row").querySelector("a"));
    navigator.clipboard?.writeText(btn.dataset.copy).then(done, select) ?? select();
  });

  langListeners.push(() => {
    renderNext();
    renderPicked();
    ctForm.querySelectorAll(".field-error:not([hidden])").forEach((err) => { err.textContent = t(err.dataset.key); });
    if (who && pickedTime) fillSummary();
    if (dlg.open) renderAll();
  });
  loadAvail().then(refresh);
})();
