const PROJECTS = [
  {
    slug:'after-zero', number:'01', title:'零点之后', kicker:'FLAGSHIP / VISUAL NOVEL', type:'game', typeLabel:'游戏 · 视觉小说', featured:true,
    image:'assets/project-110.png', detailImage:'assets/afterzero-art.png', live:'https://kevinkaslana093.github.io/after-zero/',
    summary:'一通来自停用号码的电话，把江临带进 FM 00:13。玩家最终会发现，自己不是屏幕外的旁观者。',
    facts:[['状态','V4.8.2'],['结构','05 + 01 结局'],['测试','约10人']],
    chapters:[
      ['项目概览','我想做一款真正属于自己的 Galgame，并把对轮回、时间和“屏幕外玩家”的想象变成可以游玩的故事。临海市不断收到异常广播；每次修正未来，都可能有人从现实中被覆盖。'],
      ['我负责什么','我确定人物、世界观、故事走向、结局方向、视觉、UI与音乐基调；AI协助文案展开和技术实现。我根据逻辑、人物语气、画面效果与试玩反馈决定结果是否保留。'],
      ['六轮重点调整','项目从基础阅读、自动播放和选项原型开始，先后补充点击反馈与结局卡、菜单与UI、背景音乐与环境声、危险预警和屏幕震动，最后加入档案、证物与小游戏。它们是内部迭代阶段，不是六个独立发行版。'],
      ['反馈与下一步','约十位朋友体验过，至少两人发现真结局。正面反馈是完成度高、已经像一款真正的 Galgame；主要问题是故事主旨仍不够清楚，以及手机端菜单会遮挡人物。']
    ]
  },
  {
    slug:'neon-startrail', number:'02', title:'霓虹星痕', kicker:'ACTION / ROGUELITE', type:'game', typeLabel:'游戏 · 动作 Roguelite', featured:true,
    image:'assets/project-112.png', detailImage:'assets/neon-game.png', live:'https://neon-startrail-game.memily7.chatgpt.site/?v=13',
    summary:'从一个模糊的射击游戏方向开始，在微信群的试玩和锐评中逐步形成跨端弹幕战斗。',
    facts:[['平台','电脑 / 手机'],['控制','自动锁定'],['过程','多轮迭代']],
    chapters:[
      ['项目概览','一款浏览器弹幕 Roguelite。玩家穿过弹幕、击败敌人与 Boss，并通过武器和技能选择形成不同构筑。无需安装，电脑键盘和手机触控都能直接开始。'],
      ['我负责什么','我负责整体方向、玩法判断、视觉审查和每轮修改的优先级。AI协助技术实现；真实玩家的意见帮助我判断哪些反馈值得采纳。'],
      ['为什么重要','它不是最初就完整的作品，而是在一次次公开试玩后逐渐变得更像游戏。这个项目证明我愿意发布不完美的版本，也愿意让别人的真实体验改变作品。'],
      ['下一步','让独有构筑、战役目标和长期记录更容易被看见，并把每轮修改前后的差异整理成可验证的版本档案。']
    ]
  },
  {
    slug:'party-builders', number:'03', title:'派对工坊', kicker:'BUILD / RACE / PARTY', type:'game', typeLabel:'游戏 · 联机派对', featured:true,
    image:'assets/project-102.png', live:'https://party-builders-rooftop-yunshu.netlify.app',
    summary:'和朋友玩《超级鸡马》之后，我尝试把“共同搭建、共同受害、共同竞速”的乐趣复刻到浏览器。',
    facts:[['模式','本地 / 联机'],['循环','建造 + 竞速'],['结构','5轮比赛']],
    chapters:[
      ['项目概览','玩家先从派对箱选择平台或机关，共同搭出道路，再进入跑跳竞速。包含五轮计分、AI补位、房间码与联机入口。'],
      ['复刻边界','核心灵感来自《超级鸡马》。这不是完全原创的玩法声明，而是一次对优秀核心循环的拆解、网页复现与交互再设计。'],
      ['我负责什么','我决定复刻方向、核心循环、玩法取舍、视觉审核和网页端呈现；AI协助完成系统与联机实现。'],
      ['下一步','减少第一次进入时的教学负担，强化建造预览、机关反馈、冲线庆祝和回合积分，让玩家不读说明也能完成第一局。']
    ]
  },
  {slug:'algorithm-ascension',number:'04',title:'算法飞升',kicker:'LEARN / TRAIN / ASCEND',type:'utility',typeLabel:'实用型 · 游戏化学习',image:'assets/project-106.png',live:'https://kevinkaslana093.github.io/algorithm-ascension/',summary:'从 Hello World 到 Contest Ready，把七座算法知识星域组织成一场可保存进度的学习远征。',facts:[['内容','7座星域'],['存档','自动'],['设备','电脑 / 手机']],chapters:[['项目概览','面向零基础程序员的 ACM 学习产品，包含知识、反例、训练任务与真实题库入口。'],['我的方向','我希望学习工具不仅正确，也值得进入，因此为它设计了星域、训练协议与三种视觉气质。'],['价值','它证明我不只制作展示页，也会把复杂内容重新组织成可学习、可推进的产品。'],['下一步','缩短第一次开始路径，让用户在三十秒内完成第一道真实小题。']]},
  {slug:'qixi',number:'05',title:'这个七夕，和我一起',kicker:'QIXI / INTERACTIVE INVITATION',type:'art',typeLabel:'艺术体验 · 节日叙事',image:'assets/project-101.png',live:'https://kevinkaslana093.github.io/qixi-with-me-2026/',summary:'七夕没有标准答案：约会、游戏、AI、作品，或者一个没有被预告的玩笑。',facts:[['形式','分支叙事'],['声音','交互启用'],['主题','七夕']],chapters:[['项目概览','一份可探索的七夕邀请。用户不是只向下阅读，而是在不同“今晚”之间作出选择。'],['我的方向','用编辑设计、分支和反转，把节日页面从告白模板变成一次带玩笑的个人表达。'],['可取之处','米白、黑与红建立强烈首屏识别，支线让用户拥有选择。'],['下一步','补入更具体、不可替换的私人内容，让设计不只漂亮，也真正属于某个人。']]},
  {slug:'refraction',number:'06',title:'未知样本 047',kicker:'OBSERVE / DECIDE',type:'art',typeLabel:'艺术体验 · 互动实验',image:'assets/project-105.png',live:'https://kevinkaslana093.github.io/refraction-archive-interactive/',summary:'完成三项观察测试，决定一个未知样本是否具有自主意识。',facts:[['时长','约2分钟'],['任务','3项测试'],['结果','观察决定']],chapters:[['项目概览','短时互动观察实验。凝视、描绘回声并决定是否接触，最后对样本作出判断。'],['我的方向','把抽象视觉变成有任务、有预计时间和最终选择的观察过程。'],['价值','它证明短体验也可以完整：入口、规则、操作、证据与决定缺一不可。'],['下一步','让三项观察留下更具体的证据，并让结局逐条回应玩家此前看见了什么。']]},
  {slug:'planetary',number:'07',title:'行星铸造局',kicker:'CREATE / A WORLD',type:'art',typeLabel:'艺术体验 · 3D造物',image:'assets/project-104.png',live:'https://kevinkaslana093.github.io/planetary-foundry/',summary:'九次触碰之后，一颗没有名字的星球将拥有海洋、生命和第一束文明之光。',facts:[['技术','Three.js'],['过程','3幕 / 9步'],['结果','世界档案']],chapters:[['项目概览','用户亲手唤醒星核、凝聚海洋、编织大气、播发生命、建立生态并点燃文明。'],['我的方向','我把“创造世界”从一段动画拆成九个用户必须亲手完成的动作。'],['价值','技术与内容相互解释，最终可以命名、封存并下载星球肖像。'],['下一步','放大不同选择带来的世界差异，减少加载与前置说明。']]},
  {slug:'starry-sky',number:'08',title:'今夜，宇宙为你展开',kicker:'CELESTIAL / ATLAS',type:'art',typeLabel:'艺术体验 · 星空',image:'assets/project-103.png',live:'https://kevinkaslana093.github.io/romantic-starry-sky/',summary:'拖动环视宇宙，靠近星辰，点亮一片只在今晚展开的星空。',facts:[['空间','360°'],['操作','拖动 / 缩放'],['主题','星与光']],chapters:[['项目概览','一个克制的360°星空体验，通过拖动、缩放和点亮建立浪漫氛围。'],['我的方向','让用户不是观看一张星空图，而是在黑暗中主动寻找光。'],['现状','视觉和入口成立，但内部内容仍然偏薄。'],['下一步','为星辰补入真实数据、私人记忆、收藏与最终星图生成。']]},
  {slug:'space-cat',number:'09',title:'太空猫大逃亡',kicker:'NEON CAT / SURVIVE',type:'game',typeLabel:'游戏 · 生存跑酷',image:'assets/project-107.png',live:'https://kevinkaslana093.github.io/space-cat-can-escape/?v=mobile-joystick',summary:'躲避陨石、收集鱼干、冲刺、吞噬，并在两分钟后面对 Boss。',facts:[['设备','三端适配'],['循环','躲避 + 收集'],['Boss','每2分钟']],chapters:[['项目概览','面向电脑、手机和平板的 Canvas 生存游戏。规则简单，进入速度快。'],['我的方向','用可爱角色降低弹幕游戏的理解门槛，同时保留技能和Boss带来的挑战。'],['现状','标题页和设备适配完整，但长期成长与独有机制还不够突出。'],['下一步','让鱼干成为构筑资源，形成吞噬、护盾和冲刺流派。']]},
  {slug:'apophenia',number:'10',title:'Listen With Your Eyes',kicker:'VISUAL / MUSIC ARCHIVE',type:'art',typeLabel:'艺术体验 · 视觉音乐',image:'assets/apophenia-cover.svg',live:'https://kevinkaslana093.github.io/apophenia-visual-experience/',summary:'沿着升阶式聆听室，进入每首歌各自独立的动态文字世界。',facts:[['形式','音乐档案'],['技术','React / 3D'],['状态','实验中']],chapters:[['项目概览','一座音频驱动的视觉音乐档案，每首歌拥有不同的文字、空间和视觉母题。'],['我的方向','让音乐不只被听见，也能通过文字、形状和运动被看见。'],['现状','视觉野心很强，但当前部分环境会黑屏，加载与兼容性是完成度风险。'],['下一步','增加HTML入口与失败降级，按需加载单个房间，并补充自己的视觉研究说明。']]}
];

