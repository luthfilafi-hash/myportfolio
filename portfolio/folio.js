(()=>{
const $=s=>document.querySelector(s),menu=$('.menu')
function toggle(open){menu.setAttribute('aria-expanded',open);$('#links').classList.toggle('shown',open)}
menu.onclick=()=>toggle(!$('#links').matches('.shown'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#links').matches('.shown')){toggle(false);menu.focus()}})
const tick=()=> $('aside time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kuala_Lumpur',hour:'2-digit',minute:'2-digit'})
tick();setInterval(tick,10000)
const works=[...document.querySelectorAll('#projects details')]
const ribbon=document.createElement('div')
ribbon.className='ribbon'
works[0].before(ribbon)
works.forEach((work,i)=>{
 const button=document.createElement('button')
 button.innerHTML='<img loading="lazy" alt="" src="'+['powerbi-1.png','home.jpg','terminal1.jpg','stay1.jpg','gymlogin.jpg','mehome.jpg'][i]+'">0'+(i+1)+'　'+['Power BI','UniReserve','Parking','Sunshine Inn','Paradis Island Gym','All About Me'][i]+' ↘'
 button.onclick=()=>{works.forEach(w=>w.open=w===work);work.querySelector('summary').focus({preventScroll:true});work.scrollIntoView()}
 ribbon.append(button)
})
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.animate([{opacity:.2,transform:'translateY(28px)'},{opacity:1,transform:'none'}],{duration:600,easing:'ease-out'});observer.unobserve(target)}
 }))
 document.querySelectorAll('h2:not(#about h2),.ribbon,article').forEach(el=>observer.observe(el))
}
})()

document.querySelectorAll('.story-scene a').forEach(link => {
  const destination = document.querySelector(link.hash)
  if (destination instanceof HTMLDetailsElement) {
    link.addEventListener('click', () => { destination.open = true })
  }
})

;(()=>{
 const main=document.querySelector('main'), canvas=main.querySelector('figure canvas')
 const ctx=canvas.getContext('2d'), motion=matchMedia('(prefers-reduced-motion: reduce)')
 const gradient=ctx.createLinearGradient(120,160,720,790)
 gradient.addColorStop(0,'#77ffe0')
 gradient.addColorStop(.48,'#94dfff')
 gradient.addColorStop(1,'#ab83ff')
 let frame,last=-100
 function draw(ms){
   if(main.hidden)return
   if(!motion.matches)frame=requestAnimationFrame(draw)
   if(ms-last<32 && ms)return
   last=ms
   const t=ms*.00032
   ctx.clearRect(0,0,900,900)
   ctx.save()
   ctx.translate(450,450)
   ctx.rotate(-.46)
   ctx.fillStyle=gradient
   for(let i=1;i<68;i++){
     const a=i*Math.PI/68, rings=Math.sin(a), n=Math.ceil(156*rings)
     for(let j=0;j<n;j++){
       const b=2*Math.PI*j/n+t
       const z=Math.sin(b)*rings
       const r=354+34*Math.sin(5*a+3*b-t*4)*rings+14*Math.cos(11*a+2*b+t)
       const x=r*rings*Math.cos(b), y=r*Math.cos(a)
       const size=3.3+2*z
       ctx.globalAlpha=.56+.44*z
       ctx.fillRect(x,y+z*55,size,size)
     }
   }
   ctx.restore()
 }
 function animate(){cancelAnimationFrame(frame);draw(0)}
 motion.addEventListener('change',animate)
 function route(){
   const target=document.getElementById(location.hash.slice(1))
   const page=target?.closest('body>section')
   document.querySelectorAll('body>section').forEach(el=>el.hidden=el!==page)
   main.hidden=document.querySelector('aside').hidden=!!page
   document.querySelector('#homeFlow').hidden=!!page;document.querySelector('footer a').textContent=page?'Home ↗':'Back to top ↑'
   document.title=(page?document.querySelector('#links a[href="#'+page.id+'"]').textContent:'Home')+' · Luthfil Afi'
   if(target instanceof HTMLDetailsElement)target.open=true
   if(target?.closest('#homeFlow'))target.scrollIntoView({behavior:motion.matches?'instant':'smooth'})
   else if(page && page!==target)target.scrollIntoView({behavior:'instant'})
   else window.scrollTo({top:0,behavior:'instant'})
   animate()
 }
 window.addEventListener('hashchange',route)
 route()
})()

