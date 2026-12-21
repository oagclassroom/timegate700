// Build the title at sprite resolution so each Thai accent and shadow snaps to the same grid.
async function drawTitle(){
 const el=document.querySelector('#titleArt')
 if(!el)return
 await document.fonts.load('700 32px Kanit','จิตวิญญาณคนตรวจเงินแผ่นดิน')
 const c=el.getContext('2d'),ink='#221634',ivory='#fff9d4',gold='#ffca4f'
 function b(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),w,h)}
 function disk(x,y,r,color){for(let j=-r;j<=r;j++){let w=Math.round(Math.sqrt(r*r-j*j));b(x-w,y+j,2*w+1,1,color)}}
 function spark(x,y,n,color){for(let i=-n;i<=n;i++){let d=Math.floor(n*.65*(1-Math.abs(i/n))**3);b(x-d,y+i,d*2+1,1,color)}}
 function word(text,y,sz,width,palette){
 const field=document.createElement('canvas');field.width=360;field.height=180
 const g=field.getContext('2d',{willReadFrequently:true})
 g.font='700 '+sz+'px Kanit';g.textAlign='center';g.fillStyle='#fff';g.fillText(text,180,y,width)
 const data=g.getImageData(0,0,360,180).data,points=[]
 for(let k=3;k<data.length;k+=4)if(data[k]>=102)points.push([(k>>2)%360,Math.floor(k/1440)])
 const top=Math.min(...points.map(p=>p[1])),bottom=Math.max(...points.map(p=>p[1]))
 for(const [r,off,f] of [[4,5,ink],[4,1,ink],[3,4,'#8a3840'],[2,3,'#cb613a'],[2,0,'#632842']]){
 c.fillStyle=f;for(let [x,v] of points)c.fillRect(x-r,v-r+off,2*r+1,2*r+1)}
 for(let [x,v] of points){
 const u=(v-top)/(bottom-top)
 b(x,v,1,1,data[((v-1)*360+x)*4+3]<102?'#ffffed':palette[u<.49?0:u<.62?1:u<.89?2:3])
 }}
 for(let side of [-1,1]){
 c.save();c.translate(180,0);c.scale(side,1)
 for(let j=0;j<3;j++){let x=14,y=13+j*7,w=42-j*10
 for(let i=0;i<w;i++){let dy=y-Math.floor(i*.19);b(x+i,dy,1,9,ink);if(i<w-2){b(x+i,dy+1,1,6,'#51bac3');b(x+i,dy+1,1,4,'#fffad3')}}}
 for(let [x,y,n] of [[74,23,6],[119,52,9],[131,36,4],[159,82,6],[148,111,4],[101,32,3]]){spark(x,y,n+2,ink);spark(x,y,n,gold);spark(x,y,n-2,ivory)}
 c.restore()
 }
 for(let [r,color] of [[18,ink],[16,'#f48934'],[15,'#ffdf77'],[12,ink],[10,'#087085'],[8,'#23bbbf']])disk(180,19,r,color)
 for(let i=0;i<12;i++)b(179+Math.cos(i*Math.PI/6)*10,18+Math.sin(i*Math.PI/6)*10,2,2,ivory)
 b(179,12,2,8,ivory);for(let j=0;j<6;j++)b(179+j,18+Math.floor(j*.7),2,2,ivory);disk(180,19,2,gold)
 word('จิตวิญญาณ',70,45,242,['#fffddc','#ffefac','#ffcf5e','#ffad37'])
 word('คนตรวจเงินแผ่นดิน',111,35,316,['#fffbdf','#e7fffa','#94f6e8','#55d6db'])
 for(let j=0;j<29;j++){let d=Math.abs(14-j);b(55-d,134+j,250+2*d,1,ink);if(j>1&&j<27)b(58-d,134+j,244+2*d,1,'#bd4261')}
 b(62,128,236,39,ink);b(64,130,232,34,gold);b(66,132,228,30,'#87244d');b(66,132,228,21,'#bd3457')
 c.textAlign='center';c.font='700 22px Kanit';c.fillStyle=ink;c.fillText('ประตูแห่งกาลเวลา 700 ปี',180,156,202);c.fillStyle=ivory;c.fillText('ประตูแห่งกาลเวลา 700 ปี',180,154,202)
 spark(77,147,6,gold);spark(283,147,6,gold)
}
