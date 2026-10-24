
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