;(()=>{
 const motion=matchMedia('(prefers-reduced-motion:reduce)')
 const seen=new WeakSet()
 const observer=new IntersectionObserver(entries=>{
   let delay=0
   for(const {target:el,isIntersecting} of entries){
     if(!isIntersecting){if(document.querySelector('#about').hidden)seen.delete(el);continue}
     if(motion.matches||seen.has(el))continue
     seen.add(el)
     const timing={duration:850,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}
     const side=el.matches('.branch')?(el.matches(':nth-child(odd)')?-24:24):0
     el.animate([{opacity:0,translate:side+'px 32px',scale:'.975'},{opacity:1,translate:'0 0',scale:'1'}],timing)
     el.querySelectorAll('img,button').forEach((child,i)=>{
       child.animate([{opacity:0,transform:'translateY(10px) scale(.8) rotate(-5deg)'},{opacity:1,transform:'none'}],{...timing,delay:delay+120+i*55})
     })
     delay+=85
   }
 },{rootMargin:'0px 0px -5% 0px'})
 document.querySelectorAll('#journey>div:first-child,#journey li,.miniProjects>a,#skills>h2,.mapHub,.branch,.languages').forEach(el=>observer.observe(el))
})()

// The crest of the ribbon doubles as a timeline navigator.
;(()=>{
 const journey=document.querySelector('#journey')
 const rows=[...journey.querySelectorAll('ol>li')]
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const chart=document.createElement('div')
 chart.className='journeyChart'
 chart.innerHTML=`<div class="ridge" role="group" aria-label="Jump to a journey milestone">
 <svg viewBox="0 0 420 200" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="silk"><stop stop-color="#78ffe0"/><stop offset=".54" stop-color="#74b9ff"/><stop offset="1" stop-color="#bf9fff"/></linearGradient></defs>
 <g stroke="url(#silk)" fill="none"></g></svg></div>
 <div class="ridgeInfo"><span></span><div><small></small><strong></strong></div></div>`
 journey.firstElementChild.append(chart)
 const ridge=chart.firstElementChild
 const info=chart.lastElementChild
 const heights=[132,99,114,65,82,43,27]
 const x=i=>30+360*i/(rows.length-1)
 function strand(t){
   const y=i=>heights[i]*(1-t)+t*(159+23*Math.sin(i*1.65+2*t))+25*Math.sin(t*Math.PI)*Math.cos(i*1.65-t*3)
   let d='M0 '+(y(0)+9)+' Q15 '+y(0)+' 30 '+y(0)
   for(let i=1;i<rows.length;i++){
     const mid=(x(i)+x(i-1))/2
     d+=' C'+mid+' '+y(i-1)+' '+mid+' '+y(i)+' '+x(i)+' '+y(i)
   }
   return d+' q16 0 30 -9'
 }
 ridge.querySelector('g').innerHTML=Array.from({length:39},(_,i)=>
   '<path d="'+strand(i/38)+'" opacity="'+(i===0?1:.48-i*.01)+'" stroke-width="'+(i===0?2:.8)+'"/>').join('')
 const stops=rows.map((row,i)=>{
   const btn=document.createElement('button')
   btn.type='button'
   btn.style.left=x(i)/4.2+'%'
   btn.style.top=heights[i]/2+'%'
   btn.title=row.querySelector('h4').textContent
   btn.setAttribute('aria-label','Go to '+btn.title)
   btn.onclick=()=>{
     row.scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'})
     if(innerWidth<=760){row.tabIndex=-1;row.focus({preventScroll:true})}
   }
   ridge.append(btn)
   return btn
 })
 let active=-1
 function sync(){
   if(journey.closest('[hidden]'))return
   const next=Math.max(0,rows.findLastIndex(row=>row.getBoundingClientRect().top<=Math.max(160,innerHeight*.34)))
   if(next===active)return
   active=next
   stops.forEach((btn,i)=>{
     btn.setAttribute('aria-current',i===active?'step':'false')
     rows[i].classList.toggle('currentStop',i===active)
   })
   info.firstElementChild.textContent=String(active+1).padStart(2,'0')+' / '+String(rows.length).padStart(2,'0')
   info.querySelector('small').textContent=rows[active].querySelector('time').textContent
   info.querySelector('strong').textContent=stops[active].title
   if(!motion.matches)info.animate([{opacity:.25,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'ease-out'})
 }
 addEventListener('scroll',sync,{passive:true})
 addEventListener('resize',sync)
 addEventListener('hashchange',sync)
 sync()
})()
