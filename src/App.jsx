import { useEffect, useMemo, useRef, useState } from 'react'
import { featured, projects, strengths } from './data.js'

const asset = name => `${import.meta.env.BASE_URL}assets/${name}`
const Arrow = ({ diagonal=false }) => <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>

function Nav({ progress }) {
  const [open, setOpen] = useState(false)
  return <>
    <header className="nav-shell">
      <a className="brand" href="#top" onClick={()=>setOpen(false)}>王铭阳<i>LIAR</i></a>
      <nav className={open ? 'open' : ''}>
        <a href="#about" onClick={()=>setOpen(false)}>认识我</a>
        <a href="#campaign" onClick={()=>setOpen(false)}>竞选生活委员</a>
        <a href="#work" onClick={()=>setOpen(false)}>我做过的</a>
      </nav>
      <a className="nav-contact" href="#contact">加个好友 <Arrow diagonal /></a>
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
      <p className="hero-kicker">SELF INTRODUCTION · 生活委员竞选 · 2026</p>
      <h1 className="hero-word student-word" aria-label="王铭阳">
        {'王铭阳'.split('').map((letter,index)=><span key={letter} style={{'--i':index}}>{letter}</span>)}
      </h1>
      <div className="hero-bottom">
        <p>大家好，我是王铭阳。<br/>这份自我介绍，我做成了一个网站。</p>
        <a className="round-link" href="#about"><small>继续认识</small><Arrow/></a>
      </div>
      <div className="hero-meta"><span>18 岁 · 广州 · 华南理工大学 2026 级</span><span>候选职务 / 生活委员</span></div>
    </div>
  </section>
}

