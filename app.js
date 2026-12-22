// 102 · 电子酒单 — 纯前端，无构建步骤。个人数据存 localStorage。
const $ = s => document.querySelector(s);
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("c102:" + k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem("c102:" + k, JSON.stringify(v)); },
};
let favs = new Set(store.get("favs", []));
let tried = new Set(store.get("tried", []));
let mine = store.get("mine", []); // 自创酒谱，结构同 DRINKS，c=3
const state = { q: "", cat: -1, flavor: "", base: "", mineOnly: false, favOnly: false, triedOnly: false };

const ALL = () => [...DRINKS, ...mine];
const slug = n => n.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ibaUrl = d => "https://iba-world.com/iba-cocktail/" + slug(d.n) + "/";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const artBg = col => `background:radial-gradient(circle at 82% 30%, ${col}66, transparent 55%),linear-gradient(150deg,#fff8ec,${col}40 70%,${col}59)`;
// 原创 SVG 酒杯插画：杯型按手法，酒液色按每款主色，装饰按风味——不用未授权的酒卡照片。
function glassArt(d) {
  const c = d.col, f = d.f.join(" ");
  const foam = /奶香|绵密/.test(f) ? `<ellipse cx="60" cy="38" rx="34" ry="7" fill="#fffaf0" opacity=".95"/>` : "";
  const bubbles = f.includes("气泡") ? [46, 60, 74].map((x, i) =>
    `<circle cx="${x}" cy="${88 - i * 16}" r="3" fill="#ffffff" opacity=".65"/>`).join("") : "";
  const garnish = f.includes("薄荷")
    ? `<ellipse cx="88" cy="26" rx="10" ry="5" fill="#5a8a4a" transform="rotate(-30 88 26)"/><ellipse cx="96" cy="34" rx="9" ry="4.5" fill="#6fa05a" transform="rotate(20 96 34)"/>`
    : f.includes("莓果") ? `<circle cx="92" cy="30" r="8" fill="#a52a3a"/><path d="M92 22 Q98 12 106 12" stroke="#5a7a3a" fill="none" stroke-width="2.5"/>`
    : /柑橘|偏酸/.test(f) ? `<circle cx="94" cy="32" r="11" fill="#f2a541" stroke="#fff3d6" stroke-width="3"/><path d="M94 21v22M83 32h22" stroke="#fff3d6" stroke-width="2"/>`
    : f.includes("咖啡") ? `<ellipse cx="90" cy="30" rx="7" ry="5" fill="#4a2e1e" transform="rotate(-25 90 30)"/>` : "";
  const straw = /热带|薄荷|气泡/.test(f) && d.m !== "搅拌"
    ? `<path d="M78 8 L66 52" stroke="#b3402e" stroke-width="5" stroke-linecap="round"/>` : "";
  const glass = {
    "摇和": `<path d="M22 34 Q60 86 98 34 Z" fill="${c}"/><path d="M18 30 Q60 92 102 30" fill="none" stroke="#8a7a66" stroke-width="3"/><path d="M60 78v34M40 118h40" stroke="#8a7a66" stroke-width="3.5" stroke-linecap="round"/>`,
    "搅拌": `<path d="M30 42h60l-6 72H36Z" fill="${c}"/><path d="M26 36h68l-7 84H33Z" fill="none" stroke="#8a7a66" stroke-width="3"/><rect x="42" y="56" width="20" height="20" rx="4" fill="#ffffff" opacity=".55" transform="rotate(14 52 66)"/><rect x="62" y="78" width="18" height="18" rx="4" fill="#ffffff" opacity=".45" transform="rotate(-10 71 87)"/>`,
    "直调": `<path d="M38 30h44l-4 88H42Z" fill="${c}"/><path d="M34 24h52l-5 100H39Z" fill="none" stroke="#8a7a66" stroke-width="3"/>`,
    "搅打": `<path d="M34 26q26 14 52 0l-6 34q14 22 2 58H38q-12-36 2-58Z" fill="${c}"/><path d="M30 20q30 16 60 0l-7 40q16 24 3 64H34q-13-40 3-64Z" fill="none" stroke="#8a7a66" stroke-width="3"/>`,
  }[d.m] || "";
  return `<svg class="glass" viewBox="0 0 120 132" aria-hidden="true">${straw}${glass}${bubbles}${foam}${garnish}</svg>`;
}

