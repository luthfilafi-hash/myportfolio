(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function reveal(el){
 if(!reduced.matches)el.animate([{opacity:.3,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
}
function connect(selector,select){
 const buttons=[...document.querySelectorAll(selector+' button')]
 buttons.forEach((b,i)=>{
 b.setAttribute('aria-pressed',String(i===0))
 b.onclick=()=>{
 buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 select(i,b.textContent)
 }
 b.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const next=buttons[(i+buttons.length+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))%buttons.length]
 next.focus();next.click()
 }
 })
}
connect('.switches',i=>{
 document.querySelectorAll('.chapter>div').forEach((el,n)=>{el.hidden=n!==i;if(!el.hidden)reveal(el)})
})
const work=[
 ['work0','Executive Analytical Dashboard','powerbi-2.png'],
 ['work1','UniReserve','facilities.jpg'],
 ['work2','Automated Parking Terminal','terminal1.jpg'],
 ['sunshine-inn','Sunshine Inn','stay1.jpg']
]
const skills=[
 ['Sales and profitability','I built an interactive Microsoft Power BI report with region and date filters. It shows RM12.64M in sales and RM1.47M in profit across the dataset.',0],
 ['Year-over-year growth','I wrote DAX measures to compare sales with the previous year and track profit alongside revenue.',0],
 ['Room reservations','I used MySQL to store facility bookings and maintenance reports for UniReserve.',1],
 ['Connecting PHP to MySQL','I used PHP Data Objects (PDO) to handle database queries for the university booking system.',1],
 ['Database administration','I use phpMyAdmin to inspect tables, review records and run SQL queries.','SQL','Databases'],
 ['Local development','I use Laragon to run PHP and MySQL applications locally during development.','localhost','Development'],
 ['Two ways to calculate a bill','The parking terminal calculates a fee from elapsed time. Sunshine Inn combines room rates, nights and discounts into one receipt.',2,3],
 ['Booking a campus facility','I built the server-side logic for sign-in, reservations and maintenance reporting in UniReserve.',1],
 ['Interactive booking forms','I used JavaScript to handle user interactions in a booking interface. The parking terminal recalculates the fee as the session advances.',2],
 ['Page structure','I used HTML to organise fields, labels and controls for a booking interface. The parking terminal pairs bay selection with a vehicle registration field.',2],
 ['Interface styling','I used CSS to style the booking interface. The preview illustrates a possible parking terminal layout.',2],
 ['Documents and spreadsheets','I use Microsoft Office to organise records, prepare reports and present information.','Aa / 123','Productivity'],
 ['Visual communication','I use Canva for layouts, graphics and presentations.','Aa','Design'],
 ['Video editing','I use CapCut to trim footage, sequence clips and add captions.','▶ 00:00','Video']
]
const panel=document.getElementById('showcase')
const demos={
 SQL:'<strong>SELECT facility, time FROM bookings</strong><div>Badminton hall <b>09:00</b></div><div>Football field <b>11:30</b></div>',
 localhost:'<strong>localhost / unireserve</strong><div>PHP application <b>● Running</b></div><div>MySQL database <b>● Connected</b></div>',
 'Aa / 123':'<strong>Facility bookings · Weekly report</strong>'+['Mon','Tue','Wed'].map((day,i)=>'<div>'+day+'<i style="width:'+ [37,65,48][i]+'%"></i>'+[12,21,16][i]+'</div>').join(''),
 Aa:'<div class="poster"><strong>INFO<br>POWER</strong><span>Information literacy<br>SMPKV Merbok</span></div>',
 '▶ 00:00':'<div>00:00 <b>00:05</b> 00:10</div><div class="clips"></div><strong>CC　 Dean’s Award ceremony</strong>'
}
function preview(i,name){
 const [title,copy,...examples]=skills[i]
 const content=typeof examples[0]==='string'?'<div class="demo"><small>Illustrative example</small>'+demos[examples[0]]+'</div>':'<div class="samples">'+examples.map(n=>{
 const [id,title,img]=work[n]
 return '<a href="#'+id+'"><img src="'+img+'" alt="">'+title+' ↗</a>'
 }).join('')+'</div>'
 panel.innerHTML='<small id="skillName">'+name+'</small><h3>'+title+'</h3><p>'+copy+'</p>'+content
 panel.querySelectorAll('a').forEach(a=>a.onclick=()=>{document.querySelector(a.hash).open=true})
 reveal(panel)
}
const card = document.getElementById('skillCard')
const buttons = [...document.querySelectorAll('.tools button')]
let trigger
function placeCard() {
  if (!card.matches(':popover-open')) return
  const rect = trigger.getBoundingClientRect()
  if (rect.bottom < 0 || rect.top > innerHeight) return card.hidePopover()
  const width = card.offsetWidth
  const height = card.offsetHeight
  const right = rect.right + 16
  const left = rect.left - width - 16
  const x = right + width < innerWidth - 12 ? right : left > 12 ? left : (innerWidth-width)/2
  const y = Math.max(12, Math.min(innerHeight-height-12, rect.top + (rect.height-height)/2))
  card.style.left = x + 'px'
  card.style.top = y + 'px'
}
buttons.forEach((button,index)=>{
  button.setAttribute('popovertarget',card.id)
  button.setAttribute('aria-haspopup','dialog')
  button.onclick = event=>{
    event.preventDefault()
    if (card.matches(':popover-open') && trigger === button) return card.hidePopover()
    trigger = button
    buttons.forEach(item=>item.setAttribute("aria-expanded",String(item===button)))
    preview(index,button.textContent)
    card.showPopover({source:button})
    placeCard()
  }
})
card.addEventListener("toggle",event=>{
  if(event.newState==="closed") trigger?.setAttribute("aria-expanded","false")
})
card.addEventListener('click',event=>{
  if(event.target.closest('a')) card.hidePopover()
})
window.addEventListener('resize',placeCard)
window.addEventListener('scroll',placeCard,{passive:true})
window.addEventListener('hashchange',()=>card.hidePopover())
})()
