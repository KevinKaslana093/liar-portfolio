import { useEffect, useMemo, useRef, useState } from 'react'
import { featured, projects, strengths } from './data.js'

const asset = name => `${import.meta.env.BASE_URL}assets/${name}`
const Arrow = ({ diagonal=false }) => <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>

function Nav({ progress }) {
  const [open, setOpen] = useState(false)
  return <>
    <header className="nav-shell">
      <a className="brand" href="#top" onClick={()=>setOpen(false)}>LIAR<i>®</i></a>
      <nav className={open ? 'open' : ''}>
        <a href="#work" onClick={()=>setOpen(false)}>作品</a>
        <a href="#about" onClick={()=>setOpen(false)}>关于</a>
        <a href="#ability" onClick={()=>setOpen(false)}>能力</a>
      </nav>
      <a className="nav-contact" href="#contact">联系我 <Arrow diagonal /></a>
      <button className="menu" onClick={()=>setOpen(!open)} aria-label="切换导航">{open ? '关闭' : '菜单'}</button>
    </header>
    <div className="progress" style={{transform:`scaleX(${progress})`}} />
  </>
}

function Hero() {
  const hero = useRef(null)
  useEffect(()=>{
    const move = e => {
      if(!hero.current) return
      const rect = hero.current.getBoundingClientRect()
      hero.current.style.setProperty('--mx', `${(e.clientX-rect.left)/rect.width-.5}`)
      hero.current.style.setProperty('--my', `${(e.clientY-rect.top)/rect.height-.5}`)
    }
    window.addEventListener('pointermove', move)
    return ()=>window.removeEventListener('pointermove', move)
  },[])
  return <section id="top" className="hero" ref={hero}>
    <video className="hero-video" autoPlay muted loop playsInline poster={asset('liar-hero-poster.jpg')}>
      <source src={asset('liar-hero-film-h264.mp4')} type="video/mp4" />
    </video>
    <div className="hero-shade"/><div className="hero-grid" aria-hidden="true"/>
    <div className="hero-content page-width">
      <p className="hero-kicker">INDEPENDENT CREATOR · GUANGZHOU · 2026</p>
      <h1 className="hero-word" aria-label="LIAR">
        {'LIAR'.split('').map((letter,index)=><span key={letter} style={{'--i':index}}>{letter}</span>)}
      </h1>
      <div className="hero-bottom">
        <p>我使用 AI，<br/>把点子做成真正能体验的作品。</p>
        <a className="round-link" href="#work"><small>开始浏览</small><Arrow/></a>
      </div>
      <div className="hero-meta"><span>游戏 · 网站 · 视频 · 图片</span><span>好看决定第一眼，舒适决定是否留下</span></div>
    </div>
  </section>
}

function About() {
  return <section id="about" className="about section-pad"><div className="page-width">
    <div className="section-label reveal"><span>01</span><span>ABOUT / 关于 LIAR</span></div>
    <div className="about-layout">
      <div className="about-copy reveal">
        <p className="display-serif">不是程序员<br/>是<span>制作人</span></p>
        <p className="about-body">18 岁，华南理工大学 2026 级学生。我不会把自己包装成已经成熟的专家；我更愿意证明，我能发现一个值得做的点子，确定它的方向，并借助 AI 把它推进到别人真正可以体验。</p>
        <div className="identity-list">
          <div><small>现在</small><strong>AI 创作者 / 准大一</strong></div>
          <div><small>目标</small><strong>独立创作者</strong></div>
          <div><small>所在</small><strong>广州</strong></div>
        </div>
      </div>
      <div className="portrait reveal">
        <img src={asset('afterzero-art.png')} alt="零点之后项目世界视觉"/>
        <div className="avatar-card">
          <img src={asset('liar-avatar.jpg')} alt="LIAR 的微信头像"/>
          <span><small>LIAR / REAL ID</small><strong>18 · GUANGZHOU</strong></span>
        </div>
        <div className="portrait-mark"><span>L</span><span>I</span><span>A</span><span>R</span></div>
        <p>THE FACE BEHIND THE WORK.<br/>THE WORK BEHIND THE NAME.</p>
      </div>
    </div>
  </div></section>
}

