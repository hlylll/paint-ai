# Paint AI 指令能力实现对照表

> 本文档记录 Paint AI 项目最初计划的指令能力、实际实现情况、以及未完成部分的原因说明。

---

## 一、项目概述

Paint AI 是一个基于浏览器的语音绘图工具，用户通过中文语音指令在画布上绘制图形。系统采用**本地规则优先 + LLM 兜底**的双层指令解析架构，力求在保证响应速度的同时覆盖尽可能多的指令场景。

---

## 二、指令能力对照总表

| 编号 | 能力模块 | 设计计划 | 实现状态 | 优先级 |
|------|---------|---------|---------|--------|
| 1 | 8种基础形状 | ✅ 圆、矩形、正方形、三角形、椭圆、菱形、星星、线条 | ✅ 完全实现 | P0 |
| 2 | 12种颜色 | ✅ 红、蓝、绿、黄、黑、白、橙、紫、粉、灰、棕、青 | ✅ 完全实现 | P0 |
| 3 | 7档尺寸 | ✅ 巨大/比较大/大/中/小/比较小/少量 | ✅ 完全实现 | P0 |
| 4 | 15种组合图形模板 | ✅ 笑脸、房子、太阳、树、兔子、猫、花、云、人、鱼、月亮、爱心、鸟、蝴蝶、星星 | ✅ 完全实现 | P0 |
| 5 | 画布控制（撤销/清空/保存） | ✅ 撤销、清空、导出PNG | ✅ 完全实现 | P0 |
| 6 | 颜色修改 | ✅ 修改对象颜色 | ✅ 完全实现 | P0 |
| 7 | 缩放 | ✅ 放大/缩小 | ✅ 完全实现 | P0 |
| 8 | 相对方向移动 | ✅ 上下左右移动 | ✅ 完全实现 | P0 |
| 9 | 绝对位置移动 | ✅ 移动到特定位置 | ✅ 完全实现 | P0 |
| 10 | 基于参照物的位置移动 | ✅ 移动到参照物的相对位置 | ✅ 完全实现 | P0 |
| 11 | 层级控制 | ✅ 置顶、置底、上移一层、下移一层 | ✅ 完全实现 | P0 |
| 12 | 分组/拆分 | ✅ 组合多个对象或解散组合 | ✅ 完全实现 | P0 |
| 13 | 连接线 | ✅ 在两个图形间画线 | ⚠️ 部分实现 | P1 |
| 14 | LLM兜底机制 | ✅ 本地无法处理时调用大模型 | ✅ 完全实现 | P1 |
| 15 | 命令模式 | ✅ 完整的命令对象封装 | ⚠️ 部分实现 | P1 |
| 16 | TTS回声防御 | ❌ 设计文档中未规划 | ✅ 额外实现 | P1 |
| 17 | Quick Draw API 集成 | ❌ 设计文档中未规划 | ✅ 额外实现 | P0 |
| 18 | 画布拖动与缩放 | ❌ 设计文档中未规划 | ✅ 额外实现 | P0 |
| 19 | 图案自动布局 | ❌ 设计文档中未规划 | ✅ 额外实现 | P0 |
| 20 | 统一语音回复 | ❌ 设计文档中未规划 | ✅ 额外实现 | P1 |

---

## 三、详细实现情况

### 3.1 P0 核心功能（完全实现）

