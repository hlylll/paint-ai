const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const API_KEY = 'sk-a30579ce3b6748d7b938dd2ea61d44ba';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm':  'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
  '.mp4':  'video/mp4',
  '.mp3':  'audio/mpeg',
  '.txt':  'text/plain; charset=utf-8'
};

// 二进制资源（用 Buffer 直接写回，不做 utf-8 字符串）
const BINARY_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.ico', '.webp', '.woff', '.woff2', '.ttf', '.mp4', '.mp3']);

// 静态文件服务
function serveStatic(req, res) {
  const parsed = url.parse(req.url);
  let reqPath = parsed.pathname;
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  // favicon 特殊处理：文件不存在时返回 204 空
  if (reqPath === '/favicon.ico') {
    const favPath = path.join(__dirname, 'favicon.ico');
    if (!fs.existsSync(favPath)) {
      res.writeHead(204);
      res.end();
      return;
    }
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(__dirname, safePath);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found: ' + reqPath);
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';

    if (BINARY_EXT.has(ext)) {
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
      res.end(data); // 二进制：直接写 Buffer
    } else {
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
      res.end(data.toString('utf-8')); // 文本：utf-8
    }
  });
}

// LLM API 代理
function proxyLLM(req, res) {
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    const proxyReq = https.request(
      'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Length': Buffer.byteLength(body)
        }
      },
      proxyRes => {
        const headers = { ...proxyRes.headers };
        // 去掉可能影响前端的安全头
        delete headers['content-security-policy'];
        delete headers['content-security-policy-report-only'];
        delete headers['transfer-encoding'];
        res.writeHead(proxyRes.statusCode, headers);
        proxyRes.pipe(res);
      }
    );
    proxyReq.on('error', (err) => {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Proxy error', detail: err.message }));
    });
    proxyReq.write(body);
    proxyReq.end();
  });
}

// 文生图 API 代理（阿里云通义万象）
function proxyImageGeneration(req, res) {
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    // 解析请求体
    let requestData;
    try {
      requestData = JSON.parse(body);
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Invalid JSON' }));
      return;
    }

    // 构建文生图请求
    const imageRequest = {
      model: 'wanxiang-v1',
      input: {
        prompt: requestData.prompt || '',
        negative_prompt: requestData.negative_prompt || '',
        style: requestData.style || '',
        aspect_ratio: requestData.aspect_ratio || '16:9',
        quality: requestData.quality || 'standard',
        size: requestData.size || '1024x1024'
      },
      parameters: {
        n: 1,
        size: requestData.size || '1024x1024'
      }
    };

    const proxyReq = https.request(
      'https://dashscope.aliyuncs.com/api/text2image',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
          'Content-Length': Buffer.byteLength(JSON.stringify(imageRequest))
        }
      },
      proxyRes => {
        const headers = { ...proxyRes.headers };
        delete headers['content-security-policy'];
        delete headers['content-security-policy-report-only'];
        delete headers['transfer-encoding'];
        res.writeHead(proxyRes.statusCode, headers);
        proxyRes.pipe(res);
      }
    );
    proxyReq.on('error', (err) => {
      res.writeHead(502, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'Image generation error', detail: err.message }));
    });
    proxyReq.write(JSON.stringify(imageRequest));
    proxyReq.end();
  });
}

// 主服务器：关键修复——POST 请求优先于静态文件
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsed = url.parse(req.url);
  const pathname = parsed.pathname;

  // === 1) 优先处理 POST 请求 ===
  if (req.method === 'POST') {
    // 文生图 API
    if (pathname === '/api/text2image') {
      proxyImageGeneration(req, res);
      return;
    }
    // LLM 代理
    proxyLLM(req, res);
    return;
  }

  // === 2) 然后才是 GET 静态文件 ===
  if (req.method === 'GET') {
    serveStatic(req, res);
    return;
  }

  // === 3) 其他方法：405 ===
  res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Method Not Allowed');
}).listen(PORT, () => {
  console.log(`================================================`);
  console.log(`  语音绘画应用已启动`);
  console.log(`  页面访问:   http://localhost:${PORT}/`);
  console.log(`  LLM 代理:   http://localhost:${PORT}/ (POST)`);
  console.log(`  文生图 API: http://localhost:${PORT}/api/text2image (POST)`);
  console.log(`  工作目录:   ${__dirname}`);
  console.log(`================================================`);
});
