function partyNeeds(menu, available) {
  const items = new Map();
  for (const {drink, count} of menu) {
    for (const [name, amount] of drink.i) {
      if (String(amount).includes("可选")) continue;
      const key = ingredient(name);
      if (!items.has(key)) items.set(key, {name, key, ml:0, other:[], owned:hasIngredient(name, available)});
      const item = items.get(key);
      if (typeof amount === "number") item.ml += count * amount;
      else item.other.push(formatAmount(amount, count));
    }
  }
  return [...items.values()].map(item => {
    const amounts = item.ml ? [formatAmount(item.ml, 1), ...item.other] : item.other;
    const [price, size] = /汁|苏打水|可乐|水$|姜汁|气泡水/.test(item.name) ? [15, 1000]
      : /糖浆|蜂蜜|椰浆/.test(item.name) ? [35, 500]
      : /酒|朗姆|干邑|金巴利|威士忌|伏特加|龙舌兰|阿佩罗|味美思/.test(item.name) ? [120, 700]
      : [12, 500];
    return {...item, quantity:amounts.join(" + "), estimate:price * Math.max(1, Math.ceil(item.ml / size))};
  });
}

function openParty() {
  const dialog = document.createElement("dialog");
  dialog.id = "partyDialog";
  dialog.setAttribute("aria-labelledby", "partyTitle");
  dialog.innerHTML = `<div class="party-content">
    <h2 id="partyTitle">聚会酒单</h2>
    <button type="button" class="close" aria-label="关闭">✕</button>
    <p>每人一杯，先为不喝酒的朋友留好位置。</p>
    <form class="party-inputs">
      <label>总人数<input name="guests" type="number" inputmode="numeric" min="1" max="100" value="6" required></label>
      <label>其中无酒精<input name="soft" type="number" inputmode="numeric" min="0" value="2" required></label>
      <label>预算 / 元<input name="budget" type="number" inputmode="numeric" min="0" value="300" required></label>
      <button class="btn">按预算配单</button>
    </form>
    <div class="party-result"></div>
  </div>`;
  document.body.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const form = find("form");
  const {guests, soft, budget} = form.elements;
  const result = find(".party-result");
  const available = new Set(stock.map(ingredient));
  const costs = new Map();
  const cost = item => costs.get(item.key) ?? item.estimate;
  const total = items => items.reduce((sum, item) => sum + cost(item), 0);
  const amount = item => esc(item.name + " · " + item.quantity);
  const softDrinks = new Set(SOFT);
  const cocktails = DRINKS.filter(drink => !softDrinks.has(drink));
  let menu = [];

  function recommend() {
    const sober = soft.valueAsNumber;
    const regular = guests.valueAsNumber - sober;
    const groups = [];
    if (sober) groups.push({count:sober, choices:SOFT});
    if (regular) groups.push({count:regular, choices:cocktails});
    const combos = groups.reduce((sets, group) =>
      sets.flatMap(set => group.choices.map(drink => [...set, {...group, drink}])), [[]]);
    const candidates = combos.map(combo => {
      const missing = partyNeeds(combo, available).filter(item => !item.owned);
      const price = total(missing);
      const complexity = combo.reduce((sum, entry) => sum + entry.drink.i.length, 0);
      return {combo, price, score:missing.length + complexity / 10};
    });
    candidates.sort((first, second) => {
      if (first.price > budget.valueAsNumber || second.price > budget.valueAsNumber) return first.price - second.price;
      return first.score - second.score || first.price - second.price;
    });
    menu = candidates[0].combo;
    draw();
  }

  function draw() {
    const items = partyNeeds(menu, available);
    const shopping = items.filter(item => !item.owned);
    const owned = items.filter(item => item.owned);
    result.innerHTML = `<h3>今晚的搭配</h3>
      ${menu.map(({drink, count, choices}) => `<label class="party-selection">
        <span>${choices === SOFT ? "无酒精" : "鸡尾酒"} · ${count} 杯</span>
        <select>${choices.map(option => `<option ${drink === option ? "selected" : ""}>${esc(option.z)}</option>`).join("")}</select>
        <small>${esc(drink.f.join(" · "))}</small>
      </label>`).join("")}
      <h3>采购清单</h3>
      <div role="status"></div>
      ${shopping.length ? `<p>右栏可改整项总价（元）。默认按参考包装粗估，非实时报价，不含冰和装饰。</p>
      ${shopping.map(item => `<label class="party-item">${amount(item)}
        <input type="number" min="0" step="0.01" required inputmode="decimal" value="${cost(item)}" aria-label="${esc(item.name)}采购总价（元）">
      </label>`).join("")}` : "<p>酒柜已有全部材料，请确认余量。</p>"}
      ${owned.length ? `<h3>酒柜已有 · 核对余量</h3>${owned.map(item => `<div class="party-item">${amount(item)}</div>`).join("")}` : ""}
      <p>先备好杯子和冰。${soft.valueAsNumber ? "先用干净器具调无酒精饮品，单独标记，确认配料不含酒精。" : ""}气泡材料上桌前再加。</p>
      <div class="party-actions"><button class="btn">复制备料单</button><button class="btn">分享酒单</button></div>
      <div class="party-message" role="status"></div>`;
    result.querySelectorAll("select").forEach((select, index) => {
      select.onchange = () => {
        menu[index].drink = menu[index].choices[select.selectedIndex];
        draw();
        result.querySelectorAll("select")[index].focus({preventScroll:true});
      };
    });
    const prices = [...result.querySelectorAll("input")];
    const valid = () => prices.every(input => input.validity.valid);
    function summary() {
      const sum = Math.round(total(shopping) * 100) / 100;
      const difference = Math.round((sum - budget.valueAsNumber) * 100) / 100;
      find(".party-result [role=status]").textContent = !valid() ? "请补全采购价格" :
        `预计 ¥${sum} · ${difference > 0 ? "超出 ¥" + difference + "，可换一款" : "预算内，余 ¥" + Math.abs(difference)}`;
    }
    prices.forEach((input, index) => {
      input.oninput = () => {
        if (input.validity.valid) costs.set(shopping[index].key, input.valueAsNumber);
        summary();
      };
    });
    summary();
    const lines = menu.map(({drink, count, choices}) => `${drink.z} · ${count} 杯 · ${choices === SOFT ? "无酒精" : "含酒精"}`);
    const guestMenu = ["今晚的酒单", ...lines].join("\n");
    async function copy(text) {
      const message = find(".party-message");
      try {
        await navigator.clipboard.writeText(text);
        message.textContent = "已复制";
      } catch {
        message.innerHTML = '<textarea aria-label="长按复制" readonly></textarea>';
        const field = message.querySelector("textarea");
        field.value = text;
        field.select();
      }
    }
    find(".party-actions button").onclick = () => {
      if (!valid()) return prices.find(input => !input.validity.valid).reportValidity();
      const shoppingLines = shopping.map(item => item.name + " " + item.quantity + " ¥" + cost(item));
      const stockLines = owned.map(item => item.name + " " + item.quantity);
      copy([guestMenu, "采购", ...shoppingLines, "酒柜已有", ...stockLines].join("\n"));
    };
    find(".party-actions button:last-child").onclick = async () => {
      if (!navigator.share) return copy(guestMenu);
      try { await navigator.share({text:guestMenu}); }
      catch (error) { if (error.name !== "AbortError") copy(guestMenu); }
    };
  }

  function limit() {
    soft.max = guests.value;
    if (guests.validity.valid && soft.valueAsNumber > guests.valueAsNumber) soft.value = guests.value;
    result.replaceChildren();
    costs.clear();
  }
  form.oninput = limit;
  form.onsubmit = event => { event.preventDefault(); recommend(); };
  find(".close").onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  limit();
  recommend();
  dialog.showModal();
}
