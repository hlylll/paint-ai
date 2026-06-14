# 🎨 Paint AI - 语音绘画应用

[![GitHub分支](https://img.shields.io/badge/Branch-final--version-2026--06--14-brightgreen)](https://github.com/hlylll/paint-ai/tree/final-version-2026-06-14)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

一个基于浏览器的语音绘图工具。用中文语音指令在画布上绘制图形，例如："画一只兔子"、"把圆形放到长方形的右边"、"把那个变成红色"、"移到最上层" 等。

---

## ✨ 核心特性

| 能力 | 说明 | 状态 |
|------|------|------|
| 🗣️ **语音交互** | Web Speech API 实时中文识别 + 语音结果播报 | ✅ |
| 🔵 **8 种基础形状** | 圆、矩形、正方形、三角形、椭圆、菱形、星星、线条 | ✅ |
| 🐰 **组合图形** | 本地模板 + Quick Draw API（**300+ 种图案**） | ✅ |
| 🎨 **12 种颜色** | 红、蓝、绿、黄、黑、白、橙、紫、粉、灰、棕、青 | ✅ |
| 📐 **7 档尺寸** | 20px ~ 200px | ✅ |
| 📍 **参照物位置移动** | "把[A]放到[B]的右边/左边/上面/下面" | ✅ |
| 📚 **层级控制** | 置顶、置底、上移一层、下移一层 | ✅ |
| 📦 **分组/拆分** | 组合多个对象或解散组合 | ✅ |
| 🔗 **连接线** | 在两个图形之间画线（LLM兜底） | ⚠️ |
| ↶ **撤销/重做** | 完整命令模式（Create / Property / Transform / Combo） | ⚠️ 仅撤销 |
| 🤖 **LLM 兜底** | DashScope qwen-turbo 模型（3s 超时、结果缓存） | ✅ |
| 💾 **导出 PNG** | 一键导出 1200×800 画布为图片 | ✅ |
| 🔄 **图案自动布局** | 自动计算空位，防止图案重叠 | ✅ |
| 📐 **画布拖动与缩放** | 50% ~ 200% 缩放，支持空格键/按钮拖动 | ✅ |
| 🛡️ **TTS回声防御** | 4层防御机制，防止语音重复执行 | ✅ |

---

## 🎯 实现状态总览

### 能力对照表

| 编号 | 能力模块 | 设计计划 | 实现状态 | 优先级 |
|------|---------|---------|---------|--------|
| 1 | 8种基础形状 | ✅ | ✅ 完全实现 | P0 |
| 2 | 12种颜色 | ✅ | ✅ 完全实现 | P0 |
| 3 | 7档尺寸 | ✅ | ✅ 完全实现 | P0 |
| 4 | 组合图形模板 | ✅ 15种 | ✅ 完全实现 + 扩展至300+ | P0 |
| 5 | 画布控制（撤销/清空/保存） | ✅ | ✅ 完全实现 | P0 |
| 6 | 颜色修改 | ✅ | ✅ 完全实现 | P0 |
| 7 | 缩放 | ✅ | ✅ 完全实现 | P0 |
| 8 | 相对方向移动 | ✅ | ✅ 完全实现 | P0 |
| 9 | 绝对位置移动 | ✅ | ✅ 完全实现 | P0 |
| 10 | 基于参照物的位置移动 | ✅ | ✅ 完全实现 | P0 |
| 11 | 层级控制 | ✅ | ✅ 完全实现 | P0 |
| 12 | 分组/拆分 | ✅ | ✅ 完全实现 | P0 |
| 13 | 连接线 | ✅ | ⚠️ 部分实现（LLM兜底） | P1 |
| 14 | LLM兜底机制 | ✅ | ✅ 完全实现 | P1 |
| 15 | 命令模式 | ✅ | ⚠️ 部分实现（仅undo） | P1 |
| 16 | TTS回声防御 | ❌ 未规划 | ✅ 额外实现 | P1 |
| 17 | Quick Draw API 集成 | ❌ 未规划 | ✅ 额外实现 | P0 |
| 18 | 画布拖动与缩放 | ❌ 未规划 | ✅ 额外实现 | P0 |
| 19 | 图案自动布局 | ❌ 未规划 | ✅ 额外实现 | P0 |
| 20 | 统一语音回复 | ❌ 未规划 | ✅ 额外实现 | P1 |

### Quick Draw API 支持的图案类别

| 类别 | 示例图案 |
|------|---------|
| 🐾 **动物** | 乌龟、松鼠、袋鼠、熊猫、企鹅、猫头鹰、蝴蝶、蜘蛛、章鱼、海豚等 100+ 种 |
| 🧑 **人物** | 医生、护士、警察、巫师、天使、美人鱼等 |
| 🚗 **交通工具** | 飞机、汽车、火车、轮船、火箭、直升机、潜水艇等 |
| 🍎 **水果食物** | 苹果、香蕉、蛋糕、汉堡、冰淇淋、西瓜、葡萄等 |
| 🌸 **植物自然** | 花、树、草、叶子、向日葵、仙人掌、山、河、湖等 |
| 🏠 **建筑** | 房子、帐篷、城堡、教堂、学校、医院、灯塔、桥等 |
| 🎁 **日常物品** | 雨伞、闹钟、书本、时钟、手机、电脑、相机、眼镜等 |
| 👕 **服装** | 毛衣、衬衫、裙子、裤子、靴子、帽子、王冠、项链等 |
| ⚽ **运动** | 篮球、足球、网球、风筝、冲浪板、滑雪板等 |
| 🎸 **乐器** | 吉他、钢琴、鼓、喇叭、萨克斯、长笛等 |
| 🛠️ **工具** | 锤子、锯子、螺丝刀、钳子、梯子等 |
| ⚔️ **武器** | 剑、弓、箭、盾牌、长矛等 |
| ☀️ **天气** | 太阳、月亮、云、雨、雪、闪电、彩虹等 |
| 🌟 **天文** | 地球、火星、金星、木星、彗星、流星、UFO等 |
| 🦄 **奇幻** | 龙、独角兽、凤凰、美人鱼、幽灵、吸血鬼等 |

> 💡 **提示**：Quick Draw API 需要网络连接。离线或API失败时，会自动降级使用本地 fallbackMap 数据（覆盖 80+ 常见图案）。

---

## 🛠 技术栈

- **前端**：原生 HTML + CSS + JavaScript（无框架依赖）
- **图形渲染**：[Fabric.js](https://fabricjs.com/) v6.4.3 (CDN)
- **语音识别**：浏览器 Web Speech API (`SpeechRecognition`, `zh-CN`)
- **语音合成**：浏览器 Web Speech API (`speechSynthesis`)
- **后端代理**：Node.js 原生 `http` / `https` 模块（**零 npm 依赖**）
- **LLM 服务**：阿里云 DashScope (`qwen-turbo` 模型)
- **图案数据**：Google Quick Draw 公开数据集 API + 本地 SVG/笔画库

---

## 🚀 快速开始

### 前置条件

1. **浏览器**：Chrome / Edge（Web Speech API 需要 HTTPS 或 localhost）
2. **Node.js**：>= 14（纯内置模块，无需 npm install）
3. **DashScope API Key**：前往 [阿里云 DashScope 控制台](https://dashscope.console.aliyun.com/) 获取

### 步骤一：克隆仓库

```bash
git clone https://github.com/hlylll/paint-ai.git
cd paint-ai
```

### 步骤二：启动本地服务

```bash
# 方式 1：直接启动（使用内联 API Key，3000 端口）
node proxy.js

# 方式 2：通过 package.json 脚本启动
npm start

# 启动成功后你会看到：
# Server running at http://localhost:3000
```

### 步骤三：在浏览器打开

访问 <http://localhost:3000/>

### 配置 API Key（可选但推荐）

`proxy.js` 第 8 行硬编码了一个 API Key，**只建议本地开发使用**。生产环境建议改为环境变量：

```bash
# Windows PowerShell
$env:DASHSCOPE_API_KEY="your-api-key-here"
node proxy.js

# Windows CMD
set DASHSCOPE_API_KEY=your-api-key-here
node proxy.js

# macOS / Linux
export DASHSCOPE_API_KEY="your-api-key-here"
node proxy.js
```

同时修改 `proxy.js` 第 8 行为：
```javascript
const API_KEY = process.env.DASHSCOPE_API_KEY || '';
```

---

## 📖 指令示例

### 绘制基础形状

> "画一个红色的圆"
> "来个蓝色的长方形"
> "画一个大的绿色三角形"
> "在左上角画一个黄色的星星"

### 绘制组合图形（简笔画风格）

> "画一只兔子"
> "来个笑脸"
> "画一朵花"
> "画一只猫"
> "画一个房子，旁边有个太阳"
> "画一只乌龟" ✨ **（Quick Draw API 支持 300+ 种）**

### 修改图形

> "把那个变成红色"
> "放大"
> "往左移一点"
> "把三角形移到画布中间"
> "把圆形放到长方形的右边"

### 层级与组合

> "把圆形移到最上层"
> "上移一层"
> "把这两个组合起来"
> "取消组合"

### 连接

> "用线把圆形和三角形连起来"
> "画一条蓝色的线连接两个圆"

### 控制

> "撤销"
> "清空画布"
> "保存图片"

### 画布操作

> "放大画布" / "缩小画布"
> "重置缩放"
> 点击"移动画布"按钮后可拖动画布查看

---

## 📁 项目结构

```
paint-ai/
├── index.html                # 主页面：画布、语音识别、指令解析、LLM 调用
├── proxy.js                  # Node 代理：静态文件服务 + LLM API 转发
├── sketches.js               # 图案数据：SVG、本地笔画、Quick Draw API、布局管理
├── check-syntax.js           # JavaScript 语法检查工具
├── IMPLEMENTATION_STATUS.md   # 📋 详细实现状态对照表
├── DESIGN.md                  # 📘 完整设计文档：指令能力、算法、代码位置
├── README.md                  # 本文件
├── package.json               # Node 项目配置 + 启动脚本
└── .gitignore                # 忽略文件
```

---

## 📋 实现详情

### 已完全实现的功能

| 功能 | 实现方式 | 代码位置 |
|------|---------|---------|
| 基础形状（8种） | `createShape()` 函数 | [index.html#L1799](file:///D:/trae/Paint%20AI/index.html#L1799-L1860) |
| 颜色系统（12种） | `colorKeywords` 字典 | [index.html#L1094](file:///D:/trae/Paint%20AI/index.html#L1094-L1107) |
| 尺寸系统（7档） | `sizeKeywords` 字典 | [index.html#L1110](file:///D:/trae/Paint%20AI/index.html#L1110-L1114) |
| 组合模板 | `comboTemplates` + `build*` 函数 | [index.html#L1749](file:///D:/trae/Paint%20AI/index.html#L1749-L1779) |
| Quick Draw API | `matchRemote()` + `fetchQuickDraw()` | [sketches.js#L517](file:///D:/trae/Paint%20AI/sketches.js#L517-L709) |
| 图案自动布局 | `LayoutManager` | [sketches.js#L897](file:///D:/trae/Paint%20AI/sketches.js#L897-L1028) |
| 画布拖动缩放 | CSS transform + 事件监听 | [index.html#L2309](file:///D:/trae/Paint%20AI/index.html#L2309-L2450) |
| TTS回声防御 | 4层防御机制 | [index.html#L2180](file:///D:/trae/Paint%20AI/index.html#L2180-L2265) |
| LLM兜底 | `callLLM()` + `proxy.js` | [index.html#L573](file:///D:/trae/Paint%20AI/index.html#L573-L660) |

### 部分实现的功能

| 功能 | 现状 | 原因 |
|------|------|------|
| **连接线** | LLM兜底已实现，本地规则未实现 | LLM已覆盖场景，本地规则优先级低 |
| **命令重做(redo)** | 仅实现撤销(undo) | 需要维护反向操作链，MVP阶段优先级低 |

---

## 🔧 关键代码位置

| 功能 | 文件 | 行号 |
|------|------|------|
| 语音识别 onresult | index.html | L2180 |
| 指令派发 dispatchCommand | index.html | L2121 |
| 本地规则 parseAndExecute | index.html | L2658 |
| LLM 调用 callLLM | index.html | L573 |
| executeCommands (15 种 action) | index.html | L662 |
| TTS回声防御 | index.html | L2180-L2265 |
| 画布拖动与缩放 | index.html | L2309-L2450 |
| 图案匹配 matchSketch | sketches.js | L785 |
| Quick Draw API | sketches.js | L517-L709 |
| 图案自动布局 | sketches.js | L897-L1028 |
| Node 代理服务 | proxy.js | L1-L144 |

---

## ⚠️ 注意事项

1. **语音识别需要 HTTPS 或 localhost**：直接双击打开 `index.html`（`file://` 方式）无法使用语音识别功能，**必须通过 `http://localhost:3000` 访问**。
2. **API Key 安全**：不要把你的真实 API Key 提交到公开仓库。生产环境请使用环境变量或服务端密钥管理。
3. **浏览器兼容性**：Web Speech API 在 Chrome / Edge 中效果最好。Safari 部分支持。Firefox 不支持。
4. **LLM 兜底**：当本地规则无法解析指令时才会调用 LLM，会有 1~3 秒延迟，并消耗 DashScope 调用额度。
5. **Quick Draw API 需要网络**：离线或API失败时自动降级到本地 fallbackMap（覆盖80+常见图案）。
6. **图案防重叠**：系统会自动计算空位放置新图案，无需手动调整。

---

## 📝 TODO / 后续规划

### P1 - 高优先级

- [ ] **完善 redo 功能**：维护反向操作链，支持撤销后的重做操作
- [ ] **连接线本地规则**：在 `localParser` 中增加连接线指令识别

### P2 - 中优先级

- [ ] **API Key 环境变量配置**：修改 `proxy.js` 支持 `process.env.DASHSCOPE_API_KEY`
- [ ] **连接线可视化增强**：添加线头线尾样式、虚线/实线选择

### P3 - 低优先级

- [ ] **自定义颜色选择器**：添加 RGB 滑块或色相环选择器
- [ ] **语音指令历史**：记录并展示最近的语音指令及执行结果
- [ ] **多画布支持**：Tab 切换或下拉切换不同画布

### P4 - 长期规划

- [ ] **多语言词表**：扩展支持英文、日文等其他语言的语音指令
- [ ] **复杂组合指令**："画一个房子旁边有棵树，树下有只兔子" 等多对象组合指令
- [ ] **图案自定义**：允许用户上传 SVG 或绘制简笔画并保存为自定义模板

---

## 📘 详细设计文档

完整的设计文档记录了所有支持的指令能力、算法逻辑与代码位置索引：

👉 [阅读 DESIGN.md](./DESIGN.md) - 指令速查表、算法说明、版本历史

👉 [阅读 IMPLEMENTATION_STATUS.md](./IMPLEMENTATION_STATUS.md) - 实现状态对照表、未完成原因说明

---

## 📊 版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| v1.0 | 初期 | 基础形状、颜色、尺寸、画布控制 |
| v1.1 | 中期 | 组合模板（笑脸、房子、太阳、树）、撤销/重做 |
| v1.2 | — | 11 种组合模板（兔子、猫、花、云、人、鱼、月亮、爱心、鸟、蝴蝶、星星） |
| v1.3 | — | 参照物位置移动、层级控制、分组/拆分、连接线、LLM 兜底 |
| **v1.4** | **2026-06-14** | **Quick Draw API 集成（300+图案）、TTS回声防御、画布拖动缩放、统一语音回复、图案自动布局** |

---

## 📄 License

MIT © hlylll

## 🤝 致谢

- [Fabric.js](https://fabricjs.com/)
- [阿里云 DashScope](https://dashscope.aliyun.com/)
- [Google Quick Draw](https://quickdraw.withgoogle.com/)
- [Web Speech API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Speech_API)