function ProjectPanel({ project, index, onOpen }) {
  return <article className="project-panel" style={{'--accent':project.accent}}>
    <div className="project-bg"><img src={asset(project.image)} alt={`${project.title}项目画面`}/></div><div className="project-overlay"/>
    <div className="project-content page-width">
      <div className="project-top"><span>FEATURED / 0{index+1}</span><span>{project.category} · {project.year}</span></div>
      <div className="project-copy"><p>{project.en}</p><h3>{project.title}</h3><p className="project-line">{project.line}</p><button onClick={()=>onOpen(project)}>查看完整案例 <Arrow diagonal/></button></div>
      <div className="project-role"><small>MY ROLE</small><span>{project.role}</span></div>
    </div>
  </article>
}

function SelectedWork({ onOpen }) {
  return <section id="work" className="selected">
    <div className="selected-head page-width section-pad">
      <div className="section-label reveal"><span>02</span><span>SELECTED WORK / 精选项目</span></div>
      <h2 className="reveal">一次只看<br/><em>一个作品。</em></h2>
      <p className="reveal">向下滚动不是为了把信息拉长，而是让每个作品拥有自己的出场时间。</p>
    </div>
    {featured.map((project,index)=><ProjectPanel project={project} index={index} onOpen={onOpen} key={project.slug}/>) }
  </section>
}

function Archive({ onOpen }) {
  const [filter,setFilter] = useState('全部')
  const filters=['全部','游戏','艺术体验','实用型']
  const visible=useMemo(()=>filter==='全部'?projects:projects.filter(p=>p.category===filter),[filter])
  return <section className="archive section-pad"><div className="page-width">
    <div className="section-label reveal"><span>03</span><span>ALL WORK / 完整档案</span></div>
    <div className="archive-title reveal"><h2>不是陈列。<br/>是我走过的路。</h2><p>保留全部实验、游戏和工具。精选负责让人记住，档案负责证明我持续做过。</p></div>
    <div className="filters reveal">{filters.map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}<sup>{x==='全部'?projects.length:projects.filter(p=>p.category===x).length}</sup></button>)}</div>
    <div className="archive-grid">{visible.map((project,index)=><button className={`archive-card reveal ${index%5===0?'large':''}`} onClick={()=>onOpen(project)} key={project.slug}>
      <img src={asset(project.image)} alt=""/><span className="archive-no">{project.no}</span><div><small>{project.category} / {project.en}</small><strong>{project.title}</strong></div><i>↗</i>
    </button>)}</div>
  </div></section>
}

function Ability() {
  return <section id="ability" className="ability section-pad"><div className="page-width">
    <div className="section-label reveal"><span>04</span><span>WHAT I ACTUALLY DO / 我真正负责什么</span></div>
    <div className="ability-title reveal"><h2>AI 会生成。<br/><em>我负责判断。</em></h2><p>我不把工具熟练度伪装成传统编程能力。我的价值在于方向、体验、审美判断和把作品推到可用状态。</p></div>
    <div className="ability-grid">{strengths.map(item=><article className="ability-card reveal" key={item.no}><span>{item.no}</span><small>{item.en}</small><h3>{item.title}</h3><p>{item.text}</p><i>＋</i></article>)}</div>
    <div className="process reveal"><span>IDEA</span><i>→</i><span>PROTOTYPE</span><i>→</i><span>PLAYTEST</span><i>→</i><span>JUDGEMENT</span><i>→</i><span>RELEASE</span></div>
  </div></section>
}

