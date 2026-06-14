const fs = require('fs');
const html = fs.readFileSync('d:/trae/Paint AI/index.html', 'utf8');
let idx = 0;
let mainScript = '';
while (true) {
  const start = html.indexOf('<script', idx);
  if (start === -1) break;
  const contentStart = html.indexOf('>', start) + 1;
  const end = html.indexOf('</script>', contentStart);
  if (end === -1) break;
  const content = html.substring(contentStart, end);
  if (content.trim().length >= 10) {
    mainScript = content;
  }
  idx = end + 9;
}

// 方法 1:用 Node.js 直接解析（最可靠）
console.log('=== 方法 1:Node.js Function 解析 ===');
try {
  // 包装成 async function
  new Function('async function __wrapper__(){\n' + mainScript + '\n}\n__wrapper__();');
  console.log('✓ 解析成功（语法无错误）');
} catch(e) {
  console.log('✗ 解析错误: ' + e.message);
  // 尝试提取行号
  const match = e.stack.match(/<anonymous>:(\d+)/);
  if (match) {
    const line = parseInt(match[1]);
    console.log('大约在包装后的第 ' + line + ' 行');
    const lines = mainScript.split('\n');
    const actualLine = Math.max(1, line - 2);
    console.log('附近代码:');
    for (let i = Math.max(0, actualLine - 5); i < Math.min(lines.length, actualLine + 5); i++) {
      const marker = (i+1 === actualLine) ? '>>>' : '   ';
      console.log(marker + ' ' + (i+1).toString().padStart(5) + ': ' + lines[i].substring(0, 200));
    }
  }
}

// 方法 2:用 acorn-like 的简单替代（检查顶层结构）
console.log('\n=== 方法 2:acorn 解析 ===');
try {
  const acorn = require('acorn');
  const ast = acorn.parse(mainScript, {
    ecmaVersion: 2022,
    sourceType: 'script'
  });
  console.log('✓ acorn 解析成功');
} catch(e) {
  console.log('✗ acorn 错误: ' + e.message);
  // 提取位置
  const posMatch = e.message.match(/\((\d+):(\d+)\)/);
  if (posMatch) {
    const line = parseInt(posMatch[1]);
    const col = parseInt(posMatch[2]);
    console.log('位置: 第 ' + line + ' 行,第 ' + col + ' 列');
    const lines = mainScript.split('\n');
    console.log('附近代码:');
    for (let i = Math.max(0, line - 6); i < Math.min(lines.length, line + 4); i++) {
      const marker = (i+1 === line) ? '>>>' : '   ';
      console.log(marker + ' ' + (i+1).toString().padStart(5) + ': ' + lines[i].substring(0, 200));
    }
  }
}
