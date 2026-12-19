const $ = selector => document.querySelector(selector)
const text = (selector,value) => $(selector).textContent=value
function add(parent,tag,value){
  const el=document.createElement(tag)
  el.textContent=value
  parent.append(el)
  return el
}
function link(parent,label,url){
  if(!url)return
  const a=add(parent,'a',label)
  a.className='btn'
  a.href=url
  if(url.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer'}
}
const root=document.documentElement
const en=new URLSearchParams(location.search).get('lang')==='en'
const t=(th,eng)=>en?eng:th
root.lang=t('th','en')
text('#lang',t('EN','TH'))
$('#lang').onclick=()=>{
  const url=new URL(location.href)
  url.searchParams.set('lang',t('en','th'))
  location.href=url
}
function theme(light){
  document.body.classList.toggle('light',light)
  text('#theme',light?'☾':'☀')
  $('#theme').ariaLabel=light?t('โหมดมืด','Dark mode'):t('โหมดสว่าง','Light mode')
}
try{theme(localStorage.theme==='light')}catch{theme(false)}
$('#theme').onclick=()=>{
  const light=!document.body.classList.contains('light')
  theme(light)
  try{localStorage.theme=light?'light':'dark'}catch{}
  last=0
  restart()
}
const english=[
  {title:'Research archive for Roi Et Technical College',
   problem:'How can readers find a paper when they remember only the author’s name?',
   solution:'Search approved research by author or title across departments. Browse recent work or see what readers view most.',
   tryIt:'Search for SMART PR and open the project details, or explore the archive statistics.'},
  {title:'A workspace for ideas and documents',
   problem:'How can you turn scattered notes and long documents into a plan?',
   solution:'Start with a question or attach a document. Ask for a summary, compare options and turn the next steps into a plan.',
   tryIt:'Find the example prompts on the homepage and choose the document summary example.'}
]
const projects=profile.projects.map((p,i)=>({...p,...(en?english[i]:{}),second:i?'chat.jpg':'search.jpg'}))
const method=t('ผมทำทั้งสองโปรเจกต์คนเดียว โดยใช้ AI เขียนโค้ดทั้งหมด','I worked on both projects independently and used AI to generate all the code.')
const education=t('วิทยาลัยเทคนิคร้อยเอ็ด','Roi Et Technical College')
const course=t('ปวส. ปี 2 สาขาคอมพิวเตอร์ฮาร์ดแวร์ · กำลังศึกษาในปีสุดท้าย','Higher Vocational Certificate in Computer Hardware · Second and final year, in progress')
const interest=t('ผมสนใจเทคโนโลยี โดยเฉพาะการสร้างเว็บไซต์ ช่วงที่ฝึกงานด้านบริการ ผมยังหาเวลาเรียนรู้การทำเว็บผ่านโปรเจกต์ส่วนตัว','I am interested in technology, especially building websites. During my service internships, I continued exploring web development through personal projects.')
text('.logo','<TV/>')
text('h1',profile.name)
text('h2',profile.role)
text('.hero p',t('ผมเรียนคอมพิวเตอร์ฮาร์ดแวร์ที่วิทยาลัยเทคนิคร้อยเอ็ด และกำลังเรียนรู้การสร้างเว็บด้วย AI ผ่านคลังงานวิจัย RETC และผู้ช่วยอ่านเอกสาร Hermes','I study computer hardware at Roi Et Technical College. I’m exploring AI-assisted web development through RETC, a research archive, and Hermes, a document assistant.'))
text('#about p',interest)
text('#skills',t('กำลังเรียนรู้ React · ใช้ AI ช่วยสร้างเว็บ','Learning React · AI-assisted web development'))
text('#history h3',t('การศึกษาและฝึกงาน','Education & internships'))
const historyItems=[[education,course],['Café Amazon',t('ฝึกงานด้านบริการครั้งล่าสุด','Most recent service internship')],['MK',t('ฝึกงานด้านบริการ','Earlier service internship')]]
for(const [title,info] of historyItems){
  const item=add($('#timeline'),'div','')
  add(item,'strong',title)
  add(item,'p',info)
}
text('#resume',t('เรซูเม่ ↓','Résumé ↓'))
$('#resume').href=t('resume-th.pdf','resume-en.pdf')
$('.logo').ariaLabel=t('หน้าแรก','Home')
$('dialog button').ariaLabel=t('ปิด','Close')
text('footer',profile.name)
$('#work').insertBefore(add($('#work'),'p',method),$('#list'))
const openSite=t('เปิดเว็บไซต์ ↗','Visit site ↗')
function showProject(p){
  const box=$('#details')
  box.replaceChildren()
  add(box,'h4',p.name).id='title'
  add(box,'p',p.title)
  link(box,openSite,p.demo)
  for(const [label,detail,img] of [[t('โจทย์','Challenge'),p.problem,p.image],[t('วิธีแก้','Approach'),p.solution,p.second],[t('ลองใช้งาน','Try it'),p.tryIt]]){
    const block=add(box,'div','')
    add(block,'strong',label)
    add(block,'p',detail)
    if(img){
      const shot=add(block,'img','')
      shot.src=img
      shot.alt=p.name+' · '+(img===p.image?t('หน้าแรก','Homepage'):p.name==='Hermes'?t('ตัวอย่างคำถาม','Example prompts'):t('ผลงานยอดนิยม','Popular research'))
    }
  }
  add(box,'p',method+' · '+p.tools.join(' / '))
  $('dialog').showModal()
  $('dialog').scrollTop=0
}
projects.forEach((p,i)=>{
  const row=add($('#list'),'article','')
  const img=add(row,'button','')
  img.className='cover'
  img.ariaLabel=t('รายละเอียด ','Details for ')+p.name
  img.style.background='center / cover url("'+p.image+'")'
  const summary=add(row,'div','')
  add(summary,'em','Project 0'+(i+1))
  add(summary,'h4',p.name)
  add(summary,'strong',p.title)
  add(summary,'p',p.solution)
  add(summary,'p',p.tools.join(' / '))
  link(summary,openSite,p.demo)
  img.onclick=add(summary,'button',t('ดูรายละเอียด →','Case study →')).onclick=()=>showProject(p)
})
link($('#links'),profile.email,'mailto:'+profile.email)
const copy=add($('#links'),'button',t('คัดลอกอีเมล','Copy email'))
copy.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(profile.email)
    text('[role=status]',t('คัดลอกแล้ว','Email copied'))
  }catch{
    const range=document.createRange()
    range.selectNodeContents($('#links a'))
    getSelection().removeAllRanges()
    getSelection().addRange(range)
    text('[role=status]',t('เลือกอีเมลไว้แล้ว กดคัดลอกได้เลย','Email selected. Use Copy.'))
  }
}
link($('#links'),'GitHub · @thanakon55768 ↗',profile.github)
if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
      entry.target.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'})
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('article,.bio,#timeline').forEach(el=>observer.observe(el))
}

