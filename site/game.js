const $=s=>document.querySelector(s),rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),svg=(s,v='0 0 24 24')=>'<svg aria-hidden="true" viewBox="'+v+'">'+s+'</svg>',path=(d,c='none',a='')=>'<path d="'+d+'" fill="'+c+'" '+a+'/>',g=(t,s)=>'<g transform="'+t+'">'+s+'</g>',circle=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const icons={book:'M12 6Q6 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q18 2 12 6V21',off:'M3 9H7L12 5V19L7 15H3ZM16 10L21 15M21 10L16 15',on:'M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18',arrow:'M4 12H20M13 5L20 12L13 19',lock:'M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17',play:'M6 4L20 12L6 20Z'}
const icon=k=>svg(path(icons[k],k=='play'?'currentColor':'none','stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"'))
const eras=['กรุงสุโขทัย','กรุงศรีอยุธยา','กรุงธนบุรี','กรุงรัตนโกสินทร์','ประเทศไทยยุค AI'],titles=['เมล็ดพันธุ์ธรรมาภิบาล','กรมพระคลังหลวง','การฟื้นฟูคลังแผ่นดิน','จากออฟฟิศหลวง สู่ สตง.','ผู้พิทักษ์อนาคต'],items=['กระดิ่งแห่งความโปร่งใส','ตาชั่งสมดุล','เรือสำเภาหลวง','ตราองค์กรอิสระ','โล่ผู้พิทักษ์อนาคต'],powers=['ความซื่อสัตย์','ความคุ้มค่า','วิสัยทัศน์'],gain=[[35,15,10],[30,20,10],[10,40,10],[15,10,35],[10,15,35]]
const facts=[
'จังกอบ คือ ภาษีผ่านด่าน • อากร คือ ภาษีจากการประกอบอาชีพ • ส่วย คือ สิ่งของที่ส่งแทนแรงงาน การบันทึกบนใบลานและการรับเรื่องร้องทุกข์ผ่านกระดิ่งช่วยให้ตรวจสอบได้',
'เวียงดูแลความสงบ วังดูแลพระราชสำนักและคดี คลังดูแลการเงินและการค้าต่างชาติ นาดูแลเสบียงและเกษตร สมุดข่อยช่วยเก็บหลักฐาน ส่วนคำสาบาลย้ำความซื่อสัตย์',
'ซื้อข้าวแจกเพื่อบรรเทาความเดือดร้อน แล้วส่งเสริมการทำนาและค้าสำเภาหลวงกับจีน รายได้มีจังกอบ อากร ส่วย และฤชา การประหยัดต้องคำนึงถึงผลที่ประชาชนได้รับ',
'พ.ศ. 2418 ตั้งออฟฟิศหลวง → พ.ศ. 2439 งบประมาณแผ่นดินครั้งแรก → 18 ก.ย. 2458 ตั้งกรมตรวจเงินแผ่นดิน (วันสถาปนา สตง.) → พ.ศ. 2499 ไทยเป็นสมาชิก INTOSAI ปัจจุบัน สตง. เป็นองค์กรอิสระตามรัฐธรรมนูญ',
'AI และ Big Data ช่วยชี้เป้า ผู้ตรวจต้องรักษาความลับ ตรวจหลักฐาน และใช้ดุลยพินิจอย่างซื่อสัตย์ สตง. ไทย เป็นประธาน INTOSAI WGEA พ.ศ. 2568–2574 ด้านการตรวจสอบสิ่งแวดล้อม']
const events=['ตั้งออฟฟิศหลวง','งบประมาณแผ่นดินครั้งแรก','ตั้งกรมตรวจเงินแผ่นดิน','ไทยเข้าเป็นสมาชิก INTOSAI'],dates=['พ.ศ. 2418','พ.ศ. 2439','18 ก.ย. 2458','พ.ศ. 2499'],cards=['ค่าวัสดุ 12,000 บาท ตรงกับสัญญาและใบส่งของ','ใบแจ้งหนี้เลขที่ 018 ฉบับเดียวกัน มียอดโอนเต็มจำนวน 2 ครั้ง','ลงนามตรวจรับกล้าไม้ 4 มิ.ย. แต่บันทึกส่งมอบวันที่ 9 มิ.ย.','สั่งกล้าไม้ 500 ต้น รับ 5 ล็อต ล็อตละ 100 ต้น']
const matrix=[
['ผู้ปกครองและเจ้าหน้าที่','อาลักษณ์จดนับ เจ้าเมืองกำกับ','บันทึกบนใบลาน รับฟังเสียงราษฎรผ่านกระดิ่ง'],
['กรมคลัง พระคลังสินค้า และกรมนา','ขุนนางและอาลักษณ์','สมุดข่อย การคานอำนาจ และคำสาบาล'],
['พระมหากษัตริย์และกรมพระคลังหลวง','เจ้าหน้าที่ด่านท่าและคลังหลวง','ชั่งตวง ตรวจรับ และจัดลำดับการใช้ทรัพยากร'],
['กระทรวงการคลังและหน่วยงานรัฐ','ออฟฟิศหลวง → กรมตรวจเงินแผ่นดิน → สตง.','ความเป็นอิสระตามรัฐธรรมนูญและมาตรฐานสากล'],
['ภาครัฐในระบบดิจิทัล','ผู้ตรวจสอบใช้ AI และ Big Data ช่วยวิเคราะห์','อธิบายที่มาของผลวิเคราะห์ คุ้มครองข้อมูล และติดตามสิ่งแวดล้อม']]
const lore=['ศิลาจารึกหลักที่ 1 ราว พ.ศ. 1835 บอกเล่าการค้าขายเสรี ต่อมาได้รับการขึ้นทะเบียนมรดกความทรงจำของโลกเมื่อ 16 ตุลาคม พ.ศ. 2546','กรมคลังหรือกรมโกษาธิบดีดูแลทั้งราชทรัพย์และการติดต่อกับต่างประเทศ กรมท่าดูแลการค้าต่างชาติ ส่วนพระคลังสินค้าควบคุมสินค้าสำคัญของหลวง','จังกอบที่ด่านเรือเรียกได้ว่าค่าปากเรือ ส่วนฤชาคือค่าธรรมเนียมบริการของรัฐ เช่น การออกโฉนดที่ดิน','พ.ศ. 2433 มีกรมตรวจในกระทรวงพระคลังมหาสมบัติ ต่อมาไทยร่วมก่อตั้ง ASOSAI ใน พ.ศ. 2522 งานตรวจสอบขยายไปถึงประสิทธิภาพของการใช้เงิน','ความร่วมมือพัฒนาต้นแบบ AI เพื่อการตรวจสอบของ สตง. มีทั้ง สพร. และเนคเทค–สวทช. ผู้ตรวจยังต้องอธิบายเกณฑ์ที่ใช้วิเคราะห์ได้']
const intro=[
['คุณตาคะ! สมุดตรวจกาลเวลาส่องแสง แต่ตัวหนังสือหายไปหมดเลย เหลือแค่รูปกระดิ่งกับรอยเท้า…','เราต้องตามรอยคนดูแลทรัพย์สินแผ่นดิน ตาคำนึงจะไปด้วยนะอิน เริ่มที่ตลาดสุโขทัยเมื่อกว่า 700 ปีก่อนกันเถอะ'],
['กระดิ่งส่งเสียงดังไปถึงท่าเรืออยุธยาเลยค่ะ! มีทั้งผ้าไหม เครื่องเทศ แล้วใครดูแลของมากมายขนาดนี้คะ','จตุสดมภ์แยกหน้าที่ เวียง วัง คลัง นา เพื่อถ่วงดุลกัน ลองไปดูว่าสินค้าในเรือจะเข้าบัญชีสมุดข่อยอย่างไร'],
['หลังสงคราม ยุ้งข้าวแทบว่างเลยค่ะ ถ้าใช้เงินซื้อข้าวไปหมด แล้วฤดูหน้าเราจะกินอะไรคะ','สมเด็จพระเจ้าตากสินมหาราชทรงซื้อข้าวจากสำเภาต่างชาติมาแจก ก่อนส่งเสริมให้คนกลับมาทำนา เราต้องช่วยให้ทันทั้งสองช่วง'],
['สมุดข่อยกลายเป็นปฏิทินค่ะ! หน้าหนึ่งเขียนว่าออฟฟิศหลวง อีกหน้ามีวันที่ 18 กันยายน','รัชกาลที่ 5 ทรงตั้งออฟฟิศหลวงเพื่อตรวจบัญชีและสิ่งของ ต่อมารัชกาลที่ 6 ทรงตั้งกรมตรวจเงินแผ่นดิน เรามาเรียงเรื่องราวกัน'],
['ถึงเมืองอนาคตแล้ว! AI แจ้งเตือนโครงการปลูกป่า หนูควรเขียนรายงานว่ามีคนทำผิดเลยไหมคะ','อย่าเพิ่งด่วนสรุปนะอิน ให้ AI ช่วยค้น Big Data แล้วเราค่อยตรวจหลักฐานและดูว่าต้นไม้รอดจริงกี่ต้น']]
const missions=[
['อาลักษณ์','ใบลานเปื้อนฝน','ตัวเลขบนใบลานเลือนหมดแล้ว ช่วยนับกระสอบข้าวกับไหดินเผาที่อยู่ในลานให้ข้าที','ยอดที่ตรวจนับได้จริงทำให้เรากลับมาตรวจสอบรายการบนใบลานได้'],
['พ่อค้า','ด่านที่หายไป','ศิลาจารึกหลักที่ 1 บันทึกว่า “เจ้าเมืองบ่เอาจังกอบในไพร่สู่ทาง” การยกเว้นค่าผ่านด่านช่วยให้ค้าขายเสรี ลองแยกประเภทในตำราดูสิ','ส่วยส่งแทนแรงงาน อากรมาจากอาชีพ จังกอบเก็บเมื่อผ่านด่าน'],
['ชาวเมือง','เสียงที่ต้องได้ยิน','ถ้าถูกเอาเปรียบ เราสั่นกระดิ่งหน้าประตูเมืองร้องทุกข์ได้ ช่วยส่งทำนองเรียกผู้ดูแลในเกมนี้ที','กระดิ่งเปิดทางให้เจ้าเมืองรับฟังปัญหาโดยตรง ทำนองนี้แต่งขึ้นสำหรับเกม'],
['ขุนนาง','สารด่วนสี่กรม','เรือเพิ่งเทียบท่า มีสารมาพร้อมกันสี่ฉบับ ช่วยส่งให้ถูกกรม อย่าให้คนเดียวคุมงานทั้งหมด','เวียงรักษาความสงบ วังดูแลราชสำนักและคดี คลังดูแลการเงินและการค้าต่างชาติ นาดูแลเกษตรและเสบียง'],
['นายท่า','ตาชั่งพระคลัง','กรมท่าดูแลการค้าต่างประเทศ พระคลังสินค้าคุมสินค้าหลวง ข้าจะลงสมุดข่อยเมื่อชั่งของครบ','การชั่งจริงก่อนลงบัญชีช่วยให้ผู้ตรวจคนต่อไปทวนยอดได้'],
['เสมียน','คำสาบาล','ข้ากล่าวคำสาบาลว่าจะซื่อสัตย์ไร้อคติ แต่วันนี้ญาติขอให้ช่วยรับรองผ้าไหมที่ยังมาไม่ถึง…','การเปิดเผยความสัมพันธ์และให้คนกลางตรวจรับ ช่วยรักษาความเชื่อมั่นของส่วนรวม'],
['แม่ครัว','ข้าวทุกเมล็ด','หมู่บ้านทั้งสามขาดข้าวไม่เท่ากัน เรามีข้าวพอดีกับยอดคนที่ลงชื่อไว้ ช่วยจัดส่งให้ครบที','การแจกตามความจำเป็นและตรวจยอดช่วยให้เสบียงถึงคนที่ต้องการ'],
['ชาวนา','สองฤดู หนึ่งคลัง','อย่าดูแค่ราคาเลย ข้าวต้องมาทันวันนี้ แล้วต้องเหลืองบฟื้นนาอีกด้วย','ความประหยัดและความคุ้มค่า (Economy & Efficiency) ต้องดูต้นทุน เวลา และกำลังผลิตในอนาคตด้วย'],
['กัปตัน','สำเภาคืนคลัง','สำเภาหลวงกำลังไปค้าขายกับจีน ช่วยพาเรือผ่านสันดอน แวะเก็บบัญชีสินค้าสองหีบก่อนเข้าท่า','การค้าฟื้นรายได้ ควบคู่กับจังกอบ อากร ส่วย และฤชา ซึ่งเป็นค่าธรรมเนียมบริการของรัฐ'],
['นักจดหมายเหตุ','เวลาที่สลับกัน','ลมพัดเอกสารกระจาย! จำปีสำคัญไว้ให้ดี 2418 ออฟฟิศหลวง • 2439 งบประมาณครั้งแรก • 2458 กรมตรวจเงินแผ่นดิน • 2499 INTOSAI','18 กันยายน พ.ศ. 2458 คือวันสถาปนา สตง. และ พ.ศ. 2499 ไทยเข้าเป็นสมาชิก INTOSAI'],
['เจ้าหน้าที่','งบลับในสมุด','พ.ศ. 2439 เริ่มจัดทำงบประมาณแผ่นดินครั้งแรก ช่วยตรวจยอดเบิกเทียบวงเงินก่อนปิดสมุด','ยอดเกินวงเงินเป็นเหตุให้ตรวจสอบเอกสารการอนุมัติและการเปลี่ยนแปลงงบเพิ่มเติม'],
['ผู้ตรวจ','รายงานฉบับสุดท้าย','มีผู้ขอให้ตัดข้อสังเกตออกก่อนเสนอรายงาน เพราะเกรงว่าจะกระทบชื่อเสียง เราจะรักษาความเป็นอิสระอย่างไร','ปัจจุบัน สตง. เป็นองค์กรอิสระตามรัฐธรรมนูญ ต้องเปิดรับคำชี้แจงและประเมินตามหลักฐาน'],
['นักวิเคราะห์','AI Audit Scanner','AI พบรูปแบบน่าสงสัย แต่บางรายการอาจตรงกันพอดี ช่วยดูข้อมูลโครงการปลูกป่าให้ละเอียด','ตรวจหลักฐานโอนซ้ำและวันส่งมอบกับเอกสารต้นฉบับ เปิดโอกาสให้ชี้แจงก่อนลงความเห็น'],
['วิศวกร','กำแพงข้อมูล','ก่อนแชร์ผลตรวจ ทีมต้องรู้ว่าอัลกอริทึมใช้เกณฑ์อะไร และใครบ้างที่ควรเข้าถึงข้อมูล','ความมั่นคงไซเบอร์และความโปร่งใสของวิธีวิเคราะห์ต้องไปด้วยกัน'],
['นักนิเวศ','ป่าของวันพรุ่งนี้','สตง. ไทย เป็นประธาน INTOSAI WGEA พ.ศ. 2568–2574 ด้านการตรวจสอบสิ่งแวดล้อม ลองเทียบแปลงปลูกกับภาพสำรวจสิ','การนับจำนวนที่ปลูกเป็นเพียงจุดเริ่ม ต้องตรวจอัตรารอดและติดตามผลที่เกิดกับสิ่งแวดล้อม']]
const base=()=>({era:0,done:[],loot:[],seen:[],skill:[0,0,0],end:false})
let saveKey='saoPixel700_v1',s=base(),has=false,voice=false,ac,fontsize=prefs.font,inWorld=false,job=-1,u={},queue=[],target=null,hero=[.45,.84],old=[.31,.86],facing=1,action=null,step=0,last=0,worldTime=0,spots=[],np=[],active=-1
try{let z=validState(JSON.parse(localStorage.getItem(saveKey)));if(z){s=z;hero=s.xy.slice();has=true}}catch{}
function save(){writeAuto()}
const D=$('#modal'),R=$('#root'),button=(a,t,c='',off=false)=>'<button data-a="'+a+'" class="'+c+'" '+(off?'disabled':'')+'>'+t+'</button>',gold=(a,t)=>button(a,t,'gold'),close=()=>button('close','ปิด ×','square x'),box=t=>'<div class="box">'+t+'</div>',grid=t=>'<div class="grid">'+t+'</div>',row=t=>'<div class="row mid wrap">'+t+'</div>',art=(i,c='art')=>'<canvas class="'+c+'" width="24" height="28" data-sprite="'+i+'"></canvas>'
function note(n,d=.19,vol=.045,type='triangle',delay=0){if(!voice||!ac)return;let o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+delay;o.type=type;o.frequency.value=220*2**(n/12);o.connect(a).connect(ac.destination);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol*[.34,1,1.7][prefs.volume],t+.014);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.start(t);o.stop(t+d)}
function chime(){requestAnimationFrame(burst);[7,12,16,19,24].forEach((n,i)=>note(n,.48,.068,'triangle',i*.095))}
setInterval(()=>{if(!voice||!prefs.music||document.hidden||Festival.busy()||D.querySelector('video'))return;let k=step++%16,r=[0,5,7,2,0][s.era];note(r+[12,16,19,21,24,19,16,14,12,9,7,9,14,16,9,7][k],.55,.028);if(k%4==0)note(r+[-12,-7,-9,-5][k/4],1.2,.044)},340)
function paint(){
 document.querySelectorAll('[data-sprite]').forEach(el=>{
 let id=+el.dataset.sprite
 if(id<20){el.width=60;el.height=68;return}
 Gems.apply(el,id)
 });animateFaces(performance.now())
}
function animateFaces(t){
 for(let el of document.querySelectorAll('[data-sprite]')){
 let id=+el.dataset.sprite;if(id>=20)continue
 let ctx=el.getContext('2d');ctx.clearRect(0,0,60,68)
 let o=el.closest('.npc')?actors[id-2-s.era*3]:null;Atelier.actor(ctx,id,30,63,1,prefs.quiet?0:t,o?.walking?1:0,o?.dir||1,!!el.closest('.story'))
 }}
