// Movement in CSS pixel units. Keyboard and pointer share acceleration and braking.
const anchors=[[.19,.725],[.495,.653],[.805,.728],[.68,.926]]
let velocity=[0,0],follow=-1,contact=-1,trail=[],townClock=0,actors=[],walkClock=0
function resetMotion(){velocity=[0,0];follow=-1;contact=-1;trail=[];target=null;townClock=0;keys.clear()}
const clamp=(x,l,h)=>Math.max(l,Math.min(x,h))
function move(x,y){follow=-1;target=[clamp(x,.077,.924),clamp(y,.63,.95)]}
function approach(i){D.close();keys.clear();follow=i;target=pos[i].slice()}
function release(){keys.clear();target=null;follow=-1;velocity=[0,0]}
function navigate(dt,W,H,time){
 const active=!D.open
 if(active)townClock+=dt
 for(let i=0;i<3;i++){
 const p=pos[i],a=anchors[i],node=$('.map [data-a=go'+i+']')
 if(!node)continue
 const near=Math.hypot((p[0]-hero[0])*W,(p[1]-hero[1])*H)<Math.min(105,W*.205)
 let o=actors[i]??={dir:1,walking:false,clock:0}
 o.walking=false
 if(active&&!near&&i!==follow&&!prefs.quiet&&!node.matches(':active')){
 o.clock+=dt
 let phase=o.clock*(.75+.07*i)+i*1.9,d=clamp(Math.sin(phase)*1.3,-1,1)
 let dx=a[0]+d*(i===1?.074:.085)-p[0],dy=a[1]+.024*Math.sin(phase*1.7)-p[1]
 let len=Math.hypot(dx*W,dy*H)
 if(len>.26){let k=Math.min(1,dt*Math.min(71,W*.11)/len);p[0]+=dx*k;p[1]+=dy*k;o.walking=len*k>.23;if(Math.abs(dx*W)>.5)o.dir=Math.sign(dx)}
 }else if(near||i===follow)o.dir=hero[0]<p[0]?-1:1
 node.style.left=(p[0]*100)+'%';node.style.top=(p[1]*100)+'%'
 }
 if(!active)return
 const held=k=>keys.has(k)?1:0
 let ax=held('ArrowRight')-held('ArrowLeft'),ay=held('ArrowDown')-held('ArrowUp'),keyMove=ax||ay
 if(keyMove){follow=-1;target=null}
 if(follow>=0)target=pos[follow].slice()
 let maxSpeed=clamp(W*.52,200,490)*[.72,1,1.42][prefs.speed],tx=0,ty=0
 if(keyMove){let len=Math.hypot(ax,ay);tx=ax/len*maxSpeed;ty=ay/len*maxSpeed}
 else if(target){
 let dx=(target[0]-hero[0])*W,dy=(target[1]-hero[1])*H,d=Math.hypot(dx,dy)
 let v=Math.min(maxSpeed,Math.sqrt(2*maxSpeed*5*d),d*10)
 if(d<2){target=null;velocity=[0,0]}else{tx=dx/d*v;ty=dy/d*v}
 }
 const alpha=1-Math.exp(-dt*(target?15:12))
 velocity[0]+=(tx-velocity[0])*alpha;velocity[1]+=(ty-velocity[1])*alpha
 if(Math.abs(velocity[0])>8)facing=Math.sign(velocity[0])
 let x=clamp(hero[0]+velocity[0]*dt/W,.07,.93),y=clamp(hero[1]+velocity[1]*dt/H,.63,.957)
 const speed=Math.hypot(velocity[0],velocity[1]),progress=Math.hypot((x-hero[0])*W,(y-hero[1])*H)
 if(progress>.08&&speed>18)Sound.fx("foot")
 hero=[x,y]
 let radius=clamp(W*.054,42,75)
 for(let i=0;i<4;i++){
 if(i==3&&s.loot.includes(s.era))continue
 let dx=(pos[i][0]-x)*W,dy=(pos[i][1]-y)*H,d=Math.hypot(dx,dy*1.22)
 if(i===contact&&d>radius*1.44)contact=-1
 if(d<=radius&&(follow===i||(follow===-1&&i!==contact&&prefs.autoTalk&&speed>5&&progress>.03&&velocity[0]*dx+velocity[1]*dy>0))){
 contact=i;release();facing=dx>0?1:-1;interact(i);return
 }}
 if(progress>.2){walkClock+=progress;let f=trail.at(-1);if(!f||Math.hypot((f[0]-x)*W,(f[1]-y)*H)>13){trail.push([x,y]);if(trail.length>6)trail.shift()}}
 let dx=(old[0]-x)*W,dy=(old[1]-y)*H,d=Math.hypot(dx,dy)||1,spacing=clamp(W*.09,54,99)
 let goal=trail.length>=4&&speed>12?trail[Math.max(0,trail.length-5)]:[x+(x<.22?1:x>.8?-1:dx>0?1:-1)*spacing/W,y+.017]
 let k=1-Math.exp(-dt*8)
 old[0]+=k*(goal[0]-old[0]);old[1]+=k*(goal[1]-old[1])
 if(d<spacing*.65&&speed<15)old[0]+=Math.sign(dx||1)*k*(spacing*.65-d)/W
 old[0]=clamp(old[0],.06,.94);old[1]=clamp(old[1],.63,.965)
}
function keyFor(e){return {w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight'}[e.key.toLowerCase()]||e.key}
addEventListener('keydown',e=>{
 if(!inWorld||D.open||e.altKey||e.ctrlKey||e.metaKey)return
 let k=keyFor(e)
 if(k.startsWith('Arrow')){e.preventDefault();keys.add(k)}
 if((k===' '||k==='e')&&!e.repeat){e.preventDefault();let el=$('.map');approach(pos.map(([x,y],i)=>[i,Math.hypot((hero[0]-x)*el.offsetWidth,(hero[1]-y)*el.offsetHeight)]).filter(([i])=>i!=3||!s.loot.includes(s.era)).sort((a,b)=>a[1]-b[1])[0][0])}
})
addEventListener('keyup',e=>keys.delete(keyFor(e)))
addEventListener('blur',release)
