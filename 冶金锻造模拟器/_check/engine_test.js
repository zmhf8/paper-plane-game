
'use strict';
/* ============================================================
   数据层与材料科学模拟引擎
   ============================================================ */
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.from((c||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(m){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function fmt(v,d){var p=Math.pow(10,d);return (Math.round(v*p)/p).toFixed(d)}

/* ============ 时代数据 ============ */
var ERAS=[
{
 id:0,key:'ge',name:'商周',eraName:'商周青铜时代',artifact:'青铜戈',years:'约前1600—前771年',
 metal:'青铜（铜锡合金）· 泥范铸造',
 alloyLabel:'锡含量',alloyUnit:'%',alloyMin:5,alloyMax:30,aStd:15,aOpt:[13,20],aStep:1,
 forgeMax:8,fStd:3,fOpt:[2,5],quench:false,qStd:60,qOpt:[50,70],
 intro:'商周时期，青铜（铜锡合金）是礼器与兵器的核心材料，主流成型工艺是"泥范铸造"：把铜、锡按配比熔成合金液，浇入陶范一次铸成。青铜戈是车战时代的主战兵器，可钩、可啄、可推压。当时工匠对"锡加得越多越硬、再多就脆"已有朴素经验，兵器配比多落在经验区间内。',
 long:'二里头遗址已出土中国最早的青铜兵器，距今约3800年。商代中晚期铸造技术高度成熟：陶范分铸、浑铸并用，大型重器动辄用铜数百公斤，需数百工匠协作。成书于战国的《考工记》系统记录了青铜"六齐"配比——"六分其金而锡居一，谓之钟鼎之齐"——说明当时已明确"合金配比决定性能"。青铜戈为装柄钩啄兵器，属典型车战装备，随步兵时代到来逐步让位于矛、戟。',
 tip:'冷知识：出土的商代铜戈中，部分刃口含锡量高于器身——古人已隐约在用"不同部位不同配比"的思路强化兵刃。',
 mile:'泥范铸造体系 · 铜锡配比（"六齐"） · 青铜礼器与兵器体系'
},
{
 id:1,key:'jian',name:'春秋战国',eraName:'春秋战国 · 复合青铜剑',artifact:'复合青铜剑',years:'约前770—前221年',
 metal:'青铜复合铸造（剑脊低锡 · 剑刃高锡）',
 alloyLabel:'锡含量',alloyUnit:'%',alloyMin:8,alloyMax:25,aStd:18,aOpt:[16,20],aStep:1,
 forgeMax:12,fStd:6,fOpt:[4,8],quench:false,qStd:60,qOpt:[50,70],
 intro:'春秋晚期至战国，铸剑技术迎来高峰。工匠发明"复合剑"：剑脊用低锡青铜（韧性好、不易折），剑刃用高锡青铜（硬度高、可开刃），通过复合铸造使一剑刚柔并济。越王勾践剑即此类工艺的巅峰代表。',
 long:'复合剑又称"两色剑"：剑脊与剑刃青铜配比不同，截面可见明显色差，脊、刃或分铸复合、或一次铸成。1965年湖北江陵望山一号楚墓出土的越王勾践剑，剑身满布菱形暗格纹，出土时近于无锈——学者认为其表面经特殊处理（含硫化铜等），加之密封棺椁隔绝氧气才得以千年不锈。此期长剑取代短剑成为主流，重心、配重设计日趋成熟。',
 tip:'冷知识：复合剑的剑脊与剑刃是两种"配方"——脊软而韧、刃硬而利，堪称古代"梯度材料"的雏形。',
 mile:'复合剑（脊韧刃硬） · 铸剑高峰 · 表面处理萌芽'
},
{
 id:2,key:'huan',name:'秦汉',eraName:'秦汉铁器时代',artifact:'环首刀',years:'前221—220年',
 metal:'锻钢（炒钢 / 百炼钢）· 含碳适中',
 alloyLabel:'含碳量',alloyUnit:'%',alloyMin:0.2,alloyMax:1.8,aStd:0.7,aOpt:[0.55,0.85],aStep:0.05,
 forgeMax:30,fStd:15,fOpt:[12,20],quench:true,qStd:60,qOpt:[50,70],
 intro:'战国铁器普及，秦汉进入铁器时代。汉代已掌握炒钢、百炼钢与淬火技术：把生铁炒炼脱碳成钢，反复折叠锻打排出杂质、细化晶粒，再加热快速入水冷却以提升硬度。环首刀是骑兵主战直刀，刀背厚实、单面开刃、刀首有环。淬火工艺在本时代解锁。',
 long:'西汉初冶铁官营，全国设铁官数十处，冶铁技术链完整：高炉炼生铁 → 炒钢脱碳 → 百炼折叠锻打 → 淬火。满城汉墓出土的环首刀已带局部淬火痕迹。淬火能使钢显著变硬，但时机不当（加热不足或过激、冷却过急）会产生裂纹变脆——这正是现代热处理原理的先声。',
 tip:'冷知识：汉代环首刀刀环上常系皮质绦带，既可挂于马鞍也可防止脱手；"环首"从此成为中国刀剑的经典符号，延续上千年。',
 mile:'炒钢 / 百炼钢 · 淬火工艺 · 铁器全面取代青铜'
},
{
 id:3,key:'tang',name:'隋唐',eraName:'隋唐 · 百炼钢时代',artifact:'唐横刀',years:'581—907年',
 metal:'百炼钢（折叠锻打）· 刃脊梯度硬化',
 alloyLabel:'含碳量',alloyUnit:'%',alloyMin:0.2,alloyMax:1.8,aStd:0.8,aOpt:[0.6,0.9],aStep:0.05,
 forgeMax:80,fStd:45,fOpt:[35,60],quench:true,qStd:65,qOpt:[55,75],
 intro:'唐横刀是"百炼钢"工艺的代表：把高碳钢与低碳钢反复折叠锻打数十次（称"百炼"），使夹杂物被拉薄分散、晶粒细化、层状组织致密；再行局部淬火——刃口淬硬、刀脊留韧。刀身平直、单刃厚脊，兼具锋利与坚韧。',
 long:'"百炼"得名于多次折叠锻打：加热、锻打、折叠，再加热、再锻打，每次折叠都把内部夹杂物拉薄分散、把晶粒打碎细化。隋唐已能大批量制造优质刀剑。淬火环节匠人凭火色判断温度，水淬、油淬并用，并发展出"局部淬火"——只淬刃部、脊部保持韧性，与现代"梯度硬化"思路相通。',
 tip:'冷知识：唐代刀剑折叠锻打可达上百层，横截面形成细密花纹，这是后世"花纹钢"的先声。',
 mile:'百炼折叠锻打成熟 · 刃脊梯度硬化 · 标准化军刀'
},
{
 id:4,key:'gun',name:'宋元',eraName:'宋元 · 火器雏形',artifact:'突火枪',years:'960—1368年',
 metal:'铁管（含碳适中）· 管状发射器材料',
 alloyLabel:'含碳量',alloyUnit:'%',alloyMin:0.2,alloyMax:1.8,aStd:0.9,aOpt:[0.7,1.1],aStep:0.05,
 forgeMax:40,fStd:20,fOpt:[15,28],quench:true,qStd:70,qOpt:[60,80],
 intro:'南宋开庆元年（1259年），寿春府造"突火枪"：以巨竹为筒，内装火药与铁砂，点火后喷射火焰铁砂伤人，是世界上最早的管形射击火器之一。宋元时期火器从抛掷、喷火走向管形射击，管壁材料逐步金属化，对强度、耐压与加工质量提出全新要求。',
 long:'火药在宋初已用于军事（火箭、火球、火蒺藜等），突火枪首次将火药装入管中定向喷射。"以巨竹为筒"说明最初用竹木，后发展为金属火铳——元代已出现青铜火铳（现存最早纪年火铳之一为元至顺三年铜铳）。管壁需承受火药燃气的高温高压，材料既要有强度又要抗冲击，这标志着冶金从"冷兵器材料"向"耐压耐热材料"演进。',
 tip:'冷知识：现存最早有纪年的金属火铳是元代至顺三年（1332年）铜铳，距今近700年，是"火炮"家族的老祖宗。',
 mile:'火药武器化 · 管形火器 · 耐压耐热材料需求'
}
];

/* ============ 预设实验方案库（每时代 3 套经典对照） ============ */
var PRESETS=[
[
 {tag:true,name:'古人标准参数 · 铸造铜戈',note:'锡 15% · 锻打 3 次（校正）',p:{alloy:15,forging:3}},
 {name:'对照A · 高锡脆刃实验',note:'锡 25% —— 更硬但更脆',p:{alloy:25,forging:3}},
 {name:'对照B · 低锡软刃实验',note:'锡 8% —— 韧性好但偏软',p:{alloy:8,forging:3}}
],
[
 {tag:true,name:'古人标准参数 · 复合剑',note:'刃锡 18% · 锻打 6 次',p:{alloy:18,forging:6}},
 {name:'对照A · 锡量过高实验',note:'锡 23% —— 刃口易崩',p:{alloy:23,forging:6}},
 {name:'对照B · 锻打不足实验',note:'锡 18% 仅锻 2 次 —— 组织疏松',p:{alloy:18,forging:2}}
],
[
 {tag:true,name:'古人标准参数 · 环首刀',note:'碳 0.7% · 锻打 15 次 · 淬火 60',p:{alloy:0.7,forging:15,quench:60}},
 {name:'对照A · 高碳脆裂实验',note:'碳 1.4% —— 硬而脆',p:{alloy:1.4,forging:15,quench:60}},
 {name:'对照B · 不淬火实验',note:'碳 0.7% · 锻打 15 次 · 不淬火',p:{alloy:0.7,forging:15,quench:0}}
],
[
 {tag:true,name:'古人标准参数 · 百炼唐刀',note:'碳 0.8% · 锻打 45 次 · 淬火 65',p:{alloy:0.8,forging:45,quench:65}},
 {name:'对照A · 锻打不足实验',note:'碳 0.8% 仅锻 10 次 —— 粗晶',p:{alloy:0.8,forging:10,quench:65}},
 {name:'对照B · 淬火过激实验',note:'碳 0.8% · 锻打 45 次 · 淬火 95',p:{alloy:0.8,forging:45,quench:95}}
],
[
 {tag:true,name:'古人标准参数 · 铁火铳管',note:'碳 0.9% · 锻打 20 次 · 淬火 70',p:{alloy:0.9,forging:20,quench:70}},
 {name:'对照A · 含碳过高实验',note:'碳 1.6% —— 管壁脆裂风险',p:{alloy:1.6,forging:20,quench:70}},
 {name:'对照B · 锻打不足实验',note:'碳 0.9% 仅锻 6 次 —— 管壁疏松',p:{alloy:0.9,forging:6,quench:70}}
]
];

/* ============ 时代问答（每时代 3 题，共 15 题） ============ */
var QUIZ=[
[
 {q:'青铜是指哪两种主要金属的合金？',opts:['铜与锡','铁与碳','铜与锌','铅与银'],a:0,exp:'青铜是铜与锡（有时加铅）的合金。锡的加入让纯铜变硬，适合铸造兵器与礼器；《考工记》"六齐"正是对这种配比的系统总结。'},
 {q:'商周青铜器最主要的成型工艺是？',opts:['泥范铸造','反复锻打','焊接拼装','模锻成型'],a:0,exp:'商周以"泥范铸造"为主：先制陶范，将熔好的铜锡合金液浇入范腔，冷却后打范取器。锻打技术到铁器时代才成为主流。'},
 {q:'青铜中锡含量过高，器物最容易出现什么问题？',opts:['变软易弯','变脆易断','变得很轻','完全不变'],a:1,exp:'锡含量越高青铜越硬，但超出适宜区间后脆性大增，晶粒间脆性相增多，受冲击易崩断——"越硬越脆"是合金配比的第一课。'}
],
[
 {q:'复合青铜剑"剑脊用低锡、剑刃用高锡"的目的在于？',opts:['美观好看','脊韧刃硬、刚柔并济','减轻剑重','方便铸造'],a:1,exp:'剑脊低锡韧性好不易折，剑刃高锡硬度高可开刃。把两种"配方"复合到一把剑上，正是古代"梯度材料"思想的体现。'},
 {q:'越王勾践剑出土时近于无锈，重要原因之一是？',opts:['表面经特殊处理且密封隔绝氧气','用纯金铸造','埋于干燥沙漠','每战之后必涂油'],a:0,exp:'研究表明勾践剑表面存在特殊处理（含硫化铜等），且剑存放于密封棺椁中隔绝氧气，才得以千年不易锈蚀。'},
 {q:'关于复合剑剑脊与剑刃的锡含量，正确的是？',opts:['脊低刃高','脊高刃低','两者相同','与锡无关'],a:0,exp:'剑脊含锡较低→韧性好；剑刃含锡较高→硬度高。这把"刚柔并济"落实到了同一把剑的不同部位。'}
],
[
 {q:'生铁、钢、熟铁的本质区别在于？',opts:['含碳量不同','颜色不同','产地不同','重量不同'],a:0,exp:'按含碳量划分：生铁（高碳）硬而脆，钢（中碳）强韧兼顾，熟铁（低碳）软而韧。汉代炒钢正是通过控制脱碳来"炼出"钢。'},
 {q:'汉代"百炼钢"的"百炼"主要指？',opts:['反复折叠锻打','炼足一百天','百人协作','加入百种矿石'],a:0,exp:'"百炼"是反复加热、锻打、折叠的过程，每次折叠都排出夹杂物、细化晶粒，使钢更致密更强韧。'},
 {q:'淬火的主要作用是什么？',opts:['提高硬度','降低硬度','增加重量','防止生锈'],a:0,exp:'淬火把加热到临界温度的钢快速冷却，形成更硬的微观组织。但时机过激会留下内应力裂纹，反而变脆。'}
],
[
 {q:'唐横刀提升性能的核心工艺组合是？',opts:['折叠锻打 + 局部淬火','整体铸造','普通锻打不处理','表面镀金'],a:0,exp:'唐横刀以高、低碳钢反复折叠锻打（百炼）获得细密组织，再局部淬火——只淬刃口保锋利，脊部留韧防折断。'},
 {q:'淬火时机把握不当、过激淬火，可能导致？',opts:['崩刃开裂','更锋利','更耐腐蚀','毫无影响'],a:1,exp:'淬火过激时内应力过大，产生微裂纹，刃口一受冲击就崩损——"淬得太狠"同样会毁掉一把好刀。'},
 {q:'"百炼钢"性能提升的微观原因主要是？',opts:['锻打使晶粒细化、夹杂分散','熔化重铸更纯净','加盐处理','表面抛光'],a:0,exp:'反复折叠锻打把粗大晶粒打碎细化、把夹杂物拉薄分散，晶界增多、组织致密，强度与韧性同时提升。'}
],
[
 {q:'突火枪的最早记载出现在哪个朝代？',opts:['南宋','唐朝','明朝','周朝'],a:0,exp:'《宋史》记载，南宋开庆元年（1259年）寿春府造突火枪，以巨竹为筒装火药铁砂，是最早的管形射击火器之一。'},
 {q:'突火枪的"枪"指的是？',opts:['竹筒等管状发射器','冷兵器长枪','鱼叉','弓箭'],a:0,exp:'突火枪的"枪"是管状发射器：火药在筒内点燃，将铁砂定向喷射。它开启了从"抛掷火器"到"管形射击火器"的转折。'},
 {q:'金属火铳取代竹筒（突火枪筒）的关键原因在于？',opts:['金属强度高、耐高温高压','金属更轻','金属更便宜','金属更美观'],a:0,exp:'火药燃气温度高、压力大，竹木筒易炸裂；金属管壁（铁、铜）强度高、耐热耐压，才能安全发射——这对冶金材料提出了全新要求。'}
]
];

/* ============ 实验拓展思考题 ============ */
var THINKQ=[
 '如果把锡含量一路加高到接近上限，青铜戈会更锋利还是更容易折断？试着用"晶粒间脆性相增多"来解释。',
 '复合剑用脊、刃两种配比解决了一对什么矛盾？你还能想到现代生活中"同一材料、不同部位不同性能"的例子吗？',
 '淬火能让刀变硬，为什么古人不把每把刀都"淬到最硬"？如果淬火过激会发生什么？',
 '同样一块钢，锻打 10 次和锻打 45 次，晶粒发生了什么变化？为什么"百炼"能同时提升强度与韧性？',
 '火药管壁材料为什么既要求硬又要求韧？如果只追求"越硬越好"，管壁会发生什么？'
];

/* ============ 参数评估引擎 ============ */
function stdParams(era){return {alloy:era.aStd,forging:era.fStd,quench:era.quench?era.qStd:null}}

function evaluate(era,p){
  var a=p.alloy,f=p.forging,q=era.quench?p.quench:null;
  var aSpan=era.alloyMax-era.alloyMin;
  var aCenter=(era.aOpt[0]+era.aOpt[1])/2;
  var alloyHard=clamp((a-era.alloyMin)/aSpan*100,0,100);
  var alloyTough=clamp(100-Math.abs(a-aCenter)/(aSpan*0.45)*100,4,100);
  var fScore=100;
  if(f<era.fOpt[0]){fScore=clamp(100-(era.fOpt[0]-f)/Math.max(era.fOpt[0],1)*110,8,100);}
  else if(f>era.fOpt[1]){fScore=clamp(100-(f-era.fOpt[1])/Math.max(era.fOpt[1],1)*40,25,100);}
  var qScore=100;
  if(era.quench){
    if(q<era.qOpt[0]){qScore=clamp(100-(era.qOpt[0]-q)/Math.max(era.qOpt[0],1)*130,8,100);}
    if(q>era.qOpt[1]){qScore=clamp(100-(q-era.qOpt[1])/(100-era.qOpt[1])*230,0,100);}
  }
  var hardness=clamp(alloyHard*0.5+fScore*0.18+(era.quench?qScore*0.32:0)+10,0,100);
  var toughness=clamp(alloyTough*0.4+fScore*0.45+(era.quench?Math.max(qScore,0)*0.15:15),0,100);
  if(era.quench&&q>era.qOpt[1]){toughness=toughness*0.55;}
  var strength=clamp((hardness+toughness)/2,0,100);
  var ductility=clamp(toughness*0.55+(100-alloyHard)*0.25+fScore*0.2,0,100);
  var defects=[],defectLevel=0;
  var isTin=(era.alloyLabel==='锡含量');
  if(isTin){
    if(a>26){defects.push({t:'锡含量严重超标',d:'锡含量达 '+a+'%，远超适宜区间，脆性相大量析出',fix:'把锡含量降回 13%–20% 的适宜区间'});defectLevel=Math.max(defectLevel,2);}
    else if(a>era.aOpt[1]){defects.push({t:'锡含量偏高',d:'锡含量 '+a+'% 略高，刃口偏脆',fix:'适当降低锡含量'});defectLevel=Math.max(defectLevel,1);}
    if(a<=8){defects.push({t:'锡含量过低',d:'锡含量仅 '+a+'%，强度硬度不足，容易弯折',fix:'提高锡含量至 13%–20%'});defectLevel=Math.max(defectLevel,1);}
  }else{
    if(a>1.35){defects.push({t:'含碳量过高',d:'含碳量 '+fmt(a,2)+'%，渗碳体过多、组织过硬过脆',fix:'把含碳量降回 0.55%–0.9% 区间'});defectLevel=Math.max(defectLevel,2);}
    else if(a>era.aOpt[1]){defects.push({t:'含碳量偏高',d:'含碳量 '+fmt(a,2)+'% 略高，偏硬脆',fix:'适当降低含碳量'});defectLevel=Math.max(defectLevel,1);}
    if(a<0.35){defects.push({t:'含碳量过低',d:'含碳量仅 '+fmt(a,2)+'%，接近熟铁，强度不足',fix:'提高含碳量'});defectLevel=Math.max(defectLevel,1);}
  }
  if(f===0){defects.push({t:'完全没有锻打',d:'组织停留在铸态（或原始态），粗大疏松，几乎无强度可言',fix:'至少锻打 '+era.fOpt[0]+' 次'});defectLevel=Math.max(defectLevel,3);}
  else if(f<era.fOpt[0]){defects.push({t:'锻打不足',d:'锻打 '+f+' 次少于适宜下限，晶粒未被充分细化，组织粗大',fix:'增加到 '+era.fOpt[0]+'–'+era.fOpt[1]+' 次'});defectLevel=Math.max(defectLevel,f<=era.fOpt[0]*0.5?2:1);}
  else if(f>era.fOpt[1]){defects.push({t:'锻打过量',d:'锻打 '+f+' 次超出适宜上限，有过锻过热风险，部分组织受损',fix:'减回 '+era.fOpt[0]+'–'+era.fOpt[1]+' 次'});defectLevel=Math.max(defectLevel,1);}
  if(era.quench){
    if(q>era.qOpt[1]+12){defects.push({t:'淬火过激',d:'淬火时机 '+q+'/100 过激，内应力过大产生微裂纹，刃口易崩',fix:'把淬火时机调回 '+era.qOpt[0]+'–'+era.qOpt[1]});defectLevel=Math.max(defectLevel,2);}
    else if(q<era.qOpt[0]){defects.push({t:'淬火不足',d:'淬火时机 '+q+'/100 过晚或温度不足，硬化效果差、偏软',fix:'把淬火时机提到 '+era.qOpt[0]+'–'+era.qOpt[1]});defectLevel=Math.max(defectLevel,1);}
  }
  var grain;
  if(f===0){grain={size:'coarse',label:'铸态组织 · 晶粒粗大杂乱'};}
  else if(f<era.fOpt[0]){grain={size:'coarse',label:'锻打不足 · 晶粒粗大杂乱'};}
  else if(f>era.fOpt[1]){grain={size:'mid',label:'过锻过热 · 组织受损不均'};}
  else {grain={size:'fine',label:'晶粒细密均匀 · 组织致密'};}
  if(defectLevel>=2){grain.label+=' · 存在缺陷';}
  if(defectLevel>=3){grain={size:'coarse',label:'组织严重缺陷 · 断裂风险'};}
  return {hardness:Math.round(hardness),toughness:Math.round(toughness),strength:Math.round(strength),ductility:Math.round(ductility),defects:defects,defectLevel:defectLevel,grain:grain};
}

/* ============ 雷达图计算（4 维：硬度/韧性/强度/延展性） ============ */
function radarPoly(vals){
  var angles=[-90,0,90,180],pts=[],cx=50,cy=50;
  for(var i=0;i<4;i++){
    var r=clamp(vals[i],0,100)*0.5;
    var a=angles[i]*Math.PI/180;
    pts.push(fmt(cx+r*Math.cos(a),2)+'% '+fmt(cy+r*Math.sin(a),2)+'%');
  }
  return 'polygon('+pts.join(',')+')';
}


'use strict';
/* ============================================================
   交互逻辑：路由 / 操作台 / 锻造 / 测试 / 答题 / 日志 / 里程碑
   ============================================================ */
var state={
  cur:0,
  unlocked:[true,false,false,false,false],
  difficulty:'basic',
  singleVar:false,
  svTarget:'alloy',
  params:null,
  logs:[],
  seq:0,
  current:null,
  compareSel:[],
  favOnly:false,
  allClear:false,
  cardShownFor:{},
  quizQueue:[],quizIdx:0,quizWrong:0
};
var ERA_ICON=['🏺','🗡','⚔','🗡','🧨'];
var ERA_NOTE=[
 '时代约束：商周尚无淬火工艺（秦汉后才解锁）；青铜以铸造为主，锻打仅作校正。锡含量 13%–20% 为适宜区间。',
 '时代约束：复合剑讲究"脊韧刃硬"，锡含量不宜过低或过高；本时代仍无淬火。剑刃锡 16%–20% 为适宜区间。',
 '时代约束：秦汉已解锁淬火工艺。含碳 0.55%–0.85%、锻打 12–20 次、淬火时机 50–70 为古人常用区间。',
 '时代约束：百炼钢锻打次数显著增多（35–60 次），淬火宜在 55–75 时机点进行，局部淬火保刃硬脊韧。',
 '时代约束：火药管壁"既硬又韧"，含碳 0.7%–1.1%、锻打 15–28 次、淬火 60–80 为适宜区间。'
];

/* ============ 基础 UI ============ */
var toastTimer=null;
function toast(msg){var t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on')},2600)}
function showModal(id){$('#'+id).classList.add('on')}
function hideModal(id){$('#'+id).classList.remove('on')}
function docentHTML(sz){
  var s=sz||'';
  return '<div class="docent '+s+'" role="img" aria-label="Q版讲解员小冶">'+
    '<div class="dc-bun"></div><div class="dc-pin"></div>'+
    '<div class="dc-head"><div class="dc-bang"></div><div class="dc-face"><span class="dc-eye l"></span><span class="dc-eye r"></span><span class="dc-mouth"></span></div></div>'+
    '<div class="dc-strand l"></div><div class="dc-strand r"></div><div class="dc-neck"></div>'+
    '<div class="dc-body"><div class="dc-collar"></div><div class="dc-sash"></div><div class="dc-dot d1"></div><div class="dc-dot d2"></div><div class="dc-dot d3"></div><div class="dc-sleeve l"></div><div class="dc-sleeve r"></div></div></div>';
}
function alloyTxt(e,v){return e.alloyLabel==='锡含量'?'锡 '+v+'%':'碳 '+fmt(v,2)+'%'}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

/* ============ 视图路由 ============ */
function go(view){
  $$('.view').forEach(function(v){v.classList.remove('on')});
  $('#view-'+view).classList.add('on');
  $$('.nav button').forEach(function(b){b.classList.toggle('on',b.id==='nav-'+view)});
  if(view==='home'){renderHomeDocent();}
  if(view==='forge'){renderStepper();}
  if(view==='log'){renderLogs();}
  if(view==='milestone'){renderMilestone();}
  window.scrollTo(0,0);
}
function enterForge(forceCard){
  go('forge');
  if(forceCard||!state.cardShownFor[state.cur]){showEraCard(state.cur);}
  else{enterConsole();}
}

/* ============ 首页讲解员 ============ */
function renderHomeDocent(){
  $('#home-docent').innerHTML=
    '<div class="speech"><b>讲解员·小冶：</b>欢迎来到冶铁工坊。选一个时代，读史料，调参数，锻一件器物，再上测试台看数据。材料科学，从控制变量开始。</div>'+
    docentHTML('lg');
}

/* ============ 时代步进条 ============ */
function renderStepper(){
  var el=$('#era-stepper');
  var html='<div class="link"></div>';
  for(var i=0;i<ERAS.length;i++){
    var e=ERAS[i];
    var cls=state.unlocked[i]?(state.cur===i?'cur':'done'):'lock';
    html+='<div class="step '+cls+'" role="tab" data-i="'+i+'">'+
      '<div class="dot">'+ERA_ICON[i]+'</div>'+
      '<div class="nm">'+e.name+'</div>'+
      '<div class="art">'+e.artifact+'</div>'+
      (state.unlocked[i]?'':'<div class="lock-tag">🔒 未解锁</div>')+'</div>';
  }
  el.innerHTML=html;
  $$('.step',el).forEach(function(s){s.addEventListener('click',function(){selectEra(parseInt(s.dataset.i,10))})});
}
function selectEra(i){
  if(!state.unlocked[i]){toast('该时代尚未解锁：先完成上一时代的锻造与问答');return;}
  state.cur=i;
  state.cardShownFor[i]=false;
  renderStepper();
  showEraCard(i);
}

/* ============ 时代科普卡片 ============ */
function showEraCard(i){
  var e=ERAS[i];
  var sp=i===0?'这一炉，你来配！先按"古人标准参数"试一次，再慢慢拖动锡含量看变化。':
          i===1?'注意看：复合剑的脊、刃是两种配方——试着把锡含量在区间内来回拖动。':
          i===2?'铁的时代到了，淬火工艺已解锁。把淬火时机拖到适宜区，别贪"硬"。':
          i===3?'百炼钢的锻打次数动辄几十次——体会"锻打足量"对晶粒细化的威力。':
          '火药管壁既怕脆又怕软，把含碳量、锻打、淬火三者都调到适宜区间试试。';
  var html=
    '<div class="era-kicker">史料卡片 · 第 '+(i+1)+' 时代</div>'+
    '<h2>'+e.eraName+' <span style="color:var(--gold);font-size:14px">'+e.years+'</span></h2>'+
    '<p class="muted">主要材料：'+e.metal+'</p>'+
    '<p style="margin-top:10px">'+e.intro+'</p>'+
    '<div class="know-tip">🧭 '+e.tip+'</div>'+
    '<div class="readmore">'+
      '<button class="rm-btn" id="rm-toggle">▸ 拓展阅读（更长的史料）</button>'+
      '<div class="rm-body hidden" id="rm-body">'+e.long+'</div>'+
    '</div>'+
    '<div class="dcrow" style="margin-top:14px;align-items:center">'+docentHTML('sm')+
      '<div class="speech" style="flex:1"><b>讲解员·小冶：</b>'+sp+'</div></div>'+
    '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap">'+
      '<button class="btn ghost" data-close="modal-era">暂缓</button>'+
      '<button class="btn primary" id="era-enter">进入工坊</button></div>';
  $('#era-card-body').innerHTML=html;
  showModal('modal-era');
  $('#rm-toggle').addEventListener('click',function(){
    var b=$('#rm-body');b.classList.toggle('hidden');
    this.textContent=b.classList.contains('hidden')?'▸ 拓展阅读（更长的史料）':'▾ 收起拓展阅读';
  });
  $('#era-enter').addEventListener('click',function(){
    state.cardShownFor[i]=true;
    hideModal('modal-era');
    enterConsole();
  });
}

/* ============ 操作台 ============ */
function enterConsole(){
  state.params=stdParams(ERAS[state.cur]);
  $('#forge-console').classList.remove('hidden');
  $('#forge-result').classList.add('hidden');
  $('#forge-test').classList.add('hidden');
  updateConsole();
  window.scrollTo(0,0);
}
function updateConsole(){
  var era=ERAS[state.cur];
  $('#era-head').textContent=era.eraName+' · '+era.artifact;
  $('#era-metal').textContent='主要材料：'+era.metal+'　｜　年代：'+era.years+'　｜　当前工序：锻造实验进行中';
  $('#lbl-alloy').textContent='合金配比 · '+era.alloyLabel;
  var isTin=era.alloyLabel==='锡含量';
  $('#lab-alloy-l').textContent=isTin?('锡 '+era.alloyMin+'% · 软韧'):('碳 '+fmt(era.alloyMin,2)+'% · 软韧');
  $('#lab-alloy-c').textContent=isTin?('锡 '+era.aOpt[0]+'–'+era.aOpt[1]+'% 适宜'):('碳 '+fmt(era.aOpt[0],2)+'–'+fmt(era.aOpt[1],2)+'% 适宜');
  $('#lab-alloy-r').textContent=isTin?('锡 '+era.alloyMax+'% · 硬脆'):('碳 '+fmt(era.alloyMax,2)+'% · 硬脆');
  $('#lab-forge-l').textContent='少于 '+era.fOpt[0]+' 次 · 粗晶';
  $('#lab-forge-c').textContent=era.fOpt[0]+'–'+era.fOpt[1]+' 次 · 晶粒细';
  $('#lab-forge-r').textContent='多于 '+era.fOpt[1]+' 次 · 过锻';
  $('#lab-quench-l').textContent='低于 '+era.qOpt[0]+' · 硬化不足';
  $('#lab-quench-c').textContent=era.qOpt[0]+'–'+era.qOpt[1]+' · 适宜';
  $('#lab-quench-r').textContent='高于 '+era.qOpt[1]+' · 过激崩刃';
  $('#tip-alloy').textContent=isTin?'锡含量越高越硬，但超过适宜区间后脆性大增；低于适宜区间则偏软。金色区间为适宜范围。':'含碳量决定钢的硬度与韧性：低碳偏软韧、高碳过硬脆。金色区间为适宜范围。';
  $('#tip-forge').textContent='锻打把粗大的铸态晶粒打碎细化；次数低于适宜下限则组织粗大疏松，高于上限有过锻过热风险。';
  $('#tip-quench').textContent='淬火时机指数：过低硬化不足、偏软；过高内应力过大，产生微裂纹、刃口崩损。';
  $('#era-note').textContent=ERA_NOTE[state.cur];
  if(era.quench){$('#lock-quench').classList.add('hidden');}
  else{$('#lock-quench').classList.remove('hidden');}
  renderPresets();
  syncSlider('alloy');syncSlider('forge');syncSlider('quench');
  setZone('alloy',era.aOpt);setZone('forge',era.fOpt);setZone('quench',era.qOpt);
  if(state.singleVar){applySVLocks();}
  else{$('#s-alloy').disabled=false;$('#s-forge').disabled=false;$('#s-quench').disabled=!era.quench;refreshSliderUI();}
}
function setZone(k,r){
  var s=$('#s-'+k);
  var mn=parseFloat(s.min),mx=parseFloat(s.max);
  var z=$('#oz-'+k);
  z.style.left=((r[0]-mn)/(mx-mn)*100)+'%';
  z.style.width=((r[1]-r[0])/(mx-mn)*100)+'%';
  if(k==='quench'&&!ERAS[state.cur].quench){z.style.display='none';}
  else{z.style.display='block';}
}
function syncSlider(k){
  var era=ERAS[state.cur],s=$('#s-'+k);
  if(k==='alloy'){s.min=era.alloyMin;s.max=era.alloyMax;s.step=era.aStep;s.value=String(state.params.alloy);}
  if(k==='forge'){s.min=0;s.max=era.forgeMax;s.step=1;s.value=String(state.params.forging);}
  if(k==='quench'){s.min=0;s.max=100;s.step=1;s.value=String(era.quench?state.params.quench:0);}
  updateSliderUI(k);
}
function refreshSliderUI(){updateSliderUI('alloy');updateSliderUI('forge');updateSliderUI('quench')}
function updateSliderUI(k){
  var era=ERAS[state.cur],s=$('#s-'+k),b=$('#bub-'+k),v=parseFloat(s.value),txt='';
  if(k==='alloy'){txt=era.alloyLabel==='锡含量'?'锡 '+v+'%':'碳 '+fmt(v,2)+'%';$('#v-alloy').textContent=txt;}
  if(k==='forge'){txt=v+' 次';$('#v-forge').textContent=txt;}
  if(k==='quench'){txt=era.quench?(v+'/100'):'——（未发明）';$('#v-quench').textContent=txt;}
  b.textContent=txt;
  var mn=parseFloat(s.min),mx=parseFloat(s.max);
  b.style.left=clamp((v-mn)/(mx-mn)*100,4,96)+'%';
}
function readParams(){
  var era=ERAS[state.cur];
  return {alloy:parseFloat($('#s-alloy').value),forging:parseInt($('#s-forge').value,10),quench:era.quench?parseInt($('#s-quench').value,10):0};
}
function setParams(p){
  state.params={alloy:p.alloy,forging:p.forging,quench:ERAS[state.cur].quench?p.quench:null};
  syncSlider('alloy');syncSlider('forge');syncSlider('quench');
}

/* 预设方案库 */
function renderPresets(){
  var list=$('#preset-list');
  var html='';
  PRESETS[state.cur].forEach(function(p,i){
    html+='<button class="preset'+(p.tag?' tag':'')+'" data-pi="'+i+'"><b>'+p.name+'</b><span>'+p.note+'</span></button>';
  });
  list.innerHTML=html;
  $$('.preset',list).forEach(function(b){
    b.addEventListener('click',function(){
      var pi=parseInt(b.dataset.pi,10);
      var p=PRESETS[state.cur][pi].p;
      if(state.singleVar){$('#sv-toggle').checked=false;state.singleVar=false;$('#sv-options').classList.add('hidden');}
      setParams(p);
      $('#s-alloy').disabled=false;$('#s-forge').disabled=false;$('#s-quench').disabled=!ERAS[state.cur].quench;
      toast('已载入方案：'+PRESETS[state.cur][pi].name);
    });
  });
}

/* ============ 锻造流程 ============ */
function startForge(){
  var p=readParams();
  state.params=p;
  $('#forge-overlay').classList.add('on');
  setTimeout(function(){
    $('#forge-overlay').classList.remove('on');
    finishForge(p);
  },2300);
}
function finishForge(p){
  var era=ERAS[state.cur];
  var res=evaluate(era,p);
  var rec={id:++state.seq,time:new Date(),eraId:state.cur,params:{alloy:p.alloy,forging:p.forging,quench:era.quench?p.quench:null},res:res,status:'untested',fav:false,test:null};
  state.logs.unshift(rec);
  state.current=rec;
  $('#forge-console').classList.add('hidden');
  $('#forge-result').classList.remove('hidden');
  $('#forge-test').classList.add('hidden');
  $('#res-title').textContent=era.artifact;
  renderMacro(rec);
  renderMicro(rec);
  setView('macro');
  $('#macro-cap').textContent=res.defectLevel===0?'成品完好：器物形制规整，无弯折裂纹。':(res.defectLevel===1?'成品带轻微瑕疵：细裂纹或轻微弯折。':(res.defectLevel===2?'成品存在明显缺陷：弯折与裂纹可见。':'成品严重损毁：弯折断裂、组织崩解。'));
  renderLogs();
  toast('🔥 锻造完成，成品已检视，实验记录已自动存入锻造日志');
  window.scrollTo(0,0);
}
function renderMacro(rec){
  $('#macro-box').innerHTML=artifactHTML(ERAS[rec.eraId],rec.res.defectLevel);
}
function renderMicro(rec){
  renderGrains($('#micro-box'),rec.res.grain,rec.id,rec.eraId>=2,rec.res.defectLevel>=2);
  $('#grain-cap').innerHTML='<b>'+rec.res.grain.label+'</b>　'+(rec.res.defectLevel>=2?'微观组织可见裂纹等缺陷，强度与韧性大打折扣。':'晶粒排布越细密均匀，强度与韧性越好（细晶强化）。');
}
function setView(v){
  $('#view-macro').classList.toggle('hidden',v!=='macro');
  $('#view-micro').classList.toggle('hidden',v!=='micro');
  $('#seg-macro').classList.toggle('on',v==='macro');
  $('#seg-micro').classList.toggle('on',v==='micro');
  if(v==='micro'&&state.current){renderMicro(state.current);}
}

/* 器物绘制（宏观视图） */
function artifactHTML(era,level){
  var cls='artifact '+era.key+' '+(era.id<2?'bronze':'steel')+' '+(level>0?'bend'+Math.min(level,3):'');
  var inner='';
  if(era.key==='ge'){
    inner='<div class="shaft wood"></div><div class="nei"></div><div class="blade"></div><div class="hu"></div><div class="jue goldbar"></div>';
  }else if(era.key==='jian'){
    inner='<div class="blade"></div><div class="ridge"></div><div class="guard goldbar"></div><div class="grip"></div><div class="pom goldbar"></div>';
  }else if(era.key==='huan'){
    inner='<div class="blade"></div><div class="backline"></div><div class="guard goldbar"></div><div class="grip"></div><div class="ring goldbar"></div>';
  }else if(era.key==='tang'){
    inner='<div class="blade"></div><div class="ridge"></div><div class="guard goldbar"></div><div class="grip"></div><div class="pom goldbar"></div>';
  }else{
    inner='<div class="tube"></div><div class="stock wood"></div><div class="zhoushi"></div><div class="huomen"></div><div class="fuse"></div><div class="spark"></div>';
  }
  inner+='<span class="crack bend-line"></span><span class="chipline c1"></span><span class="chipline c2"></span><span class="chipline c3"></span>';
  if(level>=3){inner+='<span class="frag f1"></span><span class="frag f2"></span>';}
  return '<div class="'+cls+'">'+inner+'</div>';
}

/* 微观晶粒视图 */
function renderGrains(box,grain,seed,steel,defect){
  box.innerHTML='';
  box.classList.toggle('steel',!!steel);
  var rnd=mulberry32(seed||1);
  var w=box.clientWidth||360,h=box.clientHeight||230;
  var base=grain.size==='fine'?11:(grain.size==='mid'?18:27);
  var jit=grain.size==='fine'?3:(grain.size==='mid'?6:11);
  var rows=13,cols=Math.max(14,Math.floor(w/20));
  for(var i=0;i<rows;i++){
    for(var j=0;j<cols;j++){
      var s=base+rnd()*jit*2;
      var x=(w/cols)*j+(rnd()-0.5)*(grain.size==='coarse'?(w/cols)*0.5:4);
      var y=(h/rows)*i+(rnd()-0.5)*(grain.size==='coarse'?(h/rows)*0.6:4);
      var c=document.createElement('div');
      c.className='cell';
      c.style.left=clamp(x,0,w-22)+'px';
      c.style.top=clamp(y,0,h-18)+'px';
      c.style.width=s+'px';
      c.style.height=(s*(0.6+rnd()*0.6))+'px';
      c.style.transform='rotate('+((rnd()-0.5)*(grain.size==='coarse'?70:20))+'deg)';
      if(grain.size==='coarse'&&rnd()<0.22){c.style.opacity='0.5';}
      box.appendChild(c);
    }
  }
  if(defect){
    var cr=document.createElement('div');
    cr.className='g-crack';
    cr.style.left=(15+rnd()*20)+'%';cr.style.top=(35+rnd()*30)+'%';cr.style.width=(45+rnd()*20)+'%';
    box.appendChild(cr);
  }
}

/* ============ 力学测试台 ============ */
function bendResult(s){if(s>=80)return{level:0,angle:0,brk:false};if(s>=60)return{level:1,angle:6,brk:false};if(s>=40)return{level:2,angle:14,brk:false};return{level:3,angle:28,brk:true}}
function chipCount(t){if(t>=80)return 0;if(t>=60)return 2;if(t>=40)return 3;return 4}
function enterTest(){
  $('#forge-result').classList.add('hidden');
  $('#forge-test').classList.remove('hidden');
  $('#test-out').classList.add('hidden');
  $('#test-title').textContent=ERAS[state.cur].artifact+' 对照实验';
  $('#tag-player').textContent=state.current&&state.current.res.defectLevel>0?'（存在缺陷）':'';
  var era=ERAS[state.cur];
  $('#spec-player').innerHTML=artifactHTML(era,0);
  $('#spec-std').innerHTML=artifactHTML(era,0);
  $('#cap-player').innerHTML='';$('#cap-std').innerHTML='';
  $('#scene-player').classList.remove('go','impact');
  $('#scene-std').classList.remove('go','impact');
  $('#btn-run-test').disabled=false;
  window.scrollTo(0,0);
}
function runTest(){
  var rec=state.current;
  if(!rec){toast('请先完成一次锻造');return;}
  $('#btn-run-test').disabled=true;
  $('#test-out').classList.add('hidden');
  $('#cap-player').innerHTML='';$('#cap-std').innerHTML='';
  var era=ERAS[rec.eraId];
  var std=evaluate(era,stdParams(era));
  $('#tag-player').textContent=rec.res.defectLevel>0?'（存在缺陷）':'';
  $('#scene-player').classList.remove('impact');$('#scene-std').classList.remove('impact');
  $('#scene-player').classList.add('go');$('#scene-std').classList.add('go');
  setTimeout(function(){
    var b=bendResult(rec.res.strength);
    var ap=$('#spec-player .artifact');
    if(b.brk){$('#spec-player').innerHTML=artifactHTML(era,3);ap=$('#spec-player .artifact');}
    else if(b.level>0){ap.classList.add('bend'+b.level);}
    $('#cap-player').innerHTML='抗弯折：'+bendTextP(rec);
    $('#cap-std').innerHTML='抗弯折：<span class="ok">标准样品基本无变形</span>';
    setTimeout(function(){
      $('#scene-player').classList.remove('go');$('#scene-std').classList.remove('go');
      $('#scene-player').classList.add('impact');$('#scene-std').classList.add('impact');
      setTimeout(function(){
        var n=chipCount(rec.res.toughness);
        var ap2=$('#spec-player .artifact');if(n>0)ap2.classList.add('chip'+Math.min(n,3));
        $('#cap-player').innerHTML+='<br>冲击：'+impactTextP(rec);
        $('#cap-std').innerHTML+='<br>冲击：<span class="ok">标准样品刃口完好</span>';
        var bb=bendResult(rec.res.strength);
        rec.status='tested';
        rec.test={bendA:bb.angle,bendBrk:bb.brk,chips:Math.min(n,3),chipsFull:n};
        renderLogs();
        showTestOut(rec,std);
      },1500);
    },600);
  },1250);
}
function bendTextP(rec){var b=bendResult(rec.res.strength);if(b.brk)return'<span class="bad">弯折 '+b.angle+'° 后断裂</span>';if(b.level===2)return'<span class="bad">明显弯折（'+b.angle+'°）并出现裂纹</span>';if(b.level===1)return'轻微弯折（约 '+b.angle+'°）';return'<span class="ok">基本无变形</span>'}
function impactTextP(rec){var n=chipCount(rec.res.toughness);if(n===0)return'<span class="ok">刃口完好，无崩损</span>';if(n>=4)return'<span class="bad">刃口严重崩损（崩口 + 裂纹）</span>';return'<span class="bad">刃口崩损 '+n+' 处</span>'}

/* 雷达图（CSS 绘制） */
function renderRadar(container,samples){
  var html='';
  [35,65,100].forEach(function(r){
    html+='<div class="poly ring'+(r===100?' out':'')+'" style="clip-path:'+radarPoly([r,r,r,r])+'"></div>';
  });
  [0,90,180,270].forEach(function(deg){
    html+='<div class="axis" style="transform:rotate('+deg+'deg)"></div>';
  });
  html+='<span class="lab" style="left:50%;top:0;transform:translateX(-50%)">硬度</span>'+
        '<span class="lab" style="left:100%;top:50%;transform:translate(4px,-50%)">韧性</span>'+
        '<span class="lab" style="left:50%;bottom:0;transform:translateX(-50%)">强度</span>'+
        '<span class="lab" style="left:0;top:50%;transform:translate(-4px,-50%)">延展性</span>';
  samples.forEach(function(s){
    html+='<div class="datap" style="clip-path:'+radarPoly([s.h,s.t,s.s,s.d])+';background:'+s.color+';box-shadow:inset 0 0 0 2px '+s.stroke+'"></div>';
  });
  container.innerHTML=html;
}
function showTestOut(rec,std){
  $('#test-out').classList.remove('hidden');
  renderRadar($('#radar-box'),[
    {h:rec.res.hardness,t:rec.res.toughness,s:rec.res.strength,d:rec.res.ductility,color:'rgba(176,141,62,.5)',stroke:'#8a6a2f'},
    {h:std.hardness,t:std.toughness,s:std.strength,d:std.ductility,color:'rgba(63,118,105,.5)',stroke:'#2c5a50'}
  ]);
  $('#radar-legend').innerHTML=
    '<span class="k"><span class="sw" style="background:#b08d3e"></span>玩家样品　硬 '+rec.res.hardness+' · 韧 '+rec.res.toughness+' · 强 '+rec.res.strength+' · 延 '+rec.res.ductility+'</span>'+
    '<span class="k"><span class="sw" style="background:#3f7669"></span>标准样品　硬 '+std.hardness+' · 韧 '+std.toughness+' · 强 '+std.strength+' · 延 '+std.ductility+'</span>';
  $('#concl-box').innerHTML='<b>实验结论（自动总结）：</b><br>'+buildConclusion(ERAS[rec.eraId],rec,std);
  $('#think-box').innerHTML='<span class="q">拓展思考：</span>'+THINKQ[rec.eraId]+'<span class="muted" style="display:block;margin-top:6px;font-size:13px">（开放思考题，无需作答，仅供参考研学）</span>';
  showReview(rec);
  $('#test-out').scrollIntoView({behavior:'smooth',block:'start'});
}
function buildConclusion(era,rec,std){
  var p=rec.params,res=rec.res,lines=[];
  var isTin=era.alloyLabel==='锡含量';
  if(isTin){
    if(p.alloy>era.aOpt[1])lines.push('合金配比：锡含量 '+p.alloy+'% 高于适宜区间，硬度上升但脆性相增多、韧性下降——"越硬越脆"。');
    else if(p.alloy<era.aOpt[0])lines.push('合金配比：锡含量 '+p.alloy+'% 低于适宜区间，强度与硬度不足，抗弯折能力差。');
    else lines.push('合金配比：锡含量 '+p.alloy+'% 落在适宜区间，硬度与韧性取得较好平衡。');
  }else{
    if(p.alloy>era.aOpt[1])lines.push('合金配比：含碳量 '+fmt(p.alloy,2)+'% 偏高，渗碳体增多导致过硬过脆。');
    else if(p.alloy<era.aOpt[0])lines.push('合金配比：含碳量 '+fmt(p.alloy,2)+'% 偏低，接近熟铁，强度硬度不足。');
    else lines.push('合金配比：含碳量 '+fmt(p.alloy,2)+'% 落在适宜区间，强度韧性平衡良好。');
  }
  if(p.forging<era.fOpt[0])lines.push('锻打次数：仅 '+p.forging+' 次，晶粒未被充分细化，组织粗大疏松。');
  else if(p.forging>era.fOpt[1])lines.push('锻打次数：'+p.forging+' 次超出适宜上限，有过锻过热风险。');
  else lines.push('锻打次数：'+p.forging+' 次充足，晶粒细密均匀、组织致密。');
  if(era.quench){
    if(p.quench<era.qOpt[0])lines.push('淬火时机：'+p.quench+'/100 不足，硬化效果有限、偏软。');
    else if(p.quench>era.qOpt[1])lines.push('淬火时机：'+p.quench+'/100 过激，内应力导致微裂纹、刃口易崩。');
    else lines.push('淬火时机：'+p.quench+'/100 适宜，形成理想硬化组织。');
  }else{
    lines.push('淬火：本时代尚未发明淬火工艺，样品未经历热处理。');
  }
  var dH=res.hardness-std.hardness,dT=res.toughness-std.toughness;
  lines.push('与标准工艺样品相比：硬度 '+(dH>=0?'+':'')+dH+'，韧性 '+(dT>=0?'+':'')+dT+'。');
  var verdict=res.defectLevel>=2?'本次样品存在明显缺陷，建议按复盘提示修正参数后重新锻造。':(res.defectLevel===1?'本次样品有轻微瑕疵，微调参数即可接近古人标准。':'本次样品工艺合格，接近古人标准工艺水平。');
  return lines.map(function(l){return '· '+l}).join('<br>')+'<br><b>结论：</b>'+verdict;
}

/* 复盘弹窗 */
function showReview(rec){
  var era=ERAS[rec.eraId];
  var html='<div class="era-kicker">测试结束 · 工艺复盘</div>';
  html+='<h2>'+(rec.res.defectLevel>0?'失败复盘：'+era.artifact:'成功说明：'+era.artifact)+'</h2>';
  if(rec.res.defectLevel>0){
    html+='<p class="muted" style="margin-bottom:10px">本次样品共检出 '+rec.res.defects.length+' 项工艺问题，逐条说明如下：</p>';
    rec.res.defects.forEach(function(d){
      html+='<div class="rev-item"><h4>⚠ '+d.t+'</h4><p>'+d.d+'</p><div class="fix">修正：'+d.fix+'</div></div>';
    });
  }else{
    html+='<div class="rev-item ok"><h4>✓ 工艺合格</h4><p>'+era.artifact+' 的各项参数落在该时代适宜区间：合金配比平衡、锻打充足'+(era.quench?'、淬火时机得当':'')+'，晶粒细密均匀，力学性能接近古人标准工艺。</p></div>';
  }
  html+='<div class="know-tip"><b>知识点：</b>金属的强度与韧性来自"晶粒"的配合——晶界能阻挡变形滑移，晶粒越细密，强度与韧性越好；晶粒粗大时应力集中，受力后容易沿晶界开裂。合金元素（锡/碳）会改变晶粒间的组织相：加多了"硬"但"脆"，这就是材料科学的配比平衡。</div>';
  html+='<div class="dcrow" style="margin-top:12px;align-items:center">'+docentHTML('sm')+
    '<div class="speech" style="flex:1"><b>小冶点评：</b>'+(rec.res.defectLevel>0?'一次失败是最好的老师——把缺陷记录收藏进错题本，下次避开同样的坑。':'好手艺！这套参数值得收藏进你的锻造日志。')+'</div></div>';
  html+='<div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px"><button class="btn primary" data-close="modal-review">继续实验</button></div>';
  $('#review-body').innerHTML=html;
  showModal('modal-review');
}

/* ============ 时代问答 ============ */
function startQuiz(){
  state.quizQueue=QUIZ[state.cur].map(function(q,i){return {i:i,q:q}});
  state.quizIdx=0;state.quizWrong=0;
  renderQuizQ();
  showModal('modal-quiz');
}
function renderQuizQ(){
  var item=state.quizQueue[state.quizIdx];
  var era=ERAS[state.cur];
  var html='<h2 style="font-size:17px">'+era.eraName+' · 时代问答</h2>';
  html+='<div class="quiz-prog">第 '+(state.quizIdx+1)+' / '+state.quizQueue.length+' 题'+(state.quizWrong?' · 已错 '+state.quizWrong+' 题，需全部答对才能解锁下一时代':'')+'</div>';
  html+='<div class="quiz-q">'+item.q.q+'</div>';
  item.q.opts.forEach(function(o,k){
    html+='<button class="quiz-opt" data-k="'+k+'"><span class="pre">'+'甲乙丙丁'[k]+'.</span>'+o+'</button>';
  });
  $('#quiz-body').innerHTML=html;
  $$('.quiz-opt',$('#quiz-body')).forEach(function(b){
    b.addEventListener('click',function(){answerQuiz(item,parseInt(b.dataset.k,10))});
  });
}
function answerQuiz(item,k){
  var ok=(k===item.q.a);
  $$('.quiz-opt',$('#quiz-body')).forEach(function(b){
    var bi=parseInt(b.dataset.k,10);
    if(bi===item.q.a)b.classList.add('right');
    else if(bi===k&&!ok)b.classList.add('wrong');
    b.disabled=true;
  });
  var fb='<div class="quiz-fb '+(ok?'good':'bad')+'">'+(ok?'✓ 回答正确。':'✗ 答错了。正确答案：'+'甲乙丙丁'[item.q.a]+'。')+'<br><b>讲解：</b>'+item.q.exp+'</div>';
  fb+='<div style="text-align:right;margin-top:12px"><button class="btn '+(ok?'teal':'ghost')+'" id="quiz-next">'+(state.quizIdx===state.quizQueue.length-1?'完成答题':'下一题')+'</button></div>';
  var old=$('#quiz-body').querySelector('.quiz-tail');if(old)old.remove();
  var tail=document.createElement('div');tail.className='quiz-tail';tail.innerHTML=fb;
  $('#quiz-body').appendChild(tail);
  $('#quiz-next').addEventListener('click',function(){
    if(!ok){state.quizWrong++;state.quizQueue.push(item);}
    state.quizIdx++;
    if(state.quizIdx>=state.quizQueue.length){quizDone();return;}
    renderQuizQ();
  });
}
function quizDone(){
  hideModal('modal-quiz');
  renderStepper();
  if(state.cur+1<ERAS.length){
    state.unlocked[state.cur+1]=true;
    toast('🎉 全部答对！已解锁：'+ERAS[state.cur+1].eraName);
    selectEra(state.cur+1);
  }else{
    state.unlocked=[true,true,true,true,true];
    state.allClear=true;
    renderStepper();
    renderMilestone();
    $('#complete-body').innerHTML=
      '<div class="dcrow" style="justify-content:center;align-items:center;margin:6px 0 12px">'+docentHTML()+
      '<div class="speech" style="text-align:left"><b>小冶：</b>五个时代全部通关！你已亲手走完从商周青铜到宋元火器的冶金技术演化之路。</div></div>'+
      '<p class="muted">累计锻造 '+state.logs.length+' 次实验。冶金技术演化里程碑总览已开启——点击时间轴上任意时代即可一键跳转复盘。</p>';
    showModal('modal-complete');
  }
}

/* ============ 锻造日志 ============ */
function logCardHTML(l){
  var e=ERAS[l.eraId];
  var html='<div class="log-card">'+
    '<button class="l-star '+(l.fav?'on':'')+'" id="star-'+l.id+'" aria-label="收藏">'+(l.fav?'★':'☆')+'</button>'+
    '<div class="l-top"><span class="l-era">'+e.eraName+' · '+e.artifact+'</span>'+
    '<span class="muted" style="font-size:12px">'+fmtTime(l.time)+'</span>'+
    '<label class="l-cmp"><input type="checkbox" id="cmp-'+l.id+'"'+(state.compareSel.indexOf(l.id)>=0?' checked':'')+'>加入对比</label></div>'+
    '<div class="l-params">合金：'+alloyTxt(e,l.params.alloy)+' · 锻打：'+l.params.forging+' 次'+(e.quench?' · 淬火：'+l.params.quench+'/100':' · 淬火：时代未发明')+'<br>晶粒：'+l.res.grain.label+'</div>'+
    '<div class="l-metrics">'+
      '<span class="m">硬度 <b>'+l.res.hardness+'</b></span>'+
      '<span class="m">韧性 <b>'+l.res.toughness+'</b></span>'+
      '<span class="m">强度 <b>'+l.res.strength+'</b></span>'+
      '<span class="m">延展性 <b>'+l.res.ductility+'</b></span>'+
      '<span class="m">'+((l.status==='tested')?'已测试':'未测试')+'</span>'+
    '</div>'+
    (l.res.defectLevel>0?'<div class="l-defect">⚠ '+l.res.defects.map(function(d){return d.t}).join('；')+'</div>':'')+
  '</div>';
  return html;
}
function fmtTime(t){
  var d=new Date(t);
  function p(n){return (n<10?'0':'')+n}
  return p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes());
}
function renderLogs(){
  var list=$('#log-list');
  var arr=state.logs.filter(function(l){return !state.favOnly||l.fav});
  if(!arr.length){
    list.innerHTML='<div class="empty-tip">'+(state.logs.length?'（当前筛选下没有记录）':'还没有锻造记录——去工坊锻造第一件器物吧。')+'</div>';
  }else{
    list.innerHTML=arr.map(function(l){return logCardHTML(l)}).join('');
    arr.forEach(function(l){
      var star=document.getElementById('star-'+l.id);
      if(star)star.addEventListener('click',function(){l.fav=!l.fav;renderLogs();});
      var cb=document.getElementById('cmp-'+l.id);
      if(cb)cb.addEventListener('change',function(){
        if(cb.checked){
          if(state.compareSel.length>=2){cb.checked=false;toast('最多只能勾选两组记录');return;}
          state.compareSel.push(l.id);
        }else{
          state.compareSel=state.compareSel.filter(function(x){return x!==l.id});
        }
        $('#btn-compare').disabled=state.compareSel.length!==2;
      });
    });
  }
  $('#btn-compare').disabled=state.compareSel.length!==2;
}
function findLog(id){return state.logs.filter(function(l){return l.id===id})[0]}
function showCompare(){
  if(state.compareSel.length!==2){toast('请先勾选两组记录');return;}
  var a=findLog(state.compareSel[0]),b=findLog(state.compareSel[1]);
  if(!a||!b||a.status!=='tested'||b.status!=='tested'){toast('对比需要两组已完成力学测试的记录');return;}
  var ea=ERAS[a.eraId],eb=ERAS[b.eraId];
  var html='<div style="display:grid;gap:14px;grid-template-columns:1fr;margin-top:10px">'+cmpCol(a,ea)+cmpCol(b,eb)+'</div>';
  html+='<div class="concl" style="margin-top:12px"><b>横向对比：</b>'+cmpVerdict(a,b)+'</div>';
  $('#compare-body').innerHTML=html;
  renderRadar($('#radar-cmp-'+a.id),[{h:a.res.hardness,t:a.res.toughness,s:a.res.strength,d:a.res.ductility,color:'rgba(176,141,62,.55)',stroke:'#8a6a2f'}]);
  renderRadar($('#radar-cmp-'+b.id),[{h:b.res.hardness,t:b.res.toughness,s:b.res.strength,d:b.res.ductility,color:'rgba(63,118,105,.55)',stroke:'#2c5a50'}]);
  renderGrains($('#grain-cmp-'+a.id),a.res.grain,a.id,a.eraId>=2,a.res.defectLevel>=2);
  renderGrains($('#grain-cmp-'+b.id),b.res.grain,b.id,b.eraId>=2,b.res.defectLevel>=2);
  showModal('modal-compare');
}
function cmpCol(l,e){
  return '<div class="panel" style="box-shadow:none"><h4 style="color:var(--brown-deep);margin-bottom:6px">'+e.eraName+' · '+e.artifact+(l.fav?' ★':'')+'</h4>'+
    '<p class="muted" style="font-size:13px">'+alloyTxt(e,l.params.alloy)+' · 锻打 '+l.params.forging+' 次'+(e.quench?' · 淬火 '+l.params.quench+'/100':'')+'<br>晶粒：'+l.res.grain.label+'</p>'+
    '<div class="radar" id="radar-cmp-'+l.id+'" style="width:min(250px,92%)"></div>'+
    '<div class="grain-box" style="height:110px;margin-top:8px" id="grain-cmp-'+l.id+'"></div>'+
    (l.res.defectLevel>0?'<p class="muted" style="color:var(--red);font-size:13px;margin-top:6px">⚠ '+l.res.defects.map(function(d){return d.t}).join('；')+'</p>':'<p class="muted" style="color:var(--teal);font-size:13px;margin-top:6px">✓ 工艺合格</p>')+
  '</div>';
}
function cmpVerdict(a,b){
  var dh=b.res.hardness-a.res.hardness,dt=b.res.toughness-a.res.toughness;
  return '记录2（'+ERAS[b.eraId].artifact+'）相对记录1（'+ERAS[a.eraId].artifact+'）：硬度 '+(dh>=0?'+':'')+dh+'，韧性 '+(dt>=0?'+':'')+dt+'。'+(a.eraId===b.eraId?'两组属同一时代，适合考察单一变量对性能的影响；':'两组跨时代，同时反映材料体系（青铜→钢）的演进。');
}
function exportLog(){
  var t='===== 古代冶金锻造实验日志 =====\r\n导出时间：'+new Date().toLocaleString('zh-CN')+'\r\n总记录：'+state.logs.length+' 条\r\n\r\n';
  state.logs.forEach(function(l,i){
    var e=ERAS[l.eraId];
    t+='【'+(i+1)+'】'+e.eraName+' · '+e.artifact+(l.fav?' [已收藏]':'')+'\r\n';
    t+='  时间：'+l.time.toLocaleString('zh-CN')+'\r\n';
    t+='  参数：'+alloyTxt(e,l.params.alloy)+' | 锻打 '+l.params.forging+' 次 | '+(e.quench?'淬火 '+l.params.quench+'/100':'淬火：时代未发明')+'\r\n';
    t+='  晶粒：'+l.res.grain.label+'\r\n';
    t+='  力学：硬度 '+l.res.hardness+' | 韧性 '+l.res.toughness+' | 强度 '+l.res.strength+' | 延展性 '+l.res.ductility+'\r\n';
    t+='  测试：'+(l.status==='tested'?(l.test?'抗弯折弯折 '+l.test.bendA+'°'+(l.test.bendBrk?'（断裂）':'')+' | 冲击崩损 '+l.test.chipsFull+' 处':'已完成'):'未测试')+'\r\n';
    if(l.res.defectLevel>0){t+='  缺陷：'+l.res.defects.map(function(d){return d.t}).join('；')+'\r\n';}
    t+='\r\n';
  });
  t+='===== END =====';
  var done=function(){toast('实验报告已复制到剪贴板');};
  var fallback=function(){downloadTxt(t);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fallback);}
  else{fallback();}
}
function downloadTxt(t){
  var blob=new Blob([t],{type:'text/plain;charset=utf-8'});
  var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='冶金锻造实验日志.txt';document.body.appendChild(a);a.click();a.remove();
  toast('实验报告已下载为纯文本文件');
}

/* ============ 里程碑 ============ */
function renderMilestone(){
  var n=state.unlocked.filter(function(x){return x}).length;
  $('#mile-banner').innerHTML=state.allClear?
    '<h2>🏮 冶金技术演化 · 全部通关</h2><p>五时代工艺链已完整走通。里程碑时间轴全部开放，点击任意时代一键跳转该时代工坊，随时复盘。</p>':
    '<h2>🗺 冶金技术演化里程碑</h2><p>已解锁 '+n+' / 5 个时代。全部通关后开放一键跳转；已通关时代也可直接跳转。</p>';
  var list=$('#mile-list');
  list.innerHTML=ERAS.map(function(e,i){
    var unlocked=state.unlocked[i];
    return '<div class="mile-row '+(unlocked?'':'lock')+'">'+
      '<div class="t">'+e.years+'</div>'+
      '<div class="axis"><div class="dot"></div></div>'+
      '<div class="card"><h3>'+e.eraName+' <span class="yr">'+e.artifact+'</span>'+
      (unlocked?'<span class="muted" style="font-size:12px;margin-left:8px">✓ 已通关</span>':'<span class="muted" style="font-size:12px;margin-left:8px">未解锁</span>')+'</h3>'+
      '<ul><li>'+e.mile.split(' · ')[0]+'</li><li>'+e.mile.split(' · ')[1]+'</li><li>'+e.mile.split(' · ')[2]+'</li></ul>'+
      '<div class="btns"><button class="btn small teal" data-jump="'+i+'"'+(unlocked?'':' disabled')+'>跳转该时代工坊</button></div></div></div>';
  }).join('');
  $$('[data-jump]',list).forEach(function(b){
    b.addEventListener('click',function(){
      var i=parseInt(b.dataset.jump,10);
      state.cur=i;state.cardShownFor[i]=true;
      renderStepper();
      go('forge');
      enterConsole();
      toast('已跳转至：'+ERAS[i].eraName+' · '+ERAS[i].artifact);
    });
  });
}

/* ============ 重新开始 ============ */
function resetAll(){
  state.cur=0;
  state.unlocked=[true,false,false,false,false];
  state.difficulty='basic';
  state.singleVar=false;state.svTarget='alloy';
  state.params=stdParams(ERAS[0]);
  state.logs=[];state.seq=0;state.current=null;
  state.compareSel=[];state.favOnly=false;state.allClear=false;
  state.cardShownFor={};
  $('#sv-toggle').checked=false;
  $('#btn-favonly').classList.remove('on');
  document.body.classList.remove('dif-expert');
  $('#dif-basic').classList.add('on');$('#dif-expert').classList.remove('on');
  $('#sv-options').classList.add('hidden');
  hideModal('modal-confirm');hideModal('modal-complete');hideModal('modal-review');hideModal('modal-quiz');
  renderStepper();renderLogs();renderMilestone();
  go('home');
  toast('已重置，回到商周青铜时代');
}

/* ============ 绑定 ============ */
function bindAll(){
  $('#home-start').addEventListener('click',function(){go('intro')});
  $('#home-intro').addEventListener('click',function(){go('intro')});
  $('#intro-start').addEventListener('click',function(){enterForge(true)});
  $('#nav-home').addEventListener('click',function(){go('home')});
  $('#nav-intro').addEventListener('click',function(){go('intro')});
  $('#nav-forge').addEventListener('click',function(){enterForge(false)});
  $('#nav-log').addEventListener('click',function(){go('log')});
  $('#nav-mile').addEventListener('click',function(){go('milestone')});
  $('#nav-restart').addEventListener('click',function(){showModal('modal-confirm')});
  $('#btn-confirm-reset').addEventListener('click',resetAll);

  /* 难度档位 */
  $('#dif-basic').addEventListener('click',function(){state.difficulty='basic';document.body.classList.remove('dif-expert');$('#dif-basic').classList.add('on');$('#dif-expert').classList.remove('on');updateConsole();});
  $('#dif-expert').addEventListener('click',function(){state.difficulty='expert';document.body.classList.add('dif-expert');$('#dif-expert').classList.add('on');$('#dif-basic').classList.remove('on');updateConsole();});

  /* 单一变量实验 */
  $('#sv-toggle').addEventListener('change',function(){
    state.singleVar=$('#sv-toggle').checked;
    $('#sv-options').classList.toggle('hidden',!state.singleVar);
    if(state.singleVar){
      toast('单一变量模式开启：其余参数已锁定为古人标准值');
      applySVLocks();
    }else{
      var era=ERAS[state.cur];
      $('#s-alloy').disabled=false;$('#s-forge').disabled=false;$('#s-quench').disabled=!era.quench;
      refreshSliderUI();
    }
  });
  $$('#sv-options .opt').forEach(function(o){
    o.addEventListener('click',function(){
      state.svTarget=o.dataset.sv;
      $$('#sv-options .opt').forEach(function(x){x.classList.toggle('on',x===o)});
      if(state.singleVar)applySVLocks();
    });
  });
  $('#btn-std').addEventListener('click',function(){
    if(state.singleVar){$('#sv-toggle').checked=false;state.singleVar=false;$('#sv-options').classList.add('hidden');}
    var era=ERAS[state.cur];
    setParams(stdParams(era));
    $('#s-alloy').disabled=false;$('#s-forge').disabled=false;$('#s-quench').disabled=!era.quench;
    toast('已加载古人标准参数：'+alloyTxt(era,era.aStd)+' · 锻打 '+era.fStd+' 次'+(era.quench?' · 淬火 '+era.qStd+'/100':''));
  });

  /* 标尺 */
  ['alloy','forge','quench'].forEach(function(k){
    var s=$('#s-'+k),b=$('#bub-'+k);
    s.addEventListener('input',function(){
      state.params[k==='alloy'?'alloy':(k==='forge'?'forging':'quench')]=k==='alloy'?parseFloat(s.value):(k==='forge'?parseInt(s.value,10):parseInt(s.value,10));
      updateSliderUI(k);
    });
    s.addEventListener('pointerdown',function(){b.classList.add('show')});
    s.addEventListener('pointerup',function(){b.classList.remove('show')});
    s.addEventListener('pointercancel',function(){b.classList.remove('show')});
    s.addEventListener('touchstart',function(){b.classList.add('show')});
    s.addEventListener('touchend',function(){b.classList.remove('show')});
    s.addEventListener('blur',function(){b.classList.remove('show')});
  });

  /* 锻造 */
  $('#btn-forge-start').addEventListener('click',startForge);
  $('#btn-reforge').addEventListener('click',enterConsole);
  $('#btn-to-test').addEventListener('click',enterTest);
  $('#btn-run-test').addEventListener('click',runTest);

  /* 视图切换 */
  $('#seg-macro').addEventListener('click',function(){setView('macro')});
  $('#seg-micro').addEventListener('click',function(){setView('micro')});
  $('#btn-view-toggle').addEventListener('click',function(){
    var micro=$('#view-micro').classList.contains('hidden');
    setView(micro?'micro':'macro');
  });

  /* 测试后 */
  $('#btn-quiz').addEventListener('click',startQuiz);
  $('#btn-to-log').addEventListener('click',function(){go('log')});

  /* 日志 */
  $('#btn-export').addEventListener('click',exportLog);
  $('#btn-favonly').addEventListener('click',function(){
    state.favOnly=!state.favOnly;
    this.classList.toggle('on',state.favOnly);
    renderLogs();
    toast(state.favOnly?'已切换为仅看收藏':'已显示全部记录');
  });
  $('#btn-compare').addEventListener('click',showCompare);

  /* 通关 */
  $('#btn-to-mile').addEventListener('click',function(){hideModal('modal-complete');go('milestone')});
  $('#btn-complete-restart').addEventListener('click',function(){resetAll();go('home')});

  /* 通用关闭 */
  $$('.m-close').forEach(function(b){b.addEventListener('click',function(){hideModal(b.dataset.close)})});
  $$('[data-close]').forEach(function(b){b.addEventListener('click',function(){hideModal(b.dataset.close)})});
}
function applySVLocks(){
  var era=ERAS[state.cur],t=state.svTarget,sp=stdParams(era);
  if(t==='alloy'){$('#s-alloy').disabled=false;}
  else{$('#s-alloy').value=String(sp.alloy);$('#s-alloy').disabled=true;}
  if(t==='forge'){$('#s-forge').disabled=false;}
  else{$('#s-forge').value=String(sp.forging);$('#s-forge').disabled=true;}
  if(t==='quench'){$('#s-quench').disabled=!era.quench;}
  else{$('#s-quench').value=String(era.quench?sp.quench:0);$('#s-quench').disabled=true;}
  refreshSliderUI();
}

/* ============ 启动 ============ */
function init(){
  state.params=stdParams(ERAS[0]);
  bindAll();
  renderStepper();
  renderLogs();
  renderMilestone();
  updateConsole();
  renderHomeDocent();
  go('home');
}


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