const complete=i=>s.done.includes(i),count=i=>[0,1,2].filter(k=>complete(i*3+k)).length,level=()=>1+Math.floor(s.done.length/3),xp=()=>s.done.length*100+s.loot.length*30
function hud(){return '<div class="meter">'+powers.map((n,i)=>'<div style="--bar:'+['#ff9f96','#ffdc71','#65e5ee'][i]+'">'+n+' '+s.skill[i]+'<div class="track"><div style="width:'+s.skill[i]+'%"></div></div></div>').join('')+'</div>'}
function popup(html,cls=''){release();D.className=cls;D.innerHTML=html;if(!D.open)D.showModal();D.scrollTop=0;paint()}
function settings(){return '<div class="row">'+button('font','ก<span class="tiny">'+['−','•','+'][fontsize]+'</span>','square')+button('sound',icon(voice?'on':'off'),'square')+'</div>'}
function home(){
 const journey=has&&(s.seen.length||s.done.length||s.loot.length)
 D.close();inWorld=false;release()
 let gear=svg(path('M9 2H15L16 5L19 4L22 9L20 12L22 15L19 20L16 19L15 22H9L8 19L5 20L2 15L4 12L2 9L5 4L8 5ZM16 12A4 4 0 1 0 8 12A4 4 0 0 0 16 12','currentColor','fill-rule="evenodd"'))
 let folder=svg(path('M2 5H9L11 7H22V19H2ZM2 10H22','none','stroke="currentColor" stroke-width="2"'))
 R.innerHTML='<canvas id="poster" aria-hidden="true"></canvas><div id="settings">'+button('sound',icon(voice?'on':'off'),'square')+'</div><section id="menu"><div id="titleStack"><h1 aria-label="จิตวิญญาณคนตรวจเงินแผ่นดิน ประตูแห่งกาลเวลา 700 ปี"><canvas id="titleArt" width="360" height="174"></canvas></h1><div id="mainActions">'+gold(journey?'new':'start',icon('play')+'เริ่มต้น')+button('options',gear+'ตั้งค่า')+button('saves',folder+'โหลดเกม')+button('arc:open','✦ ลานประลอง • เล่นซ้ำ / ดวลกัน','festivalOpen')+'</div><div class="links">'+(journey?button('start','▶ เล่นต่อ • '+eras[s.era]):button('help',icon('book')+'วิธีเล่น'))+button('credits','ที่มาของเรื่อง')+'</div></div></section><div id="sign">'+(journey?'เลเวล '+level()+'　•　'+xp()+' XP　•　'+s.done.length+'/15 ภารกิจ':'5 ยุคสมัย　✦　15 ภารกิจ　✦　5 สมบัติกาลเวลา')+'</div>'
 labels();land();drawTitle()
}
function labels(){for(let [a,t] of [['font','ขนาดตัวอักษร '+['เล็ก','กลาง','ใหญ่'][fontsize]],['sound',voice?'ปิดเสียง':'เปิดเสียง'],['book','สมุดตรวจกาลเวลา']]){let b=$('[data-a="'+a+'"]');if(b){b.title=t;b.setAttribute('aria-label',t)}}}
const pos=[[.2,.7],[.51,.645],[.8,.72],[.65,.93]]
function land(){Atelier.render($(inWorld?'#land':'#poster'),inWorld?s.era:-1,performance.now())}
function world(){
release();
old=[hero[0]-(hero[0]>.68?-1:1)*.13,hero[1]+.02];
D.close();inWorld=true;target=null;let n=s.era,full=count(n)==3
R.innerHTML='<section id="world"><header><div class="row">'+art(0,'face hide')+'<div><div class="location">'+eras[n]+'</div><small>บทที่ '+(n+1)+' • '+count(n)+'/3 ภารกิจ</small></div></div>'+hud()+'<div class="row">'+button('book',icon('book')+'<span class="hide">สมุดตรวจ</span>','square')+settings()+button('pause','☰','square')+'</div></header><div class="map"><canvas id="land"></canvas><canvas id="walk"></canvas>'+rep(4,i=>{let j=n*3+i,treasure=i==3,finished=treasure?s.loot.includes(n):complete(j);if(treasure&&finished)return '';return '<button data-a="go'+i+'" class="npc '+(finished?'done':'')+'" style="left:'+100*pos[i][0]+'%;top:'+100*pos[i][1]+'%">'+(treasure?'':'<span>'+missions[j][0]+'</span>')+'<i>'+(finished?'✓':treasure?'✦':'!')+'</i>'+art(treasure?25:2+j,'unit')+'</button>'})+'<div id="hint">'+(s.end?'แตะหีบเพื่อเก็บบันทึก หรือคุยกับคนในเมืองอีกครั้ง':full?'ประตูเวลาเปิดแล้ว • รับสมบัติเพื่อไปต่อ':'แตะคนที่มีเครื่องหมาย ! เพื่อรับภารกิจ')+'</div></div><footer><div class="row">'+art(1,'face')+'<div><em>น้องอิน • Lv. '+level()+'</em><br><small>'+xp()+' XP　◆ '+s.loot.length+'/5 หีบ</small></div></div>'+'<button id="quickSave" aria-label="บันทึกและโหลดเกม" data-a="saves">'+svg(path('M3 3H17L21 7V21H3ZM7 3V10H16V3M7 21V14H17V21','none','stroke="currentColor" stroke-width="2"'))+'<span>เซฟเกม</span></button>'+button(s.end?'finish':full?'gate':'quests',s.end?'กลับฉากจบ':full?'เปิดประตูเวลา ✦':'เลือกภารกิจ ▶','gold')+'</footer></section>'
paint();labels();land()
$('.map').onclick=e=>{if(e.target.closest('button'))return;let rect=$('.map').getBoundingClientRect();move((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height,null)}
if(!s.seen.includes(n)){s.seen.push(n);save();talk([...prelude[n],...intro[n]].map((t,i)=>[i,t]),()=>{})}
}
window.addEventListener('resize',land)
function interact(i){let n=s.era
if(i==3){if(s.loot.includes(n))return;s.loot.push(n);save();chime();world();popup('<div class="center">'+art(25,'reward')+'<h2>พบหน้าบันทึกลับ • +30 XP</h2><p>'+lore[n]+'</p>'+gold('close','เก็บเข้ากระเป๋า')+'</div>');return}
job=n*3+i;let m=missions[job];if(complete(job)){popup('<h2>'+m[1]+'</h2><p>'+m[3]+'</p>'+row(button('close','กลับ')+gold('arc:pick'+job,'เล่นซ้ำเพื่อทำสถิติ')));return}
talk([[job+2,m[2]],[0,responses[job]]],()=>Festival.story(job))}
let after
let previousLines=[];function talk(lines,fn){previousLines=[];queue=lines.slice();after=fn;nextLine()}
function nextLine(){if(!queue.length){D.close();after();return}let [id,t]=queue.shift();previousLines.push([id,t]);popup('<div class="row">'+art(id,'face')+'<div><small>บทที่ '+(s.era+1)+'　◆　'+eras[s.era]+'</small><h2>'+(id===0?'น้องอิน':id===1?'คุณตาคำนึง':missions[id-2][0])+'</h2><p>'+t+'</p></div></div><div class="between">'+(previousLines.length>1?button('backline','◀ ย้อนอ่าน','tiny'):'<small>◆ '+titles[s.era]+'</small>')+gold('line',queue.length?'ถัดไป ▶':'ไปกันเลย ▶')+'</div>','story')}
let keys=new Set()
function tick(t){
requestAnimationFrame(tick);if(t-last<14)return;let dt=Math.min(.07,(t-last)*.001);last=t
Atelier.render($(inWorld?'#land':'#poster'),inWorld?s.era:-1,prefs.quiet?0:t)
animateFaces(t)
if(!inWorld)return
let el=$('#walk');if(!el)return
let W=el.offsetWidth,H=el.offsetHeight,k=Math.min(2,Math.max(1,W/850)),w=Math.round(W/k),h=Math.round(H/k)
if(el.width!=w||el.height!=h){el.width=w;el.height=h}
let c=el.getContext('2d');c.clearRect(0,0,w,h)
if(inWorld){
navigate(dt,W,H,t)
let frame=!D.open&&Math.hypot(...velocity)>9?1:0
let z=Math.max(1.12,Math.min(W/640,1.91,H/265))/k
Atelier.actor(c,1,old[0]*w,old[1]*h,z,prefs.quiet?0:t,frame,facing)
Atelier.actor(c,0,hero[0]*w,hero[1]*h,z,prefs.quiet?0:t,frame,facing)
Gems.companion(c,hero[0]*w,hero[1]*h,z,prefs.quiet?0:t,Festival.pet())
let x=hero[0]*w,y=hero[1]*h-60*z+(prefs.quiet?0:Math.sin(t/240)*2)
c.fillStyle='#04ffe2';for(let i=0;i<6;i++)c.fillRect(x-6+i,y+i,12-i*2,1)
if(target){c.strokeStyle='#fff9ab';c.lineWidth=2;c.beginPath();c.ellipse(target[0]*w,target[1]*h,12+Math.sin(t/125)*3,5,0,0,7);c.stroke()}
}}
requestAnimationFrame(tick)
function book(){
popup('<div class="between"><h2>สมุดตรวจกาลเวลา</h2>'+close()+'</div><p>เลเวล '+level()+' • '+xp()+' XP • ผ่าน '+s.done.length+'/15 ภารกิจ</p>'+hud()+row(rep(5,i=>count(i)==3?art(20+i,'slot'):button('locked',icon('lock'),'square',true)))+'<table><thead><tr><th>ยุค</th><th>ผู้ดูแลทรัพย์สิน</th><th>ผู้ตรวจสอบ</th><th>กลไกความเชื่อมั่น</th></tr></thead><tbody>'+rep(5,i=>'<tr><th>'+eras[i]+'</th>'+(count(i)==3?matrix[i].map((v,k)=>'<td data-label="'+['ดูแล','ตรวจ','เชื่อมั่น'][k]+'">'+v+'</td>').join(''):'<td colspan="3">ผ่าน '+count(i)+'/3 ภารกิจ</td>')+'</tr>')+'</tbody></table>'+rep(5,i=>count(i)==3||s.loot.includes(i)?'<details><summary>'+eras[i]+' • '+(count(i)==3?items[i]:'บันทึกลับ')+'</summary>'+(count(i)==3?'<p>'+facts[i]+'</p>':'')+(s.loot.includes(i)?box(lore[i]):'')+'</details>':'')+row(button('close','กลับสู่เกม')),'book')}
function gate(){let n=s.era;if(count(n)!=3)return;chime();popup('<div class="center">'+art(20+n,'reward')+'<div class="sub">สมบัติชิ้นที่ '+(n+1)+' / 5 • เลเวล '+level()+'</div><h2>'+items[n]+'</h2><p>'+facts[n]+'</p>'+(!s.loot.includes(n)?box('ยังมีหีบในเมืองนี้ เปิดเพื่อรับบันทึกลับและ 30 XP'):'')+row(button('close','สำรวจต่อ')+gold('next',n==4?'เปิดหน้าสุดท้าย':'ข้ามเวลา ▶'))+'</div>')}
function end(){s.end=true;save();home();chime()
popup('<div class="center"><em>✦ ครบ 15 ภารกิจ • '+xp()+' XP ✦</em><h2>ผู้พิทักษ์อนาคตของแผ่นดิน</h2>'+row(rep(5,i=>art(20+i,'slot')))+hud()+box('“ตาคะ หนูรู้แล้วว่าทำไมหน้าแรกถึงว่างอยู่ มันรอให้เราเขียนว่า เงินที่ใช้ไปทำให้ชีวิตคนดีขึ้นอย่างไร”<br><strong>— น้องอิน</strong>')+'<p class="cyan">“'+vows[s.vow??0]+'”</p><p>บันทึกลับ '+s.loot.length+'/5 • เลเวล '+level()+'</p>'+row(button('arc:open','ลานประลอง')+button('badges','เหรียญตรา')+gold('book','ตารางสรุป 700 ปี')+button('travel','ย้อนเวลาเก็บหีบ')+button('new','เล่นอีกครั้ง')+button('home','หน้าหลัก'))+'</div>','ending')}
function revert(){Bridge.stop();Festival.stop();if((D.className==='book'||D.querySelector('.trophy'))&&s.end&&!inWorld)return end();D.close();if(inWorld)world()}
D.oncancel=e=>{e.preventDefault();revert()}
document.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b||b.disabled)return;let a=b.dataset.a
if(a=='sound'){toggleSound();return}
if(Bridge.handle(a))return
if(Festival.handle(a))return
if(a==='badges')return trophies()
if(profileAction(a))return
note(9,.088,.022)
if(a=='font'){fontsize=(fontsize+1)%3;prefs.font=fontsize;storePrefs();document.documentElement.style.fontSize=[16,18,21][fontsize]+'px';b.innerHTML='ก<span class="tiny">'+['−','•','+'][fontsize]+'</span>';labels();requestAnimationFrame(land);return}
if(a=='start'){D.close();if(s.end){s.era=4;return end()}return world()}
if(a=='new')return popup('<h2>เริ่มการเดินทางใหม่?</h2><p>เซฟอัตโนมัติจะถูกแทนที่เมื่อยืนยัน ช่องบันทึกเองและไฟล์ที่ส่งออกจะยังอยู่ครบ</p>'+row(button('close','ยกเลิก')+button('saves','บันทึกก่อน')+gold('reset','ยืนยันเริ่มใหม่')))
if(a=='reset'){s={...base(),festival:s.festival};hero=[.45,.84];resetMotion();save();return world()}
if(a=='home'){if(inWorld)writeAuto();return home()}
if(a=='help')return popup('<div class="between"><h2>คู่มือนักสำรวจ</h2>'+close()+'</div><p>เล่นเป็นน้องอิน แตะพื้นลานเพื่อเดิน หรือแตะคนที่มี ! เพื่อเดินไปคุยอัตโนมัติ ใช้ปุ่มเลือกภารกิจเพื่อไปหาคนที่ต้องการได้เช่นกัน</p>'+box('ทำให้ครบ 3 ภารกิจในแต่ละยุคเพื่อเปิดประตูเวลา เก็บหีบก่อนข้ามยุคเพื่อรับเรื่องลับและ XP พิเศษ')+'<p>ใช้ลูกศรหรือ WASD เดินเข้าหาตัวละครเพื่อพูดคุย หรือกด Space เพื่อเดินไปหาคนใกล้สุด แตะปุ่มเซฟด้านล่างเพื่อบันทึกและส่งออกไฟล์ กด ก เพื่อเปลี่ยนขนาดอักษร เปิดเสียงเพื่อฟังดนตรีและเสียงเกม</p><small>บันทึกเมื่อผ่านภารกิจในเบราว์เซอร์นี้ถ้าอนุญาตให้จัดเก็บข้อมูล การพักกลางมินิเกมจะเริ่มภารกิจนั้นใหม่</small>')
if(a=='credits')return popup('<div class="between"><h2>ที่มาของเรื่อง</h2>'+close()+'</div><p>ดัดแปลงจากการ์ตูน “จิตวิญญาณของคนตรวจเงินแผ่นดินไทย” เล่มที่ 1 ทั้ง 5 ตอน โดย ดร.สุทธิ สุนทรานุรักษ์ ธันวาคม พ.ศ. 2569</p><p>ตัวละครสมทบ บทสนทนา ทำนอง ตัวเลข และเหตุการณ์ในภารกิจเป็นเรื่องสมมติเพื่อการเรียนรู้</p><small>ภาพฉาก ตัวละครพิกเซล และดนตรีสร้างด้วยโค้ด • Kanit & IBM Plex Sans Thai / SIL Open Font License</small>')
if(a=='pause')return popup('<div class="between"><h2>พักการเดินทาง</h2>'+close()+'</div><p>'+eras[s.era]+' • '+titles[s.era]+'</p>'+hud()+grid(button('arc:open','ลานประลอง')+button('arc:pets','บ้านคู่หู')+button('badges','เหรียญตรา')+button('saves','บันทึก / โหลดเกม')+button('options','ตั้งค่า')+button('replay','อ่านเรื่องอีกครั้ง')+(document.fullscreenEnabled?button('screen','เต็มหน้าจอ'):'')+button('help','วิธีเล่น')+button('book','สมุดตรวจ')+button('home','หน้าหลัก')+gold('close','เล่นต่อ')))
if(a=='quests')return popup('<div class="between"><h2>เลือกภารกิจ</h2>'+close()+'</div>'+rep(3,i=>{let j=s.era*3+i;return '<p>'+button('go'+i,art(j+2)+missions[j][1]+(complete(j)?' ✓':''))+'</p>'})+(!s.loot.includes(s.era)?button('go3',art(25)+'ตามหาหีบลับ'):''))
if(a.startsWith('go'))return approach(+a[2])
if(a=='close'||a=='return')return revert()
if(a=='book')return book()
if(a=='backline'){queue.unshift(previousLines.pop());queue.unshift(previousLines.pop());return nextLine()}
if(a=='line')return nextLine()
if(a=='finish'){s.era=4;return end()}
if(a=='travel')return popup('<h2>ย้อนเวลา</h2><p>เลือกเมืองเพื่อกลับไปค้นหาบันทึกที่พลาด</p>'+grid(eras.map((v,i)=>button('warp'+i,v+(s.loot.includes(i)?' ✓':' ◆'))).join(''))+gold('finish','กลับฉากจบ'))
if(a.startsWith('warp')){s.era=+a.at(-1);hero=[.45,.84];return world()}
if(a=='gate')return gate()
if(a=='next'){
 let n=s.era
 popup('<div class="center">'+art(20+n,'reward')+'<h2>บันทึกหน้าที่ '+(n+1)+'</h2><p>'+echoes[n]+'</p>'+(n==4?'<h3>คุณอยากฝากอะไรไว้ในสมุด?</h3>'+vows.map((v,i)=>'<p>'+button('vow'+i,v)+'</p>').join(''):gold('cross','ไปยัง'+eras[n+1]+' ▶'))+'</div>','bridge');return}
if(a.startsWith('vow')){s.vow=Number(a.at(-1));return end()}
if(a=='cross')return Bridge.film(s.era,true)
if(a=='replay'){talk([...prelude[s.era],...intro[s.era]].map((t,i)=>[i,t]),()=>{});return}
if(a=='screen'){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{});return}
})
home()

function burst(){
 if(prefs.quiet||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 let host=document.createElement('div');host.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none';(D.open?D:R).append(host);setTimeout(()=>host.remove(),1500)
 for(let j=0;j<26;j++){let part=document.createElement('i');part.className='spark';part.style.background=['#ffeb93','#75fff8','#ffa8b4'][j%3];host.append(part)
 let a=j*2.4,r=70+Math.random()*180
 part.animate([{transform:'translate(0,0)'},{transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r-45)+'px) rotate(220deg)',opacity:0}],{duration:800+j*19,easing:'ease-out'}).finished.then(()=>part.remove())}}
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('./sw.js').catch(()=>{})
