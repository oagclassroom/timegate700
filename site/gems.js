// Sprite studio. All designs are drawn at 40 by 40 and scaled with nearest-neighbour sampling.
const Gems=(()=>{
const cache=new Map()
function tile(id){
if(cache.has(id))return cache.get(id)
let el=document.createElement('canvas');el.width=el.height=40
let c=el.getContext('2d'),k='#221b39',w='#fff8da',g='#ffcc50',o='#e77b2f',a='#934036',b='#65406a',d='#144569',t='#36ded2',v='#8358bf',l='#f77e96',m='#5dd070'
const r=(x,y,h,z,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(h),Math.round(z))}
const line=(x,y,X,Y,f,s=1)=>{let n=Math.max(1,Math.abs(x-X),Math.abs(y-Y));for(let j=0;j<=n;j++)r(x+(X-x)*j/n,y+(Y-y)*j/n,s,s,f)}
const oval=(x,y,R,H,f)=>{for(let i=-H;i<=H;i++){let u=Math.round(R*Math.sqrt(1-i*i/(H*H)));r(x-u,y+i,2*u+1,1,f)}}
const jewel=(x,y,n,col)=>{for(let i=-n;i<=n;i++)r(x-n+Math.abs(i),y+i,2*(n-Math.abs(i))+1,1,i<0?w:col)}
function bar(x,y,h,z,col,shade){r(x,y,h,z,k);r(x+1,y+1,h-2,z-2,shade);r(x+2,y+1,h-4,z-4,col);r(x+2,y+1,h-4,1,w)}
const star=(x,y)=>{r(x-2,y,5,1,w);r(x,y-2,1,5,w)}
function coin(x,y,n){oval(x,y,n,n,k);oval(x,y,n-1,n-1,o);oval(x,y-1,n-2,n-2,g);oval(x-1,y-1,n-4,n-4,a);oval(x,y,n-5,n-5,o);jewel(x,y,Math.max(2,n-6),g);star(x-4,y-5)}
function bell(f,shadow){oval(20,7,5,5,k);oval(20,7,4,4,f);oval(20,7,2,2,k);oval(20,33,5,5,k);oval(20,33,3,3,o)
for(let i=0;i<22;i++){let width=Math.round(11*Math.sqrt(1-Math.max(0,10-i)**2/101)+Math.max(0,i-16)*.7)
r(19-width,8+i,2*width+3,1,k);r(21-width,9+i,2*width-1,1,shadow);r(21-width,9+i,width*1.45,1,f);if(i>3)r(23-width,9+i,2,1,w)}
bar(4,28,33,5,f,shadow);r(10,24,21,2,shadow);jewel(20,21,4,f);star(14,13)}
function tree(dead){r(17,13,7,23,k);r(19,13,3,23,'#bf7844');for(let [x,y]of [[10,17],[29,20],[20,10]]){line(20,27,x,y,k,3);line(20,25,x,y,o)
let n=dead?5:10;oval(x,y,n,n-1,k);oval(x,y,n-1,n-2,dead?a:'#187958');oval(x-1,y-2,n-3,n-4,dead?o:m);r(x-2,y-4,4,2,dead?g:'#cfef68')}
oval(20,36,10,2,'#306342');r(13,34,4,2,m)}
function boat(){bar(17,3,3,27,g,a)
for(let j=0;j<4;j++){let x=6-j;bar(x,6+j*5,12+j,6,'#fd644b',a);bar(21,10+j*4,8+j,5,'#ffe19b',o)}
for(let j=0;j<9;j++){r(2+j,26+j,36-2*j,1,k);r(4+j,26+j,32-2*j,1,j==2?g:j<2?o:a)}
for(let i=0;i<4;i++)r(10+i*6,30,3,2,k);line(3,36,36,36,t,2);r(11,35,14,1,w)}
function paper(){bar(7,5,26,31,'#ffe6a9','#c88959');for(let i=0;i<5;i++)r(12,11+i*4,9+i%2*6,1,a);bar(5,3,30,6,g,o);bar(5,32,30,5,g,o);oval(26,25,6,6,'#ab3751');jewel(26,24,3,g)}
function house(s){bar(6,19,28,16,'#ffc58a',a)
for(let i=0;i<16;i++){r(19-i,3+i,3+i*2,1,k);r(20-i,4+i,1+i*2,1,i%5===0?g:s)}
bar(2,18,36,5,g,o);bar(15,24,10,12,a,k);r(9,24,3,10,w);r(28,24,3,10,w);jewel(20,13,3,g)}
function shield(f,h){for(let j=0;j<32;j++){let wd=16-Math.max(0,j-17)*.97;r(20-wd,j+5,wd*2,1,k);if(j>0&&j<30)r(21-wd,j+5,2*wd-2,1,g);if(j>3&&wd>5){r(24-wd,j+5,wd*2-8,1,h);r(24-wd,j+5,wd-4,1,f)}}jewel(20,19,9,g);jewel(20,19,5,h)}
function pet(n){
let f=['#ffe6a0','#88dbff','#ff91af','#a0e178','#ecabff','#76ffed','#ffc485','#a8baff','#ec89ba','#ffe169','#7bf7fc','#fe8662'][n],h=[o,d,'#b7356e','#288854',v,d,a,v,b,o,d,a][n]
for(let side of [1,-1]){c.save();c.translate(20,0);c.scale(side,1)
if(n%3===0){for(let i=0;i<12;i++){r(13-i/2,i+5,2+i*.7,1,k);r(14-i/2,i+7,i*.6,1,f)}}else if(n%3===1){oval(8,10,5,10,k);oval(8,10,4,9,f);r(7,4,2,8,l)}else{oval(12,11,6,6,k);oval(12,11,5,5,f);oval(12,11,3,3,l)}
oval(8,33,6,4,k);oval(8,33,5,3,h);c.restore()}
oval(20,21,16,14,k);oval(20,21,15,13,h);oval(19,20,14,12,f)
oval(20,26,10,6,'#fff2dc');for(let x of [13,27]){oval(x,21,2,3,k);r(x-1,19,2,2,w);r(x+(x<20?-5:2),25,4,2,'#ff8b8b')}
r(19,24,3,2,k);r(18,26,2,1,k);r(21,26,2,1,k)
if(n>=8){bar(12,6,17,6,g,o);for(let x of [12,19,26])jewel(x,5,3,g);jewel(20,10,3,t)}
else if(n%2){jewel(19,13,4,h)}else{line(20,11,23,4,'#346653',2);oval(26,5,4,2,m);oval(17,6,4,2,'#689c49')}
star(4,6);star(35,29)}
if(id>=80){
for(let side of [-1,1]){c.save();c.translate(20,0);c.scale(side,1)
for(let i=2;i>=0;i--){line(9,27+i*2,18-i,13+i*6,o,5);line(9,26+i*2,18-i,12+i*6,g,3);line(9,25+i*2,18-i,11+i*6,w,1)}c.restore()}
c.save();c.translate(6,4);c.scale(.7,.7);pet(id-80);c.restore()
jewel(20,32,5,g);jewel(20,32,3,t);star(7,4);star(33,5)
}
else if(id>=60)pet(id-60)
else if(id==20||id==31||id==32)bell(id==20?g:id==31?t:l,id==20?o:id==31?d:'#a43959')
else if(id==21){bar(18,5,5,29,g,a);bar(10,32,21,5,g,o);bar(4,9,32,4,g,a);jewel(20,8,5,t);for(let x of [8,32]){line(x,12,x-6,24,w);line(x,12,x+6,24,w);oval(x,25,7,4,k);oval(x,25,6,3,o);bar(x-7,23,15,4,g,o)}}
else if(id==22)boat()
else if(id==23||id==28){coin(20,20,16);if(id==23){for(let i=0;i<8;i++){let angle=i*Math.PI/4;jewel(20+16*Math.cos(angle),20+16*Math.sin(angle),3,g)}jewel(20,20,8,t)}}
else if(id==24||id==39)shield(id===24?t:l,id===24?d:b)
else if(id==25){bar(3,10,34,24,'#cc503b',a);bar(4,7,32,12,'#ee7051',a);for(let x of [6,29])bar(x,7,5,27,g,o);bar(2,18,36,5,g,o);bar(15,16,10,11,g,o);r(19,19,3,5,k);star(8,9);star(32,29)}
else if(id==26||id==33){oval(20,24,14,13,k);oval(20,24,13,12,'#c68750');oval(18,22,11,11,id===26?'#fff2bf':'#e6754f');bar(12,4,16,7,'#ffdb85',o);bar(13,10,14,4,a,k);line(20,30,20,18,a,2);for(let i=0;i<3;i++){line(20,22+i*3,16,19+i*3,o,2);line(21,22+i*3,24,19+i*3,o,2)}}
else if(id==27){oval(20,23,14,14,k);oval(20,23,13,13,d);oval(18,21,11,11,'#36acb7');bar(10,5,20,7,t,d);r(8,20,24,6,g);for(let j=0;j<3;j++)jewel(13+j*7,22,3,a);r(12,13,3,6,w)}
else if(id===29||id===30)tree(id===30)
else if(id===34){bar(5,13,30,21,d,k);bar(11,6,18,10,d,k);bar(13,9,14,4,t,d);r(8,18,23,4,v);r(12,24,16,7,w)}
else if(id>=35&&id<=38)house(['#b9484b','#4474a9','#247975','#b3639a'][id-35])
else if(id===40){for(let j=0;j<3;j++){oval(10+j*10,27-j%2*6,8,8,k);oval(10+j*10,26-j%2*6,7,7,'#616080');oval(8+j*10,24-j%2*6,4,4,'#afacca')}}
else if(id===41){for(let j=0;j<3;j++)for(let i=0;i<25;i++)r(7+i,15+j*6+Math.sin(i*.43)*2,1,2,j==0?w:t)}
else if(id===42){bar(5,4,30,26,d,k);bar(8,7,24,18,'#175778',d);for(let j=0;j<5;j++)r(10+4*j,21-j*3,3,3+j*3,t);bar(16,29,8,4,d,k);bar(10,33,20,4,t,d)}
else if(id===43){bar(6,6,28,28,'#f9e3b8',o);bar(6,6,28,10,'#ec4b58',a);for(let i=0;i<3;i++)bar(10+8*i,3,4,7,w,d);for(let i=0;i<6;i++)r(11+7*(i%3),19+7*Math.floor(i/3),4,4,i==3?l:b)}
else if(id===44){bar(9,3,22,23,g,o);bar(6,15,28,21,t,d);oval(20,24,4,4,k);r(19,25,3,7,k)}
else if(id===45){bar(5,6,30,28,v,b);for(let j=0;j<3;j++){bar(5,5+j*10,30,9,l,b);r(11,7+j*10,2,5,g);r(28,7+j*10,2,5,g)}}
else if(id===46){for(let j=0;j<3;j++){oval(20+j*5,24-j*6,5,9,'#329354');line(14,32,27,10,'#527437',2);oval(15,18,6,3,m)}bar(10,25,21,10,o,a)}
else if(id===47){bar(5,12,30,23,g,a);for(let i=0;i<3;i++)coin(10+i*10,13+i%2*6,7);bar(4,21,32,12,a,k);r(6,24,26,2,g);jewel(20,27,4,t)}
else paper()
cache.set(id,el);return el
}
function apply(el,id){el.width=el.height=40;el.getContext('2d').drawImage(tile(id),0,0)}
function companion(c,x,y,z,t,id){if(id<0)return;let sz=Math.round((id>=20?36:27)*z);c.save();if(id>=20){c.shadowColor="#ffcf50";c.shadowBlur=7+4*Math.sin(t*.004)}c.drawImage(tile(60+id),Math.round(x+16*z),Math.round(y-68*z+Math.sin(t*.004)*4),sz,sz);c.restore()}
return {tile,apply,companion}
})()
