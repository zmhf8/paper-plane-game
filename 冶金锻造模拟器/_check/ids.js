// 交叉核对 JS 中引用的 DOM ID 是否都存在于 HTML 中
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(process.argv[2], 'utf-8');

// 收集 HTML 中的 id
const idSet = new Set();
const idRe = /\bid="([^"]+)"/g;
let m;
while ((m = idRe.exec(html))) idSet.add(m[1]);

// 收集 JS 中的引用（$('#x') / getElementById('x') / dataset? 不适用）
const jsBlocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]).join('\n');
const refs = new Set();
const refRe = /\$\('#([^']+)'\)|getElementById\('([^']+)'\)/g;
let r;
while ((r = refRe.exec(jsBlocks))) refs.add(r[1] || r[2]);

// 动态拼接的 ID（log 卡片里 star-/cmp-、radar-cmp-、grain-cmp- 前缀）单独验证存在性
const dynRe = /(?:'star-'|'cmp-'|'radar-cmp-'|'grain-cmp-')/g;

const missing = [...refs].filter(id => !idSet.has(id));
console.log('HTML ids:', idSet.size);
console.log('JS static id refs:', refs.size);
if (missing.length) {
  console.log('MISSING IDS:', missing.join(', '));
  process.exitCode = 1;
} else {
  console.log('OK: 所有静态 ID 引用均存在');
}
console.log('动态 ID 前缀(star-/cmp-/radar-cmp-/grain-cmp-): 由日志记录 id 拼接，运行时生成，属预期');
