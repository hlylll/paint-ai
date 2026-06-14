# 🎨 Paint AI - 语音绘画助手

一个基于浏览器的智能语音绘图工具。使用中文语音指令在画布上绘制图形，例如："画一只兔子"、"画一只乌龟"、"把圆形放到长方形的右边"、"把那个变成红色" 等。

## ✨ 核心特性

| 能力 | 说明 |
|------|------|
| 🗣️ **语音交互** | Web Speech API 实时中文识别，支持 TTS 回声防御机制，避免重复绘制 |
| 🔵 **8 种基础形状** | 圆、矩形、正方形、三角形、椭圆、菱形、星星、线条 |
| 🐰 **30+ 本地简笔画** | 兔子、猫、花、云、人、鱼、月亮、爱心、鸟、蝴蝶、笑脸、房子、太阳、树、小鸡、松鼠、乌龟等 |
| 🌍 **300+ Quick Draw 图案** | 通过 Google Quick Draw API 支持全球海量图案库 |
| 🎨 **12 种颜色** | 红、蓝、绿、黄、黑、白、橙、紫、粉、灰、棕、青 |
| 📐 **7 档尺寸** | 20px ~ 200px |
| 📍 **参照物位置移动** | "把[A]放到[B]的右边/左边/上面/下面" |
| 📚 **层级控制** | 置顶、置底、上移一层、下移一层 |
| 📦 **分组** | 组合 / 拆分（包含关系） |
| 🔗 **连接线** | 在两个图形之间画线（连接关系） |
| ↶ **撤销/重做** | 完整命令模式（Create / Property / Transform / Combo） |
| 🤖 **LLM 兜底** | 本地规则无法识别时，调用 DashScope 大模型解析指令（3s 超时、结果缓存） |
| 📏 **画布缩放** | 支持 50% ~ 200% 缩放，拖动滑块或点击按钮调节 |
| 🔄 **画布拖动** | 支持三种模式：空格键 + 拖动、鼠标滚轮拖动、移动画布按钮 |
| 💾 **导出 PNG** | 一键导出 1200×800 画布为图片 |
| 🎀 **艺术界面** | 粉色渐变艺术风格设计，侧边栏、底边栏、状态栏统一视觉体验 |

## 🛠 技术栈

- **前端**：原生 HTML + CSS + JavaScript（无框架依赖）
- **图形渲染**：[Fabric.js](https://fabricjs.com/) v6.4.3 (CDN)
- **语音识别**：浏览器 Web Speech API (`SpeechRecognition`, `zh-CN`)
- **语音合成**：浏览器 Web Speech API (`speechSynthesis`)
- **后端代理**：Node.js 原生 `http` / `https` 模块（**零 npm 依赖**）
- **LLM 服务**：阿里云 DashScope (`qwen-turbo` 模型)
- **图案数据**：[Google Quick Draw](https://quickdraw.io/) 公开数据集

## 🚀 快速开始

### 前置条件

1. **浏览器**：Chrome / Edge（Web Speech API 需要 HTTPS 或 localhost）
2. **Node.js**：>= 14（纯内置模块，无需 npm install）
3. **DashScope API Key**：前往 [阿里云 DashScope 控制台](https://dashscope.console.aliyun.com/) 获取

### 步骤一：克隆仓库

```bash
git clone https://github.com/hlylll/Paint-AI.git
cd Paint-AI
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

## 📖 指令示例

### 绘制基础形状

> "画一个红色的圆"
> "来个蓝色的长方形"
> "画一个大的绿色三角形"
> "在左上角画一个黄色的星星"

### 绘制简笔画图形（本地支持）

> "画一只兔子"
> "画一只猫"
> "画一朵花"
> "画一只鸟"
> "画一只蝴蝶"
> "画一个小鸡"
> "画一只乌龟"
> "画一只松鼠"
> "画一个房子，旁边有个太阳"

### 绘制海量图案（Quick Draw API）

> "画一只袋鼠"
> "画一只企鹅"
> "画一只大象"
> "画一架飞机"
> "画一辆汽车"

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

### 画布操作

> "放大画布"
> "缩小画布"
> "移动画布"
> "重置缩放"

### 控制

> "撤销"
> "清空画布"
> "保存图片"

完整指令列表请参考 [DESIGN.md](./DESIGN.md) 的**指令速查表**。

## 📁 项目结构

```
Paint-AI/
├── index.html          # 主页面：画布、语音识别、指令解析、LLM 调用
├── sketches.js         # 图案数据：SVG 模板、简笔画、Quick Draw 映射
├── proxy.js            # Node 代理：静态文件服务 + LLM API 转发
├── DESIGN.md           # 📘 完整设计文档：指令能力、算法、代码位置速查
├── README.md           # 本文件
├── package.json        # Node 项目配置 + 启动脚本
└── .gitignore          # 忽略文件
```

## 🎨 界面预览

- **粉色渐变艺术风格**：侧边栏、底边栏采用粉橙紫渐变色
- **深色文字**：在浅色背景上清晰可读
- **画布控制**：缩放滑块、移动按钮、居中按钮
- **语音状态**：实时显示识别状态和当前指令

## ⚠️ 注意事项

1. **语音识别需要 HTTPS 或 localhost**：直接双击打开 `index.html`（`file://` 方式）无法使用语音识别功能，**必须通过 `http://localhost:3000` 访问**。
2. **API Key 安全**：不要把你的真实 API Key 提交到公开仓库。生产环境请使用环境变量或服务端密钥管理。
3. **浏览器兼容性**：Web Speech API 在 Chrome / Edge 中效果最好。Safari 部分支持。Firefox 不支持。
4. **LLM 兜底**：当本地规则无法解析指令时才会调用 LLM，会有 1~3 秒延迟，并消耗 DashScope 调用额度。
5. **网络要求**：绘制 Quick Draw 图案需要网络连接，API 失败时会自动降级使用本地数据。

## 📝 更新日志

### v2.0 - 功能增强版
- ✅ 添加 Quick Draw API 支持，图案库扩展至 300+
- ✅ 实现 TTS 回声防御机制，避免语音回声导致重复绘制
- ✅ 添加画布缩放功能（50% ~ 200%）
- ✅ 添加画布拖动功能（三种模式）
- ✅ 界面艺术化改造（粉色渐变风格）
- ✅ 统一语音回复为"已完成"

## 📄 License

MIT © hlylll

## 🤝 致谢

- [Fabric.js](https://fabricjs.com/)
- [阿里云 DashScope](https://dashscope.aliyun.com/)
- [Google Quick Draw](https://quickdraw.io/)
- [Web Speech API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Speech_API)
