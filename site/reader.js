const Comic=(()=>{
 const key='tg700-comic-v1',total=22,source='https://drive.google.com/file/d/1aoY4vkVvg2-d2sQBrGodbfUYevlHqnqV/view?usp=sharing'
 const chapters=()=>[[1,'ปก'],[2,'คำนำ'],...eras.map((title,i)=>[3+i*4,'ตอนที่ '+(i+1)+' • '+title])]
 const url=n=>'./comic/'+n+'.webp',valid=n=>Number.isInteger(n)&&n>0&&n<=total
 let state={}
 try{state=JSON.parse(localStorage.getItem(key))||{}}catch{}
 let page=valid(state.page)?state.page:1,marks=Array.isArray(state.marks)?state.marks.filter(valid):[],dual=state.dual??(innerWidth>=920),zoom=1,view,book,toc,focus,origin,full=false
 const active=()=>D.open&&D.classList.contains('reader')
 function save(){try{localStorage.setItem(key,JSON.stringify({page,marks,dual}))}catch{}}
 const chapter=n=>chapters().filter(([p])=>p<=n).at(-1)[1]
 const first=()=>dual&&page>1?page-page%2:page
 const last=()=>dual&&page>1?Math.min(first()+1,total):page
 const btn=(k,label,desc=label)=>'<button type="button" data-a="read-'+k+'" title="'+desc+'" aria-label="'+desc+'">'+label+'</button>'
 const el=k=>D.querySelector('[data-a="read-'+k+'"]')
 function open(){
  origin=inWorld;zoom=1;focus=document.activeElement
  popup('<div class="rdTop">'+btn('toc','☰ สารบัญ')+'<b id="rdTitle"></b>'+btn('mark','☆','ที่คั่นหน้า')+btn('close','✕','ปิดหนังสือ')+'</div><div id="rdView"><div id="rdBook"></div></div><div class="rdFoot"><div class="rdTools">'+btn('mode','หน้าคู่')+btn('minus','−','ย่อ')+btn('fit','100%','พอดีหน้า')+btn('plus','+','ขยาย')+(document.fullscreenEnabled?btn('full','⛶','เต็มจอ'):'')+btn('sound',voice?'ปิดเสียง':'เปิดเสียง')+'</div><div class="rdNav">'+btn('prev','◀','หน้าก่อน')+'<input type="range" min="1" max="22" aria-label="เลือกหน้า"><output aria-live="polite"></output>'+btn('next','▶','หน้าถัดไป')+'</div></div><aside id="rdToc" hidden></aside>','reader')
  view=$('#rdView');book=$('#rdBook');toc=$('#rdToc')
  D.querySelector('input').oninput=e=>go(+e.target.value,false)
  view.lastTouch=0;view.ondblclick=e=>{if(Date.now()-view.lastTouch>420)scale(zoom>1?1:2,e.clientX,e.clientY)}
  gestures();draw();el('close').focus()
 }
 function size(){
  let w=Math.max(1,Math.min((view.clientWidth-18)/(last()-first()+1),(view.clientHeight-14)*1697/2400))
  book.style.setProperty('--paper',w*zoom+'px')
  el('fit').textContent=Math.round(zoom*100)+'%'
  el('minus').disabled=zoom<=1;el('plus').disabled=zoom>=5
  view.style.cursor=zoom>1?'grab':'zoom-in'
 }
 function scale(z,x,y){
  let b=view.getBoundingClientRect(),r=book.getBoundingClientRect()
  x=x??b.left+b.width/2;y=y??b.top+b.height/2
  let u=(x-r.left)/r.width,v=(y-r.top)/r.height
  zoom=Math.min(5,Math.max(1,z));size()
  r=book.getBoundingClientRect()
  view.scrollLeft+=r.left+u*r.width-x;view.scrollTop+=r.top+v*r.height-y
 }
 function label(){
  $('#rdTitle').textContent=chapter(page)
  el('mark').textContent=marks.includes(page)?'★':'☆'
  el('mark').setAttribute('aria-pressed',String(marks.includes(page)))
  el('mark').title=(marks.includes(page)?'เอาที่คั่นออกจาก':'คั่น')+'หน้า '+page
  D.querySelector('input').value=page
  D.querySelector('output').textContent=(last()>first()?first()+'–'+last():page)+' / '+total
  el('mode').textContent=dual?'หน้าเดี่ยว':'หน้าคู่'
  el('prev').disabled=first()===1;el('next').disabled=last()===total
  for(let f of book.children)f.classList.toggle('reading',+f.dataset.page===page)
 }
 function draw(dir=0){
  book.replaceChildren()
  for(let n=first();n<=last();n++){
   let f=document.createElement('div'),img=new Image()
   f.dataset.page=n;img.alt=chapter(n)+' หน้า '+n;img.draggable=false
   img.onerror=()=>{f.innerHTML='<div>โหลดหน้า '+n+' ไม่สำเร็จ<br>'+btn('retry','ลองอีกครั้ง')+'<br><a target="_blank" rel="noopener" href="'+source+'">เปิดต้นฉบับ</a></div>'}
   img.src=url(n);f.append(img);book.append(f)
  }
  size();label();view.scrollTo(0,0)
  if(dir&&!prefs.quiet&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   let sheet=dir>0?book.lastChild:book.firstChild
   sheet.animate([{transform:'perspective(1100px) rotateY('+dir*43+'deg)',opacity:.45},{transform:'none',opacity:1}],{duration:245,easing:'ease-out'})
  }
  if(last()<total){let ahead=new Image();ahead.src=url(last()+1)}
 }
 function go(n,fx=true){
  if(!valid(n))return
  let dir=Math.sign(n-page);page=n;zoom=1;toc.hidden=true;save();draw(fx?dir:0)
  if(fx)Sound.fx('paper')
 }
 function turn(d){go(d>0?last()+1:first()-1)}
 function menu(){
  toc.hidden=!toc.hidden
  if(toc.hidden)return
  toc.innerHTML='<div class="between"><h2>สารบัญ</h2>'+btn('toc','✕','ปิดสารบัญ')+'</div><p>จิตวิญญาณของคนตรวจเงินแผ่นดินไทย<br>ดร.สุทธิ สุนทรานุรักษ์</p>'+chapters().map(([n,t])=>btn('p'+n,t+'<small>'+n+'</small>',t+' หน้า '+n)).join('')+'<h3>ที่คั่นหน้า</h3><div class="rdMarks">'+(marks.length?marks.map(n=>btn('p'+n,'★ '+n)).join(''):'แตะ ☆ เพื่อคั่นหน้าที่อ่าน')+'</div><p>ปัดซ้ายหรือขวาเพื่อพลิกหน้า แตะสองครั้งเพื่อซูม หรือใช้สองนิ้วขยายภาพ ในโหมดหน้าคู่ แตะหน้าที่ต้องการก่อนคั่นหน้า</p><a href="'+source+'" target="_blank" rel="noopener">เปิด PDF ต้นฉบับ ↗</a>'
 }
 function close(){
  if(!toc.hidden){toc.hidden=true;return}
  if(full&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
  full=false;D.close();D.className='';D.replaceChildren()
  if(origin)document.querySelector('[data-a=pause]')?.click()
  else focus?.focus()
 }
 function handle(a){
  if(a==='comic'){open();return true}
  if(!active())return false
  if(!a.startsWith('read-'))return true
  const k=a.slice(5)
  if(k==='close')close()
  else if(k==='toc')menu()
  else if(k==='prev'||k==='next')turn(k==='prev'?-1:1)
  else if(k==='mode'){dual=!dual;go(page)}
  else if(k==='sound'){toggleSound();el('sound').textContent=voice?'ปิดเสียง':'เปิดเสียง'}
  else if(k==='mark'){marks=marks.includes(page)?marks.filter(n=>n!==page):[...marks,page].sort((a,b)=>a-b);save();label();Sound.fx('tap')}
  else if(k==='full'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().then(()=>full=true).catch(()=>{})}
  else if(k==='fit'||k==='plus'||k==='minus')scale(k==='fit'?1:zoom+(k==='plus'?.5:-.5))
  else if(k==='retry')draw()
  else if(/^p\d+$/.test(k))go(+k.slice(1))
  return true
 }
 function gestures(){
  let pts=new Map(),start,dist=0,prevTap=0
  const distance=()=>{let [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)}
  view.onpointerdown=e=>{
   if(e.target.closest('button,a'))return
   if(!toc.hidden){toc.hidden=true;return}
   view.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY})
   start=pts.size===1?{x:e.clientX,y:e.clientY,n:+e.target.closest('[data-page]')?.dataset.page}:null
   if(pts.size===2)dist=distance()
  }
  view.onpointermove=e=>{
   let p=pts.get(e.pointerId);if(!p)return
   let x=e.clientX,y=e.clientY,dx=x-p.x,dy=y-p.y;p.x=x;p.y=y
   if(pts.size===2){let [a,b]=pts.values(),d=distance();if(dist>0)scale(zoom*d/dist,(a.x+b.x)/2,(a.y+b.y)/2);dist=d}
   else if(zoom>1){view.scrollLeft-=dx;view.scrollTop-=dy}
  }
  view.onpointercancel=()=>{pts.clear();start=null}
  view.onpointerup=e=>{
   if(!pts.delete(e.pointerId)||!start||pts.size)return
   let dx=e.clientX-start.x,dy=e.clientY-start.y
   if(zoom===1&&Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))turn(dx<0?1:-1)
   else if(Math.hypot(dx,dy)<8){
    if(valid(start.n)){page=start.n;save();label()}
    if(e.pointerType==='touch'){let now=Date.now();view.lastTouch=now;if(now-prevTap<320)scale(zoom>1?1:2,e.clientX,e.clientY);prevTap=now}
   }
   start=null
  }
 }
 addEventListener('resize',()=>{if(active())size()})
 addEventListener('keydown',e=>{
  if(!active()||!toc.hidden||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey)return
  const fn={ArrowRight:()=>turn(1),ArrowLeft:()=>turn(-1),Home:()=>go(1),End:()=>go(total),'+':()=>scale(zoom+.5),'-':()=>scale(zoom-.5)}
  if(fn[e.key]){e.preventDefault();fn[e.key]()}
 })
 return {handle,active,close}
})()
