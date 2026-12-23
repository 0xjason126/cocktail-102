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

const ALL = () => [...DRINKS, ...SOFT, ...mine];
const slug = n => n.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ibaUrl = d => "https://iba-world.com/iba-cocktail/" + slug(d.n) + "/";
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const photoOf = drink => drink.c === 3 ? null : PHOTOS[drink.n];
function drinkArt(drink, lazy = false) {
  const photo = photoOf(drink);
  if (!photo) return glassArt(drink);
  const slug = drink.n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `<img class="drink-photo" data-drink="${esc(drink.n)}" alt="" ${lazy ? 'loading="lazy"' : ''}
    src="${lazy ? "studio" : "photos"}/${slug}.webp" data-source="${lazy ? `photos/${slug}.webp` : `studio/${slug}.webp`}" decoding="async"
    onerror="if(this.dataset.source){this.src=this.dataset.source;delete this.dataset.source}else{this.outerHTML=glassArt(ALL().find(item=>item.n===this.dataset.drink))}">`;
}
function toast(msg) {
  const t = $($("#overlay").open ? "#notice" : "#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ---------- 筛选 chips ---------- */
function chipRow(el, items, isOn, onClick) {
  el.innerHTML = "";
  items.forEach(([label, count]) => {
    const b = document.createElement("button");
    b.className = "chip" + (isOn(label) ? " on" : "");
    b.innerHTML = esc(label) + (count != null ? `<span class="n">${count}</span>` : "");
    b.setAttribute("aria-pressed", isOn(label));
    b.onclick = () => onClick(label);
    el.appendChild(b);
  });
}
function renderChips() {
  const labels = ["全部", ...CATEGORIES.map(category => category.zh)];
  chipRow($("#catChips"), labels.map(label => [label]),
    label => labels.indexOf(label) === state.cat + 1,
    label => { state.cat = labels.indexOf(label) - 1; render(); });
  const pool = state.mineOnly ? mine : ALL();
  const flavors = [...new Set(pool.flatMap(drink => drink.f))];
  chipRow($("#flavorChips"), [["全部风味", null], ...flavors.map(f => [f, null])],
    l => (l === "全部风味" && !state.flavor) || l === state.flavor,
    l => { state.flavor = l === "全部风味" ? "" : l; render(); });
  const bases = [...new Set(pool.map(drink => drink.b))];
  chipRow($("#baseChips"), [["全部基酒"], ...bases.map(base => [base])],
    label => label === (state.base || "全部基酒"),
    label => { state.base = label === "全部基酒" ? "" : label; render(); });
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
function card(drink, index) {
  return `<button class="card" data-name="${esc(drink.n)}">
    <span class="art" style="--paper:${papers[index % papers.length]}">
      <span class="no">${drink.c === 3 ? "MINE" : "Nº " + String(index + 1).padStart(3, "0")}</span>
      <span class="marks">${favs.has(drink.n) ? "♥" : ""}${tried.has(drink.n) ? "✓" : ""}</span>
      ${drinkArt(drink, true)}
    </span>
    <strong>${esc(drink.z)}</strong>
    <span class="english">${esc(drink.n)}</span>
    <span class="tags">${[drink.b, ...drink.f.slice(0,2)].map(esc).join(" · ")}</span>
  </button>`;
}
const opening = ["Bramble", "Gin Basil Smash", "New York Sour", "Old Fashioned", "Paloma", "Negroni"];
function render() {
  renderChips();
  const all = ALL();
  const list = all.filter(matches);
  if (!state.q && state.cat < 0 && !state.base && !state.flavor && !state.favOnly && !state.triedOnly) {
    const rank = drink => opening.includes(drink.n) ? opening.indexOf(drink.n) : opening.length;
    list.sort((first, second) => rank(first) - rank(second));
  }
  const key = state.mineOnly ? "mine" : state.favOnly ? "fav" : state.triedOnly ? "tried" : "menu";
  document.querySelectorAll("[data-nav]").forEach(button =>
    button.setAttribute("aria-pressed", button.dataset.nav === key));
  $("#featured").hidden = key !== "menu" || !!state.q || state.cat >= 0 || !!state.base || !!state.flavor;
  $("#tonight").hidden = $("#featured").hidden;
  $("#catChips").hidden = state.mineOnly;
  $("#heading").textContent = {menu:"鸡尾酒图鉴", mine:"我的酒谱", fav:"我的收藏", tried:"喝过的酒"}[key];
  $("#count").textContent = list.length + " 款";
  $("#filter span").textContent = [state.base,state.flavor].filter(Boolean).join(" · ") || "筛选";
  $("#main").innerHTML = list.map(drink => card(drink, all.indexOf(drink))).join("");
  $("#empty").hidden = list.length > 0;
  $("#empty p").textContent = state.mineOnly && !mine.length ? "点击「收录酒谱」，记下你的第一杯。" :
    state.favOnly && !favs.size ? "在配方中点击「收藏」，就能在这里找到它。" :
    state.triedOnly && !tried.size ? "在配方中标记「喝过」，记录你的品尝经历。" : "没找到这杯酒。试试基酒名，或少选一种风味。";
  document.querySelectorAll(".card").forEach(button =>
    button.onclick = () => openDetail(all.find(drink => drink.n === button.dataset.name)));
  $("#stFav").textContent = favs.size || "";
  $("#stMine").textContent = mine.length || "";
  $("#stTried").textContent = tried.size || "";
}

/* ---------- 详情 ---------- */
function instructions(drink) {
  if (drink.steps?.length) return drink.steps;
  if (drink.c === 3) return [];
  const names = drink.i.map(([name]) => name.split("（")[0]).join("、");
  if (drink.m === "搅拌") return [
    "冰镇酒杯。把" + names + "量入调酒杯。",
    "加冰，沿杯壁平稳搅动，直到杯壁冰凉。",
    "用滤冰器挡住冰块，将酒滤入备好的杯子。"
  ];
  return [
    "冰镇酒杯。将" + names + "量入摇壶。",
    "加入冰块，扣紧壶盖，用力摇到壶身冰凉。",
    "滤去冰块，倒入冰镇好的酒杯。"
  ];
}

function portion(amount) { return formatAmount(amount, scale); }
let scale = 1, current = null;
function openDetail(d, recommendation = "") {
  if (!d) return;
  current = d; scale = 1;
  const isMine = d.c === 3;
  const steps = instructions(d);
  const warning = d.i.some(([name]) => /蛋清|蛋黄/.test(name)) ? "如使用生蛋，请选用经巴氏杀菌的蛋制品。" : "";
  $("#sheet").innerHTML = `
    <div class="art" style="--paper:${papers[(DRINKS.indexOf(d)+papers.length)%papers.length]}">
      <span class="grab"></span>
      <button class="close" aria-label="关闭" onclick="closeSheet()">✕</button>
      ${drinkArt(d)}
    </div>
    <div class="inner">
      <h2 id="title">${esc(d.z)}</h2>
      ${recommendation ? `<p class="match">${esc(recommendation)}</p>` : ""}
      <div class="en">${esc(d.n)}${isMine ? " · 我的酒谱" : " · " + (d.c===4 ? "Zero proof" : CATEGORIES[d.c].en)}</div>
      <p class="note">${esc(d.note || "")}</p>
      <div class="meta">
        <span class="tag base">基酒 · ${esc(d.b)}</span>
        <span class="tag">手法 · ${esc(d.m)}</span>
        ${d.f.map(f => `<span class="tag">${esc(f)}</span>`).join("")}
      </div>
      <div class="mixlinks">${steps.length ? '<button class="btn" id="begin">开始调制</button>' : ""}<button id="feedback">记录口味 ↗</button></div>
      <h4 class="lab">备料
        <span class="scale" style="float:right;letter-spacing:0">
          ${[1, 2].map(s => `<button data-s="${s}" aria-pressed="${s === 1}" class="${s === 1 ? "on" : ""}">${s} 份</button>`).join("")}
        </span>
      </h4>
      <table class="recipe" id="recipeTable"></table>
      ${warning ? `<p class="caution">${warning}</p>` : ""}
      ${steps.length ? `<section class="guide">
        <h3 class="lab">调制步骤 <small id="progress" aria-live="polite">0 / ${steps.length}</small></h3>
        ${steps.map((step,index) => `<button type="button" class="step" aria-pressed="false"><span>${index+1}</span>${esc(step)}</button>`).join("")}
      </section>` : ""}
      ${isMine
        ? `<div class="src">这是你收录的自创酒谱，保存在本机浏览器。</div>`
        : d.c === 4 ? `<div class="src">夜调原创 · 无酒精</div>` : `<div class="src">调制步骤根据 IBA 酒卡整理，操作提示为编辑补充。<br>
           出处：IBA 官方名单 · ${CATEGORIES[d.c].en} ——
           <a href="${ibaUrl(d)}" target="_blank" rel="noopener">查看 IBA 原卡 ↗</a>
           ${photoOf(d) ? `<br>照片：${esc(photoOf(d).author)} · ${esc(photoOf(d).license)} · <a href="${photoOf(d).source}" target="_blank" rel="noopener">Wikimedia Commons ↗</a>` : ""}</div>`}
      <div class="actions">
        <button class="btn ghost ${favs.has(d.n) ? "on" : ""}" id="favBtn">${favs.has(d.n) ? "★ 已收藏" : "☆ 收藏"}</button>
        <button class="btn ghost ${tried.has(d.n) ? "on" : ""}" id="triedBtn">${tried.has(d.n) ? "✓ 喝过了" : "标记喝过"}</button>
        <button class="btn" id="copyBtn">复制配方</button>
        ${!isMine && location.protocol.startsWith("http") ? `<button id="shareBtn">分享</button>` : ""}
        ${isMine ? `<button class="btn ghost" id="delBtn">删除</button>` : ""}
      </div>
    </div>`;
  if ($("#begin")) $("#begin").onclick = () => { recordUsage("mix"); startMix(d, scale); };
  $("#feedback").onclick = () => rateDrink(d);
  const checklist = [...$("#sheet").querySelectorAll(".step")];
  checklist.forEach((button, index) => button.onclick = () => {
    const done = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", done);
    button.querySelector("span").textContent = done ? "✓" : index + 1;
    const count = checklist.filter(item => item.getAttribute("aria-pressed") === "true").length;
    $("#progress").textContent = count === steps.length ? "调制完成" : count + " / " + steps.length;
  });
  const portrait = $("#sheet .drink-photo");
  if (portrait) {
    const backdrop = portrait.cloneNode(false);
    backdrop.className = "photo-backdrop";
    portrait.before(backdrop);
  }
  drawRecipe();
  $("#sheet").querySelectorAll(".scale button").forEach(b => b.onclick = () => {
    scale = +b.dataset.s;
    $("#sheet").querySelectorAll(".scale button").forEach(item => {
      item.classList.toggle("on", item === b);
      item.setAttribute("aria-pressed", item === b);
    });
    drawRecipe();
  });
  $("#favBtn").onclick = () => toggle(favs, d.n, "favs", "收藏");
  $("#triedBtn").onclick = () => toggle(tried, d.n, "tried", "喝过");
  $("#copyBtn").onclick = async () => {
    const text = `${d.z} ${d.n}\n` + d.i.map(([n, a]) =>
      `- ${n} ${portion(a)}`).join("\n")
      + (warning ? "\n" + warning : "")
      + steps.map((step,index) => "\n" + (index + 1) + ". " + step).join("")
      + `\n手法：${d.m}${d.c < 3 ? "\n出处：IBA 官方酒卡 " + ibaUrl(d) : ""}`;
    try { await navigator.clipboard.writeText(text); toast("配方已复制"); }
    catch { toast("复制失败，请长按手动复制"); }
  };
  if ($("#shareBtn")) $("#shareBtn").onclick = async () => {
    try {
      if (navigator.share) await navigator.share({title:d.z, url:location.href});
      else { await navigator.clipboard.writeText(location.href); toast("链接已复制"); }
    } catch (error) {
      if (error.name !== "AbortError") toast("请复制浏览器地址分享");
    }
  };
  const del = $("#delBtn");
  if (del) del.onclick = () => {
    if (del.textContent === "删除") { del.textContent = "确认删除"; return; }
    favs.delete(d.n); tried.delete(d.n);
    store.set("favs", [...favs]); store.set("tried", [...tried]);
    mine = mine.filter(x => x.n !== d.n); store.set("mine", mine);
    closeSheet(); render(); toast("已删除");
  };
  if (!isMine && location.hash !== "#" + slug(d.n)) history.pushState({recipe:true}, "", "#" + slug(d.n));
  $("#overlay").showModal();
  $("#sheet").scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function drawRecipe() {
  $("#recipeTable").innerHTML = current.i.map(([n, a], i) =>
    `<tr style="animation-delay:${i * 55}ms"><td>${esc(n)}</td><td class="amt">${esc(portion(a))}</td></tr>`).join("");
}
function toggle(set, name, key, label) {
  if (navigator.vibrate) navigator.vibrate(10);
  set.has(name) ? set.delete(name) : set.add(name);
  store.set(key, [...set]);
  if (key === "favs") refreshHome();
  toast(set.has(name) ? `已${label} · ${current.z}` : `取消${label} · ${current.z}`);
  $(key === "favs" ? "#favBtn" : "#triedBtn").textContent = key === "favs"
    ? (set.has(name) ? "★ 已收藏" : "☆ 收藏") : (set.has(name) ? "✓ 喝过了" : "标记喝过");
  $(key === "favs" ? "#favBtn" : "#triedBtn").classList.toggle("on", set.has(name));
  render();
}
function closeSheet() {
  $("#overlay").close();
  document.body.style.overflow = "";
  if (location.hash && history.state?.recipe) history.back();
  else if (location.hash) history.replaceState(null, "", location.href.split("#")[0]);
}
$("#overlay").oncancel = event => { event.preventDefault(); closeSheet(); };
$("#overlay").onclick = event => { if (event.target === $("#overlay")) closeSheet(); };
function route() {
  const drink = [...DRINKS,...SOFT].find(item => "#" + slug(item.n) === location.hash);
  if (drink) openDetail(drink);
  else if ($("#overlay").open) closeSheet();
}
window.addEventListener("popstate", route);

/* ---------- 随机 & 收录 ---------- */
$("#addBtn").onclick = () => {
  $("#sheet").innerHTML = `
    <div class="inner" style="padding-top:30px">
      <button class="close" aria-label="关闭" style="position:absolute" onclick="closeSheet()">✕</button>
      <h2 id="title">收录新酒谱</h2>
      <p class="note">把你爱喝的那杯记下来。只保存在这台设备的浏览器里。</p>
      <form class="add" id="addForm">
        <label>酒名 *<input name="z" required placeholder="比如：外婆的梅子酒特调"></label>
        <label>英文名（可选）<input name="n" placeholder="Grandma's Plum Highball"></label>
        <label>基酒<input name="b" placeholder="金酒 / 朗姆 / 威士忌…"></label>
        <label>手法
          <select name="m"><option>摇和</option><option>搅拌</option><option>直调</option><option>搅打</option></select></label>
        <label>风味标签（空格分隔）<input name="f" placeholder="偏酸 果香 清爽"></label>
        <label>配方 *（每行填写一种材料和用量）
        <textarea name="i" rows="5" required placeholder="金酒 45ml&#10;梅子酒 30ml&#10;苏打水 注满"></textarea></label>
        <label>一句短评<textarea name="note" rows="2" placeholder="第一口尝到什么？余味呢？"></textarea></label>
        <label>调制步骤（每行一步）<textarea name="steps" rows="3" placeholder="先把杯子装满冰&#10;倒入金酒和梅子酒&#10;最后沿杯壁添苏打水"></textarea></label>
        <button class="btn" type="submit">保存酒谱</button>
      </form>
    </div>`;
  $("#overlay").showModal();
  $("#sheet").scrollTop = 0;
  document.body.style.overflow = "hidden";
  $("#addForm").onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const z = fd.get("z").trim();
    const n = fd.get("n").trim() || z;
    if (!z || !fd.get("i").trim()) return toast("请填写酒名与配方");
    if (ALL().some(drink => drink.n === n)) return toast("酒名已存在，请换一个英文名");
    const items = fd.get("i").split("\n").map(s => s.trim()).filter(Boolean).map(line => {
      const m = line.match(/^(.*?)\s*([\d.]+)\s*ml$/i);
      if (m && m[1].trim() && Number(m[2]) > 0) return [m[1].trim(), Number(m[2])];
      const parts = line.match(/^(.+?)\s+([\d]+.*|注满|适量|少许)$/);
      return parts ? [parts[1],parts[2]] : [line, ""];
    });
    const cols = ["#b3402e", "#7d5a2e", "#5a7a4a", "#4a6a8a", "#8a5a7a", "#c97a3d"];
    mine.unshift({
      n, z, c: 3, b: fd.get("b").trim() || "自创", m: fd.get("m"),
      f: fd.get("f").trim().split(/\s+/).filter(Boolean),
      col: cols[mine.length % cols.length], i: items, steps: fd.get("steps").split("\n").map(line => line.trim()).filter(Boolean), note: fd.get("note").trim(),
    });
    store.set("mine", mine);
    closeSheet(); navigate("mine");
    toast("已收录 · " + z);
  };
};
$("#search").addEventListener("input", e => { state.q = e.target.value.trim(); render(); });

function navigate(key) {
  Object.assign(state,{q:"",base:"",flavor:"",cat:-1,mineOnly:key==="mine",favOnly:key==="fav",triedOnly:key==="tried"});
  $("#search").value = "";
  $("#options").hidden = true;
  $("#filter").setAttribute("aria-expanded", false);
  render();
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-nav]").forEach(button => button.onclick = () => navigate(button.dataset.nav));
$("#empty button").onclick = () => navigate("menu");
$("#filter").onclick = () => {
  $("#options").hidden = !$("#options").hidden;
  $("#filter").setAttribute("aria-expanded", !$("#options").hidden);
};
$("#reset").onclick = () => { state.base = state.flavor = ""; state.cat = -1; render(); };

let featured = ["Negroni", "Bramble", "Paloma", "Gin Basil Smash", "New York Sour", "Old Fashioned"]
  .map(name => DRINKS.find(drink => drink.n === name)).filter(Boolean);
let position = 0;
function showFeature(step) {
  position = (position + step + featured.length) % featured.length;
  const drink = featured[position];
  $("#feature").style.setProperty("--shift", step < 0 ? "-6%" : "6%");
  $("#feature").style.setProperty("--glow", drink.col);
  $("#feature").innerHTML = `<span class="copy">
    <span class="eyebrow">今夜推荐　/　TONIGHT</span>
    <b class="${drink.n.length > 9 ? "long" : ""}">${drink.n}</b><strong>${drink.z}</strong>
    <span class="flavors">${[drink.b,...drink.f].join(" · ")}</span>
    <span class="read">查看配方 <svg viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg></span></span>
    <span class="poster">${drinkArt(drink)}</span>`;
  $("#feature").onclick = () => openDetail(drink);
  $("#page").textContent = (position+1) + " / " + featured.length;
  $("#reason").textContent = explainPick(drink);
  $(".pager").hidden = featured.length < 2;
}
$("#prev").onclick = () => showFeature(-1);
$("#next").onclick = () => showFeature(1);
let startX, startY;
$("#feature").ontouchstart = event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; };
$("#feature").ontouchend = event => {
  const delta = event.changedTouches[0].clientX - startX;
  if (Math.abs(delta) > Math.max(50, Math.abs(event.changedTouches[0].clientY - startY))) { event.preventDefault(); showFeature(Math.sign(-delta)); }
};