const app=document.querySelector('#app');
const templates={home:'#home-template',works:'#works-template',project:'#project-template',about:'#about-template',contact:'#contact-template'};
const cursor=document.querySelector('.cursor');
let currentProject=null,currentChapter=0,liarPointerHandler=null;

function cloneTemplate(name){return document.querySelector(templates[name]).content.cloneNode(true)}
function route(){
  const hash=(location.hash||'#home').slice(1); const [page,slug]=hash.split('/');
  document.body.className=`route-${page}`; document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===page||(page==='work'&&a.dataset.nav==='works')));
  if(page==='work'&&slug) renderProject(slug); else if(page==='works') renderWorks(); else if(page==='about') renderSimple('about'); else if(page==='contact') renderSimple('contact'); else renderHome();
  document.querySelector('.topbar').classList.remove('menu-open');window.scrollTo(0,0);
}
function renderHome(){app.replaceChildren(cloneTemplate('home'));const grid=document.querySelector('#featured-grid');PROJECTS.filter(p=>p.featured).forEach((p,i)=>grid.append(card(p,'featured',i)));bindLiar();}
function card(p,kind,index=0){
  const el=document.createElement('article');el.className=kind==='featured'?'featured-card':'work-card';if(kind!=='featured'&&index%7===0)el.classList.add('wide');el.dataset.slug=p.slug;el.dataset.category=p.type;el.tabIndex=0;el.setAttribute('role','link');el.setAttribute('aria-label',`打开${p.title}`);
  el.innerHTML=`<img src="${p.image}" alt="${p.title}项目首屏"><span class="featured-index">${p.number} / ${p.typeLabel}</span><div class="${kind==='featured'?'featured-copy':'work-card-copy'}"><small>${p.kicker}</small><h${kind==='featured'?'3':'2'}>${p.title}</h${kind==='featured'?'3':'2'}><p>${p.summary}</p></div>${kind==='featured'?'<span class="featured-arrow">↗</span>':''}`;
  el.addEventListener('click',()=>openProject(p,el));el.addEventListener('keydown',e=>{if(e.key==='Enter')openProject(p,el)});bindParallax(el);return el;
}
function openProject(p,source){const rect=source.getBoundingClientRect(),frame=document.querySelector('.transition-frame');frame.style.cssText=`left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;background-image:url('${p.image}')`;frame.classList.add('active');requestAnimationFrame(()=>{frame.style.left='0';frame.style.top='0';frame.style.width='100vw';frame.style.height='100vh';});setTimeout(()=>{location.hash=`work/${p.slug}`;setTimeout(()=>{frame.classList.remove('active');frame.style.opacity='0'},80)},590)}
function renderWorks(){app.replaceChildren(cloneTemplate('works'));const grid=document.querySelector('#works-grid');PROJECTS.forEach((p,i)=>grid.append(card(p,'work',i)));document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.work-card').forEach(c=>c.classList.toggle('hide',btn.dataset.filter!=='all'&&c.dataset.category!==btn.dataset.filter));});}
function renderProject(slug){currentProject=PROJECTS.find(p=>p.slug===slug)||PROJECTS[0];currentChapter=0;app.replaceChildren(cloneTemplate('project'));const p=currentProject;const img=document.querySelector('#project-image');img.src=p.detailImage||p.image;img.alt=`${p.title}项目画面`;document.querySelector('#project-number').textContent=`CASE ${p.number} / ${String(PROJECTS.length).padStart(2,'0')}`;document.querySelector('#project-live').href=p.live;document.querySelector('#project-type').textContent=p.typeLabel;document.querySelector('#project-kicker').textContent=p.kicker;document.querySelector('#project-title').textContent=p.title;document.querySelector('#project-summary').textContent=p.summary;document.querySelector('#project-facts').innerHTML=p.facts.map(([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`).join('');const tabs=document.querySelector('#chapter-tabs');p.chapters.forEach(([title],i)=>{const b=document.createElement('button');b.textContent=`0${i+1} ${title}`;b.onclick=()=>showChapter(i);tabs.append(b)});showChapter(0);const idx=PROJECTS.indexOf(p);document.querySelector('#prev-project').onclick=()=>location.hash=`work/${PROJECTS[(idx-1+PROJECTS.length)%PROJECTS.length].slug}`;document.querySelector('#next-project').onclick=()=>location.hash=`work/${PROJECTS[(idx+1)%PROJECTS.length].slug}`;}
function showChapter(i){currentChapter=i;document.querySelectorAll('#chapter-tabs button').forEach((b,n)=>b.classList.toggle('active',n===i));const [title,content]=currentProject.chapters[i];const paragraphs=content.split('；').filter(Boolean);document.querySelector('#chapter-content').innerHTML=`<h2>${title}</h2>${paragraphs.map(x=>`<p>${x}${x.endsWith('。')?'':'。'}</p>`).join('')}`;}
function renderSimple(name){app.replaceChildren(cloneTemplate(name));if(name==='contact')document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const value=b.dataset.copy,channel=b.dataset.channel;try{await navigator.clipboard.writeText(value);toast(`${channel}已复制：${value}`)}catch{toast(`${channel}：${value}`)}});}
function bindLiar(){if(liarPointerHandler)window.removeEventListener('pointermove',liarPointerHandler);const letters=[...document.querySelectorAll('.liar-word span')];liarPointerHandler=e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);letters.forEach((l,i)=>l.style.transform=`translate(${x*(i-1.5)*8}px,${y*(i%2?10:-8)}px) rotate(${x*(i-1.5)*3}deg)`)};window.addEventListener('pointermove',liarPointerHandler);}
function bindParallax(el){const img=el.querySelector('img');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;img.style.transform=`scale(1.08) translate(${x*-12}px,${y*-12}px)`});el.addEventListener('pointerleave',()=>img.style.transform='');}
function toast(text){const t=document.querySelector('.toast');t.textContent=text;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
document.addEventListener('pointermove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});document.addEventListener('pointerover',e=>cursor.classList.toggle('big',!!e.target.closest('a,button,[role=link]')));
document.querySelector('.menu-button').onclick=()=>{const h=document.querySelector('.topbar');h.classList.toggle('menu-open');document.querySelector('.menu-button').setAttribute('aria-expanded',h.classList.contains('menu-open'))};
setInterval(()=>document.querySelector('#clock').textContent=new Date().toLocaleTimeString('zh-CN',{hour12:false}),1000);
window.addEventListener('hashchange',route);route();