function Contact({ toast }) {
  const copy = async (label,value) => { try{await navigator.clipboard.writeText(value);toast(`${label}已复制`)}catch{toast(`${label}：${value}`)} }
  return <section id="contact" className="contact"><div className="contact-orbit" aria-hidden="true"><i/><i/><i/></div><div className="contact-content page-width">
    <p className="section-label"><span>05</span><span>CONTACT / SELECTED COLLABORATION</span></p>
    <h2>有个点子？<br/><em>说来听听。</em></h2>
    <p className="contact-lead">适合产品概念页、个人作品集、创意互动网站、浏览器小游戏，以及轻量小程序方向的共同探索。</p>
    <div className="contact-owner"><img src={asset('liar-avatar.jpg')} alt="LIAR 的微信头像"/><span><small>WECHAT AVATAR / 本人</small><strong>LIAR</strong></span></div>
    <div className="contact-actions">
      <button onClick={()=>copy('微信号','Evenotto4545')}><small>WECHAT / 点击复制</small><strong>Evenotto4545</strong><Arrow diagonal/></button>
      <button onClick={()=>copy('QQ号','3422870665')}><small>QQ / 点击复制</small><strong>3422870665</strong><Arrow diagonal/></button>
    </div>
    <footer><span>LIAR® 2026</span><span>MADE WITH AI · DIRECTED BY A HUMAN</span><a href="#top">BACK TO TOP ↑</a></footer>
  </div></section>
}

function CaseDrawer({ project, onClose }) {
  const [tab,setTab]=useState(0)
  useEffect(()=>{setTab(0);document.body.classList.toggle('drawer-open',!!project);return()=>document.body.classList.remove('drawer-open')},[project])
  useEffect(()=>{const key=e=>e.key==='Escape'&&onClose();window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[onClose])
  if(!project)return null
  return <div className="case-wrap" role="dialog" aria-modal="true" aria-label={`${project.title}案例研究`}>
    <button className="case-backdrop" onClick={onClose} aria-label="关闭案例"/>
    <aside className="case-drawer" style={{'--accent':project.accent}}>
      <div className="case-media">
        {project.video
          ? <video src={asset(project.video)} poster={asset(project.image)} controls autoPlay muted loop playsInline/>
          : project.gallery
            ? <div className="case-gallery">{project.gallery.map((image,index)=><img src={asset(image)} alt={`${project.title} 画面 ${index+1}`} key={image}/>)}</div>
            : <img src={asset(project.detailImage||project.image)} alt=""/>}
        {project.live&&<a href={project.live} target="_blank" rel="noreferrer">立即体验 <Arrow diagonal/></a>}
      </div>
      <div className="case-story"><button className="case-close" onClick={onClose}>关闭 ×</button><p>{project.category} / CASE {project.no}</p><h2>{project.title}</h2><p className="case-summary">{project.summary}</p>
        <div className="case-facts">{project.facts.map(([k,v])=><div key={k}><small>{k}</small><strong>{v}</strong></div>)}</div>
        <div className="case-tabs">{project.case.map(([title],index)=><button className={tab===index?'active':''} onClick={()=>setTab(index)} key={title}>{String(index+1).padStart(2,'0')} {title}</button>)}</div>
        <div className="case-text"><h3>{project.case[tab][0]}</h3><p>{project.case[tab][1]}</p></div><div className="case-role"><small>MY ROLE</small><p>{project.role}</p></div>
      </div>
    </aside>
  </div>
}

export default function App() {
  const [progress,setProgress]=useState(0), [selected,setSelected]=useState(null), [message,setMessage]=useState('')
  useEffect(()=>{
    const scroll=()=>setProgress(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight)||0)
    window.addEventListener('scroll',scroll,{passive:true});scroll()
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting&&entry.target.classList.add('in')),{threshold:.12})
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
    return()=>{window.removeEventListener('scroll',scroll);observer.disconnect()}
  },[])
  const toast=text=>{setMessage(text);setTimeout(()=>setMessage(''),2200)}
  return <><Nav progress={progress}/><main><Hero/><About/><SelectedWork onOpen={setSelected}/><Archive onOpen={setSelected}/><Ability/><Contact toast={toast}/></main><CaseDrawer project={selected} onClose={()=>setSelected(null)}/><div className={`toast ${message?'show':''}`}>{message}</div></>
}
