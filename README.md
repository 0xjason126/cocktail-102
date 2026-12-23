# 夜调 Nocturne

首页根据酒柜、风味评价与收藏推荐。经典酒单另配三款原创无酒精配方。聚会模式按每人一杯估算采购，使用前需核对实际库存、包装和价格。

保留原有 c102 本机数据。我的风味提供单位切换和 JSON 迁移。首次联网加载后支持离线浏览酒谱，已访问的照片随浏览器缓存保留。使用 HTTPS 或 localhost 测试离线模式。

运行 `python3 scripts/studio.py` 可用 Pillow 从原图生成暗角、暖色调的 WebP 缩略图和安装图标。图片署名和原授权见 CREDITS.md。

IBA（国际调酒师协会）官方 102 款鸡尾酒的电子酒单：按风味、基酒、类别检索，
每款配方逐条对照 IBA 官网酒卡核对并附原卡链接；可收藏、打卡「喝过」、
收录自己的酒谱（数据只存浏览器 localStorage）。

灵感来自抖音上「学会 VibeCoding 后的第一个念头」那类电子酒单——
但这里的 list 不是随手收集的：102 正好是 IBA 2024 年版官方名单的总数
（The Unforgettables / Contemporary Classics / New Era 各 34 款），
每条配方都经得起回原卡复核。核对方法见 [DATA_SOURCES.md](DATA_SOURCES.md)。

## 运行

纯静态站点，无构建步骤、无依赖：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

也可以直接部署到 GitHub Pages（Settings → Pages → Deploy from branch → main / root）。

## 文件

- `index.html` / `style.css` — 页面结构与样式
- `art.js` / `grain.svg` / `mark.svg` — 酒杯插画、纹理和站点图标
- `app.js` — 检索、筛选、详情、收藏/打卡、自创酒谱
- `data.js` — 102 款酒的数据（中文名、风味、配料用量、短评）
- `photos/` / `images.js` / `CREDITS.md` — 优先展示本地 WebP，加载失败时尝试 Wikimedia Commons，最后回退到插画。详情页保留署名和出处。
- `python3 scripts/webp.py` — 用 curl 和 Pillow 补齐缺失的 WebP 照片。
- `scripts/fetch_images.py` — 照片抓取与授权核对脚本（可复现）
- `DATA_SOURCES.md` — 数据出处与核对记录

## 功能

- 按类别 / 风味（偏酸、草本、热带…）/ 基酒筛选，关键词搜酒名、配料
- 「今晚喝什么」在当前筛选结果里随机抽一杯
- 详情页：配方 ×1/×2 缩放、手法、复制配方、IBA 原卡链接
- 收藏 ★、喝过 ✓ 打卡进度（x/102），保存在本机
- 收录自创酒谱，保存在本机

## 版权说明

酒单与配方事实来自 IBA 官网公开酒卡，页面内已标注出处并链接原卡；
中文名、风味标签、短评与代码为本站原创。未成年人请勿饮酒。

部署到 HTTPS 静态站点后，可用 `#negroni` 等地址直接分享官方配方。自创酒谱只保存在当前浏览器中。
