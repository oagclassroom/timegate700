const makeFilm=(n)=>{
 const make=()=>Object.assign(document.createElement('canvas'),{width:384,height:216}),bg=[n,n+1].map(i=>{let el=make();Object.defineProperties(el,{clientWidth:{value:422},clientHeight:{value:238}});Atelier.render(el,i,880);return el})
 const el=make(),c=el.getContext('2d'),{sin,cos,round:R}=Math,ink='#1a103b',tone=['#65fbff','#ffd563','#ffad96','#71ffd3'][n]
 c.imageSmoothingEnabled=false
 const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(R(x),R(y),R(w),R(h))},orb=(x,y,r,f)=>{for(let i=-r;i<=r;i++){let w=R(Math.sqrt(r*r-i*i));rect(x-w,y+i,w*2+1,1,f)}},star=(x,y,s,f)=>{rect(x-s,y,s*2+1,1,f);rect(x,y-s,1,s*2+1,f);rect(x-1,y-1,3,3,'#fffad2')},obj=(i,x,y,w)=>c.drawImage(Gems.tile(i),R(x-w/2),R(y-w/2),w,w),actor=(i,x,y,s,d=1,w=1)=>Atelier.actor(c,i,x,y,s,clock,w,d)
 let clock
 return frame=>{
 let t=frame/16;clock=t*1000
 if(t<2.25){
 c.drawImage(bg[0],0,0)
 let f=Math.min(1,t/1.6),r=R(16+47*f)
 for(let j=0;j<11;j++)orb(256,110,r-j*3,[ink,'#e48e47','#fff29e',ink,tone,'#3a50aa','#272668','#222653','#412570','#332477','#271b58'][j])
 for(let j=0;j<24;j++){let a=j*Math.PI/12+t;star(256+(r-5)*cos(a),110+(r-5)*sin(a),j%3?2:5,tone)}
 obj(20+n,256,110+5*sin(5*t),52)
 actor(1,38+92*t,179-40*Math.max(0,t-1.6),1.22-.65*Math.max(0,t-1.5))
 actor(0,93+82*t,181-74*Math.max(0,t-1.4),1.25-1.21*Math.max(0,t-1.4))
 }else if(t<5){
 rect(0,0,384,216,ink)
 for(let i=0;i<11;i++){let r=((i*24+80*t)%264);for(let j=0;j<60;j++){let a=j*Math.PI/30+t*.6;rect(192+r*cos(a),106+r*sin(a)*.78,3,2,i%2?'#394395':'#55388f')}}
 for(let i=0;i<94;i++){let x=((i*113-t*(70+i%6*50))%444+444)%444-45,y=i*47%215;rect(x,y,5+i%25,1,i%2?'#9864e3':'#499fca');if(i%4===0)star(x+12,y,3,tone)}
 let x=132+sin(t*3)*17,y=135+13*cos(t*4)
 actor(1,x-33,y,1.48);actor(0,x+44,y+7,1.6)
 obj(20+n,x+115,y-56,62)
 for(let j=0;j<5;j++){let a=j*1.257+t*2;obj([26,45,22,43,29][(j+n)%5],192+151*cos(a),108+86*sin(a),32)}
 }else{
 let u=t-5
 c.drawImage(bg[1],0,0)
 for(let j=0;j<3;j++){let x=211+j*64;actor(5+3*n+j,x,178-Math.max(0,sin(5*u-j))*10,1.35,-1,0);star(x,70+7*cos(j+5*u),4,tone)}
 actor(1,Math.min(58,-40+u*67),180,1.35,1,u<1.45)
 actor(0,Math.min(130,15+u*72),186,1.46,1,u<1.6)
 if(u>1.4){orb(132,69,14,'#fff8ce');rect(126,81,5,6,'#fff8ce');for(let l of [-1,1])orb(132+4*l,66,5,'#ff456a');for(let i=0;i<9;i++)rect(124+i,68+i,17-2*i,1,'#ff456a')}
 }
 for(let i=0;i<36;i++)star((i*89+t*30)%384,(i*67+t*21)%216,i%3+1,'#ffcd65')
 c.globalAlpha=Math.max(0,1-5*Math.min(Math.abs(t-2.25),Math.abs(t-5)));rect(0,0,384,216,'#fff6df');c.globalAlpha=1
 return el
 }
}
const Bridge=(()=>{
const clips=['./jump0.webm','./jump1.webm','./jump2.webm','./jump3.webm']
const goods=[[20,26,27,48,21],[21,45,22,26,28],[22,46,26,43,47],[23,43,42,29,24]]
const names={20:'กระดิ่ง',21:'ตาชั่ง',22:'สำเภา',23:'ตรา',24:'โล่',26:'ข้าว',27:'ไห',28:'เหรียญ',29:'ต้นไม้',42:'จอข้อมูล',43:'ปฏิทิน',45:'ผ้าไหม',46:'กล้า',47:'หีบเงิน',48:'เอกสาร'}
const captions=['จากเสียงกระดิ่ง สู่ตาชั่งแห่งพระคลัง','ตามเมล็ดข้าวไปกับสำเภาหลวง','จากยุ้งข้าว สู่บัญชีงบประมาณ','เปิดหน้าปฏิทิน สู่ป่าแห่งอนาคต']
let n,story=false,gen=0,board=[],pick=-1,points=0,busy=false,combo=0,moves=0
const btn=(a,t,cl='')=>button('trip:'+a,t,cl),go=(a,t)=>btn(a,t,'gold'),show=(h,cl='')=>popup('<div class="center">'+h+'</div>','trip '+cl)
function stop(){gen++;let v=D.querySelector('video');if(v){v.onended=v.onerror=null;v.pause()}}
function album(){
 stop();story=false
 show('<h2>โรงภาพยนตร์กาลเวลา</h2><p>ดูหนังสั้นแล้วเล่นเกมเรียงสมบัติได้ทุกช่วง</p>'+rep(4,i=>btn('film'+i,art(20+i,'pix')+'<span>'+eras[i]+' → '+eras[i+1]+'</span>','filmLink'))+button('arc:menu','กลับลานประลอง'))
}
function film(i,real){
 stop();n=i;story=real;let key=gen
 if(real&&(prefs.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches))return puzzle()
 show('<small>✦ '+eras[n]+' → '+eras[n+1]+' ✦</small><h2>'+captions[n]+'</h2><video playsinline muted aria-label="น้องอินและคุณตาเดินข้ามประตูเวลา"></video><progress value="0" max="8"></progress>'+row(btn('play','หยุดชั่วคราว')+go('skip','ข้ามวิดีโอ ▶')),'movie')
 let video=D.querySelector('video'),bar=D.querySelector('progress'),pause=D.querySelector('[data-a="trip:play"]'),canvas,draw,prev=-1,at=0,last=performance.now(),paused=false,fallback=false
 function backup(){if(key!==gen||fallback)return;fallback=true;video.pause();canvas=document.createElement('canvas');canvas.width=384;canvas.height=216;video.replaceWith(canvas);draw=makeFilm(n)}
 video.onended=()=>{if(key===gen)puzzle()};video.onerror=backup;video.muted=true;video.src=clips[n];video.play().catch(backup)
 pause.onclick=()=>{paused=!paused;pause.textContent=paused?'เล่นต่อ':'หยุดชั่วคราว';if(!fallback){if(paused)video.pause();else video.play().catch(backup)}}
 function frame(ms){
 if(key!==gen||!D.open)return
 if(fallback){if(!paused)at+=Math.min(.1,(ms-last)/1000);if(at>=8)return puzzle();canvas.getContext('2d').drawImage(draw(Math.floor(at*16)),0,0)}
 else at=video.currentTime
 last=ms;bar.value=at
 let k=Math.floor(at*4)
 if(prev!==k&&!paused&&prefs.music){note([0,7,12,14,16,12,19,16,7,12,14,19,21,19,14,12][k%16]+n,.19,.023,'square');if(k%2===0)note(-12+[0,5,7,0][Math.floor(k/8)%4],.34,.044);prev=k}
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
const random=()=>Math.floor(Math.random()*5)
function hits(){
 let h=new Set()
 for(let i=0;i<25;i++)for(let d of [1,5])if((d===1?i%5<3:i<15)&&board[i]===board[i+d]&&board[i]===board[i+2*d]){h.add(i);h.add(i+d);h.add(i+2*d)}
 return [...h]
}
function swap(a,b){[board[a],board[b]]=[board[b],board[a]]}
function hint(){
 for(let i=0;i<25;i++)for(let d of [1,5])if(d===1?i%5<4:i<20){swap(i,i+d);let yes=hits().length;swap(i,i+d);if(yes)return [i,i+d]}
}
function fresh(){
 do{board=[];for(let i=0;i<25;i++){let x;do{x=random()}while((i%5>=2&&board[i-1]===x&&board[i-2]===x)||(i>=10&&board[i-5]===x&&board[i-10]===x));board.push(x)}}while(!hint())
}
function leave(){stop();if(!story)return album();s.era=n+1;resetMotion();hero=[.45,.84];save();world()}
function exit(){return btn('exit',story?'ไปยัง'+eras[n+1]+' ▶':'กลับโรงภาพยนตร์')}
function puzzle(){
 stop();fresh();points=moves=combo=0;pick=-1;busy=false
 show('<small>โบนัสข้ามเวลา • '+eras[n]+'</small><h2>เรียงสมบัติ เปิดกาชาปอง</h2><div>แตะของสองชิ้นที่ติดกันเพื่อสลับ เรียงของเหมือนกันอย่างน้อย 3 ชิ้นในแนวตั้งหรือแนวนอน</div><div id="tally"></div><div id="tiles"></div><div id="tip" role="status"></div>'+row(btn('hint','ดูคู่ที่สลับได้')+exit()),'puzzle')
 paintBoard('เก็บครบ 6 ชิ้น รับคู่หูสุ่ม 1 ตัว')
}
function paintBoard(msg,hl=[],cl='lit'){
 $('#tally').textContent='เก็บได้ '+points+'/6 ชิ้น　•　สลับสำเร็จ '+moves+' ครั้ง'
 $('#tip').textContent=msg
 $('#tiles').innerHTML=board.map((v,i)=>btn('t'+i,art(goods[n][v],'pix'),i===pick?'chosen':hl.includes(i)?cl:'').replace('<button','<button aria-label="'+names[goods[n][v]]+' ช่อง '+(i+1)+'"')).join('')
 paint()
}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,prefs.quiet?0:ms))
async function tap(i){
 if(busy)return
 note(8,.09)
 if(pick===i){pick=-1;return paintBoard('เลือกคู่ใหม่ได้เลย')}
 if(pick<0||Math.abs(i%5-pick%5)+Math.abs(Math.floor(i/5)-Math.floor(pick/5))!==1){pick=i;return paintBoard('เลือกช่องติดกันด้านบน ล่าง ซ้าย หรือขวา')}
 let a=pick,key=gen;pick=-1;busy=true;swap(a,i);paintBoard('กำลังสลับ…',[a,i]);await wait(170);if(key!==gen)return
 let list=hits()
 if(!list.length){swap(a,i);busy=false;return paintBoard('ยังเรียงไม่ครบ 3 ชิ้น ลองคู่อื่นได้เลย')}
 moves++;combo=0
 while(list.length){
 points+=list.length;combo++;note(12+combo*2,.26);paintBoard((combo>1?'คอมโบ ×'+combo+'　':'')+'เก็บได้ '+list.length+' ชิ้น!',list,'popTile')
 await wait(400);if(gen!==key)return
 for(let col=0;col<5;col++){
 let stack=[];for(let k=col;k<25;k+=5)if(!list.includes(k))stack.push(board[k])
 for(let k=20+col;k>=0;k-=5)board[k]=stack.length?stack.pop():random()
 }
 paintBoard('สมบัติใหม่ตกลงมาแล้ว');await wait(220);if(gen!==key)return;list=hits()
 }
 if(points>=6)return machine()
 if(!hint())fresh()
 busy=false;paintBoard('อีก '+(6-points)+' ชิ้นก็เปิดกาชาปองได้แล้ว')
}
function machine(){
 stop();let key=gen
 show('<em>✦ เก็บสมบัติได้ '+points+' ชิ้น ✦</em><h2>กาชาปองกาลเวลา</h2><canvas id="caps" width="192" height="164"></canvas><p>หมุนฟรี 1 ครั้ง • ได้ตัวซ้ำรับ 1 ดาว</p>'+go('spin','หมุนรับคู่หู ✦'),'gacha')
 const c=$('#caps').getContext('2d'),f=['#ff5879','#62deed','#ffc242','#b185ff','#84eb9f'],k='#231735',w='#ffffcf'
 const box=(x,y,a,b,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),a,b)},disc=(x,y,r,col)=>{for(let j=-r;j<=r;j++){let q=Math.round(Math.sqrt(r*r-j*j));box(x-q,y+j,2*q+1,1,col)}}
 function ball(x,y,r,col){disc(x,y,r,k);disc(x,y,r-1,'#e0ebff');disc(x,y-2,r-3,col);box(x-r+1,y+1,2*r-1,2,k);box(x-r*.55,y-r*.65,4,3,w)}
 let spin=0
 $('#caps').nextElementSibling.nextElementSibling.onclick=e=>{spin=performance.now();e.currentTarget.disabled=true;for(let i=0;i<5;i++)note(8+i*3,.12,.04,'triangle',i*.11)}
 function draw(t){
 if(gen!==key||!D.open)return
 let u=spin?Math.max(0,t-spin):0
 if(u>(prefs.quiet?1:1300)){
 stop();let loot=Festival.award();save();show('<h2>เปิดแคปซูลแล้ว!</h2>'+loot+'<p>เลือกเพื่อนร่วมทางได้ในบ้านคู่หู</p>'+row(btn('again','เล่นอีกครั้ง')+exit()),'festival');chime();burst();return}
 if(prefs.quiet)t=0
 c.clearRect(0,0,192,164);disc(96,58,53,k);disc(96,58,50,'#8cf5fb');disc(96,58,46,'#335895')
 for(let j=0;j<14;j++){
 let a=j*2.4+u*.012,r=Math.sqrt(j)*9.2
 ball(96+Math.cos(a)*r,58+Math.sin(a)*r+2*Math.sin(j+t*.003),11,f[j%5])}
 box(56,37,5,18,w);box(62,29,4,8,w)
 for(let [y,h,b,col] of [[6,12,31,k],[8,8,29,'#fd5674'],[87,67,47,k],[89,62,44,'#bd345d'],[91,48,42,'#ff586a'],[91,5,43,'#ffcf63'],[143,6,43,'#8f284e']])box(96-b,y,b*2,h,col)
 disc(77,119,19,k);disc(77,119,16,'#ffce54');disc(77,119,12,'#f48630')
 for(let j=-11;j<=11;j++)box(74+j*Math.cos(u*.011),116+j*Math.sin(u*.011),6,6,w)
 box(102,105,32,33,k);box(104,107,28,5,'#752343')
 if(u>640)ball(118,117+Math.min(9,(u-640)/15)-Math.abs(Math.sin((u-650)*.014))*4,12,f[n])
 c.drawImage(Gems.tile(20+n),80,0,32,32)
 for(let j=0;j<10;j++){let x=j%2?21:171,y=16+j*14+4*Math.sin(j+t*.003);box(x-3,y,7,1,w);box(x,y-3,1,7,w)}
 requestAnimationFrame(draw)}
 requestAnimationFrame(draw)
}
function handle(a){
 if(!a.startsWith('trip:'))return false
 let cmd=a.slice(5)
 if(cmd==='album')album()
 else if(cmd.startsWith('film'))film(+cmd.at(-1),false)
 else if(cmd==='skip'||cmd==='again')puzzle()
 else if(cmd==='exit')leave()
 else if(cmd==='hint'&&!busy){pick=-1;paintBoard('สลับสองช่องสีทองนี้ได้เลย',hint())}
 else if(/^t\d+$/.test(cmd))tap(+cmd.slice(1))
 return true
}
return {handle,stop,film}
})()