| 功能 | 实现方式 | 代码位置 | 示例指令 |
|------|---------|---------|---------|
| **基础形状** | `createShape()` 函数 | [index.html#L1799](file:///D:/trae/Paint%20AI/index.html#L1799-L1860) | "画一个红色的圆" |
| **颜色系统** | `colorKeywords` 字典 | [index.html#L1094](file:///D:/trae/Paint%20AI/index.html#L1094-L1107) | "把那个变成蓝色" |
| **尺寸系统** | `sizeKeywords` 字典 | [index.html#L1110](file:///D:/trae/Paint%20AI/index.html#L1110-L1114) | "画一个大的三角形" |
| **组合模板** | `comboTemplates` 字典 + 各 `build*` 函数 | [index.html#L1749](file:///D:/trae/Paint%20AI/index.html#L1749-L1779) | "画一只兔子" |
| **画布控制** | `undo()` / `clearCanvas()` / `saveAsPNG()` | [index.html#L2068](file:///D:/trae/Paint%20AI/index.html#L2068-L2100) | "撤销" / "清空画布" / "保存" |
| **颜色修改** | `modify` action + `PropertyCommand` | [index.html#L662](file:///D:/trae/Paint%20AI/index.html#L662-L750) | "把圆形变成红色" |
| **缩放** | `modify` action (scaleX/scaleY) | [index.html#L662](file:///D:/trae/Paint%20AI/index.html#L662-L750) | "放大" / "缩小" |
| **相对移动** | `move_relative` action + `extractDirectionMove()` | [index.html#L1895](file:///D:/trae/Paint%20AI/index.html#L1895-L1995) | "往左移一点" |
| **绝对移动** | `move_absolute` action + `positionKeywords` | [index.html#L1117](file:///D:/trae/Paint%20AI/index.html#L1117-L1127) | "移到左上角" |
| **参照物移动** | `move_near` action + `moveNearReference()` | [index.html#L2246](file:///D:/trae/Paint%20AI/index.html#L2246-L2308) | "把圆形放到长方形右边" |
| **层级控制** | `bringToFront` / `sendToBack` / `bringForward` / `sendBackward` | [index.html#L662](file:///D:/trae/Paint%20AI/index.html#L662-L750) | "置顶" / "置底" |
| **分组/拆分** | `group` / `ungroup` action | [index.html#L662](file:///D:/trae/Paint%20AI/index.html#L662-L750) | "组合" / "拆分" |

---

### 3.2 P1 增强功能

#### ✅ 已完全实现

| 功能 | 实现方式 | 代码位置 | 说明 |
|------|---------|---------|------|
| **LLM兜底** | `callLLM()` + `proxy.js` Node代理 | [index.html#L573](file:///D:/trae/Paint%20AI/index.html#L573-L660) | 阿里云 DashScope qwen-turbo 模型，3秒超时，结果缓存 |
| **命令模式** | `CreateCommand` / `PropertyCommand` / `TransformCommand` / `ComboCommand` | [index.html#L984](file:///D:/trae/Paint%20AI/index.html#L984-L1078) | 所有绘图操作封装为可撤销命令 |

#### ⚠️ 部分实现

| 功能 | 设计计划 | 实际状态 | 原因 |
|------|---------|---------|------|
| **连接线** | 在两个图形间画线 | `executeCommands` 中有 `connect` action 定义，但 `localParser` 中未实现本地规则匹配 | LLM 兜底已覆盖此场景，本地规则优先级较低，可作为后续优化项 |
| **命令重做 (redo)** | 支持撤销和重做 | 仅实现了 `undo()`，未实现 `redo()` | 命令栈采用单向栈设计，重做需要额外维护反向操作链，设计复杂度较高，MVP 阶段优先级低 |

---

### 3.3 P1 额外实现功能（设计文档未规划，但实际已实现）

这些功能是开发过程中根据用户反馈和实际需求新增的，不在原始设计文档范围内。

| 功能 | 实现方式 | 代码位置 | 触发场景 |
|------|---------|---------|---------|
| **TTS回声防御** | `isSpeaking` 状态标志 + `onresult` 事件过滤 + `processedTexts` 去重 | [index.html#L2180](file:///D:/trae/Paint%20AI/index.html#L2180-L2230) | 解决语音播报时麦克风重复识别自身导致的重复绘制问题 |
| **Quick Draw API 集成** | `matchRemote()` + `fetchQuickDraw()` + `quickDrawWordMap` 300+ 词表 | [sketches.js#L140](file:///D:/trae/Paint%20AI/sketches.js#L140-L709) | 解决"画乌龟"等图案时提示"抱歉没听懂"的问题，支持300+种远程图案 |
| **画布拖动与缩放** | 空格键/滚轮/按钮拖动 + 缩放按钮/滑块 | [index.html#L2309](file:///D:/trae/Paint%20AI/index.html#L2309-L2450) | 用户反馈画布无法移动查看下方图案 |
| **图案自动布局** | `LayoutManager` 自动计算空位并放置 | [sketches.js#L897](file:///D:/trae/Paint%20AI/sketches.js#L897-L1028) | 用户反馈生成的图案会重叠在一起 |
| **统一语音回复** | 所有绘图操作统一返回"已完成" | [index.html#L2658](file:///D:/trae/Paint%20AI/index.html#L2658-L2900) | 避免语音播报具体内容导致 TTS 回声重复绘制 |

---

## 四、未实现功能及原因说明

以下功能在设计文档或 README.md TODO 中有提及，但尚未实现：

| 功能 | 来源 | 优先级 | 未实现原因 |
|------|------|--------|----------|
| **API Key 环境变量配置** | README.md TODO | P2 | 当前 `proxy.js` 第8行硬编码 API Key，适合本地开发，生产环境需迁移到环境变量 |
| **画布缩放（设计文档规划）** | DESIGN.md TODO | P2 | ❌ **已实现**：使用 CSS `transform: scale()` + 缩放按钮/滑块 |
| **自定义颜色（RGB/色板）** | README.md TODO | P3 | 需要额外 UI（颜色选择器），超出语音指令核心场景 |
| **多画布切换** | README.md TODO | P3 | 用户场景中单画布已足够，暂不需要 |
| **语音指令历史记录 UI** | README.md TODO | P3 | 可考虑使用 `SpeechRecognition` 的 `onaudiostart` / `onaudioend` 事件做简单记录 |
| **多语言切换** | README.md TODO | P4 | 目前仅支持中文语音识别，扩展多语言需要额外词表和维护成本 |

---

## 五、TODO 后续规划

### 5.1 高优先级 (P1)

- [ ] **完善 redo 功能**：维护反向操作链，支持撤销后的重做操作
- [ ] **连接线本地规则**：在 `localParser` 中增加连接线指令识别，降低 LLM 调用频率

### 5.2 中优先级 (P2)

- [ ] **API Key 环境变量配置**：修改 `proxy.js` 支持 `process.env.DASHSCOPE_API_KEY`
- [ ] **连接线可视化增强**：添加线头线尾样式、虚线/实线选择

### 5.3 低优先级 (P3)

- [ ] **自定义颜色选择器**：添加 RGB 滑块或色相环选择器
- [ ] **语音指令历史**：记录并展示最近的语音指令及执行结果
- [ ] **多画布支持**：Tab 切换或下拉切换不同画布

### 5.4 长期规划 (P4)

- [ ] **多语言词表**：扩展支持英文、日文等其他语言的语音指令
- [ ] **复杂组合指令**："画一个房子旁边有棵树，树下有只兔子" 等多对象组合指令
- [ ] **图案自定义**：允许用户上传 SVG 或绘制简笔画并保存为自定义模板

---

## 六、Quick Draw API 集成说明

### 6.1 为什么需要 Quick Draw API？

原始设计文档中的 15 种组合图形模板全部由基础形状组合而成，图案风格统一但数量有限。用户反馈"画乌龟"、"画松鼠"等常见图案时，系统无法识别。

### 6.2 解决方案

集成 Google Quick Draw 公开数据集 API，提供 **300+ 种简笔画图案**支持：

- **中文词表映射**：`quickDrawWordMap` 覆盖动物、交通、食物、植物等 300+ 中文关键词
- **API 调用**：`fetchQuickDraw()` 函数调用 `https://quickdrawfiles.appspot.com/drawing/{keyword}?format=json`
- **降级策略**：API 失败时使用 `fallbackMap` 本地笔画数据（已覆盖 80+ 常见图案）

### 6.3 代码位置

| 模块 | 文件 | 说明 |
|------|------|------|
| 词表映射 | [sketches.js#L140](file:///D:/trae/Paint%20AI/sketches.js#L140-L515) | 300+ 中文→英文映射 |
| API 调用 | [sketches.js#L532](file:///D:/trae/Paint%20AI/sketches.js#L532-L709) | fetchQuickDraw + fallbackMap |
| 本地 SVG | [sketches.js#L711](file:///D:/trae/Paint%20AI/sketches.js#L711-L780) | svgSketches 优先匹配 |
| 本地笔画 | [sketches.js#L2](file:///D:/trae/Paint%20AI/sketches.js#L2-L138) | qdSketches 兔子/猫/树/鱼/蝴蝶 |
| 自动布局 | [sketches.js#L897](file:///D:/trae/Paint%20AI/sketches.js#L897-L1028) | LayoutManager 防止重叠 |

---

## 七、TTS 回声防御机制

### 7.1 问题描述

语音助手在完成绘图后会通过 `speechSynthesis` 播报"已完成"，但此时麦克风仍在监听。麦克风可能将扬声器输出的声音识别为新的指令（如"已完成"），导致重复绘制。

### 7.2 解决方案

采用**4层防御机制**：

| 层级 | 机制 | 代码位置 | 说明 |
|------|------|---------|------|
| 第1层 | `isSpeaking` 状态标志 | [index.html#L560](file:///D:/trae/Paint%20AI/index.html#L560-L572) | `speak()` 函数开始时设为 `true`，播报结束后设为 `false` |
| 第2层 | `onresult` 事件过滤 | [index.html#L2180](file:///D:/trae/Paint%20AI/index.html#L2180-L2230) | 检查 `isSpeaking`，忽略播报期间的识别结果 |
| 第3层 | `processedTexts` 文本去重 | [index.html#L2232](file:///D:/trae/Paint%20AI/index.html#L2232-L2250) | 5秒内相同文本不重复执行 |
| 第4层 | 1800ms 冷却时间 | [index.html#L2252](file:///D:/trae/Paint%20AI/index.html#L2252-L2265) | 每次执行后等待1800ms再接受新指令 |

### 7.3 统一语音回复

为彻底避免播报内容被误识别，所有绘图操作的语音回复统一为"已完成"，不再包含具体图案描述。

---

## 八、版本历史

| 版本 | 日期 | 说明 |
|------|------|------|
| v1.0 | 初期 | 基础形状、颜色、尺寸、画布控制 |
| v1.1 | 中期 | 组合模板（笑脸、房子、太阳、树）、撤销/重做 |
| v1.2 | — | 11 种组合模板（兔子、猫、花、云、人、鱼、月亮、爱心、鸟、蝴蝶、星星） |
| v1.3 | — | 参照物位置移动、层级控制、分组/拆分、连接线、LLM 兜底 |
| v1.4 | 2026-06-14 | Quick Draw API 集成、TTS回声防御、画布拖动缩放、统一语音回复、图案自动布局 |

---

## 九、附录

### 9.1 指令速查表

详见 [DESIGN.md](./DESIGN.md) 第十六章**指令速查表**。

### 9.2 关键代码位置

| 功能 | 文件 | 行号 |
|------|------|------|
| 语音识别 onresult | index.html | L2180 |
| 指令派发 dispatchCommand | index.html | L2121 |
| 本地规则 parseAndExecute | index.html | L2658 |
| LLM 调用 callLLM | index.html | L573 |
| executeCommands (15 种 action) | index.html | L662 |
| Quick Draw API | sketches.js | L517-L709 |
| 图案自动布局 | sketches.js | L897-L1028 |
| Node 代理服务 | proxy.js | L1-L144 |

---

*本文档最后更新于 2026-06-14*
