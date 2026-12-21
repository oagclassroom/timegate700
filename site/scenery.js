// Small pixel renderer. The static, deterministic layers are rebuilt only on resize or time travel.
const Atelier=(()=>{
let c,W,H,seed,t,area,base,mask,frame,sceneID,twigs=[],motion=matchMedia('(prefers-reduced-motion: reduce)')
const pi=Math.PI,sin=Math.sin,cos=Math.cos,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),pick=a=>a[Math.floor(rand()*a.length)],int=Math.round
function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(int(x),int(y),int(w),int(h))}
function oval(x,y,w,h,f){h=Math.max(1,int(h));c.fillStyle=f;for(let i=-h;i<=h;i++){let d=int(w*Math.sqrt(1-i*i/h/h));c.fillRect(int(x)-d,int(y)+i,2*d+1,1)}}
function line(x,y,X,Y,col,r=1){let n=Math.max(1,Math.abs(X-x),Math.abs(Y-y));for(let j=0;j<=n;j++)box(x+(X-x)*j/n,y+(Y-y)*j/n,r,r,col)}
function poly(a,f){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(int(a[j]),int(a[j+1]));c.closePath();c.fillStyle=f;c.fill()}
function fade(x,y,w,h,colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));box(x,y,w,h,g)}
function halo(x,y,r,f){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'transparent');box(x-r,y-r,r*2,r*2,g)}
function scope(x,y,z,fn){c.save();c.translate(int(x),int(y));c.scale(z,z);fn();c.restore()}
function glint(x,y,r,f){box(x-r,y,2*r+1,1,f);box(x,y-r,1,2*r+1,f);if(r>2)box(x-1,y-1,3,3,f)}
function spire(x,y,z,d,m,b,kind=0){
scope(x,y,z,()=>{
let wide=kind===1?14:7
for(let i=0;i<75;i++){
let w=i<14?30-i*.65:i<39?7+14*(1-(i-14)/25)**2:i<51?wide:Math.max(1,5-(i-51)/5)
if(kind==1&&i>16&&i<62)w=14-(i-16)*.18
if(i%5==0&&i<55)w+=2
box(-w,-i,w*2,1,d);box(-w,-i,w*.92,1,m);box(-w+1,-i,Math.max(1,w*.25),1,b)
if(i%5==0)box(-w,-i,w*2,1,m)
}
if(kind==0){oval(0,-51,6,6,m);oval(-2,-52,3,5,b)}
for(let i=0;i<5;i++)box(-2,-71-i*3,4,1,b)
box(0,-91,1,22,b);if(kind==1){box(-4,-33,8,19,d);oval(0,-33,4,6,d)}
})}
function house(x,y,z,modern=false){
scope(x,y,z,()=>{let edge='#532d47'
box(-34,-31,68,31,edge);box(-32,-29,64,26,modern?'#ffe7b2':'#cf7853')
for(let i=-27;i<32;i+=12){box(i,-25,7,20,edge);box(i+1,-23,5,10,'#ffbc65');box(i+3,-24,1,11,edge);box(i-3,-29,2,29,'#ffdc94')}
for(let i=0;i<(modern?1:3);i++){
let w=42-i*10,h=-29-i*10
poly([-w,h-8,-w+5,h-6,0,h-31,w-5,h-6,w,h-8,w-2,h,-w+2,h],edge)
poly([-w+3,h-4,0,h-28,w-3,h-4],modern?'#3a777d':'#d5483e')
for(let k=0;k<3;k++){line(-w+7+k*7,h-5,0,h-25+k*6,'#ed8b46');line(0,h-25+k*6,w-7-k*7,h-5,'#a33538')}
line(-w,h-3,w,h-3,'#ffcf65',2);for(let side of [-1,1])line(w*side,h-12,(w-3)*side,h-4,'#ffe080',2)}
box(-5,-22,10,22,edge)
})}
function junk(x,y,z){
scope(x,y,z,()=>{for(let j=0;j<2;j++){let X=j*24-10,Y=j*8-46;box(X,Y-5,2,46,'#4b293b');poly([X,Y,X+10,Y+8,X+13,-15,X-10,-13,X-5,Y+5],'#a33137');for(let i=0;i<4;i++){let h=(Y+4)+i*6;line(X-5-i,h,X+7+i,h+1,'#ffac60',2)}}
poly([-35,-15,-18,-10,26,-10,36,-17,29,-3,20,1,-27,1],'#502336');box(-26,-8,54,2,'#fdb953');for(let i=0;i<8;i++)box(i*6-23,-5,2,2,'#ffe994')})}
function tree(x,y,z,pal,mirror=1){
scope(x,y,z,()=>{c.scale(mirror,1)
let trunk=pal[0]
poly([-12,0,0,-43,-4,-87,22,-133,53,-158,22,-114,10,-74,17,-32,34,0],trunk)
line(9,-46,8,-87,pal[1],3);line(6,-87,32,-135,pal[1],2)
for(let j=0;j<14;j++){let X=rand()*98-38,Y=-80-rand()*70;line(6,-65,X,Y,trunk,4);line(X,Y,X+22,Y-10,trunk,2)}
for(let j=0;j<95;j++){
let X=rand()*125-55,Y=-128+rand()*51-33*Math.sin((X+55)*.027),r=6+rand()*18
oval(X,Y,r,r*.61,pal[1]);oval(X,Y-4,r*.91,r*.48,pal[2])
for(let i=0;i<19;i++){let a=rand()*pi,d=rand()*r;box(X+cos(a)*d,Y-sin(a)*d*.54-4,2+rand()*4,1+rand()*3,pick(pal.slice(2)))}
}
for(let i=0;i<9;i++){let X=rand()*72,Y=-96-rand()*12;for(let j=0;j<rand()*26+5;j++)box(X+sin(j/6)*3,Y+j*2,1+rand()*3,2,pick(pal.slice(1,4)))}
})}
const night=['#171638','#222151','#3e347b','#775494','#ab70ad'],green=['#402442','#164950','#20715d','#62ad5e','#c2dd73'],pink=['#401d42','#8f3962','#cf537a','#ff92a0','#ffd7bd']
function grass(x,y,w,bright){
for(let i=0;i<w*4;i++){let X=x+rand()*w,Y=y+rand()*24,h=rand()*11;line(X,Y,X+rand()*8-4,Y-h,pick(bright?green:night),2);if(i%7===0){box(X-1,Y-h,3,2,pick(['#fff7c2','#ff8ca3','#c487ed']));box(X,Y-h-1,1,3,'#ffcc5e')}}}
function build(n){
seed=1129+n*72;twigs=[]
let home=n<0,cy=n===4,sky=[['#39a8ce','#93e1ed','#fff3b2'],['#3282ce','#69d4e2','#fff2be'],['#683c8c','#ed7872','#ffcf6a'],['#312460','#a46cac','#ffa67e'],['#080e36','#253782','#da64a9']][n]||['#080c2a','#24307a','#944998','#ffa180']
let coast=int(H*(home?.70:.455)),X=home?W*.74:W*.57
fade(0,0,W,H,sky);fade(0,0,W,coast,sky)
if(home||n>=3)for(let i=0;i<550;i++)box(rand()*W,rand()*H*.5,1,1,pick(['#d6c3fe88','#ffe9fc','#6cbfe7']))
let sunX=W*(home?.46:.29),sunY=coast*(home?.24:.45)
halo(sunX,sunY,H*.24,'#fff6b4bb');oval(sunX,sunY,H*.064,H*.064,cy?'#b1fcff':'#fff6c9')
for(let i=0;i<40;i++){let x=rand()*W,y=coast*(.18+rand()*.6);for(let j=0;j<7;j++)oval(x+rand()*50,y+rand()*5,rand()*25,rand()*5,home||n>=3?'#ffc0d82a':'#fffbe252')}
for(let j=0;j<3;j++)for(let i=0;i<W;i++){let h=coast*(.12+.065*j+.04*sin(i*.07+j*7)+.07*sin(i*.023+j)+.014*rand());box(i,coast-h,1,h+2,(home||n>=2?['#b16088','#704978','#383268']:['#7cbbc0','#549a9e','#337472'])[j])}
for(let i=0;i<12;i++)spire(rand()*W,coast,.24+rand()*.45,'#372952',home?'#52366a':'#76506a',home?'#b86a82':'#d38b73',n==1?1:0)
if(!home){
for(let i=0;i<150;i++){let x=rand()*W,r=rand()*17+4;oval(x,coast-5,r,r*.79,n>=2?'#493055':'#1f5f60');oval(x-2,coast-9,r*.86,r*.56,n>=2?'#673e64':'#36866a')}
let z=Math.min(H/310,W/400)
if(n===4){for(let i=0;i<42;i++){let x=rand()*W,h=rand()*coast*.72,w=8+rand()*26;box(x,coast-h,w,h,'#182354');box(x+2,coast-h,w-6,h,'#253370');box(x,coast-h,2,h,pick(['#ff66bf','#3dfaff']));for(let j=3;j<h;j+=5)box(x+5,coast-h+j,w*.54,2,pick(['#ed56bc','#47d6ed','#151f50']))}
for(let x=0;x<W;x++)box(x,coast-27+sin(x*.012)*9,1,6,'#7ceff1')}
if(n===3){for(let i=-1;i<=1;i++)house(W*.5+i*76*z,coast,z,true)}
else if(n===2){for(let j=0;j<3;j++)house(W*(.6+.11*j),coast,z*.68)}
else for(let i=-2;i<=2;i++)spire(W*.51+i*z*55,coast,(i==0?1.48:1-Math.abs(i)*.11)*z,cy?'#412968':'#6d3346',cy?'#c95295':'#bf593c',cy?'#ffef83':'#ffce64',n===1?1:0)
if(n===0||n===1)house(W*.19,coast,z*.82)
}
if(!home){
for(let j=0;j<3;j++)box(0,coast-6+j*2,W,2,['#fbd279','#864640','#543747'][j])
for(let j=0;j<W;j+=17)box(j,coast-5,2,3,'#632e42')}
let floor=int(H*(home?.87:.593))
fade(0,coast,W,floor-coast+1,home?['#593478','#19245d']:n==2?['#ffb65a','#ad4f66']:cy?['#302675','#16497a']:['#4fb5bf','#167e91'])
for(let i=0;i<1400;i++){let x=rand()*W;box(x,coast+rand()*(floor-coast),rand()*11,1,Math.abs(x-X)<30?'#fff0948a':'#ebfbff33')}
if(!home){
if(n===1||n===2)junk(W*.74,coast+12,Math.min(H/305,W/400))
fade(0,floor,W,H-floor,cy?['#225785','#142051']:n>=2?['#e39669','#864069']:['#f6ca8e','#c88365'])
for(let y=floor,j=0;y<H;y+=7+j++,j+=0){for(let x=-(j%2)*18;x<W;x+=30+j*2){let w=30+j*2;box(x,y,w-1,6+j,pick(['#fffccb30','#fff7c14a','#52194a13','#ff8a6311']));box(x,y,w-1,1,cy?'#4efffc88':'#fff8c977');box(x,y+6+j,w,1,'#48134630')}}
for(let j=0;j<700;j++)box(rand()*W,floor+rand()*H*.42,rand()*4,1,'#531d4222')
if(!cy){
for(let j=0;j<W;j+=37){
 box(j,floor-15,4,16,'#602c39');box(j,floor-16,5,3,'#ffbb52')
 box(j,floor-10,37,3,'#8e4b39');box(j,floor-11,37,1,'#ffd981')
 if(j%3==0){box(j,floor-26,2,11,'#613045');oval(j+1,floor-25,4,5,'#b8372d');oval(j+1,floor-25,2,4,'#ffb341');box(j-2,floor-30,7,2,'#5d3038')}
}}
for(let side of [0,1]){let x=side*W;tree(x,floor+13,Math.min(1.8,H/260,W/450),cy?night:n==3?pink:green,side?-1:1);grass(x-38,floor+7,80,true);grass(x-75,H-16,150,true)}
if(n==2)for(let j=0;j<300;j++){let x=rand()*W*.19,y=coast+rand()*H*.15;line(x,y,x+2,y-8,'#df8738');box(x+1,y-10,2,5,'#ffdf6e')}
}else{
fade(0,floor,W,H-floor,['#27275a','#0b112f'])
tree(0,H*.97,H/156,night);tree(W,H*.88,H/162,night,-1)
grass(0,H*.89,W,false)
}
}
function gate(x,y,r){
scope(x,y,r/101,()=>{
halo(0,0,152,'#54ffea');oval(0,0,111,111,'#462145');oval(0,0,108,108,'#f29446');oval(0,0,105,105,'#512e4f');oval(0,0,98,98,'#ffd271');oval(0,0,95,95,'#106673');oval(0,0,90,90,'#8ffff4')
c.save();c.beginPath();c.arc(0,0,86,0,pi*2);c.clip()
fade(-90,-90,180,180,['#139bad','#93e7e1','#fff0ab','#f88956','#913661']);oval(0,-5,37,37,'#fff4b2')
for(let i=-5;i<=5;i++)spire(17*i,36,i===0?1.16:i%2?.49:.78,'#562448','#bc4d40','#ffb44a')
fade(-90,36,180,56,['#ffd986','#cc6273','#524579'])
for(let i=0;i<190;i++)box(rand()*170-85,36+rand()*50,rand()*14,1,'#fff3ad88')
c.restore()
for(let i=0;i<64;i++){let a=i*pi/32,X=101*cos(a),Y=101*sin(a);if(i%4)box(X-1,Y-1,3,3,'#ffcf6c');else{poly([119*cos(a),119*sin(a),104*cos(a+.07),104*sin(a+.07),94*cos(a),94*sin(a),104*cos(a-.07),104*sin(a-.07)],'#ffa348');glint(X,Y,4,'#ffef95')}}
for(let side of [-1,1]){let X=side*104;box(X-8,0,16,107,'#50203c');box(X-6,0,5,104,'#e16c34');box(X-7,0,2,104,'#ffdf77')
for(let j=0;j<7;j++){let Y=j*16;box(X-10,Y,20,4,'#f59a41');box(X-10,Y,20,1,'#ffdf77');glint(X,Y+9,3,'#ffb546')}
for(let j=0;j<4;j++)box(X-10-j*3,92+j*5,20+j*6,4,j%2?'#ce6532':'#ffb954')
}
for(let i=0;i<7;i++)box(-46-i*10,75+i*6,92+i*20,5,i%2?'#80466a':'#de8166')
})}
function render(el,n,time){
if(!el)return
t=motion.matches?0:time*.001
let home=n<0,iw=el.clientWidth,ih=el.clientHeight,scale=Math.max(1.1,Math.min(iw/400,ih/340),iw/930,ih/580)
let w=int(iw/scale),h=int(ih/scale);if(!w||!h)return
let key=[w,h,n].join('/')
let small=iw<=700,px=small?w*.5:w*.754,py=h*(small?.54:.46),r=Math.min(w*(small?.36:.181),h*.305)
if(key!==sceneID||el.width!==w||el.height!==h){
sceneID=key;W=el.width=w;H=el.height=h;base=document.createElement('canvas');base.width=w;base.height=h;c=base.getContext('2d');build(n);if(home)gate(px,py,r)}
c=el.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(base,0,0)
if(!home&&n!==4){
 for(let j=0;j<w;j+=111)halo(j+1,int(h*.593)-25,14+sin(t*3+j)*2,'#ffc24e8c')
}
for(let i=0;i<64;i++){let u=(i*61+t*(3+i%3))%w,v=h*((home?.70:.456)+(i*71%100)*.00124);box(u,v,3+sin(i+t)*2,1,'#fffca288')}
if(n===1||n===2)junk(w*.22+w*.1*sin(.23*t),h*.526+sin(t*2),Math.min(w/470,h/320))
if(n===4){let x=(t*39)%(w+85)-85;box(x,h*.39,80,9,'#ebd1e9');for(let i=0;i<9;i++)box(x+i*9+1,h*.39+1,7,5,'#0e4577')}
if(!home&&n<4)for(let i=0;i<5;i++){let x=(t*14+21*i)%(w+90)-40,y=h*.17+11*sin(.5*t+i);for(let a of [-1,1])line(x,y,x+a*4,y+3*sin(6*t+i),'#483253')}
if(home){
for(let i=0;i<110;i++){let a=t*.26+i*2.39,d=r*(.91+.034*sin(t+i));glint(px+cos(a)*d,py+sin(a)*d,i%13?0:2,'#b6fffa')}
for(let i=0;i<6;i++){let a=t*.14+i*1.04;glint(px+cos(a)*1.05*r,py+sin(a)*1.05*r,4,'#fff5ae')}
let z=r*.023
for(let id of [1,0]){let x=px+r*(id?.42:-.38),y=py+r*(id?1.27:1.4);oval(x,y,r*.43,r*.061,'#120f2da6');actor(c,id,x,y,z*(id?1:.93),time,0,id?-1:1)}
}
for(let i=0;i<(home?130:54);i++){
let x=(i*77+sin(i*.7+t*.6)*19+w+t*(i%7+2))%w,y=(i*91+t*(5+i%7))%h
c.globalAlpha=.58+.38*sin(i+t*1.8);if(i%4===0){box(x,y,3,1,'#ffceda');box(x+int(sin(i+t*4)),y+1,2,1,'#ff98b8')}else glint(x,y,i%9===0?2:0,i%2?'#ffeb96':'#a5ffff')
}c.globalAlpha=1
}
// Actors use separate poses for feet, shoulders, face, eyelids, hair and props.
const cel=document.createElement('canvas');cel.width=64;cel.height=68
function actor(ctx,id,x,y,z,time,walk=0,dir=1,speak=false){
 const src=cel.getContext('2d');src.clearRect(0,0,64,68)
 pose(src,id,32,62,1,time,walk,dir,speak)
 ctx.imageSmoothingEnabled=false;ctx.drawImage(cel,int(x-32*z),int(y-62*z),int(64*z),int(68*z))
}
function pose(ctx,id,x,y,z,time,walk,dir,speak){
let prev=c;c=ctx;let a=motion.matches?0:time/1000,beat=sin(a*3+id),bob=int(beat+(walk?Math.abs(sin(a*12))*2:0)),ink='#291934',hair=id===1?'#ebecf1':id===0?'#492842':['#342339','#6f3839','#443746'][id%3],skin='#ffd5a0',shade='#de8463',coat=['#fff2c8','#cf8950','#41788f','#c64442','#298d83','#b94337','#426f89','#6a598d','#b95372','#778d3c','#374975','#546f71','#596e90','#354b68','#166b85','#4851a1','#369465'][id],outline='#fff8dc'
const is=(...list)=>list.includes(id),gold='#ffcb54',white='#fff3cf',mint='#5cf4df',rose='#ff6588',dark='#23345b',shine='#935166'
if(id>1){
hair=['#463047','#452337','#56324d','#4d3541','#3c2840','#412539','#4b2a38','#49252d','#513436','#6d4140','#292234','#77707b','#353057','#342651','#633938'][id-2]
skin=['#ffdda9','#e99f6b','#ffd8ac','#f5b080','#db905b','#ffc79b','#e9a572','#d88f62','#efaa7a','#ffd7ad','#f8b380','#ffcca3','#f9b692','#ffe1bc','#ecae73'][id-2]
shade=is(3,6,8,9,10,16)?'#ad5348':'#da795d'
}
function gem(x,y,f){oval(x,y,3,3,ink);oval(x,y,2,2,f);box(x-1,y-1,2,1,white)}
function flower(x,y){for(let n of [-1,1]){oval(x+n*3,y,2,2,rose);oval(x,y+n*3,2,2,'#ff99ad')}oval(x,y,2,2,gold);box(x-1,y-1,2,1,white)}
c.save();c.translate(int(x),int(y));c.scale(z*dir,z)
oval(0,-1,14,2,'#23173566')
for(let l of [-1,1]){let leg=walk?int(l*sin(a*12)*3):0;box(l*5-4,-13+leg,8,12,ink);box(l*5-3,-13+leg,6,8,id?'#4d3e52':'#35729a');box(l*5-4,-5+leg,9,5,ink);box(l*5-3,-4+leg,7,2,id?'#995135':'#fff3df')}
c.translate(0,-bob)
if(is(4,7,11,14,16))for(let l of [-1,1]){let u=l*14+int(sin(a*3));oval(u,-30,6,13,ink);oval(u,-31,5,12,hair);line(u,-34,u+l,-25,shine,2)}
if(is(4,7,8)){oval(-6,-53,9,6,ink);oval(-6,-53,7,5,hair);line(-10,-56,-5,-57,shine,2);box(-12,-52,13,2,gold)}
if(is(14,16)){oval(-18,-41,7,10,ink);oval(-18,-41,6,9,hair);gem(-17,-45,mint)}
if(!id){
let f=int(2*sin(a*3.2));oval(-16,-47,7,8,ink);oval(-20-f,-40,6,10,ink);oval(-21-f,-35,5,7,hair);box(-24-f,-44,2,10,'#995264');oval(-12,-49,4,5,'#16bbbd');box(-14,-53,3,3,'#8fffdc')}
oval(0,-19,13,13,ink);box(-11,-23,23,14,ink);box(-10,-22,21,12,coat);box(-9,-13,18,2,id?'#72344a':'#dea777')
for(let l of [-1,1]){let h=walk?int(l*sin(a*12)*3):0;oval(l*11,-18-h,4,7,ink);oval(l*11,-19-h,3,5,coat);oval(l*11,-14-h,3,3,ink);oval(l*11,-14-h,2,2,skin)}
if(!id){
line(-8,-24,7,-12,'#146677',3);line(-7,-23,7,-12,'#41b3b1')
box(2,-17,12,10,ink);box(3,-16,10,8,'#107986');box(3,-16,10,4,'#37cec0');box(7,-13,3,2,'#ffd95a')
}else{box(-2,-25,5,13,'#fff3d8');box(-9,-16,18,3,'#dc9345');box(-2,-16,4,3,'#ffe577')}
if(id>=2){
 if(id<11){line(-8,-23,6,-13,ink,4);line(-8,-23,6,-13,id%2?gold:mint,3);line(-8,-22,6,-12,white)
 for(let k=-8;k<=8;k+=4)box(k,-12,2,2,gold)}
 else{poly([-9,-23,9,-23,0,-11],white);line(0,-20,0,-13,id===14?mint:'#bf384f',2);box(-8,-18,4,5,gold);box(-7,-17,2,2,white)}
 if(is(4,7,8,11,14,16)){poly([-10,-13,10,-13,13,-5,-13,-5],ink);poly([-9,-13,9,-13,11,-7,-11,-7],coat);box(-10,-9,21,1,gold)}
}
if(id===1||id===2||id===11){poly([-10,-21,0,-18,10,-21,10,-10,0,-7,-10,-10],ink);for(let l of [-1,1]){line(0,-16,8*l,-19,'#fff2ad',2);line(0,-14,8*l,-17,'#8e3930',5);line(0,-10,8*l,-13,'#ffbc60');oval(l*9,-13,2,2,skin)}box(0,-17,1,8,'#ffd476')}
if(id>1){
 let my=[48,27,20,48,21,45,26,46,22,43,47,48,42,44,29][id-2],sz=is(2,11)?14:19
 c.drawImage(Gems.tile(my),is(2,11)?9:1,-22+int(sin(a*4)),sz,sz)
 if(id===2){line(-16,-11,-20,-29,ink,2);line(-19,-26,-23,-30,white,3)}
}
c.translate(0,-34)
oval(0,-5,18,17,ink);oval(0,-6,17,15,hair);oval(0,1,16,13,ink);oval(0,1,15,12,shade);oval(0,1,14,11,skin)
for(let l of [-1,1]){oval(l*15,2,2,3,ink);oval(l*15,2,1,2,shade);oval(l*11,5,3,1,'#ff9586')
let X=l*6,blink=(a*1.3+id*.73)%5>4.78
if(blink)box(X-2,2,5,1,ink);else{oval(X,1,2,id===1?2:3,ink);box(X,2,2,1,'#9b5255');box(X-1,-1,2,2,'#fffefa')}
if(id===1){oval(X,1,5,5,'#402538');oval(X,1,4,4,'#ffe4bd');if(!blink){oval(X,1,1,2,ink);box(X,0,1,1,'white')}else box(X-2,1,4,1,ink);box(-1,0,3,1,ink);box(X-3,-6,6,2,'#fffdf0')}
else line(X-2,-4,X+2,-5,'#8e4f43')}
line(-2,6,0,7,'#a03b47');line(0,7,2,6,'#a03b47');if(speak&&sin(20*a)>.2)oval(0,7,2,1,'#bc514d')
oval(0,-12,14,7,hair);oval(-12,-7,4,7,hair);oval(13,-8,3,7,hair)
if(id===1){oval(-5,-15,11,6,'#fffaf2');oval(8,-14,7,6,'#fffaf2');line(-10,-11,2,-15,'#bbbacc',2);line(2,-10,9,-13,'#c9c7cf')}
else{poly([-15,-6,-10,-16,10,-15,13,-6,6,-10,1,-5,0,-9,-9,-4,-8,-9],hair);line(-10,-14,-4,-17,'#995264',2);line(0,-16,6,-15,'#79405a',2)}
if(!id){line(-13,-8,-9,-11,'#ffc556',2);box(-14,-11,3,2,'#ff7375')}
if(id>=2){
 if(is(3,6,10,13)){for(let l of [-1,1]){line(0,6,6*l,8,hair,2);box(l*5,7,2,1,hair)}}
 if(is(2,7,11,13,14)){for(let l of [-1,1]){let u=l*6;box(u-5,-3,11,1,ink);box(u-5,5,11,1,ink);for(let k of [-5,5])box(u+k,-3,1,9,ink);line(u+2,-2,u+3,-1,white)}box(-1,0,3,1,ink)}
 if(is(3,9,16)){
 let f=id===16?'#42946a':id===9?'#e7a13e':'#bd6940'
 oval(0,-10,22,3,ink);oval(0,-11,21,2,f)
 if(id===9){poly([-21,-11,0,-25,21,-11],ink);poly([-19,-11,0,-23,19,-11],f);for(let i=-16;i<19;i+=5)line(0,-22,i,-11,gold)}
 else{box(-14,-21,29,10,ink);box(-13,-20,27,9,f);box(-13,-15,27,3,id===16?dark:gold);gem(9,-15,id===16?gold:mint)}
 line(-18,-10,17,-10,white)}
 if(is(2,5,12)){let h=id===5?12:8;box(-13,-12-h,27,h+1,ink);box(-11,-11-h,23,h-1,id===2?'#903d40':dark);box(-14,-14,29,2,gold);gem(0,-14,id===12?white:mint);if(id===5){line(-10,-21,9,-21,gold);gem(0,-21,rose)}}
 if(is(4,7,8,11)){let side=is(4,11)?1:-1;line(-12,-11,10,-15,id===8?rose:gold,2);flower(side*13,-10);if(id===7)flower(10,-13);oval(side*16,5,1,2,gold)}
 if(id===6||id===10){let f=id===6?'#249eb3':'#d84345';line(-16,-9,14,-15,ink,5);line(-16,-9,14,-15,f,4);line(-16,-8,14,-14,gold);let k=int(sin(a*4)*3);line(-16,-10,-24,-5+k,f,3);line(-15,-10,-21,1+k,f,2);gem(-13,-8,gold)}
 if(id===13){for(let l of [-1,1]){line(l*14,-12,l*15,-4,white,2);line(l*11,-13,l*12,-8,'#bfb5c0',2)}}
 if(id===14){box(-15,-12,30,2,mint);gem(13,-10,rose);gem(-15,2,mint)}
 if(id===15){for(let l of [-1,1]){oval(17*l,0,4,7,ink);oval(17*l,0,3,5,coat);box(17*l-1,-2,3,5,mint);line(l*17,-4,l*15,-14,mint,2)}line(-14,-15,13,-15,mint,2);line(17,4,9,9,dark,2);gem(8,9,mint)}
 if(id===16){line(10,-16,14,-22,'#204f36',2);oval(15,-21,4,2,'#98ea65')}
}
c.restore();c=prev
}
return {render,actor}
})()
