const SOFT = [
  {n:"Mint Moon",z:"薄荷月",f:["清爽","草本"],col:"#91b77d",i:[["薄荷叶","6片"],["鲜青柠汁",20],["糖浆",15],["苏打水",120]],note:"轻轻拍一下薄荷，让第一口气泡带上叶子的清香。",steps:["把薄荷叶、青柠汁和糖浆轻轻拌匀。","杯里加冰，沿杯壁注入苏打水，轻搅。"]},
  {n:"Daybreak",z:"破晓",f:["果香","柑橘"],col:"#e79543",i:[["鲜橙汁",100],["苏打水",70],["红石榴糖浆",10]],note:"让石榴糖浆缓缓沉底，杯中会出现一线晨光。",steps:["高杯装冰，先倒橙汁，再添苏打水。","沿杯壁缓慢淋入石榴糖浆，保留分层。"]},
  {n:"Afterglow",z:"晚霞",f:["偏酸","果香"],col:"#a94556",i:[["蔓越莓汁",80],["鲜菠萝汁",60],["鲜柠檬汁",10]],note:"菠萝的泡沫里留着一丝蔓越莓的涩。",steps:["将三种果汁倒入摇壶，加入冰块。","摇出细泡，滤入冰镇玻璃杯。"]}
].map(drink => ({...drink,c:4,b:"无酒精",m:drink.n==="Afterglow"?"摇和":"直调",
  addAt:drink.n==="Mint Moon" ? [1,1,1,2] : drink.n==="Daybreak" ? [1,1,2] : [1,1,1]}));

function recordUsage(action) {
  const counts = store.get("usage", {});
  counts[action] = (counts[action] || 0) + 1;
  store.set("usage",counts);
}

function formatAmount(amount, servings = 1) {
  if (typeof amount === "number") {
    const volume = amount * servings;
    return store.get("unit","ml") === "oz" ? +(volume / 29.57353).toFixed(2) + " oz" : +volume.toFixed(2) + " ml";
  }
  if (servings === 1) return amount;
  return String(amount).replace(/^(\d+(?:\/\d+|\.\d+)?)(?:[–-](\d+))?/, (match,low,high) => {
    const [numerator, denominator = 1] = low.split("/");
    return +(numerator * servings / denominator).toFixed(2) + (high ? "–" + high * servings : "");
  });
}
