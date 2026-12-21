const prefKey='timeGatePrefs2',slotKey='timeGateSlot2-',defaults={font:1,speed:1,autoTalk:true,music:true,bgm:82,sfx:90,sound:null,quiet:false}
let prefs={...defaults},pending=null,storageOK=true
try{Object.assign(prefs,JSON.parse(localStorage.getItem(prefKey)||'{}'))}catch{}
function storePrefs(){
 document.documentElement.style.fontSize=[16,18,21][prefs.font]+'px'
 document.documentElement.classList.toggle('calm',prefs.quiet)
 try{localStorage.setItem(prefKey,JSON.stringify(prefs))}catch{}
}
storePrefs()
function choice(k,title,opts,selected){
 return '<div class="lineOption"><b>'+title+'</b><div class="row">'+opts.map((v,i)=>button('opt-'+k+'-'+i,v,i===selected?'on':'')).join('')+'</div></div>'
}
function slider(k,title){
 return '<label class="mixRow">'+title+'<input aria-label="'+title+'" data-mix="'+k+'" type="range" min="0" max="100" step="1" value="'+prefs[k]+'"><output>'+prefs[k]+'%</output></label>'
}
document.addEventListener('input',e=>{
 const k=e.target.dataset.mix
 if(!['bgm','sfx'].includes(k))return
 prefs[k]=Number(e.target.value);e.target.nextElementSibling.textContent=prefs[k]+'%'
 if(k==='bgm'&&prefs.bgm>0&&!prefs.music){prefs.music=true;for(const b of D.querySelectorAll('[data-a^="opt-music-"]'))b.classList.toggle('on',b.dataset.a.endsWith('1'))}
 if(!voice&&prefs[k]>0){Sound.enable(true);for(const b of D.querySelectorAll('[data-a^="opt-audio-"]'))b.classList.toggle('on',b.dataset.a.endsWith('1')&&voice)}
 Sound.mix();storePrefs()
})
document.addEventListener('change',e=>{if(e.target.dataset.mix==='sfx')Sound.fx('good')})
function options(){
 popup('<div class="between"><h2>ตั้งค่า</h2>'+close()+'</div>'+
 choice('audio','เสียงเกม',['ปิด','เปิด'],+voice)+slider('bgm','เพลงประกอบ')+slider('sfx','เอฟเฟกต์')+row(button('testSound','♫ ทดลองเสียง')+button('resetSound','คืนค่าเสียง'))+
 choice('music','เล่นเพลง',['ปิด','เปิด'],+prefs.music)+choice('font','ขนาดข้อความ',['เล็ก','กลาง','ใหญ่'],prefs.font)+
 choice('speed','ความเร็วเดิน',['ช้า','ปกติ','เร็ว'],prefs.speed)+choice('autoTalk','เดินชนเพื่อคุย',['ปิด','เปิด'],+prefs.autoTalk)+choice('quiet','ลดการเคลื่อนไหว',['ปิด','เปิด'],+prefs.quiet)+
 row(button('help','วิธีเล่น')+gold('close','เรียบร้อย')),'options')
}
function toggleSound(){Sound.enable(!voice);Sound.fx('tap')}
function validState(src){
 const okList=(a,max)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(i=>Number.isInteger(i)&&i>=0&&i<max)
 if(!src||!Number.isInteger(src.era)||src.era<0||src.era>4||!okList(src.done,15)||!okList(src.seen,5)||!okList(src.loot,5)||typeof src.end!=='boolean')return null
 let n=src.end?4:src.era
 if(src.end&&src.done.length!==15||src.done.some(i=>i>=3*n+3)||src.loot.some(i=>i>n)||src.seen.some(i=>i>n))return null
 for(let i=0;i<n*3;i++)if(!src.done.includes(i))return null
 const skill=[0,0,0]
 for(let j of src.done)gain[Math.floor(j/3)].forEach((v,i)=>skill[i]+=Math.floor(v/3)+(j%3<v%3?1:0))
 const xy=src.xy
 return {festival:Festival.normalize(src.festival),era:n,done:src.done,seen:src.seen,loot:src.loot,end:src.end,skill,vow:[0,1,2].includes(src.vow)?src.vow:0,
 xy:Array.isArray(xy)&&xy.length===2&&xy.every(Number.isFinite)&&xy[0]>=.06&&xy[0]<=.94&&xy[1]>=.61&&xy[1]<=.97?xy:[.45,.84],
 saved:Number.isSafeInteger(src.saved)&&src.saved>0&&src.saved<8640000000000000?src.saved:0}
}
function writeAuto(){
 s.saved=Date.now();s.xy=hero.slice();has=true
 try{localStorage.setItem(saveKey,JSON.stringify(s));storageOK=true}catch{storageOK=false}
}
function readSlot(i){try{return validState(JSON.parse(localStorage.getItem(slotKey+i)))}catch{return null}}
function desc(z){
 let date=z.saved?new Date(z.saved).toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):''
 return '<div class="sub">'+(z.end?'จบเกมแล้ว':eras[z.era])+' • '+z.done.length+'/15 ภารกิจ<br>'+z.loot.length+' หีบ　'+date+'</div>'
}
function saves(message=''){
 pending=null
 let content='<div class="between"><h2>บันทึกและโหลดเกม</h2>'+close()+'</div>'
 if(message)content+=box(message)
 if(!storageOK)content+='<p>บันทึกในเบราว์เซอร์ไม่ได้ โปรดส่งออกไฟล์เก็บไว้</p>'
 if(has)content+='<div class="saveCard">'+art(0,'face')+'<div><b>การเดินทางล่าสุด</b>'+desc(s)+'</div>'+(!inWorld?gold('start','เล่นต่อ'):'')+'</div>'
 content+=row(button('importFile','โหลดไฟล์เซฟ')+(has?button('exportFile','ส่งออกไฟล์เซฟ','mint'):''))+
 '<input type="file" accept=".json,application/json" id="filePick"><small>ใช้ไฟล์ .json เพื่อเล่นต่อบนเครื่องอื่น • บันทึกถึงภารกิจที่ผ่านแล้ว</small>'
 for(let i=1;i<=3;i++){
 let z=readSlot(i)
 content+='<div class="saveCard"><div><b>ช่อง '+i+'</b>'+(z?desc(z):'　ว่าง')+'</div>'+(has?button('put'+i,z?'บันทึกทับ':'บันทึก'):'')+(z?button('take'+i,'โหลด','mint'):'')+'</div>'
 }
 if(has&&!inWorld)content+=row(button('new','เริ่มการเดินทางใหม่'))
 popup(content,'loadBox')
 $('#filePick').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 let input=e.target
 try{
 if(file.size>65536)throw Error()
 let d=JSON.parse(await file.text());if(!input.isConnected||!D.open)return
 let z=d?.game==='TimeGate700'&&d.version===1&&validState(d.state)
 if(!z)throw Error()
 confirmRead(z)
 }catch{if(input.isConnected&&D.open)saves('ไฟล์นี้ไม่ใช่เซฟที่รองรับ หรือข้อมูลไม่ครบ เกมปัจจุบันยังอยู่เหมือนเดิม')}
 }
}
function confirmRead(z){
 if(!z)return saves('ไม่พบข้อมูลที่อ่านได้')
 pending=z;popup('<h2>โหลดการเดินทางนี้?</h2>'+box(desc(z))+'<p>เมื่อยืนยัน เซฟอัตโนมัติจะเปลี่ยนเป็นข้อมูลนี้ ช่องบันทึกเองจะยังอยู่ครบ</p>'+row(button('saves','ยกเลิก')+gold('confirmLoad','โหลดและเล่นต่อ')),'loadBox')
}
function profileAction(a){
 if(a==='options')options()
 else if(a==='testSound'||a==='resetSound'){
 if(a==='resetSound')Object.assign(prefs,{bgm:82,sfx:90,music:true})
 Sound.enable(true);Sound.mix();Sound.fx('win');options()
 }else if(a.startsWith('opt-')){
 let [,k,raw]=a.split('-'),i=Number(raw)
 if(k==='audio'){if(voice!==!!i)toggleSound()}
 else prefs[k]=typeof defaults[k]==='boolean'?!!i:i
 if(k==='music'&&i){if(!prefs.bgm)prefs.bgm=82;Sound.enable(true)}
 Sound.mix();fontsize=prefs.font;storePrefs();options()
 }else if(a==='saves'){if(inWorld)writeAuto();saves()}
 else if(a==='importFile')$('#filePick').click()
 else if(a==='exportFile'){
 const url=URL.createObjectURL(new Blob([JSON.stringify({game:'TimeGate700',version:1,state:s},null,2)],{type:'application/json'}))
 let link=document.createElement('a');link.href=url;link.download='TimeGate700-Ch'+(s.era+1)+'-'+Date.now()+'.json';D.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
 }else if(a.startsWith('put')||a.startsWith('overwrite')){
 let i=+a.at(-1),z=readSlot(i)
 if(z&&a.startsWith('put'))popup('<h2>บันทึกทับช่อง '+i+'?</h2>'+box(desc(z))+row(button('saves','ยกเลิก')+gold('overwrite'+i,'ยืนยันบันทึกทับ')))
 else{try{localStorage.setItem(slotKey+i,JSON.stringify({...s,saved:Date.now()}));saves('บันทึกในช่อง '+i+' แล้ว')}catch{saves('บันทึกไม่ได้ โปรดส่งออกไฟล์เซฟแทน')}}
 }else if(a.startsWith('take'))confirmRead(readSlot(+a.at(-1)))
 else if(a==='confirmLoad'&&pending){
 s=pending;pending=null;hero=s.xy.slice();writeAuto();resetMotion();if(s.end)end();else world()
 }else return false
 return true
}
function trophies(){
 const medals=[
 [28,'ก้าวแรกข้ามเวลา','ผ่านภารกิจแรก',s.done.length,1],
 [20,'ผู้ฟังเสียงประชาชน','ส่งเสียงกระดิ่งสุโขทัยสำเร็จ',+complete(2),1],
 [21,'ตาชั่งเที่ยงธรรม','ผ่านเรื่องคำสาบาลและรายงานฉบับสุดท้าย',+complete(5)+ +complete(11),2],
 [22,'นักเดินเรือ','พาสำเภาถึงท่า',+complete(8),1],
 [25,'นักล่าสมบัติ','เปิดหีบทุกยุค',s.loot.length,5],
 [29,'ผู้ดูแลผืนป่า','สำรวจต้นไม้ครบ',+complete(14),1],
 [24,'ผู้พิทักษ์กาลเวลา','ผ่านครบทุกภารกิจ',s.done.length,15]]
 popup('<div class="between"><h2>เหรียญตรา '+medals.filter(v=>v[3]>=v[4]).length+'/7</h2>'+close()+'</div>'+medals.map(([id,title,desc,n,total])=>'<div class="trophy '+(n<total?'dim':'')+'">'+art(id)+'<div><b>'+(n>=total?'✓ ':'')+title+'</b><small>'+desc+' • '+Math.min(n,total)+'/'+total+'</small></div></div>').join('')+row(button('close','กลับสู่เกม')))
}
