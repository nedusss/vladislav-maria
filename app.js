const main=document.querySelector('main')
history.scrollRestoration='manual'
const cover=document.getElementById('cover')
const returning=history.state?.mapScroll
if(returning==null) scrollTo(0,0)
if(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1)){
 for(const link of document.querySelectorAll('.alternate')){
  link.href='https://maps.apple.com/?daddr='+new URL(link.href).searchParams.get('destination')+'&dirflg=d'
  link.textContent='Apple Карты'
 }
}
document.querySelectorAll('.directions a,.seal').forEach(a=>a.addEventListener('click',()=>{
 history.replaceState({mapScroll:scrollY},'')
}))
window.addEventListener('pageshow',()=>{
 if(history.state?.mapScroll!=null){
  scrollTo(0,history.state.mapScroll)
  history.replaceState(null,'')
 }
})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('wait');observer.unobserve(e.target)}
}),{rootMargin:"160px 0px"})
document.querySelectorAll('section, article, figure, footer,.farewell').forEach(el=>el.classList.add('wait'))
async function openLetter(skip=false){
 cover.disabled=true
 if(!skip) cover.className='open'
 const reveal=cover.getAnimations().find(animation=>animation.animationName==='reveal')
 if(reveal) await Promise.race([reveal.finished.catch(()=>{}),new Promise(resolve=>setTimeout(resolve,3300))])
 cover.hidden=true
 main.inert=false
 document.body.className=''
 document.querySelectorAll('.chain,.facade,.silk,.divider,.seal,#timer,.hearts').forEach(el=>details.observe(el))
 document.querySelectorAll('.wait').forEach(el=>observer.observe(el))
}
const photo=document.querySelector('dialog')
document.querySelector('.facade').onclick=()=>photo.showModal()
photo.onclick=()=>photo.close()
// Place beads at equal distances along each draped strand.
for(const el of document.querySelectorAll('.chain')){
 el.setAttribute('aria-hidden','true')
 for(const depth of [12,20]){
  let last=-10,prev=0
  for(let x=-3;x<103;x+=.05){
   const y=2+depth*(1-Math.pow((x-48)/52,2))
   if(Math.hypot(x-last,y-prev)<3.8)continue
   const bead=document.createElement('i')
   bead.style.cssText='left:'+x+'%;top:'+y+'cqw'
   el.append(bead)
   last=x;prev=y
  }
 }
}
// Two pearl loops and trailing strands, in a 940 × 235 coordinate space.
const hearts=document.querySelector('.hearts')
function pearlStrand(d,diameter,closed=false){
 const path=document.createElementNS('http://www.w3.org/2000/svg','path')
 path.setAttribute('d',d)
 const length=path.getTotalLength()
 const count=Math.round(length/diameter)
 for(let n=0;n<count+(closed?0:1);n++){
  const {x,y}=path.getPointAtLength(length*n/count)
  const bead=document.createElement('i')
  bead.style.cssText='left:'+x/9.4+'%;top:'+y/9.4+'cqw;--size:'+diameter/9.4+'cqw'
  hearts.append(bead)
 }
}
pearlStrand('M-16 162 C70 193 106 108 196 119 S323 218 402 197',20)
pearlStrand('M533 202 C647 216 692 110 792 137 S898 181 957 165',20)
pearlStrand('M533 202 C486 141 452 66 510 36 Q566 10 583 74 C641 32 684 104 625 157 Q592 189 533 202Z',23,true)
pearlStrand('M403 197 C344 155 284 82 336 42 Q369 20 397 58 C431 -4 508 26 488 96 Q474 150 403 197Z',23,true)
document.querySelectorAll('.silk i').forEach((el,i)=>el.style.setProperty('--delay',i*.08+'s'))
const details=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting) continue
  entry.target.classList.add('playing')
  details.unobserve(entry.target)
 }
},{threshold:.1})
const weddingDay = `<em>12<svg aria-hidden="true" viewBox="0 0 40 40">
 <circle cx="20" cy="20" r="19" pathLength="100" />
</svg></em>`
calendar.innerHTML=['Пн','Вт','Ср','Чт','Пт','Сб','Вс',...Array.from({length:28},(_,i)=>i+1)].map(n=>n===12?weddingDay:'<span>'+n+'</span>').join('')
const markedDay = calendar.querySelector('em')
const drawRing = new IntersectionObserver(([entry], observer)=>{
 if(entry.intersectionRatio < .9) return
 markedDay.classList.add('circled')
 observer.disconnect()
}, {threshold:.9})
drawRing.observe(markedDay)
function tick(){
 let s=Math.max(0,Math.floor((Date.parse('2027-02-12T12:10:00+03:00')-Date.now())/1000))
 if(!s){meet.textContent='12 февраля 2027';timer.hidden=true;timer.innerHTML='';return}
 timer.innerHTML=[s/86400,s/3600%24,s/60%60,s%60].map((n,i)=>'<div>'+String(Math.floor(n)).padStart(2,'0')+'<small>'+['дней','часов','минут','секунд'][i]+'</small></div>').join('')
}
let clockId
let timerVisible=false
function updateTimer(){
 clearInterval(clockId)
 if(timerVisible && !document.hidden){
  tick()
  clockId=setInterval(tick,1000)
 }
}
tick()
new IntersectionObserver(([entry])=>{
 timerVisible=entry.isIntersecting
 updateTimer()
},{rootMargin:'180px'}).observe(timer)
document.addEventListener('visibilitychange',updateTimer)

if(returning==null && new URLSearchParams(location.search).get('envelope')==='1'){
 document.body.classList.add('closed')
 main.inert=true
 cover.hidden=false
 cover.onclick=()=>openLetter()
}else{
 if(returning==null)main.classList.add('direct')
 openLetter(true)
}
if(returning!=null){
 document.querySelectorAll('.wait').forEach(el=>el.classList.remove('wait'))
}