const photoOf = d => (typeof PHOTOS !== "undefined" && PHOTOS[d.n]) || null;
function artInner(d, bigText) {
  const p = photoOf(d);
  const visual = p
    ? `<img class="photo" src="${p.url}" alt="${esc(d.z)}" loading="lazy" onerror="this.remove()">`
    : glassArt(d);
  return `${visual}<span class="big serif">${esc(bigText)}</span>`;
}
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- 筛选 chips ---------- */
function chipRow(el, items, isOn, onClick) {
  el.innerHTML = "";
  items.forEach(([label, count]) => {
    const b = document.createElement("button");
    b.className = "chip" + (isOn(label) ? " on" : "");
    b.innerHTML = esc(label) + (count != null ? `<span class="n">${count}</span>` : "");
    b.onclick = () => onClick(label);
    el.appendChild(b);
  });
}
function renderChips() {
  const all = ALL();
  chipRow($("#catChips"),
    [["全部", all.length],
     ...CATEGORIES.map((c, i) => [c.zh, DRINKS.filter(d => d.c === i).length]),
     ["我的酒谱", mine.length]],
    l => l === "全部" ? state.cat === -1 && !state.mineOnly
       : l === "我的酒谱" ? state.mineOnly
       : state.cat === CATEGORIES.findIndex(c => c.zh === l),
    l => {
      state.mineOnly = l === "我的酒谱";
      state.cat = l === "全部" || state.mineOnly ? -1 : CATEGORIES.findIndex(c => c.zh === l);
      render();
    });
  const flavors = [...new Set(DRINKS.flatMap(d => d.f))];
  chipRow($("#flavorChips"), [["全部风味", null], ...flavors.map(f => [f, null])],
    l => (l === "全部风味" && !state.flavor) || l === state.flavor,
    l => { state.flavor = l === "全部风味" ? "" : l; render(); });
  const bases = [...new Set(DRINKS.map(d => d.b))];
  chipRow($("#baseChips"),
    [["全部基酒", null], ...bases.map(b => [b, null]), ["★ 我的收藏", favs.size], ["✓ 喝过", tried.size]],
    l => (l === "全部基酒" && !state.base && !state.favOnly && !state.triedOnly)
       || l === state.base || (l.startsWith("★") && state.favOnly) || (l.startsWith("✓") && state.triedOnly),
    l => {
      state.favOnly = l.startsWith("★"); state.triedOnly = l.startsWith("✓");
      state.base = l === "全部基酒" || state.favOnly || state.triedOnly ? "" : l;
      render();
    });
}

