const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
const src0 = fs.readFileSync(path.join(dir, 'part0.js'), 'utf-8');
const src1 = fs.readFileSync(path.join(dir, 'part1.js'), 'utf-8')
  .replace(/init\(\);\s*$/, ''); // 去掉启动调用，避免需要 DOM
const code = src0 + '\n' + src1 + '\n' + `
;(function runTests(){
  var fails = [];
  function ok(cond, msg){ if(!cond) fails.push(msg); else console.log('  PASS', msg); }
  function ev(eraIdx, p){ return evaluate(ERAS[eraIdx], Object.assign({quench:null}, p, {quench: ERAS[eraIdx].quench ? (p.quench!==undefined?p.quench:ERAS[eraIdx].qStd) : null})); }

  console.log('--- 各时代标准参数 ---');
  ERAS.forEach(function(era, i){
    var r = evaluate(era, stdParams(era));
    ok(r.defectLevel===0, '时代'+i+' 标准参数无缺陷 (defectLevel='+r.defectLevel+')');
    ok(r.grain.size==='fine', '时代'+i+' 标准参数晶粒细密 ('+r.grain.label+')');
    ok(r.toughness>=90, '时代'+i+' 标准参数韧性高 ('+r.toughness+')');
    ok(r.hardness>=40 && r.hardness<=95, '时代'+i+' 标准参数硬度合理 ('+r.hardness+')');
    ok(r.hardness>=0&&r.hardness<=100&&r.toughness>=0&&r.toughness<=100&&r.strength>=0&&r.strength<=100&&r.ductility>=0&&r.ductility<=100, '时代'+i+' 四项指标均在 0-100');
    console.log('  时代'+i, JSON.stringify({h:r.hardness,t:r.toughness,s:r.strength,d:r.ductility,l:r.defectLevel,g:r.grain.size}));
  });

  console.log('--- 缺陷触发 ---');
  var r;
  r = ev(0,{alloy:28,forging:3}); ok(r.defectLevel>=2, '商周 锡28% 触发高锡缺陷 (L'+r.defectLevel+')');
  r = ev(0,{alloy:8,forging:3}); ok(r.defectLevel>=1, '商周 锡8% 触发低锡缺陷');
  r = ev(0,{alloy:15,forging:0}); ok(r.defectLevel>=2, '商周 锻打0次 触发严重缺陷 (L'+r.defectLevel+')');
  r = ev(1,{alloy:23,forging:6}); ok(r.defectLevel>=1, '春秋 锡23% 偏高缺陷');
  r = ev(2,{alloy:1.5,forging:15,quench:60}); ok(r.defectLevel>=2, '秦汉 碳1.5% 高碳缺陷 (L'+r.defectLevel+')');
  r = ev(2,{alloy:0.7,forging:15,quench:0}); ok(r.defectLevel>=1, '秦汉 淬火0 淬火不足缺陷');
  r = ev(2,{alloy:0.7,forging:15,quench:95}); ok(r.defectLevel>=2, '秦汉 淬火95 淬火过激缺陷 (L'+r.defectLevel+')');
  r = ev(3,{alloy:0.8,forging:10,quench:65}); ok(r.defectLevel>=1, '隋唐 锻打10次 锻打不足缺陷');
  r = ev(4,{alloy:1.6,forging:20,quench:70}); ok(r.defectLevel>=2, '宋元 碳1.6% 高碳缺陷');
  r = ev(4,{alloy:0.9,forging:6,quench:70}); ok(r.defectLevel>=1, '宋元 锻打6次 不足缺陷');

  console.log('--- 单一变量趋势（商周，只改锡） ---');
  [8,12,15,20,26,30].forEach(function(tin){
    var x = evaluate(ERAS[0], {alloy:tin, forging:3, quench:null});
    console.log('  锡'+tin+'%  h='+x.hardness+' t='+x.toughness+' L'+x.defectLevel);
  });

  console.log('--- 单一变量趋势（隋唐，只改锻打） ---');
  [5,20,35,45,60,75].forEach(function(f){
    var x = evaluate(ERAS[3], {alloy:0.8, forging:f, quench:65});
    console.log('  锻打'+f+'  h='+x.hardness+' t='+x.toughness+' L'+x.defectLevel);
  });

  console.log('--- radarPoly ---');
  var p = radarPoly([80,60,70,50]);
  var pts = p.slice(p.indexOf('(')+1, p.lastIndexOf(')')).split(',');
  ok(p.indexOf('polygon(')===0 && pts.length===4 && pts.every(function(pt){return /^[0-9.]+% [0-9.]+%$/.test(pt)}), 'radarPoly 输出 4 点 polygon: '+p);

  console.log('--- bendResult / chipCount ---');
  [100,70,50,30].forEach(function(v){ console.log('  strength'+v, JSON.stringify(bendResult(v))); });
  [100,70,50,30].forEach(function(v){ console.log('  tough'+v, 'chips='+chipCount(v)); });

  console.log(fails.length ? ('FAILS: '+fails.join(' | ')) : 'ALL PASS');
  process.exit(fails.length?1:0);
})();
`;
const out = path.join(dir, 'engine_test.js');
fs.writeFileSync(out, code);
