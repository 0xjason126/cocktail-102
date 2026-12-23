let mood = "随心";
const editors = featured.slice();
const ratings = new Map(store.get("ratings", []));
const moods = ["随心","清爽","果香","醇厚","无酒精"];
const preference = new Map();
function refreshHome() {
  preference.clear();
  for (const drink of ALL()) {
    const weight = ratings.get(drink.n) ?? (favs.has(drink.n) ? 1 : 0);
    for (const flavor of drink.f) preference.set(flavor, (preference.get(flavor) || 0) + weight);
  }
  const available = new Set(stock.map(ingredient));
  featured = [...editors, ...DRINKS.filter(drink => !editors.includes(drink)), ...SOFT]
    .filter(drink => mood === "随心" || drink.b === mood || drink.f.includes(mood))
    .map(drink => {
      const {missing,hits,broad} = rankDrink(drink, available);
      const cabinetScore = !stock.length ? 0 : !missing.length ? 100 : hits || broad ? 40 - missing.length * 3 : 0;
      const taste = drink.f.reduce((score, flavor) => score + Math.sign(preference.get(flavor) || 0), 0);
      return {drink, score:cabinetScore + taste + 4 * (ratings.get(drink.n) || 0)};
    }).sort((first,second) => second.score - first.score)
    .slice(0,6).map(item => item.drink);
  position = 0;
  showFeature(0);
}
function explainPick(drink) {
  const {missing,hits,broad} = rankDrink(drink);
  const reason = drink.f.find(flavor => preference.get(flavor) > 0);
  return [stock.length && !missing.length ? "材料齐了" : stock.length && (hits || broad) ? "待确认 " + missing.length + " 项" : reason ? "偏爱" + reason : drink.i.length + " 种材料", drink.m].join(" · ");
}
function personal(title, content) {
  const panel = document.createElement("dialog");
  panel.className = "personal";
  panel.setAttribute("aria-label",title);
  panel.innerHTML = `<button class="close" aria-label="关闭">×</button><h2>${esc(title)}</h2>${content}`;
  document.body.append(panel);
  panel.onclose = () => panel.remove();
  panel.querySelector(".close").onclick = () => panel.close();
  panel.showModal();
  return panel;
}
function rateDrink(drink) {
  const panel = personal("这杯合口味吗？", `<p>${esc(drink.z)} · ${drink.f.map(esc).join(" / ")}</p>
    <div class="line">${["不喜欢","一般","喜欢"].map((word,index) => `<button class="chip" data-rate="${index-1}" aria-pressed="${ratings.get(drink.n) === index-1}">${word}</button>`).join("")}</div>
    <p>选择后会调整今晚的推荐。再次选择可撤销。</p>`);
  panel.querySelectorAll("[data-rate]").forEach(button => button.onclick = () => {
    const rating = Number(button.dataset.rate);
    if (rating === ratings.get(drink.n)) ratings.delete(drink.n);
    else ratings.set(drink.n,rating);
    store.set("ratings",[...ratings]);
    refreshHome();
    panel.close();
    toast("口味偏好已更新");
  });
}
function openProfile() {
  const usage = store.get("usage",{});
  const favorite = [...preference].filter(([,amount]) => amount > 0).sort((first,second)=>second[1]-first[1]).slice(0,5);
  const panel = personal("我的风味", `<p>已评价 ${ratings.size} 款 · 收藏 ${favs.size} 款</p>
    ${favorite.map(([flavor,value]) => `<div class="line"><span>${esc(flavor)}</span><meter min="0" max="${favorite[0][1]}" value="${value}"></meter></div>`).join("") || "<p>收藏喜欢的酒，或在配方页记录口味。这里会慢慢浮现你偏爱的风味。</p>"}
    <h3>用量单位</h3><select aria-label="用量单位"><option value="ml">毫升 ml</option><option value="oz">美制液量盎司 oz</option></select>
    <h3>本机统计</h3><p>打开调制 ${usage.mix || 0} 次 · 打开聚会 ${usage.party || 0} 次。仅在此浏览器计数。</p>
    <h3>迁移到另一台设备</h3><p>备份包含酒柜、个人酒谱、收藏、喝过和口味。请妥善保管文件。</p>
    <div class="line"><button class="btn" id="backup">导出备份</button><button id="restore">从文件恢复</button></div><input hidden type="file" accept=".json"><p role="status"></p>`);
  const unit = panel.querySelector("select");
  unit.value = store.get("unit","ml");
  unit.onchange = () => store.set("unit",unit.value);
  $("#backup").onclick = () => {
    const data = {version:1,stock,mine,favs:[...favs],tried:[...tried],ratings:[...ratings],unit:unit.value};
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data)],{type:"application/json"}));
    link.download = "nocturne.json";
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  };
  const file = panel.querySelector("input");
  $("#restore").onclick = () => file.click();
  file.onchange = async () => {
    try {
      const backup = JSON.parse(await file.files[0].text());
      const strings = list => Array.isArray(list) && list.every(item => typeof item === "string");
      if (backup.version !== 1 || !["ml","oz"].includes(backup.unit) ||
        ![backup.stock,backup.favs,backup.tried].every(strings) ||
        !Array.isArray(backup.ratings) || !backup.ratings.every(pair => Array.isArray(pair) && typeof pair[0]==="string" && [-1,0,1].includes(pair[1])) ||
        !Array.isArray(backup.mine) || !backup.mine.every(drink => drink.c===3 && strings([drink.n,drink.z,drink.b,drink.m]) && strings(drink.f) &&
          /^#[a-f0-9]{6}$/i.test(drink.col) && strings(drink.steps ?? []) && Array.isArray(drink.i) &&
          drink.i.every(pair => Array.isArray(pair) && typeof pair[0]==="string" && ["number","string"].includes(typeof pair[1])))) throw Error();
      if (!confirm("恢复将覆盖本机数据。确认已保存原备份？")) return;
      for (const key of ["stock","mine","favs","tried","ratings","unit"]) store.set(key,backup[key]);
      location.reload();
    } catch { panel.querySelector("[role=status]").textContent = "无法恢复，请检查文件格式与可用空间。"; }
  };
}
$("#profile").onclick = openProfile;
$("#party").onclick = () => { recordUsage("party"); openParty(); };
$("#moods").innerHTML = moods.map(label => `<button class="chip" aria-pressed="${label===mood}">${label}</button>`).join("");
$("#moods").onclick = event => {
  if (!event.target.matches("button")) return;
  mood = event.target.textContent;
  for (const button of $("#moods").children) button.setAttribute("aria-pressed",button.textContent === mood);
  refreshHome();
};
refreshHome();
render();
route();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(()=>toast("离线缓存暂不可用"));