/* ---------- 列表 ---------- */
function matches(d) {
  if (state.mineOnly && d.c !== 3) return false;
  if (state.cat >= 0 && d.c !== state.cat) return false;
  if (state.flavor && !d.f.includes(state.flavor)) return false;
  if (state.base && d.b !== state.base) return false;
  if (state.favOnly && !favs.has(d.n)) return false;
  if (state.triedOnly && !tried.has(d.n)) return false;
  if (state.q) {
    const hay = [d.n, d.z, d.b, d.m, ...d.f, ...d.i.map(x => x[0])].join(" ").toLowerCase();
    if (!state.q.toLowerCase().split(/\s+/).every(w => hay.includes(w))) return false;
  }
  return true;
}
function card(d, idx) {
  const marks = [favs.has(d.n) ? "★ 收藏" : "", tried.has(d.n) ? "✓ 喝过" : ""]
    .filter(Boolean).map(m => `<span class="mark">${m}</span>`).join("");
  return `<button class="card reveal" data-name="${esc(d.n)}">
    <div class="art" style="${artBg(d.col)}">
      <span class="no">${d.c === 3 ? "MINE" : "No." + String(idx + 1).padStart(3, "0")}</span>
      <span class="marks">${marks}</span>
      ${artInner(d, d.z)}
    </div>
    <div class="body">
      <h3 class="serif">${esc(d.z)}</h3>
      <div class="en">${esc(d.n)} · ${esc(d.m)}</div>
      <p class="note">${esc(d.note || "")}</p>
      <div class="tags"><span class="tag base">${esc(d.b)}</span>${d.f.map(f => `<span class="tag">${esc(f)}</span>`).join("")}</div>
    </div>
  </button>`;
}
function render() {
  renderChips();
  const list = ALL().map((d, i) => [d, i]).filter(([d]) => matches(d));
  const groups = [[0], [1], [2], [3]].map(([c]) => [c, list.filter(([d]) => d.c === c)]);
  $("#main").innerHTML = groups.filter(([, g]) => g.length).map(([c, g]) => {
    const head = c === 3
      ? `<div class="sec-head"><h2 class="serif">我的酒谱</h2><span class="en">MY COLLECTION</span><p>你收录的配方，只存在这台设备上。</p></div>`
      : `<div class="sec-head"><h2 class="serif">${CATEGORIES[c].zh}</h2><span class="en">${CATEGORIES[c].en.toUpperCase()}</span><p>${CATEGORIES[c].desc}</p></div>`;
    return `<section>${head}<div class="grid">${g.map(([d, i]) => card(d, i)).join("")}</div></section>`;
  }).join("");
  $("#empty").hidden = list.length > 0;
  document.querySelectorAll(".card").forEach(el =>
    el.onclick = () => openDetail(ALL().find(d => d.n === el.dataset.name)));
  observeReveals();
  // stats
  $("#stTotal").textContent = DRINKS.length;
  $("#stFav").textContent = favs.size;
  $("#stTried").textContent = [...tried].filter(n => DRINKS.some(d => d.n === n)).length;
  $("#stMine").textContent = mine.length;
  const done = $("#stTried").textContent;
  $("#progBar").style.width = (done / DRINKS.length * 100) + "%";
  $("#progText").textContent = done == 0
    ? "102 款官方酒单，一杯一杯喝过去。"
    : `已打卡 ${done} / ${DRINKS.length} 款，还剩 ${DRINKS.length - done} 杯。`;
}