const bar=$('nav i')
function highlight(a){
  bar.style.opacity=a?1:0
  if(a){bar.style.width=a.offsetWidth+'px';bar.style.transform='translateX('+a.offsetLeft+'px)'}
}
function active(){
  highlight([...document.querySelectorAll('nav a')].reverse().find(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.55))
}
document.querySelectorAll('nav a').forEach(a=>a.onmouseenter=()=>highlight(a))
$('nav').onmouseleave=active
window.addEventListener('scroll',active,{passive:true})
active()

// Parametric trefoil with a rotating stack of cross sections.
const canvas=$('canvas'),ctx=canvas.getContext('2d')
canvas.width=canvas.height=940
ctx.translate(470,470)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let x=0,y=0,angle=0,last=0
let inView=false
$('#about').onpointermove=e=>{
  const rect=e.currentTarget.getBoundingClientRect()
  x=((e.clientX-rect.left)/rect.width-.5)*.8
  y=((e.clientY-rect.top)/rect.height-.5)*.8
}
function draw(time){
  if(time-last>32||!last){
    last=time
    if(!motion.matches)angle+=.004
    ctx.clearRect(-470,-470,940,940)
    ctx.lineWidth=1.8
    const {sin,cos}=Math
    const a=angle+x,b=.44+y
    for(let i=0;i<180;i++){
      const t=i*Math.PI/90
      ctx.beginPath()
      for(let j=0;j<=40;j++){
        const s=j*Math.PI/20
        const r=240+91*cos(3*t)+76*cos(s)
        const u=r*cos(2*t+a),v=r*sin(2*t+a),w=110*sin(3*t)+76*sin(s)
        ctx.lineTo(u,v*cos(b)-w*sin(b))
      }
      ctx.strokeStyle='rgba('+(document.body.classList.contains("light")?"0,103,93":"100,255,218")+','+(.49+.36*sin(t*3))+')'
      ctx.stroke()
    }
  }
  if(!motion.matches&&inView)frame=requestAnimationFrame(draw)
  else frame=0
}
let frame=requestAnimationFrame(draw)
function restart(){if(!frame)frame=requestAnimationFrame(draw)}
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting
    if(inView) restart()
  }).observe(canvas)
}else inView=true
motion.onchange=restart
window.addEventListener('resize',active)
