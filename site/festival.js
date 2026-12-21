// Arcade state is separate from story flags. Only story wins award chapter XP.
const Festival=(()=>{
const names=['เหมียวข้าวหอม','กระต่ายสายฝน','หมีชมพู','เหมียวใบชา','กระต่ายลาเวนเดอร์','หมีทะเล','เหมียวลูกพลับ','กระต่ายดาวตก','หมีบัวบาน','เหมียวสุริยัน','กระต่ายจันทรา','หมีเพลิง']
const ids=[26,27,20,35,21,45,26,46,22,43,47,48,42,44,29]
const info=[
'นับเฉพาะกระสอบข้าวและไห หีบไม้เป็นของอีกบัญชีหนึ่ง',
'อ่านแหล่งรายได้ทีละรายการ แล้วแตะหมวดที่ตรงกับที่มา',
'ดูแสงและฟังเสียง แล้วแตะกระดิ่งตามลำดับให้ผ่าน 2 รอบ',
'แตะสารทางซ้าย แล้วแตะกรมที่รับผิดชอบทางขวา จับคู่ให้ครบ',
'เลือกตุ้ม 2 ก้อน รวมให้ได้เท่ากับน้ำหนักเครื่องเทศ แตะซ้ำเพื่อเอาออก',
'ตรวจผ้าไหมจริงเทียบใบส่ง แล้วเลือกวิธีรับรองเมื่อผู้ส่งเป็นญาติ',
'ส่งข้าวให้ครบยอดแต่ละหมู่บ้าน แตะจำนวนที่ต้องการย้าย แล้วแตะหมู่บ้าน',
'เลือกข้าวที่ส่งทันวันนี้และเมล็ดพันธุ์ให้พอฤดูหน้า ภายในงบที่มี',
'แตะช่องติดกันเพื่อเก็บหีบ 2 ใบแล้วเข้าท่า ห้ามทแยงหรือผ่านหิน',
'เลือกเหตุการณ์ให้ตรงกับปีบนหน้าปฏิทิน เริ่มที่ปีเก่าสุด',
'บวกยอดเบิกสองงวดของแต่ละงาน เลือกสองงานที่เกินวงเงิน',
'อ่านหลักฐานทั้งสามชิ้น แล้วเลือกข้อสรุปที่รายงานได้อย่างเป็นกลาง',
'อ่านข้อมูลโครงการสมมติ แตะ 2 จุดที่ควรขอเอกสารเพิ่ม',
'เตรียมรายงานสาธารณะ แตะปิดเฉพาะข้อมูลส่วนบุคคล แล้วเลือกวิธีอธิบายผล AI',
'แตะต้นที่เหี่ยวทุกต้น แล้วคำนวณว่าต้นที่รอดคิดเป็นกี่เปอร์เซ็นต์']
let x,mode='solo',seed=1,day='',first=null,turn=1,dailyIndex=0,total=0,token=0,stamp=0,stages={},newDrop=-1
function normalize(p={}){
 const num=(v,max)=>Number.isSafeInteger(v)&&v>=0&&v<=max?v:0
 p=p||{}
 const owned=Array.from({length:12},(_,i)=>num(p.owned?.[i],999999))
 return {owned,wings:Array.from({length:12},(_,i)=>!!owned[i]&&p.wings?.[i]===true),pet:owned[p.pet]&&Number.isInteger(p.pet)?p.pet:-1,stars:num(p.stars,999999),repeat:num(p.repeat,3),best:Array.from({length:15},(_,i)=>num(p.best?.[i],1300)),daily:typeof p.daily==='string'&&/^\d{8}$/.test(p.daily)?p.daily:'',score:num(p.score,3900),runs:num(p.runs,999999)}
}
function bag(){return s.festival??=normalize()}
const nowDay=()=>{let z=new Date(Date.now()+25200000);return z.toISOString().slice(0,10).replaceAll('-','')}
const btn=(a,v,cl='',off=false)=>button('arc:'+a,v,cl,off),go=(a,t)=>btn(a,t,'gold'),pic=(id)=>art(id,'pix'),flex=t=>'<div class="flexArc">'+t+'</div>',pairs=t=>'<div class="pairArc">'+t+'</div>'
function pop(html,cl=''){popup(html,'festival '+cl)}
function head(t){return '<div class="between"><h2>'+t+'</h2>'+button('close','ปิด ×','tiny')+'</div>'}
function lobby(){
 token++;let p=bag();day=nowDay()
 pop(head('ลานประลองกาลเวลา')+button('trip:album','▶ หนัง 8-bit • เรียงสมบัติ • กาชาปอง','cinemaBtn')+flex(go('daily','ภารกิจวันนี้ • 3 ด่าน')+btn('pets',pic(p.pet<0?60:60+Festival.pet())+'คู่หู '+p.owned.filter(Boolean).length+'/12'))+
 '<p class="sub">สถิติวันนี้ '+(p.daily===day?p.score:0)+' แต้ม • เล่นแล้ว '+p.runs+' รอบ</p>'+
 flex(btn('solo','เล่นคนเดียว',mode==='solo'?'on':'')+btn('duel','ดวล 2 คน',mode==='duel'?'on':''))+
 '<p>'+(mode==='duel'?'ส่งเครื่องให้กันเล่นโจทย์เดียวกัน คนที่ทำคะแนนสูงกว่าชนะ':'เลือกด่านเพื่อฝึกหรือทำลายสถิติส่วนตัว เล่นได้ทุกด่านโดยไม่ข้ามเนื้อเรื่อง')+'</p>'+
 '<div class="gamesList">'+rep(15,i=>btn('pick'+i,pic(ids[i])+'<span>'+missions[i][1]+'<small>'+(p.best[i]?'ดีที่สุด '+p.best[i]:'ยังไม่มีสถิติ')+'</small></span>'))+'</div>','lobby')
}
function pets(){
 let p=bag()
 pop(head('บ้านคู่หู')+'<p>★ '+p.stars+' ดาว • เลือกคู่หูให้ตามน้องอิน หรือใช้ 3 ดาวแลกตัวที่ยังไม่มี</p>'+(p.pet<0?'':flex(p.wings[p.pet]?'<em>✦ '+names[p.pet]+' มีปีกทองแล้ว</em>':btn('wings',pic(80+p.pet)+'ติดปีกทองให้'+names[p.pet]+' • 5 ★','',p.stars<5)))+'<div class="pets">'+names.map((n,i)=>btn('pet'+i,pic((p.wings[i]?80:60)+i)+'<b>'+n+'</b><small>'+(p.pet===i?'ตามอยู่':p.owned[i]?'เลือกใช้ ×'+p.owned[i]:'แลก 3 ★')+'</small>',p.pet===i?'on':p.owned[i]?'':'locked',!p.owned[i]&&p.stars<3)).join('')+'</div><small>ชนะหนึ่งรอบได้รับคู่หูหนึ่งตัว ตัวซ้ำเปลี่ยนเป็นดาวเพิ่ม 1 ดวง ถ้าได้ซ้ำ 3 ครั้งติด ครั้งถัดไปจะได้ตัวใหม่หากยังเก็บไม่ครบ ไม่มีการซื้อด้วยเงินจริง</small>'+flex(btn('none','พักคู่หู')+btn('menu','ลานประลอง')))
}
function award(){
 let p=bag(),missing=names.map((_,i)=>i).filter(i=>!p.owned[i])
 let i=missing.length&&p.repeat>=3?missing[Math.floor(Math.random()*missing.length)]:Math.floor(Math.random()*12)
 let dup=p.owned[i]++>0
 if(dup){p.stars++;p.repeat=Math.min(3,p.repeat+1)}else p.repeat=0
 if(p.pet<0&&p.owned.reduce((a,b)=>a+b,0)===1)p.pet=i
 newDrop=i
 return '<div class="drop">'+pic(60+i)+'<div><em>'+names[i]+'</em><br>'+(dup?'เจอเพื่อนเก่า • +1 ★':'คู่หูใหม่!')+'　'+p.owned.filter(Boolean).length+'/12</div></div>'
}
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function shuffle(arr){let b=[...arr];for(let i=b.length-1;i>0;i--){let j=rand(i+1);[b[i],b[j]]=[b[j],b[i]]}return b}
function dailyJob(){return (Number(day)+dailyIndex*7)%15}
function ready(j,code){
 token++;x={j,code}
 pop('<div class="center">'+pic(ids[j])+'<h2>'+missions[j][1]+'</h2><em>'+(mode==='duel'?'ผู้เล่น '+turn+' • ส่งเครื่องให้ผู้เล่นคนนี้':mode==='daily'?'ภารกิจวันนี้ '+(dailyIndex+1)+'/3 • '+total+' แต้ม':'ฝึกทำสถิติ')+'</em><p>'+info[j]+'</p>'+box('เริ่มที่ 1,000 แต้ม • ผิด −80 • ขอใบ้ −50<br>โบนัสความเร็วสูงสุด 300 แต้ม ลดลงวินาทีละ 3 แต้ม เล่นต่อได้แม้โบนัสหมด'+(j===8?'<br>เกิน 8 ก้าว หักก้าวละ 10 แต้ม':''))+flex(btn('menu','กลับ')+go('begin','พร้อมแล้ว ▶'))+'</div>','ready')
}
function start(j,code){
 if(j!==2)Sound.fx('gate');token++;seed=code>>>0
 x={j,code,errors:0,hint:false,step:0,sel:[],msg:'',count:[0,0,0],size:1,started:performance.now(),route:[20],pair:-1,phase:0}
 const q=x
 if(j===0){q.stock=shuffle([...Array(4+rand(5)).fill(26),...Array(3+rand(4)).fill(27),25,25]);q.answer=[26,27].map(k=>q.stock.filter(v=>v===k).length)}
 if(j===1)q.deck=shuffle([['ส่งของป่าแทนเข้าเวร',2,29],['ค่าผ่านด่านขนสินค้า',0,35],['ภาษีจากการทำสวน',1,46],['ค่าปากเรือที่ท่า',0,22],['ส่งผ้าแทนแรงงาน',2,45],['ภาษีจากอาชีพทำนา',1,26]]).slice(0,5)
 if(j===2){q.seq=[3,5].map(n=>Array.from({length:n},()=>rand(3)));return melody()}
 if(j===3){q.left=shuffle([0,1,2,3]);q.right=shuffle([0,1,2,3])}
 if(j===4){q.weights=shuffle([1,2,3,5,7,9]);q.goal=q.weights[0]+q.weights[1];q.weights=shuffle(q.weights)}
 if(j===5){q.sent=9+rand(6);q.found=q.sent-1-rand(3);q.actions=shuffle(['ลงชื่อให้ครบก่อน','เปิดเผยความสัมพันธ์ ให้คนกลางตรวจและบันทึกตามจริง','ลบยอดที่ขาดออกจากใบส่ง'])}
 if(j===6){q.need=[2+rand(4),3+rand(4),2+rand(4)];q.stock=q.need.reduce((a,b)=>a+b)}
 if(j===7){q.budget=10+rand(4);q.options=shuffle([['ข้าววันนี้',q.budget-4,26,0],['ข้าวพรุ่งนี้',2,26,1],['ข้าววันนี้',q.budget-2,26,2],['เมล็ดพันธุ์ 3 ไร่',4,46,3],['เมล็ดพันธุ์ 1 ไร่',2,46,4]])}
 if(j===8){let path=[20],z=20;for(let d of shuffle([1,1,1,1,-5,-5,-5,-5]))path.push(z+=d);q.cargo=[path[2+rand(2)],path[5+rand(2)]];q.rocks=shuffle(Array.from({length:25},(_,i)=>i).filter(i=>!path.includes(i))).slice(0,6);q.path=path}
 if(j===9)q.order=shuffle([0,1,2,3])
 if(j===10){let over=shuffle([0,1,2,3]).slice(0,2);q.rows=['วัสดุ','ซ่อมอาคาร','เดินทาง','ครุภัณฑ์'].map((label,i)=>{let max=40+rand(8)*10,a=15+rand(18),b=max-a+(over.includes(i)?1+rand(8):-rand(7));return [label,max,a,b]});q.answer=over}
 if(j===11){q.ordered=30+rand(20);q.gap=2+rand(5);q.extra=rand(2)?q.gap:q.gap-1;q.options=shuffle(['ยืนยันว่าทุจริต','ส่งครบแล้ว','ยังขาด 1 ชิ้น ขอคำชี้แจงเพิ่ม','ตัดข้อสังเกตตามคำขอ'])}
 if(j===12){let n=rand(50)+10;q.rows=shuffle([['ใบแจ้งหนี้ '+n,'โอนยอดเต็ม 2 ครั้ง',true],['กล้าไม้','ตรวจรับ 4 มิ.ย. ส่ง 9 มิ.ย.',true],['ใบสั่งซื้อ 500 ต้น','รับ 5 ล็อต ล็อตละ 100',false],['งบ 12,000 บาท','เบิก 2 งวด งวดละ 6,000',false]]);q.answer=q.rows.map((v,i)=>v[2]?i:-1).filter(v=>v>=0)}
 if(j===13){q.rows=shuffle(['เลขบัตรประชาชน','ชื่อโครงการ','เบอร์ส่วนตัว','วงเงินรวม','เกณฑ์ AI ที่ใช้','ผลตรวจภาพรวม']);q.answer=q.rows.map((v,i)=>['เลขบัตรประชาชน','เบอร์ส่วนตัว'].includes(v)?i:-1).filter(v=>v>=0)}
 if(j===14){q.dead=shuffle(Array.from({length:20},(_,i)=>i)).slice(0,3+rand(5));q.answer=100-q.dead.length*5;q.rates=shuffle([q.answer,q.answer-5,q.answer+5])}
 render()
}
function melody(){
 let key=++token
 x.busy=true;x.sel=[];x.msg='ดูแสงแล้วจำลำดับ';render()
 let seq=x.seq[x.step]
 seq.forEach((v,i)=>setTimeout(()=>{if(key!==token||!D.open)return;let el=D.querySelector('[data-a="arc:v'+v+'"]');if(!el)return;el.classList.add('lit');Sound.fx('bell',[7,12,16][v]);D.querySelector('.feed').textContent='กระดิ่ง '+(v+1);setTimeout(()=>el.classList.remove('lit'),440)},620*i+420))
 setTimeout(()=>{if(key!==token||!D.open)return;x.busy=false;x.msg='ถึงตาคุณแล้ว';render()},seq.length*620+420)
}
const tips=[
'แตะของที่นับแล้วให้มีเครื่องหมาย ช่วยกันนับซ้ำ','ผ่านด่านคือจังกอบ อาชีพคืออากร ของแทนแรงงานคือส่วย','กดฟังอีกครั้งแล้วจำเป็นเลข 1–3','เวียงดูแลความสงบ วังดูแลคดี คลังดูแลต่างประเทศ นาดูแลเสบียง','เลือกตุ้มใหญ่ก่อน แล้วหาผลต่างจากเป้าหมาย','นับเป็นแถวและใช้ผู้ตรวจที่ไม่มีผลประโยชน์เกี่ยวข้อง','แตะปุ่ม − เพื่อคืนข้าว แล้วเลือกถุงขนาดใหม่','กันเงินไว้ 4 เหรียญสำหรับเพาะปลูกก่อน','เดินขึ้นหรือขวาเป็นหลัก ทุกแผนมีเส้นทาง 8 ก้าว','ออฟฟิศหลวง → งบประมาณ → กรมตรวจเงินแผ่นดิน → INTOSAI','ยอดเท่ากับวงเงินยังอยู่ในเกณฑ์','ให้รวมของที่ส่งเพิ่มกับยอดรับครั้งแรกก่อนเปรียบเทียบ','ตรวจจำนวนครั้งที่จ่าย และลำดับวันส่งกับวันตรวจรับ','เก็บข้อมูลที่ระบุตัวบุคคลไว้เป็นความลับ เปิดเผยวิธีวิเคราะห์','ต้นที่รอด 1 ต้น มีค่า 5% ของแปลง']
const depts=['เวียง','วัง','คลัง','นา'],letters=['ปราบโจร','ตัดสินคดี','ค้าต่างชาติ','เก็บเสบียง']
function render(){
 const {j,sel,step,count}=x
 let body='',question=info[j],action=go('check','ยืนยันผล'),status=''
 const v=(i,t,cl='',off=false)=>btn('v'+i,t,cl,off)
 const toggle=(i,t)=>v(i,(sel.includes(i)?'✓ ':'')+t,sel.includes(i)?'on':'')
 const stock=arr=>'<div class="stock">'+arr.map((id,i)=>v(i,pic(id)+(sel.includes(i)?'<b>✓</b>':''),sel.includes(i)?'marked':'')).join('')+'</div>'
 if(j===0){body=stock(x.stock)+pairs([26,27].map((id,i)=>'<div class="countBox">'+(i?'ไห':'ข้าว')+flex(btn('minus'+i,'−')+'<b>'+count[i]+'</b>'+btn('plus'+i,'+'))+'</div>').join(''));status='แตะของที่นับแล้วเพื่อทำเครื่องหมาย'}
 if(j===1){let [txt,ans,id]=x.deck[step];body=flex(pic(id)+'<b>'+txt+'</b>')+flex(['จังกอบ','อากร','ส่วย'].map((n,i)=>v(i,n)).join(''));status='รายการ '+(step+1)+' / 5';action=''}
 if(j===2){body=flex([31,20,32].map((id,i)=>v(i,pic(id)+'<b>'+(i+1)+'</b>','chord',x.busy)).join(''));status='รอบ '+(step+1)+'/2　'+x.seq[step].map((_,i)=>i<sel.length?sel[i]+1:'◇').join('　');action=btn('listen','ฟังอีกครั้ง','',x.busy)}
 if(j===3){body='<div class="twoLists">'+[x.left,x.right].map((list,k)=>'<div>'+list.map(i=>v(i+k*4,pic(k?35+i:48)+(k?depts[i]:letters[i]),sel.includes(i)?'on':!k&&x.pair===i?'focusCard':'',sel.includes(i))).join('')+'</div>').join('')+'</div>';status='จับคู่แล้ว '+sel.length+'/4';action=''}
 if(j===4){let sum=sel.reduce((n,i)=>n+x.weights[i],0)
 body='<div class="balance"><div style="transform:rotate('+clamp((sum-x.goal)*2,-10,10)+'deg)"><span>'+pic(33)+x.goal+'</span><span>'+pic(34)+sum+'</span></div>'+pic(21)+'</div>'+flex(x.weights.map((n,i)=>toggle(i,n+' ชั่ง')).join(''));status='เป้าหมาย '+x.goal+' ชั่ง • เลือกแล้ว '+sel.length+'/2'}
 if(j===5){if(!step){body=stock(Array(x.found).fill(45)).replaceAll('arc:v','arc:mark')+flex([0,1,2,3].map(i=>v(i,'ขาด '+i)).join(''));question='ใบส่งระบุ '+x.sent+' พับ นับผ้าจริงแล้วเลือกจำนวนพับที่ขาด'}else{body=flex(x.actions.map((a,i)=>v(i,a)).join(''));question='ผู้ส่งเป็นญาติและสินค้าขาด '+(x.sent-x.found)+' พับ จะทำอย่างไร?'}action=''}
 if(j===6){status='ข้าวคงเหลือ '+(x.stock-count.reduce((a,b)=>a+b))+' กระสอบ';body=flex([1,2,3].map(i=>btn('size'+i,pic(26)+'×'+i,x.size===i?'on':'')).join(''))+'<div class="villages">'+['ริมน้ำ','ทุ่งนา','ท้ายวัด'].map((n,i)=>'<div>'+v(i,pic(35+i)+n+'<b>'+count[i]+' / '+x.need[i]+'</b>','village')+btn('minus'+i,'− 1','tiny',!count[i])+'</div>').join('')+'</div>'}
 if(j===7){question='เลือก 2 รายการให้มีข้าววันนี้และเมล็ดพันธุ์อย่างน้อย 3 ไร่';status='ใช้ไป '+sel.reduce((a,i)=>a+x.options[i][1],0)+' / '+x.budget+' เหรียญ';body=pairs(x.options.map(([n,c,id],i)=>toggle(i,pic(id)+'<span>'+n+'<small>'+c+' เหรียญ</small></span>')).join(''))}
 if(j===8){let p=x.route.at(-1);status='หีบ '+x.cargo.filter(i=>x.route.includes(i)).length+'/2 • เดิน '+(x.route.length-1)+' ก้าว • เป้าหมาย 8 ก้าว';body='<div class="seaGrid">'+rep(25,i=>{let id=p===i?22:i===4?35:x.rocks.includes(i)?40:x.cargo.includes(i)&&!x.route.includes(i)?25:41;return v(i,pic(id),p===i?'ship':i===4?'port':x.route.includes(i)?'trail':'',x.rocks.includes(i)).replace('<button','<button aria-label="'+({22:'เรือ',35:'ท่าเรือ',40:'หิน',25:'หีบ',41:'ทะเล'}[id])+' ช่อง '+(i+1)+'"')})+'</div>';action=btn('undo','ถอย 1 ก้าว')+btn('resetSea','เริ่มเส้นทางใหม่')}
 if(j===9){status='หน้า '+(step+1)+'/4 • '+dates[step];body=pairs(x.order.map(i=>v(i,pic([35,48,23,24][i])+events[i],i<step?'on':'',i<step)).join(''));action=''}
 if(j===10){body=pairs(x.rows.map(([n,max,a,b],i)=>toggle(i,pic([48,36,22,25][i])+'<span>'+n+'<small>งบ '+max+' • เบิก '+a+' + '+b+'</small></span>')).join(''));status='หน่วยพันบาท • เลือก '+sel.length+'/2'}
 if(j===11){body='<div class="evidence">'+['สัญญา','รับครั้งแรก','รับเพิ่ม'].map((n,i)=>'<div>'+pic([48,25,26][i])+n+'<b>'+[x.ordered,x.ordered-x.gap,x.extra][i]+' ชิ้น</b></div>').join('')+'</div>'+pairs(x.options.map((n,i)=>v(i,n)).join(''));question='มีคนขอให้ลบข้อสังเกต ตรวจใบรับทั้งสองครั้งแล้วเลือกสิ่งที่หลักฐานยืนยันได้';action=''}
 if(j===12){status='เลือก '+sel.length+'/2 • สัญญาณผิดปกติยังไม่ใช่ข้อสรุป';body=pairs(x.rows.map(([n,z],i)=>toggle(i,pic([42,48,43,47][i])+'<span>'+n+'<small>'+z+'</small></span>')).join(''))}
 if(j===13){if(!step){body=pairs(x.rows.map((n,i)=>toggle(i,pic(sel.includes(i)?44:48)+n)).join(''));status='ปิดแล้ว '+sel.length+' รายการ • แตะซ้ำเพื่อเปิด'}else{question='AI แจ้งเตือนโครงการหนึ่ง ควรรายงานอย่างไร?';body=pairs(v(0,pic(42)+'เผยเกณฑ์และผลที่คนตรวจยืนยันแล้ว')+v(1,pic(44)+'ปิดเกณฑ์แล้วใช้ผล AI ทันที'));action=''}}
 if(j===14){body='<div class="forestGrid">'+rep(20,i=>v(i,pic(x.dead.includes(i)?30:29)+(sel.includes(i)?'<b>✓</b>':''),sel.includes(i)?'marked':'',!!step).replace('<button','<button aria-label="ต้นที่ '+(i+1)+(x.dead.includes(i)?' เหี่ยว':' เขียว')+'"'))+'</div>';status='ทำเครื่องหมาย '+sel.length+' / 20 ต้น';if(step){question='ตาย '+sel.length+' ต้นจาก 20 ต้น อัตรารอดเท่าไร?';action=x.rates.map((n,i)=>v(20+i,n+'%')).join('')}}
 const before=D.open&&D.querySelector('#panelGame')?D.scrollTop:0
 pop('<div id="panelGame"><div class="between"><small>'+(mode==='story'?'บท '+(s.era+1):mode==='duel'?'ผู้เล่น '+turn:mode==='daily'?'วันนี้ '+(dailyIndex+1)+'/3':'ฝึกซ้อม')+' • '+missions[j][1]+'</small><strong id="livePoints">★ '+scoreNow().points+'</strong>'+btn('quit','ออก','tiny')+'</div><canvas id="vista" width="400" height="74"></canvas><h3>'+question+'</h3>'+(status?'<div class="status">'+status+'</div>':'')+body+'<div class="feed" role="status">'+x.msg+'</div>'+flex(action+btn('hint',x.hint?'ดูคำใบ้':'คำใบ้ −50','tiny'))+'</div>','stageGame j'+j)
 D.scrollTop=before;vista()
}
function vista(){
 const el=$('#vista');if(!el)return
 let j=x.j,n=Math.floor(j/3),c=el.getContext('2d')
 if(!stages[n]){
 let tmp=document.createElement('canvas');Object.defineProperties(tmp,{clientWidth:{value:400},clientHeight:{value:220}})
 Atelier.render(tmp,n,0);stages[n]=tmp}
 c.imageSmoothingEnabled=false;c.drawImage(stages[n],0,40,400,74,0,0,400,74)
 c.fillStyle='#15153744';c.fillRect(0,0,400,74)
 for(let i=0;i<12;i++){c.fillStyle=i%2?'#603640':'#743c3d';c.fillRect(i*36,61,35,13);c.fillStyle='#f9be6e';c.fillRect(i*36,61,35,2)}
 Atelier.actor(c,0,47,70,1,0);Atelier.actor(c,j+2,350,70,1,0,0,-1)
 for(let i=-2;i<=2;i++){let id=i===0?ids[j]:[[26,27],[35,46],[31,32],[36,48],[33,34],[45,48],[26,35],[46,47],[25,41],[43,23],[47,48],[48,25],[48,43],[44,42],[29,30]][j][i<0?0:1]
 let sz=i===0?58:32;c.drawImage(Gems.tile(id),200+i*47-sz/2,65-sz,sz,sz)}
}
function fail(msg){x.errors++;x.msg=msg;Sound.fx('bad');let f=D.querySelector('.feed');if(f){f.textContent=msg;f.scrollIntoView({block:'nearest'})}}
function success(msg){x.msg=msg;if(x.j!==8&&x.j!==6&&!(x.j===3&&x.pair>=0))Sound.fx('good');else if(x.j===8&&msg)Sound.fx('coin');render()}
function scoreNow(){
 let elapsed=(performance.now()-x.started)/1000,extra=x.j===8?Math.max(0,x.route.length-9)*10:0
 let points=Math.max(0,1000-x.errors*80-(x.hint?50:0)-extra+Math.max(0,300-Math.floor(elapsed*3)))
 return {elapsed,points,extra}
}
setInterval(()=>{let badge=D.querySelector('#livePoints');if(D.open&&badge)badge.textContent='★ '+scoreNow().points},250)
function win(){
 token++
 let j=x.j,{elapsed,points,extra}=scoreNow()
 let text=missions[j][3]
 if(j===14)text='รอด '+(20-x.dead.length)+' จาก 20 ต้น คิดเป็น '+x.answer+'% • '+text
 if(j===11)text=(x.gap===x.extra?'นับรวมแล้วตรงตามสัญญา':'ยังขาด 1 ชิ้น ต้องขอคำชี้แจง')+' • '+text
 if(j===8)text='เดิน '+(x.route.length-1)+' ก้าว • '+text
 let score='<h2>'+points.toLocaleString('en-US')+' แต้ม</h2><small>'+elapsed.toFixed(1)+' วินาที • ผิด '+x.errors+' ครั้ง'+(x.hint?' • ใช้คำใบ้':'')+(extra?' • อ้อม −'+extra:'')+'</small>'
 if(mode==='duel'&&turn===1){first=points;turn=2;chime();return pop('<div class="center">'+pic(23)+'<h2>ผู้เล่น 1 จบรอบแล้ว</h2><p>ส่งเครื่องให้ผู้เล่น 2 แล้วเริ่มโจทย์เดียวกัน</p>'+go('handoff','ผู้เล่น 2 พร้อมแล้ว')+'</div>','ready')}
 if(mode==='story'&&!complete(j)){
 s.done.push(j);gain[s.era].forEach((v,i)=>s.skill[i]+=Math.floor(v/3)+(j%3<v%3?1:0))}
 const p=bag()
 p.runs++;let record=points>p.best[j];p.best[j]=Math.max(p.best[j],points)
 if(mode==='duel'){p.best[j]=Math.max(first,p.best[j]);score='<h2>'+(first===points?'เสมอกัน':first>points?'ผู้เล่น 1 ชนะ':'ผู้เล่น 2 ชนะ')+'</h2>'+box('ผู้เล่น 1　'+first+'　•　ผู้เล่น 2　'+points)}
 if(mode==='daily'){total+=points;dailyIndex++;if(dailyIndex===3){p.score=p.daily===day?Math.max(p.score,total):total;p.daily=day}score+='<h3>รวม '+total+' แต้ม • '+dailyIndex+'/3 ด่าน</h3>'}
 let loot=award();writeAuto()
 let bottom=mode==='story'?hud()+flex(gold('return','กลับสู่เมือง')+btn('equip','พาคู่หูไปด้วย')):mode==='daily'&&dailyIndex<3?go('dailyNext','ด่านถัดไป ▶'):flex(go('retry','เล่นอีกครั้ง')+btn('pets','บ้านคู่หู')+btn('menu','ลานประลอง'))
 pop('<div class="center"><em>'+missions[j][1]+(mode==='story'?' • +100 XP':record&&mode==='solo'?' • สถิติใหม่!':'')+'</em>'+score+'<p>'+text+'</p>'+loot+bottom+'</div>','outcome');chime()
}
function play(i){
 let q=x,{j,sel,step}=q
 if(j===0){if(sel.includes(i))sel.splice(sel.indexOf(i),1);else sel.push(i);return render()}
 if(j===1){if(i!==q.deck[step][1])return fail(['จังกอบเก็บที่ด่าน','อากรเกิดจากอาชีพ','ส่วยส่งแทนแรงงาน'][i]+' ลองเลือกใหม่');if(++q.step===q.deck.length)return win();return success('ถูกต้อง • '+q.deck[step][0]+' คือ'+['จังกอบ','อากร','ส่วย'][i])}
 if(j===2){if(q.busy)return;Sound.fx('bell',[7,12,16][i]);if(i!==q.seq[step][sel.length]){Sound.fx('bad');q.sel=[];q.errors++;q.msg='เริ่มลำดับนี้ใหม่ หรือแตะฟังอีกครั้ง';return render()}sel.push(i);if(sel.length===q.seq[step].length){if(++q.step===2)return win();return melody()}return render()}
 if(j===3){if(i<4){q.pair=i;return success('เลือกกรมสำหรับ “'+letters[i]+'”')}if(q.pair<0){q.msg='เลือกสารทางซ้ายก่อน';return render()}if(q.pair!==i-4)return fail(depts[i-4]+' ดูแลเรื่อง'+letters[i-4]+' ลองอีกครั้ง');sel.push(q.pair);q.pair=-1;if(sel.length===4)return win();return success('ส่งถึงกรม'+depts[i-4]+' แล้ว')}
 if([4,7,10,12,13,14].includes(j)){
 if(j===14&&step)return q.rates[i-20]===q.answer?win():fail('นำจำนวนต้นที่รอดคูณ 5 เพื่อคิดเป็นเปอร์เซ็นต์')
 if(j===13&&step)return i===0?win():fail('ผู้ตรวจต้องอธิบายที่มาของผลวิเคราะห์ได้')
 if(sel.includes(i))sel.splice(sel.indexOf(i),1);else if(![13,14].includes(j)&&sel.length>=2){q.msg='แตะตัวเลือกเดิมเพื่อเปลี่ยน';return render()}else sel.push(i)
 q.msg='';return render()}
 if(j===5){if(!step){if(i!==q.sent-q.found)return fail('นำจำนวนในใบส่งลบจำนวนผ้าที่พบจริง');q.step=1;return success('จำนวนตรงแล้ว • ต่อไปตรวจความเป็นกลาง')}return q.actions[i].startsWith('เปิดเผย')?win():fail('ญาติมีส่วนได้เสีย ให้คนกลางตรวจรับตามจริง')}
 if(j===6){if(q.count.reduce((a,b)=>a+b)+q.size>q.stock){q.msg='ข้าวไม่พอ เลือกถุงเล็กลงหรือคืนข้าวด้วยปุ่ม −';return render()}q.count[i]+=q.size;return success('ส่งข้าว '+q.size+' กระสอบแล้ว')}
 if(j===8){let p=q.route.at(-1);if(Math.abs(i%5-p%5)+Math.abs(Math.floor(i/5)-Math.floor(p/5))!==1){q.msg='เลือกช่องติดกับเรือเท่านั้น';return render()}if(i===4&&!q.cargo.every(v=>q.route.includes(v))){q.msg='ต้องเก็บหีบให้ครบก่อนเข้าท่า';return render()}q.route.push(i);if(i===4)return win();return success(q.cargo.includes(i)?'พบหีบบัญชีแล้ว!':'')}
 if(j===9){if(i!==step)return fail('เหตุการณ์นี้อยู่ใน '+dates[i]+' ลองหาเหตุการณ์ของ '+dates[step]);if(++q.step===4)return win();return success(dates[i]+' • '+events[i])}
 if(j===11){let a=q.options[i];return a===(q.gap===q.extra?'ส่งครบแล้ว':'ยังขาด 1 ชิ้น ขอคำชี้แจงเพิ่ม')?win():fail('รวมยอดรับทั้งสองครั้งแล้วเทียบสัญญา หลีกเลี่ยงการสรุปเจตนา')}
}
function check(){
 let {j,sel,count}=x
 if(j===0)return count.slice(0,2).every((v,i)=>v===x.answer[i])?win():fail(count[0]!==x.answer[0]?'ลองนับกระสอบข้าวอีกครั้ง':'จำนวนไหยังไม่ตรง')
 if(j===4){let sum=sel.reduce((a,i)=>a+x.weights[i],0);return sel.length===2&&sum===x.goal?win():fail(sel.length!==2?'ต้องใช้สองก้อน':sum<x.goal?'ฝั่งตุ้มยังเบาไป':'ฝั่งตุ้มหนักเกินไป')}
 if(j===6)return x.need.every((v,i)=>v===count[i])?win():fail('ตรวจจำนวนที่ส่งทางซ้ายเทียบยอดที่ขอทางขวา')
 if(j===7)return [0,3].every(k=>sel.some(i=>x.options[i][3]===k))?win():fail('ข้าวต้องมาวันนี้ มีพันธุ์พอ 3 ไร่ และไม่เกินงบ')
 if(j===10||j===12||j===13||j===14){
 let ans=j===14?x.dead:x.answer
 if(sel.length!==ans.length||!ans.every(i=>sel.includes(i)))return fail(tips[j])
 if(j===13||j===14){x.step=1;return success(j===13?'ปิดข้อมูลส่วนตัวครบแล้ว':'ตรวจนับครบแล้ว')}
 return win()}
}
function story(j){mode='story';start(j,Math.floor(Math.random()*4294967296))}
function handle(a){
 if(!a.startsWith('arc:'))return false
 a=a.slice(4);Sound.game(x?.j,a)
 if(a==='open'||a==='menu'||a==='duel'||a==='solo'){mode=a==='duel'?'duel':'solo';lobby()}
 else if(a==='pets')pets()
 else if(a==='wings'){let p=bag();if(p.pet>=0&&!p.wings[p.pet]&&p.stars>=5){p.stars-=5;p.wings[p.pet]=true;writeAuto();chime()}pets()}
 else if(a==='none'){bag().pet=-1;writeAuto();pets()}
 else if(a.startsWith('pet')){let i=+a.slice(3),p=bag();if(!p.owned[i]&&p.stars>=3){p.stars-=3;p.owned[i]=1;chime()}if(p.owned[i])p.pet=i;writeAuto();pets()}
 else if(a==='equip'){bag().pet=newDrop;writeAuto();revert()}
 else if(a==='daily'||a==='retry'&&mode==='daily'){mode='daily';day=nowDay();dailyIndex=0;total=0;ready(dailyJob(),+day)}
 else if(a==='dailyNext')ready(dailyJob(),+day+dailyIndex*103)
 else if(a.startsWith('pick')||a==='retry'){turn=1;ready(a==='retry'?x.j:+a.slice(4),Math.floor(Math.random()*4294967296))}
 else if(a==='begin'||a==='handoff')start(x.j,x.code)
 else if(a==='quit'){token++;if(mode==='story')revert();else{mode='solo';lobby()}}
 else if(a==='hint'){x.hint=true;x.msg=tips[x.j];render()}
 else if(a==='listen')melody()
 else if(a[0]==='v')play(+a.slice(1))
 else if(a==='check')check()
 else if(a==='undo'||a==='resetSea'){if(a==='resetSea')x.route=[20];else if(x.route.length>1)x.route.pop();x.msg='';render()}
 else if(a.startsWith('mark')){let i=+a.slice(4);if(x.sel.includes(i))x.sel.splice(x.sel.indexOf(i),1);else x.sel.push(i);render()}
 else if(a.startsWith('size')){x.size=+a.at(-1);x.msg='';render()}
 else if(a.startsWith('minus')||a.startsWith('plus')){let i=+a.at(-1);x.count[i]=clamp(x.count[i]+(a.startsWith('plus')?1:-1),0,20);x.msg='';render()}
 return true
}
return {award,handle,normalize,story,stop(){token++;mode='solo'},pet(){let p=bag();return p.pet+(p.wings[p.pet]?20:0)},busy(){return x?.busy&&D.open&&!!D.querySelector('.chord')}}
})()