/* ---------- 详情 ---------- */
const METHOD_TEXT = {
  "摇和": "全部材料入摇壶，加冰大力摇和约 12 秒，滤入冰镇过的杯中。",
  "搅拌": "材料入调酒杯加冰，搅拌约 30 秒至充分冰镇稀释，滤入杯中。",
  "直调": "直接在杯中加冰调制，轻轻提拉搅拌均匀后出品。",
  "搅打": "全部材料与碎冰入搅拌机，搅打至冰沙状倒入杯中。",
};
let scale = 1, current = null;
function openDetail(d) {
  if (!d) return;
  current = d; scale = 1;
  const isMine = d.c === 3;
  $("#sheet").innerHTML = `
    <div class="art" style="${artBg(d.col)}">
      <span class="grab"></span>
      <button class="close" onclick="closeSheet()">✕</button>
      ${artInner(d, d.z)}
    </div>
    <div class="inner">
      <h2 class="serif">${esc(d.z)}</h2>
      <div class="en">${esc(d.n)}${isMine ? " · 我的酒谱" : " · " + CATEGORIES[d.c].en}</div>
      <p class="note">${esc(d.note || "")}</p>
      <div class="meta">
        <span class="tag base">基酒 · ${esc(d.b)}</span>
        <span class="tag">手法 · ${esc(d.m)}</span>
        ${d.f.map(f => `<span class="tag">${esc(f)}</span>`).join("")}
      </div>
      <h4 class="lab">配方 Recipe
        <span class="scale" style="float:right;letter-spacing:0">
          ${[1, 2].map(s => `<button data-s="${s}" class="${s === 1 ? "on" : ""}">×${s}</button>`).join("")}
        </span>
      </h4>
      <table class="recipe" id="recipeTable"></table>
      <h4 class="lab">做法 Method</h4>
      <p class="method">${METHOD_TEXT[d.m] || ""}</p>
      ${isMine
        ? `<div class="src">这是你收录的自创酒谱，保存在本机浏览器。</div>`
        : `<div class="src">✓ <b>已核对</b>：用量与 IBA 官网酒卡一致（2026-12-22 核对）。<br>
           出处：IBA 官方名单 · ${CATEGORIES[d.c].en} ——
           <a href="${ibaUrl(d)}" target="_blank" rel="noopener">查看 IBA 原卡 ↗</a>
           ${photoOf(d) ? `<br>照片：${esc(photoOf(d).author)} · ${esc(photoOf(d).license)} · <a href="${photoOf(d).source}" target="_blank" rel="noopener">Wikimedia Commons ↗</a>` : ""}</div>`}
      <div class="actions">
        <button class="btn ghost ${favs.has(d.n) ? "on" : ""}" id="favBtn">${favs.has(d.n) ? "★ 已收藏" : "☆ 收藏"}</button>
        <button class="btn ghost ${tried.has(d.n) ? "on" : ""}" id="triedBtn">${tried.has(d.n) ? "✓ 喝过了" : "标记喝过"}</button>
        <button class="btn" id="copyBtn">复制配方</button>
        ${isMine ? `<button class="btn ghost" id="delBtn">删除</button>` : ""}
      </div>
    </div>`;
  drawRecipe();
  $("#sheet").querySelectorAll(".scale button").forEach(b => b.onclick = () => {
    scale = +b.dataset.s;
    $("#sheet").querySelectorAll(".scale button").forEach(x => x.classList.toggle("on", x === b));
    drawRecipe();
  });
  $("#favBtn").onclick = () => toggle(favs, d.n, "favs", "收藏");
  $("#triedBtn").onclick = () => toggle(tried, d.n, "tried", "喝过");
  $("#copyBtn").onclick = async () => {
    const text = `${d.z} ${d.n}\n` + d.i.map(([n, a]) =>
      `- ${n} ${typeof a === "number" ? a * scale + " ml" : a}`).join("\n")
      + `\n手法：${d.m}${d.c !== 3 ? "\n出处：IBA 官方酒卡 " + ibaUrl(d) : ""}`;
    try { await navigator.clipboard.writeText(text); toast("配方已复制"); }
    catch { toast("复制失败，请长按手动复制"); }
  };
  const del = $("#delBtn");
  if (del) del.onclick = () => {
    mine = mine.filter(x => x.n !== d.n); store.set("mine", mine);
    closeSheet(); render(); toast("已删除");
  };
  $("#overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}
function drawRecipe() {
  $("#recipeTable").innerHTML = current.i.map(([n, a], i) =>
    `<tr style="animation-delay:${i * 55}ms"><td>${esc(n)}</td><td class="amt">${typeof a === "number" ? a * scale + " ml" : esc(a)}</td></tr>`).join("");
}
function toggle(set, name, key, label) {
  if (navigator.vibrate) navigator.vibrate(10);
  set.has(name) ? set.delete(name) : set.add(name);
  store.set(key, [...set]);
  toast(set.has(name) ? `已${label} · ${current.z}` : `取消${label} · ${current.z}`);
  openDetail(current); render();
}
function closeSheet() {
  $("#overlay").classList.remove("open");
  document.body.style.overflow = "";
}
$("#overlay").addEventListener("click", e => { if (e.target.id === "overlay") closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });

/* ---------- 随机 & 收录 ---------- */
$("#randomBtn").onclick = () => {
  const pool = ALL().filter(matches);
  const d = pool[Math.floor(Math.random() * pool.length)] || DRINKS[0];
  openDetail(d);
};
$("#addBtn").onclick = () => {
  $("#sheet").innerHTML = `
    <div class="inner" style="padding-top:30px">
      <button class="close" style="position:absolute" onclick="closeSheet()">✕</button>
      <h2 class="serif">收录新酒谱</h2>
      <p class="note">把你爱喝的那杯记下来。只保存在这台设备的浏览器里。</p>
      <form class="add" id="addForm">
        <label>酒名 *<input name="z" required placeholder="比如：外婆的梅子酒特调"></label>
        <label>英文名（可选）<input name="n" placeholder="Grandma's Plum Highball"></label>
        <label>基酒<input name="b" placeholder="金酒 / 朗姆 / 威士忌…"></label>
        <label>手法
          <select name="m"><option>摇和</option><option>搅拌</option><option>直调</option><option>搅打</option></select></label>
        <label>风味标签（空格分隔）<input name="f" placeholder="偏酸 果香 清爽"></label>
        <label>配方 *（一行一样，格式：材料 用量）</label>
        <textarea name="i" rows="5" required placeholder="金酒 45ml&#10;梅子酒 30ml&#10;苏打水 注满"></textarea>
        <label>一句短评<textarea name="note" rows="2" placeholder="这杯酒特别在哪？"></textarea></label>
        <button class="btn" type="submit">收录进我的酒单</button>
      </form>
    </div>`;
  $("#overlay").classList.add("open");
  document.body.style.overflow = "hidden";
  $("#addForm").onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const z = fd.get("z").trim();
    const n = (fd.get("n").trim() || z) + (mine.some(x => x.n === fd.get("n").trim()) ? " (" + Date.now() % 1000 + ")" : "");
    const items = fd.get("i").split("\n").map(s => s.trim()).filter(Boolean).map(line => {
      const m = line.match(/^(.*?)\s*([\d.]+)\s*ml$/i);
      return m ? [m[1], parseFloat(m[2])] : [line, ""];
    });
    const cols = ["#b3402e", "#7d5a2e", "#5a7a4a", "#4a6a8a", "#8a5a7a", "#c97a3d"];
    mine.unshift({
      n, z, c: 3, b: fd.get("b").trim() || "自创", m: fd.get("m"),
      f: fd.get("f").trim().split(/\s+/).filter(Boolean),
      col: cols[mine.length % cols.length], i: items, note: fd.get("note").trim(),
    });
    store.set("mine", mine);
    closeSheet(); state.mineOnly = true; state.cat = -1; render();
    toast("已收录 · " + z);
  };
};
$("#search").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });

/* ---------- 本期选酒 / 动效 / 底栏 ---------- */
const FEATURED = ["Negroni", "Margarita", "Espresso Martini", "Mojito", "Paper Plane", "Last Word"];
function renderFeatured() {
  $("#fTrack").innerHTML = FEATURED.map(n => DRINKS.find(d => d.n === n)).filter(Boolean).map(d => `
    <button class="f-card" data-name="${esc(d.n)}">
      <div class="art" style="${artBg(d.col)}">${photoOf(d)
        ? `<img class="photo" src="${photoOf(d).url}" alt="${esc(d.z)}" loading="lazy" onerror="this.remove()">`
        : glassArt(d)}</div>
      <div class="cap"><div class="z serif">${esc(d.z)}</div>
      <div class="e">${esc(d.n)} · ${d.f.join(" · ")}</div></div>
    </button>`).join("");
  document.querySelectorAll(".f-card").forEach(el =>
    el.onclick = () => openDetail(ALL().find(d => d.n === el.dataset.name)));
}
const io = ("IntersectionObserver" in window) ? new IntersectionObserver(es => {
  es.forEach((e, i) => { if (e.isIntersecting) {
    e.target.style.transitionDelay = (i % 3) * 70 + "ms";
    e.target.classList.add("in"); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -6% 0px" }) : null;
function observeReveals() {
  document.querySelectorAll(".reveal:not(.in)").forEach(el =>
    io ? io.observe(el) : el.classList.add("in"));
}
function setNav(key) {
  document.querySelectorAll("#bottomNav button").forEach(b =>
    b.classList.toggle("on", b.dataset.nav === key));
}
document.querySelectorAll("#bottomNav button").forEach(b => b.onclick = () => {
  const k = b.dataset.nav; setNav(k);
  if (k === "random") { $("#randomBtn").click(); return; }
  state.favOnly = k === "fav"; state.mineOnly = k === "mine"; state.triedOnly = false;
  if (k === "menu") { state.cat = -1; }
  render();
  document.querySelector(".toolbar").scrollIntoView({ behavior: "smooth" });
});
const _random = $("#randomBtn").onclick;
$("#randomBtn").onclick = e => {
  const btn = e.currentTarget;
  btn.classList.remove("spinning"); void btn.offsetWidth; btn.classList.add("spinning");
  if (navigator.vibrate) navigator.vibrate(12);
  setTimeout(_random, 260);
};
renderFeatured();
render();
