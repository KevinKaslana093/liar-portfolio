export const projects = [
  {
    slug: 'after-zero', no: '01', title: '零点之后', en: 'AFTER ZERO', category: '游戏', year: '2026',
    image: 'project-110.png', detailImage: 'afterzero-art.png', live: 'https://kevinkaslana093.github.io/after-zero/', accent: '#d9ff43',
    line: '一通来自过去的电话，把江临带进 FM 00:13。',
    summary: '从“我想做一款 Galgame”开始，把轮回、时间、五条人物关系与屏幕外的玩家组织成可以亲自参与的故事。',
    role: '世界观、人物与结局方向 / 玩法与界面判断 / 视觉与音乐基调 / AI 结果审计',
    facts: [['版本', 'V4.8.2'], ['结构', '05 + 01 结局'], ['测试', '约 10 人']],
    case: [
      ['起点', '临海市收到异常广播。每一次修正未来，都可能有人从现实中被覆盖；玩家最终发现，自己不是屏幕外的旁观者。'],
      ['我的判断', '我确定人物、世界观、故事走向、结局、视觉、UI 与音乐基调；AI 协助展开文案和技术实现，我根据逻辑、人物语气、画面效果与试玩反馈决定什么能够留下。'],
      ['六轮迭代', '从基础阅读、自动播放和选项原型开始，逐步加入点击反馈、结局卡、菜单、环境声、危险预警、屏幕震动、档案、证物与小游戏。'],
      ['结果', '约十位朋友体验过，至少两人发现真结局。它已经被评价为“像一款真正的 Galgame”；下一步是澄清主旨、改善文本与手机端遮挡。']
    ]
  },
  {
    slug: 'neon-startrail', no: '02', title: '霓虹星痕', en: 'NEON STARTRAIL', category: '游戏', year: '2026',
    image: 'project-112.png', detailImage: 'neon-game.png', live: 'https://neon-startrail-game.memily7.chatgpt.site/?v=13', accent: '#9a7cff',
    line: '不是一次生成的游戏，而是一场持续公开的试玩。',
    summary: '从模糊的射击方向出发，在微信群的试玩与锐评中，逐步形成电脑和手机都能直接玩的浏览器弹幕 Roguelite。',
    role: '核心方向 / 玩法优先级 / 视觉审计 / 试玩反馈取舍',
    facts: [['平台', '电脑 / 手机'], ['循环', '战斗 + 构筑'], ['过程', '多轮公开迭代']],
    case: [
      ['项目', '玩家穿过弹幕、击败敌人与 Boss，并通过武器和技能选择形成不同构筑；无需安装，点开链接即可开始。'],
      ['我的判断', '我负责整体方向、玩法判断、视觉审查和每轮修改的优先级。AI 协助技术实现，真实玩家的意见帮助我判断哪些反馈值得采纳。'],
      ['迭代方法', '把作品持续发进群里，让别人真正玩、直接锐评，再根据“是否影响第一局体验”安排下一轮，而不是只在本地把想象越做越大。'],
      ['结果', '它从一个原型成长为有打击感、成长与跨端操作的一轮完整游戏，也让我第一次明显感受到公开反馈能改变作品。']
    ]
  },
  {
    slug: 'party-builders', no: '03', title: '派对工坊', en: 'PARTY BUILDERS', category: '游戏', year: '2026',
    image: 'project-102.png', live: 'https://party-builders-rooftop-yunshu.netlify.app', accent: '#ff6b3d',
    line: '共同搭建、共同受害、共同冲向终点。',
    summary: '和朋友玩《超级鸡马》之后，我尝试拆解它的快乐来源，并把建造、陷害与竞速循环复刻进浏览器。',
    role: '复刻方向 / 核心循环 / 玩法取舍 / 网页端呈现',
    facts: [['模式', '本地 / 联机'], ['循环', '建造 + 竞速'], ['结构', '5 轮比赛']],
    case: [
      ['项目', '玩家先从派对箱选择平台或机关，共同搭出道路，再进入跑跳竞速；包含五轮计分、AI 补位、房间码与联机入口。'],
      ['复刻边界', '核心灵感来自《超级鸡马》。它不是完全原创的玩法声明，而是一次对优秀核心循环的拆解、网页复现与交互再设计。'],
      ['我的判断', '我决定复刻方向、核心循环、玩法取舍、视觉审核和网页端呈现；AI 协助完成系统与联机实现。'],
      ['下一步', '减少第一次进入时的教学负担，强化建造预览、机关反馈、冲线庆祝和回合积分，让玩家不读说明也能完成第一局。']
    ]
  },
  {slug:'algorithm-ascension',no:'04',title:'算法飞升',en:'ALGORITHM ASCENSION',category:'实用型',year:'2026',image:'project-106.png',live:'https://kevinkaslana093.github.io/algorithm-ascension/',accent:'#44ffd2',line:'把七座算法知识星域组织成一场学习远征。',summary:'面向零基础程序员的游戏化 ACM 学习产品。',role:'内容结构 / 学习路径 / 产品视觉',facts:[['内容','7 座星域'],['存档','自动'],['设备','电脑 / 手机']],case:[['项目','从 Hello World 到 Contest Ready，包含知识、反例、训练任务与真实题库入口。'],['价值','它证明我不只制作展示页，也会把复杂内容重新组织成可学习、可推进的产品。']]},
  {slug:'qixi',no:'05',title:'这个七夕，和我一起',en:'QIXI WITH ME',category:'艺术体验',year:'2026',image:'project-101.png',live:'https://kevinkaslana093.github.io/qixi-with-me-2026/',accent:'#ff4b4b',line:'七夕没有标准答案。',summary:'用编辑设计、分支和反转，把节日页面变成一次带玩笑的个人表达。',role:'主题 / 分支体验 / 编辑设计',facts:[['形式','分支叙事'],['声音','交互启用'],['主题','七夕']],case:[['项目','用户在不同“今晚”之间作出选择，而不是只向下阅读一张告白长图。'],['价值','强烈首屏识别和支线选择，让节日表达拥有参与感。']]},
  {slug:'refraction',no:'06',title:'未知样本 047',en:'REFRACTION ARCHIVE',category:'艺术体验',year:'2026',image:'project-105.png',live:'https://kevinkaslana093.github.io/refraction-archive-interactive/',accent:'#dce4ff',line:'观察不是答案，决定才是。',summary:'完成三项观察测试，决定一个未知样本是否具有自主意识。',role:'概念 / 任务结构 / 视觉审计',facts:[['时长','约 2 分钟'],['任务','3 项测试'],['结果','观察决定']],case:[['项目','凝视、描绘回声并决定是否接触，最后对样本作出判断。'],['价值','短体验也可以完整：入口、规则、操作、证据与决定缺一不可。']]},
  {slug:'planetary',no:'07',title:'行星铸造局',en:'PLANETARY FOUNDRY',category:'艺术体验',year:'2026',image:'project-104.png',live:'https://kevinkaslana093.github.io/planetary-foundry/',accent:'#7aa8ff',line:'九次触碰，创造一颗世界。',summary:'亲手唤醒星核、凝聚海洋、播发生命并点燃文明。',role:'体验结构 / 3D 方向 / 仪式设计',facts:[['技术','Three.js'],['过程','3 幕 / 9 步'],['结果','世界档案']],case:[['项目','把“创造世界”从一段动画拆成九个用户必须亲手完成的动作。'],['价值','技术与内容相互解释，最终可以命名、封存并下载星球肖像。']]},
  {slug:'starry-sky',no:'08',title:'今夜，宇宙为你展开',en:'ROMANTIC STARRY SKY',category:'艺术体验',year:'2026',image:'project-103.png',live:'https://kevinkaslana093.github.io/romantic-starry-sky/',accent:'#8c8cff',line:'在黑暗里，主动寻找光。',summary:'拖动环视宇宙，靠近星辰，点亮一片只在今晚展开的星空。',role:'氛围 / 空间交互 / 视觉审计',facts:[['空间','360°'],['操作','拖动 / 缩放'],['主题','星与光']],case:[['项目','一个克制的 360° 星空体验，通过拖动、缩放和点亮建立浪漫氛围。'],['下一步','为星辰补入真实数据、私人记忆、收藏与最终星图生成。']]},
  {slug:'space-cat',no:'09',title:'太空猫大逃亡',en:'SPACE CAT ESCAPE',category:'游戏',year:'2026',image:'project-107.png',live:'https://kevinkaslana093.github.io/space-cat-can-escape/?v=mobile-joystick',accent:'#ffce46',line:'可爱不是降低难度，而是降低理解门槛。',summary:'躲避陨石、收集鱼干、冲刺、吞噬，并在两分钟后面对 Boss。',role:'玩法方向 / 三端适配 / 反馈设计',facts:[['设备','三端适配'],['循环','躲避 + 收集'],['Boss','每 2 分钟']],case:[['项目','面向电脑、手机和平板的 Canvas 生存游戏，规则简单、进入速度快。'],['下一步','让鱼干成为构筑资源，形成吞噬、护盾和冲刺流派。']]},
  {slug:'apophenia',no:'10',title:'Listen With Your Eyes',en:'APOPHENIA',category:'艺术体验',year:'2026',image:'apophenia-cover.svg',live:'https://kevinkaslana093.github.io/apophenia-visual-experience/',accent:'#ff4c89',line:'让音乐不只被听见，也能被看见。',summary:'沿着升阶式聆听室，进入每首歌各自独立的动态文字世界。',role:'概念 / 视觉母题 / 体验方向',facts:[['形式','音乐档案'],['技术','React / 3D'],['状态','实验中']],case:[['项目','一座音频驱动的视觉音乐档案，每首歌拥有不同的文字、空间和视觉母题。'],['下一步','增加 HTML 入口与失败降级，按需加载单个房间，并补充自己的视觉研究说明。']]},
  {slug:'generated-visual-studies',no:'11',title:'GPT 视觉实验',en:'GENERATED VISUAL STUDIES',category:'艺术体验',year:'2026',image:'generated-visual-01.jpg',gallery:['generated-visual-01.jpg','generated-visual-02.jpg','generated-visual-03.jpg','generated-visual-04.jpg','generated-visual-05.jpg','generated-visual-06.jpg','generated-visual-07.jpg'],accent:'#8eb8d8',line:'生成只是开始，选择与组织才让画面成为作品。',summary:'围绕星空、人物、戏曲与电影感光线完成的一组 GPT 生图实验，展示我对构图、情绪、光线和成组节奏的判断。',role:'选题与审美方向 / 提示词迭代 / 结果筛选与成组',facts:[['画面','7 张'],['工具','GPT 生图'],['重点','构图 / 光线']],case:[['项目','七张宽银幕比例图像从静谧星空延伸到人物近景与戏曲角色，覆盖冷暖、日夜、写实与舞台感。'],['我的判断','我不把每次生成都当成作品，而是通过取舍，把构图完整、光线可信、情绪清晰的结果整理成一组可以连续观看的视觉样本。'],['价值','这组内容补充了网站与游戏之外的视觉能力：我可以先确定画面想传达的情绪，再用生成工具寻找合适的表达。']]},
  {slug:'opera-motion-study',no:'12',title:'戏曲影像实验',en:'OPERA MOTION STUDY',category:'艺术体验',year:'2026',image:'generated-visual-04.jpg',video:'liar-motion-study.mp4',accent:'#d94b32',line:'红幕揭开，人物在五秒里完成一次亮相。',summary:'以戏曲人物为主体的短影像练习，从幕布后的窥视、侧身动作到面部近景，用极短时长建立悬念与角色气场。',role:'影像概念 / 生成方向 / 镜头筛选 / 成片判断',facts:[['时长','5 秒'],['画幅','736 × 416'],['形式','生成影像']],case:[['项目','镜头从红色幕布开始，逐步露出戏曲人物，并在近景眼神中收束。'],['效果','红黑色彩、遮挡关系与人物眼神形成了明确的舞台氛围；短片没有复杂叙事，但拥有完整的出现、揭示与停顿。'],['下一步','补入更清晰的首尾循环和声音设计，让它既能作为独立短片，也能成为网页中的动态视觉素材。']]}
]

export const featured = projects.slice(0, 3)

export const strengths = [
  {no:'01',title:'把方向定清楚',en:'DIRECTION',text:'先决定作品为什么存在、用户应该感受到什么，再让 AI 参与实现。'},
  {no:'02',title:'把点子做出来',en:'PROTOTYPING',text:'从游戏、互动网站到学习工具，让模糊想法尽快变成别人可以点击和游玩的版本。'},
  {no:'03',title:'判断什么该留下',en:'VISUAL AUDIT',text:'从审美、逻辑、角色语气和使用感受审查 AI 结果，不把“生成成功”当作作品完成。'},
  {no:'04',title:'让反馈改变作品',en:'PUBLIC ITERATION',text:'主动发布、邀请试玩、接受锐评，并把真实问题排进下一轮修改。'}
]