function Campaign() {
  const promises = [
    ['01','宿舍点名','按要求完成点名，信息确认清楚，尽量不漏人、不错报。'],
    ['02','卫生检查','提前说明检查时间和基本要求，按标准完成检查与提醒。']
  ]
  return <section id="campaign" className="campaign section-pad"><div className="page-width">
    <div className="section-label reveal"><span>02</span><span>CAMPAIGN / 竞选生活委员</span></div>
    <div className="campaign-lead">
      <h2 className="reveal">事情不多，<br/><em>认真做好。</em></h2>
      <div className="campaign-note reveal"><p>我想竞选生活委员，主要负责宿舍点名和卫生检查。</p><p>不做夸张承诺，只希望把这两件具体的事情按时、准确地完成。</p></div>
    </div>
    <div className="promise-grid">{promises.map(([no,title,text])=><article className="promise-card reveal" key={no}><span>{no}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    <p className="campaign-line reveal">如果你愿意，<strong>请投王铭阳一票。</strong><span>THANK YOU.</span></p>
  </div></section>
}

function About() {
  return <section id="about" className="about section-pad"><div className="page-width">
    <div className="section-label reveal"><span>01</span><span>ABOUT / 先认识一下</span></div>
    <div className="about-layout">
      <div className="about-copy reveal">
        <p className="display-serif">你好<br/>我是<span>王铭阳</span></p>
        <p className="about-body">18 岁，华南理工大学 2026 级新生。平常喜欢打游戏，偶尔也会打羽毛球，有时候会玩 AI。比起站在讲台上照着模板念，我更想用一个自己做的网站和大家认识。</p>
        <div className="identity-list">
          <div><small>姓名</small><strong>王铭阳</strong></div>
          <div><small>年级</small><strong>华南理工大学 · 2026 级</strong></div>
          <div><small>日常</small><strong>游戏 / 羽毛球 / AI</strong></div>
          <div><small>署名</small><strong>LIAR</strong></div>
        </div>
      </div>
      <div className="portrait reveal">
        <img src={asset('afterzero-art.png')} alt="王铭阳创作的零点之后项目视觉"/>
        <div className="avatar-card">
          <img src={asset('liar-avatar.jpg')} alt="王铭阳的微信头像"/>
          <span><small>WANG MINGYANG / 本人</small><strong>18 · GUANGZHOU</strong></span>
        </div>
        <div className="portrait-mark"><span>W</span><span>M</span><span>Y</span><span>!</span></div>
        <p>NEW CAMPUS. NEW PEOPLE.<br/>SAME CURIOSITY.</p>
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
      <div className="section-label reveal"><span>03</span><span>THINGS I MADE / 想给你看的三个东西</span></div>
      <h2 className="reveal">不只玩游戏，<br/><em>偶尔也做游戏。</em></h2>
      <p className="reveal">这些是我最近最想介绍的三个项目。你不需要看懂技术，点进去玩一会儿，就会比看一段自我评价更了解我。</p>
    </div>
    {featured.map((project,index)=><ProjectPanel project={project} index={index} onOpen={onOpen} key={project.slug}/>) }
  </section>
}

function Archive({ onOpen }) {
  const [filter,setFilter] = useState('全部')
  const filters=['全部','游戏','艺术体验','实用型']
  const visible=useMemo(()=>filter==='全部'?projects:projects.filter(p=>p.category===filter),[filter])
  return <section className="archive section-pad"><div className="page-width">
    <div className="section-label reveal"><span>04</span><span>MORE / 其他折腾</span></div>
    <div className="archive-title reveal"><h2>想到什么，<br/>就先试试看。</h2><p>这里还有游戏、网站、图片和短视频。完成度不完全一样，但每一个都来自某个“这个能不能做出来”的瞬间。</p></div>
    <div className="filters reveal">{filters.map(x=><button className={filter===x?'active':''} onClick={()=>setFilter(x)} key={x}>{x}<sup>{x==='全部'?projects.length:projects.filter(p=>p.category===x).length}</sup></button>)}</div>
    <div className="archive-grid">{visible.map((project,index)=><button className={`archive-card reveal ${index%5===0?'large':''}`} onClick={()=>onOpen(project)} key={project.slug}>
      <img src={asset(project.image)} alt=""/><span className="archive-no">{project.no}</span><div><small>{project.category} / {project.en}</small><strong>{project.title}</strong></div><i>↗</i>
    </button>)}</div>
  </div></section>
}

function Ability() {
  return <section id="ability" className="ability section-pad"><div className="page-width">
    <div className="section-label reveal"><span>05</span><span>ICEBREAKER / 可以和我聊这些</span></div>
    <div className="ability-title reveal"><h2>不知道聊什么？<br/><em>从这里开始。</em></h2><p>刚认识不用想很正式的开场。游戏、羽毛球、AI，或者你最近突然想做的一件事，都可以成为共同话题。</p></div>
    <div className="ability-grid">{strengths.map(item=><article className="ability-card reveal" key={item.no}><span>{item.no}</span><small>{item.en}</small><h3>{item.title}</h3><p>{item.text}</p><i>＋</i></article>)}</div>
    <div className="process reveal"><span>GAME</span><i>·</i><span>BADMINTON</span><i>·</i><span>AI</span><i>·</i><span>WEBSITE</span><i>·</i><span>NEW IDEAS</span></div>
  </div></section>
}

function Contact({ toast }) {
  const copy = async (label,value) => { try{await navigator.clipboard.writeText(value);toast(`${label}已复制`)}catch{toast(`${label}：${value}`)} }
  return <section id="contact" className="contact"><div className="contact-orbit" aria-hidden="true"><i/><i/><i/></div><div className="contact-content page-width">
    <p className="section-label"><span>06</span><span>NICE TO MEET YOU / 保持联系</span></p>
    <h2>以后就是<br/><em>同学了。</em></h2>
    <p className="contact-lead">想一起打游戏、约羽毛球、交流 AI，或者只是加个好友，都可以直接来找我。</p>
    <div className="contact-owner"><img src={asset('liar-avatar.jpg')} alt="王铭阳的微信头像"/><span><small>WECHAT AVATAR / 本人</small><strong>王铭阳</strong></span></div>
    <div className="contact-actions">
      <button onClick={()=>copy('微信号','Evenotto4545')}><small>WECHAT / 点击复制</small><strong>Evenotto4545</strong><Arrow diagonal/></button>
      <button onClick={()=>copy('QQ号','3422870665')}><small>QQ / 点击复制</small><strong>3422870665</strong><Arrow diagonal/></button>
    </div>
    <footer><span>王铭阳 / LIAR · 2026</span><span>很高兴认识你</span><a href="#top">回到开头 ↑</a></footer>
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
  return <><Nav progress={progress}/><main><Hero/><About/><Campaign/><SelectedWork onOpen={setSelected}/><Archive onOpen={setSelected}/><Ability/><Contact toast={toast}/></main><CaseDrawer project={selected} onClose={()=>setSelected(null)}/><div className={`toast ${message?'show':''}`}>{message}</div></>
}
