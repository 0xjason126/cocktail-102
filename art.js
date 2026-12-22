const papers = ["#ebcea0","#edaa8a","#b9d1bd","#cbcade","#f4cb81","#a9cecf","#ebbaae"];
function glassArt(drink) {
  const index = DRINKS.indexOf(drink);
  const rocks = drink.m === "直调" || /Old Fashioned|Negroni|Sazerac/.test(drink.n);
  const tall = rocks && /苏打|姜汁|可乐|汤力/.test(drink.i.flat().join(""));
  const coupe = !rocks && (index % 3 === 0 || drink.n.includes("Margarita"));
  const color = drink.col;
  const cream = "#fff3cf", dark = "#192e2d";
  const lime = drink.i.flat().join("").includes("青柠");
  const citrus = `<g transform="translate(195 82) rotate(22)">
    <circle r="55" fill="${lime ? "#739039" : "#ec6520"}"/><circle r="49" fill="${cream}"/>
    <circle r="45" fill="${lime ? "#adbd48" : "#ffa526"}"/>
    ${Array.from({length:10},(_,step)=>`<path transform="rotate(${36*step})" d="M0 -46L3 0H-3Z M9 -36l-3 14 6 -12Z" fill="${cream}"/>`).join("")}
    <circle r="6" fill="${cream}"/></g>`;
  const ice = `<path d="M65 123l47 -15 20 42 -48 19Z M129 148l35 -38 45 29 -21 32Z M102 185l36 -29 42 28 -43 39Z" fill="#ffc55a" opacity=".62"/>
    <path d="M65 123l47 -15 -33 19 5 42Z M129 148l35 -38 45 29 -43 -16Z M102 185l36 -29 -27 33 26 34Z" fill="${cream}"/>`;
  const tumbler = `<path fill="${cream}" d="M42 92Q140 75 238 92L224 254Q140 276 56 254Z"/>
    <path fill="#739494" d="M47 93Q140 80 233 93L219 250Q140 268 61 250Z"/>
    <path fill="${color}" d="M49 118H231L220 232Q140 252 60 232Z"/>
    <path fill="#610f13" opacity=".65" d="M74 138l27 87 53 -31 36 11 38 -87 -9 114Q140 250 60 232L50 118Z"/>
    <ellipse cx="140" cy="119" rx="91" ry="11" fill="#ee6424"/>${ice}
    <path fill="${cream}" d="M53 96l14 3 10 127 -10 -20Z M73 101h5l5 59Z M222 101l6 -3 -14 127 -8 8Z M62 241l58 11 -48 -2Z M142 254l68 -12 -19 10Z"/>
    <path fill="none" stroke="${cream}" stroke-width="3" d="M44 92Q140 110 236 92M65 231Q140 250 215 231"/>`;
  const stem = `<path fill="${cream}" d="M134 155h12l-2 87 52 15Q140 266 84 257l52 -15Z"/>
    <path fill="#729694" d="M140 172l2 73 34 11h-36Z"/>
    <path fill="${cream}" d="${coupe ? "M36 81Q42 166 140 170Q238 166 244 81Z" : "M34 78L140 182 246 78Z"}"/>
    <path fill="${color}" d="${coupe ? "M45 96Q64 159 140 164Q216 159 235 96Z" : "M59 96L140 175 221 96Z"}"/>
    <path fill="${dark}" opacity=".28" d="${coupe ? "M108 155Q194 152 228 96Q207 177 108 155" : "M140 175V96H221Z"}"/>
    <path fill="${cream}" d="M66 98l18 4 31 44Z"/>
    <ellipse cx="140" cy="96" rx="${coupe?95:81}" ry="6" fill="#fff2cb" opacity=".55"/>`;
  const topping = index === 0 || /Espresso/.test(drink.n)
    ? Array.from({length:34},(_,step)=>`<circle cx="${100+step*37%80}" cy="${90+step*13%11}" r="1.6" fill="#683727"/>`).join("")
    : index === 3 || drink.i.flat().join("").includes("樱桃")
      ? '<path d="M177 85Q172 48 218 31" stroke="#352620" stroke-width="3" fill="none"/><circle cx="174" cy="84" r="15" fill="#991d22"/><circle cx="168" cy="79" r="4" fill="#ffad70"/>'
      : citrus;
  return `<svg class="glass" viewBox="0 0 280 300" aria-hidden="true">
    <ellipse cx="155" cy="258" rx="115" ry="11" fill="${dark}" opacity=".55"/>
    ${tall ? '<g transform="translate(49 -46) scale(.65 1.18)">' : "<g>"}
    ${rocks ? tumbler : stem}${topping}</g></svg>`;
}
