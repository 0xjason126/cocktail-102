const pantryNames = [
  "金酒|gin|杜松子酒|琴酒|金酒基酒", "伦敦干金酒|london dry gin|孟买蓝宝石|必富达|坦奎利",
  "伏特加|vodka|绝对伏特加|absolut", "龙舌兰|tequila|龙舌兰酒", "朗姆|rum|朗姆酒|兰姆酒",
  "白朗姆|白朗姆酒|white rum|百加得白朗姆", "威士忌|whiskey|whisky", "苏格兰威士忌|scotch",
  "波本威士忌|bourbon|波本|波本酒", "黑麦威士忌|rye|rye whiskey|黑麦", "白兰地|brandy",
  "干邑|cognac|轩尼诗|人头马", "金巴利|campari|金巴厘|康巴利", "阿佩罗|aperol|阿培罗",
  "甜红味美思|甜味美思|红味美思|sweet vermouth", "干味美思|dry vermouth|干苦艾",
  "君度橙酒|君度|cointreau", "橙皮利口酒|橙皮酒|triple sec", "柑曼怡橙酒|柑曼怡|grand marnier",
  "安高天娜苦精|angostura bitters|安格斯图拉苦精", "咖啡利口酒|咖啡酒|甘露咖啡酒|kahlua|kahlúa",
  "起泡酒|气泡酒|sparkling wine", "香槟|冰镇香槟|champagne", "普罗塞克起泡酒|普罗塞克|prosecco",
  "柠檬|lemon", "青柠|青柠檬|lime|莱姆", "青柠汁|莱姆汁|lime juice", "柠檬汁|lemon juice",
  "西柚汁|葡萄柚汁|grapefruit juice", "橙汁|orange juice", "苏打水|苏打|soda water|club soda",
  "姜汁啤酒|姜啤|ginger beer", "姜汁汽水|ginger ale", "糖浆|原味糖浆|simple syrup",
  "薄荷|薄荷叶|薄荷枝|新鲜薄荷枝|mint", "砂糖|白砂糖|糖|sugar", "清水|水|water",
  "姜片|鲜姜片|生姜", "蛋清|生蛋清|蛋白", "奶油|鲜奶油|冰鲜奶油|淡奶油",
  "库拉索橙酒|橙皮库拉索酒", "蜂蜜|生蜂蜜", "波本或黑麦威士忌|黑麦或波本威士忌",
  "黑樱桃利口酒|maraschino", "浓缩咖啡|espresso", "可乐|coke|cola", "红石榴糖浆|grenadine"
];
const pantryAliases = new Map();
for (const group of pantryNames) {
  const names = group.split("|");
  names.forEach(name => pantryAliases.set(name, names[0]));
}
function ingredient(name) {
  const key = name.trim().toLowerCase().replace(/（.*?）/g, "").replace(/^100%/, "")
    .replace(/^鲜榨?(?=.+汁$)/, "").replace(/\s+/g, " ").trim();
  return pantryAliases.get(key) || key;
}
function parseStock(value) {
  return [...new Map(value.split(/[、，,;；\n]+/).map(item => item.trim()).filter(item => ingredient(item))
    .map(item => [ingredient(item), item])).values()];
}
const pantryTypes = {
  "金酒":["干金酒","伦敦干金酒","老汤姆金酒"],
  "干金酒":["伦敦干金酒"],
  "白兰地":["干邑"], "干邑或白兰地":["白兰地","干邑"],
  "波本或黑麦威士忌":["波本威士忌","黑麦威士忌"],
  "威士忌":["波本威士忌","黑麦威士忌","苏格兰威士忌","调和苏格兰威士忌","爱尔兰威士忌"],
  "苏格兰威士忌":["调和苏格兰威士忌","拉加维林16年"],
  "朗姆":["白朗姆","古巴白朗姆","古巴朗姆","牙买加朗姆","牙买加金朗姆","陈年朗姆","黑朗姆"],
  "白朗姆":["古巴白朗姆"], "牙买加朗姆":["牙买加金朗姆","牙买加黑朗姆","琥珀牙买加朗姆"],
  "橙皮利口酒":["君度橙酒"], "起泡酒":["香槟","普罗塞克起泡酒","极干香槟"],
  "极干香槟或普罗塞克":["极干香槟","普罗塞克起泡酒"],
  "柠檬汁":["柠檬"], "柠檬轮":["柠檬"], "青柠汁":["青柠"], "橙汁":["橙子"], "橙轮":["橙子"],
  "蛋清":["鸡蛋"], "蛋黄":["鸡蛋"], "芳香苦精":["安高天娜苦精"], "砂糖":["超细砂糖","白蔗糖"]
};
function hasIngredient(name, available) {
  const key = ingredient(name);
  return available.has(key) || (Object.hasOwn(pantryTypes,key) &&
    pantryTypes[key].some(option => available.has(option)));
}
let stock = store.get("stock", []);
function rankDrink(drink, available = new Set(stock.map(ingredient))) {
  const required = drink.i.filter(([,amount]) => !String(amount).includes("可选"))
    .flatMap(([name]) => name.split("、"));
  const missing = required.filter(name => !hasIngredient(name, available));
  const broad = drink.c !== 3 && available.has(drink.b) &&
    ["威士忌","朗姆","白兰地","金酒","伏特加","龙舌兰","起泡酒"].includes(drink.b);
  return {drink, missing, hits:required.length - missing.length, broad};
}
function pantryHint(name, available) {
  const swaps = {
    "青柠汁":["柠檬汁","柠檬汁也能提供酸度，香气会更轻。"],
    "柠檬汁":["青柠汁","可试青柠汁，先少加再调酸度。"],
    "糖浆":["砂糖","砂糖与热水等重混合，完全溶解后晾凉。"],
    "姜汁啤酒":["姜汁汽水","可用姜汁汽水，辛辣感会淡一些。"],
    "苏打水":["气泡水","无糖无味气泡水也可以。"],
    "香槟":["起泡酒","可用干型起泡酒，风味会有变化。"],
    "君度橙酒":["橙皮利口酒","可试其他橙皮利口酒，留意甜度。"]
  };
  const swap = Object.hasOwn(swaps,ingredient(name)) && swaps[ingredient(name)];
  return swap && hasIngredient(swap[0], available) ? swap[1] : "";
}
function cabinetMessage(result, available) {
  if (!result.missing.length) return "必备材料已齐，请确认余量和工具。";
  const hints = result.missing.map(name => pantryHint(name, available)).filter(Boolean);
  return ["还需确认或补齐 " + result.missing.join("、"), ...hints].join(" · ");
}
function pantryRecommendations(rows) {
  const shopping = new Map();
  for (const row of rows) {
    if (row.missing.length !== 1) continue;
    const key = ingredient(row.missing[0]);
    if (!shopping.has(key)) shopping.set(key, {name:row.missing[0], drinks:[]});
    shopping.get(key).drinks.push(row.drink.z);
  }
  return [...shopping.values()].sort((first,second) => second.drinks.length - first.drinks.length);
}
function updateCabinet() {
  const button = $("#cabinet");
  if (!button || button.dataset.nav) return;
  button.textContent = stock.length ? "酒柜 " + stock.length : "酒柜";
  button.classList.toggle("active", stock.length > 0);
}
function openCabinet() {
  const choices = ["金酒","威士忌","伏特加","朗姆","白兰地","龙舌兰","金巴利","甜红味美思","柠檬","青柠","糖浆","苏打水","薄荷","咖啡利口酒"];
  $("#sheet").innerHTML = `<form id="stock" class="inner">
    <button type="button" class="close" aria-label="关闭">✕</button>
    <h2 id="title">我的酒柜</h2>
    <p>加入手边的材料，看看今晚能调什么。可输入品牌或具体酒种，用逗号或换行分隔。</p>
    <textarea rows="2" aria-label="酒柜材料" placeholder="金酒，柠檬，糖浆"></textarea>
    <div class="choices" id="stockHints" aria-label="匹配的材料"></div>
    <div class="choices" id="stockChoices">${choices.map(name => `<button type="button" class="chip">${name}</button>`).join("")}</div>
    <div id="stockStats" aria-live="polite"></div>
    <div id="stockResults"></div>
    <p>按配方种类匹配，不核算余量、工具和装饰。打开配方会同时保存酒柜。</p>
    <div class="actions"><button type="button" id="clearStock">清空</button><button class="btn" type="submit" id="copyStock">保存酒柜</button></div>
  </form>`;
  const input = $("#stock textarea");
  const buttons = [...document.querySelectorAll("#stockChoices .chip")];
  const drinks = ALL();
  const catalog = [...new Set([...drinks.flatMap(drink => drink.i.flatMap(([name]) => name.split("、"))),
    ...pantryAliases.keys()])];
  let view = "ready";
  let rows, available;
  function renderResults() {
    const ready = rows.filter(row => !row.missing.length);
    const near = rows.filter(row => row.missing.length === 1);
    const tabs = [["ready","能做 " + ready.length],["near","差一种 " + near.length],["shop","采购建议"]];
    $("#stockStats").innerHTML = tabs.map(([id,label]) =>
      `<button type="button" data-view="${id}" aria-pressed="${view === id}">${label}</button>`).join("");
    const list = $("#stockResults");
    if (view === "shop") {
      list.innerHTML = pantryRecommendations(rows).map(({name,drinks}) =>
        `<details><summary>${esc(name)} <span>多做 ${drinks.length} 款</span></summary><p>${esc(drinks.join("、"))}</p></details>`).join("");
    } else {
      list.innerHTML = (view === "near" ? near : ready).map(row => {
        const detail = row.missing.length ? "还差 " + row.missing[0] : row.drink.n;
        const hint = row.missing.length ? pantryHint(row.missing[0],available) : "";
        return `<button type="button" data-recipe="${rows.indexOf(row)}">${esc(row.drink.z)}
          <small>${esc(detail)} ${esc(hint)}</small></button>`;
      }).join("");
    }
    if (!list.childElementCount) {
      const nearest = rows.filter(row => row.hits || row.broad).sort((first,second) => first.missing.length - second.missing.length)[0];
      list.innerHTML = nearest ? `<p>最接近的是${esc(nearest.drink.z)}，${esc(cabinetMessage(nearest, available))}</p>`
        : "<p>试试输入「伏特加，咖啡利口酒」，就能找到黑俄罗斯。</p>";
    }
  }
  function sync() {
    available = new Set(parseStock(input.value).map(ingredient));
    const partial = input.value.split(/[、，,;；\n]+/).pop().trim().toLowerCase();
    const suggestions = partial ? [...new Set(catalog.filter(name => name.toLowerCase().includes(partial))
      .map(ingredient).filter(name => !available.has(name)))].slice(0,5) : [];
    $("#stockHints").innerHTML = suggestions.map(name =>
      `<button type="button" class="chip">${esc(name)}</button>`).join("");
    buttons.forEach(button => {
      const active = available.has(ingredient(button.textContent));
      button.classList.toggle("on", active);
      button.setAttribute("aria-pressed", active);
    });
    rows = drinks.map(drink => rankDrink(drink, available));
    renderResults();
  }
  function save() {
    stock = parseStock(input.value);
    store.set("stock", stock);
    updateCabinet();
    closeSheet();
    refreshHome();
  }
  input.value = stock.join("，");
  input.oninput = sync;
  $("#stockHints").onclick = event => {
    if (!event.target.matches("button")) return;
    input.value = input.value.replace(/[^、，,;；\n]*$/, () => event.target.textContent + "，");
    sync();
    input.focus();
  };
  buttons.forEach(button => button.onclick = () => {
    const selected = parseStock(input.value);
    const name = button.textContent;
    input.value = (button.classList.contains("on")
      ? selected.filter(item => ingredient(item) !== ingredient(name))
      : [...selected, name]).join("，");
    sync();
  });
  $("#stockStats").onclick = event => {
    if (!event.target.dataset.view) return;
    view = event.target.dataset.view;
    renderResults();
    $("#stockStats [aria-pressed=true]").focus({preventScroll:true});
  };
  $("#stockResults").onclick = event => {
    const button = event.target.closest("[data-recipe]");
    if (!button) return;
    const row = rows[button.dataset.recipe];
    save();
    openDetail(row.drink,cabinetMessage(row,available));
  };
  $("#stock .close").onclick = closeSheet;
  $("#clearStock").onclick = () => { input.value = ""; sync(); };
  $("#stock").onsubmit = event => {
    event.preventDefault();
    save();
    toast(stock.length ? "已保存酒柜" : "已恢复普通随机");
  };
  sync();
  $("#overlay").showModal();
  $("#sheet").scrollTop = 0;
  document.body.style.overflow = "hidden";
}
function cabinetRandom() {
  const pool = ALL().filter(matches);
  if (!pool.length) return toast("没有符合条件的酒，试试清除筛选。");
  const pick = list => list[Math.floor(Math.random() * list.length)];
  if (!stock.length) return openDetail(pick(pool));
  const available = new Set(stock.map(ingredient));
  const candidates = pool.map(drink => rankDrink(drink, available)).filter(item => item.hits || item.broad);
  if (!candidates.length) return toast("没有匹配酒柜的酒。试试更具体的材料名，或清除筛选。");
  const least = Math.min(...candidates.map(item => item.missing.length));
  const result = pick(candidates.filter(item => item.missing.length === least));
  openDetail(result.drink,cabinetMessage(result,available));
}
updateCabinet();
if ($("#cabinet")) $("#cabinet").onclick = openCabinet;
if ($("#randomBtn")) $("#randomBtn").onclick = cabinetRandom;
