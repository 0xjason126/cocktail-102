function mixPlan(drink, servings) {
  const directions = instructions(drink);
  const custom = drink.c === 3;
  const items = drink.i.map(([name, amount]) => [name, formatAmount(amount, servings)]);
  if (!directions.length) return [{text:"按自己的做法调制，以下是这次的用量。", items}];
  return directions.map((text, index) => {
    const explicit = text.match(/(\d+)\s*(分钟|秒)/);
    let seconds = 0;
    if (explicit) seconds = Number(explicit[1]) * (explicit[2] === "分钟" ? 60 : 1);
    else if (!custom && /摇匀|摇出|摇到|快速摇|加冰摇/.test(text)) seconds = text.includes("几秒") ? 5 : 12;
    else if (!custom && /搅冷|平稳搅动/.test(text)) seconds = 25;
    return {
      text, seconds, estimated: !explicit,
      items: items.filter((item, itemIndex) => (drink.addAt?.[itemIndex] ?? 1) === index + 1)
    };
  });
}

function startMix(drink, servings = 1) {
  if (document.getElementById("mix")) return;
  const steps = mixPlan(drink, servings);
  const panel = document.createElement("dialog");
  panel.id = "mix";
  panel.setAttribute("aria-labelledby", "mixName");
  panel.innerHTML = `
    <div class="mix-controls">
      <button id="mixExit">退出</button>
      <button id="mixWake" aria-pressed="false">常亮</button>
      <button id="mixVoice" aria-pressed="false">朗读</button>
    </div>
    <progress aria-label="调制进度"></progress>
    <div class="mix-body">
      <div class="mix-page">
        <div id="mixName"></div>
        <section aria-live="polite" aria-atomic="true">
          <small id="mixCount"></small>
          <h2 id="mixAction"></h2>
          <dl></dl>
          <p id="mixTip"></p>
        </section>
        <div class="mix-timer">
          <button id="mixClock"></button>
          <button id="mixReset">重置</button>
        </div>
        <p role="status"></p>
      </div>
    </div>
    <div class="mix-controls">
      <button id="mixBack">上一步</button>
      <button id="mixNext" autofocus>下一步</button>
    </div>`;
  document.body.append(panel);
  const find = selector => panel.querySelector(selector);
  const status = find("[role=status]");
  const voice = find("#mixVoice");
  const wake = find("#mixWake");
  const clock = find("#mixClock");
  const next = find("#mixNext");
  const back = find("#mixBack");
  let index = 0, remaining = 0, interval = 0;
  let reading = false, keepAwake = false, lock = null;
  find("#mixName").textContent = drink.z + " · " + servings + " 份";
  find("progress").max = steps.length;
  voice.hidden = !window.speechSynthesis || !window.SpeechSynthesisUtterance;
  wake.hidden = !navigator.wakeLock;

  function speak(text) {
    if (!reading) return;
    speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(text.replace(/\bml\b/g, "毫升").replace(/\boz\b/g, "盎司"));
    message.lang = "zh-CN";
    message.onerror = event => {
      if (["interrupted", "canceled"].includes(event.error)) return;
      status.textContent = "设备暂时无法朗读，请检查中文语音设置。";
      reading = false;
      voice.setAttribute("aria-pressed", "false");
    };
    speechSynthesis.speak(message);
  }
  const narrate = () => speak(find("section").innerText.replace(/\n/g, "，"));
  voice.onclick = () => {
    reading = !reading;
    voice.setAttribute("aria-pressed", reading);
    if (reading) narrate();
    else speechSynthesis.cancel();
  };
  async function requestLight() {
    if (!keepAwake || document.hidden || lock) return;
    try {
      const granted = await navigator.wakeLock.request("screen");
      if (!panel.open || !keepAwake || lock) return granted.release();
      lock = granted;
      wake.setAttribute("aria-pressed", "true");
      granted.addEventListener("release", () => {
        if (lock !== granted) return;
        lock = null;
        wake.setAttribute("aria-pressed", "false");
      });
    } catch {
      keepAwake = false;
      status.textContent = "设备未允许屏幕常亮。";
    }
  }
  wake.onclick = () => {
    keepAwake = !keepAwake;
    if (keepAwake) requestLight();
    else lock?.release();
  };
  document.addEventListener("visibilitychange", requestLight);

  function stopClock() {
    clearInterval(interval);
    interval = 0;
  }
  function labelClock() {
    const step = steps[index];
    const label = interval ? "暂停" : !remaining ? "重新计时" : remaining < step.seconds ? "继续" : step.estimated ? "参考计时" : "开始计时";
    clock.textContent = label + " · " + remaining + " 秒";
  }
  find("#mixReset").onclick = () => {
    stopClock();
    status.textContent = "";
    remaining = steps[index].seconds;
    labelClock();
  };
  clock.onclick = () => {
    if (interval) stopClock();
    else {
      status.textContent = "";
      if (!remaining) remaining = steps[index].seconds;
      const end = Date.now() + remaining * 1000;
      interval = setInterval(() => {
        const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        if (seconds === remaining) return;
        remaining = seconds;
        if (!remaining) {
          stopClock();
          status.textContent = "时间到";
          speak("时间到");
        }
        labelClock();
      }, 250);
    }
    labelClock();
  };

  function show() {
    stopClock();
    status.textContent = "";
    const step = steps[index];
    const done = !step;
    find("progress").value = Math.min(index + 1, steps.length);
    find("#mixCount").textContent = done ? "调制完成" : "第 " + (index + 1) + " 步，共 " + steps.length + " 步";
    find("#mixAction").textContent = done ? "这杯合你的口味吗？" : step.text;
    const list = find("dl");
    list.replaceChildren();
    for (const [name, amount] of step?.items || []) {
      const ingredient = document.createElement("dt");
      ingredient.textContent = name;
      const measure = document.createElement("dd");
      measure.textContent = amount;
      list.append(ingredient, measure);
    }
    const tip = find("#mixTip");
    tip.textContent = step?.items.some(([name]) => /蛋清|蛋黄/.test(name)) ? "请选用经巴氏杀菌的蛋制品。" : "";
    if (index === 0 && drink.c === 3) tip.textContent += " 自创酒谱显示全部备料，请按步骤分次加入。";
    find(".mix-timer").hidden = !step?.seconds;
    if (step?.seconds) find("#mixReset").onclick();
    back.disabled = index === 0;
    back.textContent = done ? "返回配方" : "上一步";
    next.textContent = done ? "记录口味" : index === steps.length - 1 ? "完成调制" : "下一步";
    find(".mix-body").scrollTop = 0;
    narrate();
  }
  find("#mixExit").onclick = () => panel.close();
  back.onclick = () => {
    if (index === steps.length) return panel.close();
    index--;
    show();
  };
  next.onclick = () => {
    if (index === steps.length) return panel.close("rate");
    index++;
    show();
  };
  const exit = () => panel.close();
  window.addEventListener("popstate", exit);
  window.addEventListener("pagehide", exit);
  panel.onclose = () => {
    stopClock();
    if (reading) speechSynthesis.cancel();
    keepAwake = false;
    lock?.release();
    document.removeEventListener("visibilitychange", requestLight);
    window.removeEventListener("popstate", exit);
    window.removeEventListener("pagehide", exit);
    panel.remove();
    if (panel.returnValue === "rate") rateDrink(drink);
  };
  show();
  panel.showModal();
}
