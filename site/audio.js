// Music is scheduled on the audio clock in eighth notes. Each row has a key,
// tempo, four chords, lead phrase, and a change of colour on the second pass.
const Sound=(()=>{
 const tunes=[
 [0,104,[0,5,9,7],[12,16,19,21,19,-1,16,14,17,-1,21,24,21,19,17,-1,16,12,9,12,16,-1,21,19,14,-1,11,14,19,16,14,-1]],
 [5,96,[0,9,5,7],[16,-1,19,21,24,-1,21,19,16,12,9,-1,12,16,19,-1,21,-1,17,16,12,-1,14,16,19,14,11,14,12,-1,-1,-1]],
 [2,112,[9,5,0,7],[9,12,16,-1,21,19,16,12,17,21,24,-1,21,17,16,14,12,-1,19,16,24,19,16,-1,14,11,14,19,23,-1,19,14]],
 [7,118,[0,7,9,5],[12,16,19,-1,16,19,24,19,23,19,14,-1,11,14,19,-1,21,16,12,16,21,-1,24,21,17,12,17,21,19,17,16,14]],
 [3,108,[0,5,2,7],[19,-1,16,12,14,16,19,-1,21,17,12,-1,17,21,24,-1,14,17,21,17,14,-1,12,14,11,14,19,23,26,23,19,-1]],
 [0,124,[9,2,5,7],[21,16,-1,12,16,-1,19,21,26,21,17,-1,14,17,21,-1,24,21,17,16,17,-1,21,24,23,19,-1,14,19,23,26,19]],
 [2,132,[0,9,5,7],[12,19,16,19,24,-1,19,16,21,16,12,9,12,16,21,-1,17,12,17,21,24,21,19,17,19,-1,14,11,14,19,23,19]],
 [0,120,[0,5,7,0],[0,7,12,14,16,12,19,16,7,12,14,19,21,19,14,12,16,19,21,24,23,19,16,12,14,16,19,14,12,7,12,-1]]
 ]
 let master,music,effects,bgm,noise,key='',next=0,index=0,duck=0,lastFoot=0,paused=false
 const gain=(dest,v=1)=>{let g=ac.createGain();g.gain.value=v;g.connect(dest);return g}
 function set(g,v,d=.025){g.gain.setTargetAtTime(v,ac.currentTime,d)}
 function init(){
  if(master)return
  ac=new (window.AudioContext||window.webkitAudioContext)()
  const comp=ac.createDynamicsCompressor()
  comp.threshold.value=-13;comp.knee.value=9;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.16
  // Round off loud transients when several rewards sound together.
  const safety=ac.createWaveShaper()
  safety.curve=Float32Array.from({length:4097},(_,i)=>{
   const x=i/2048-1,u=Math.abs(x)
   return u<.6?x:Math.sign(x)*(.6+.34*Math.tanh((u-.6)/.34))
  })
  comp.connect(safety).connect(ac.destination)
  master=gain(comp,0);music=gain(master);effects=gain(master)
  noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate)
  const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  setInterval(pump,35)
 }
 function mix(){
  if(!master)return
  set(master,voice&&!document.hidden?1:0,.012)
  set(music,prefs.music?prefs.bgm/100:0)
  set(effects,prefs.sfx/100)
 }
 function enable(on,remember=true){
  try{
   if(on){init();ac.resume().catch(()=>{})}
   voice=on
   if(remember){prefs.sound=on;storePrefs()}
   mix();if(on)pump()
  }catch{voice=false}
  let b=$('[data-a=sound]');if(b)b.innerHTML=icon(voice?'on':'off');labels()
 }
 function tone(dest,t,n,d,v,type='triangle',slide=0){
  if(!dest||v<=0)return
  let env=gain(dest,0),o,src
  if(type==='noise'){
   o=ac.createBufferSource();o.buffer=noise
   src=ac.createBiquadFilter();src.type='bandpass';src.frequency.value=n;src.Q.value=.8;o.connect(src)
  }else{
   src=o=ac.createOscillator();o.type=type
   let f=220*2**(n/12);o.frequency.setValueAtTime(f,t)
   if(slide)o.frequency.exponentialRampToValueAtTime(f*2**(slide/12),t+d*.78)
  }
  src.connect(env)
  const a=env.gain;a.setValueAtTime(0,t);a.linearRampToValueAtTime(v,t+.006);a.exponentialRampToValueAtTime(.0001,t+d)
  o.start(t);o.stop(t+d+.005);o.onended=()=>{o.disconnect();src.disconnect();env.disconnect()}
 }
 function beat(id,era,i,t,dt){
  let [root,,chords,phrase]=tunes[id],k=i%8,bar=Math.floor(i/8)%4,alt=i%64>=32
  if(id>=6)root+=era
  const chord=chords[bar],minor=chord===9||chord===2,tri=[0,minor?3:4,7,12]
  let note=phrase[i%32]
  if(alt&&note>=0&&k>=5)note=chord+tri[[1,2,0][k-5]]+12
  const play=(n,l,v,type='triangle',off=0,slide=0)=>tone(bgm,t+off,n+root,l*dt,v,type,slide)
  if(note>=0){
   let length=phrase[(i+1)%32]<0?4.6:2.55
   play(note,length,.265,id===1?'sine':'triangle')
   play(note+12,1.15,id===5||id===6?.044:.028,'square')
   if(id===1||id===2||id===7)play(note+12,2.2,.061,'sine',dt*.65)
  }
  if(k===0||k===4||k===6&&id>=3){
   let bass=chord-12+(k===4?7:0)
   play(bass,4.1,.32,'sine');play(bass+12,2.25,.095)
  }
  if(k%2===1||id===5)play(chord+tri[[0,1,2,3,2,1,0,2][k]],2.9,.122)
  if(!k||k===4)for(let j of tri.slice(0,3))play(chord+j,6,.051,'sine')
  if(k===0||k===4||id===6&&k===7)play(-3-root,.84,.32,'sine',0,-16)
  if(k===2||k===6){
   tone(bgm,t,id===1?1050:2050,.16,.18,'noise')
   play(-1,.57,.14,'triangle',0,-6)
  }
  if(k%2||id>=5)tone(bgm,t,6800,k===7?.16:.075,k%2?.104:.052,'noise')
 }
 function pump(){
  if(!voice||document.hidden||ac.state!=='running')return
  const active=D.open,film=active&&D.classList.contains('movie'),game=active&&D.classList.contains('stageGame')
  const silent=!prefs.music||!prefs.bgm||active&&D.querySelector('.chord')||film&&paused
  let id=film?7:game||active&&D.matches('.puzzle,.gacha,.lobby,.outcome')?6:inWorld?s.era+1:0
  let era=film?Number(D.dataset.song||0):game?Math.floor(Number(D.className.match(/\bj(\d+)\b/)?.[1]||0)/3):inWorld?s.era:0
  let code=silent?'silence':id+'-'+era,now=ac.currentTime
  if(key!==code){
   if(bgm){let old=bgm;set(old,0,.026);setTimeout(()=>old.disconnect(),230)}
   key=code;next=now+.024;index=0;bgm=gain(music,0)
  }
  if(silent)return
  const amt=active&&D.classList.contains('reader')?.23:now<duck?.27:active&&D.classList.contains('story')?.58:1
  if(bgm.level!==amt){bgm.level=amt;set(bgm,amt,.04)}
  if(next<now)next=now+.008
  const dt=30/tunes[id][1]
  while(next<now+.115){beat(id,era,index++,next,dt);next+=dt}
 }
 function fx(kind,i=0){
  if(!voice||!effects||!prefs.sfx||document.hidden)return
  const t=ac.currentTime
  const p=(n,d=.25,v=.26,type='triangle',delay=0,bend=0)=>tone(effects,t+delay,n,d,v,type,bend)
  const run=(notes,gap=.07,len=.3,v=.24,type='triangle')=>notes.forEach((n,j)=>p(n,len,v,type,j*gap))
  switch(kind){
   case 'bell':duck=t+.52;p(i,.85,.37,'sine');p(i+12,.49,.14,'sine');p(i+19,.29,.064,'sine');break
   case 'win':duck=t+1.05;run([7,12,16,19,24,28,31],.093,.57,.3);run([-5,0,4,7,12],.14,.78,.2,'sine');p(6400,.45,.16,'noise',.5);break
   case 'good':run([12,19,24],.065,.27,.23);break
   case 'bad':p(5,.34,.21,'triangle',0,-7);p(1,.32,.19,'triangle',.12,-6);break
   case 'water':p(1100,.32,.25,'noise');p(-5,.17,.25,'sine',0,18);p(4,.15,.22,'sine',.09,11);break
   case 'coin':run([19,26],.056,.41,.28,'sine');p(31,.23,.09);break
   case 'paper':p(2300,.14,.19,'noise');p(900,.16,.14,'noise',.04);p(5,.15,.19);break
   case 'scan':p(7,.22,.17,'sine',0,15);p(24,.13,.13,'triangle',.1);break
   case 'plant':p(-3,.24,.32,'sine',0,15);p(13,.2,.23,'sine',.06,7);break
   case 'combo':run([7,12,16,19].map(n=>n+Math.min(i,6)),.047,.32,.27);break
   case 'spin':duck=t+1;for(let j=0;j<10;j++){p(6+j*2,.18,.26,'triangle',j*.087);p(2400,.084,.17,'noise',j*.087)}p(-4,.32,.32,'sine',.93,14);break
   case 'foot':if(t-lastFoot>.28){lastFoot=t;p(680,.093,.095,'noise');p(-4,.09,.105,'sine',0,-8)}break
   case 'gate':duck=t+.7;p(-5,.77,.29,'sine',0,28);run([7,12,16,19,24],.075);break
   case 'tap':p(8,.142,.24,'triangle',0,6);break
   default:p(12,.125,.2,'triangle',0,-4)
  }
 }
 function game(j,a){
  if(j===2&&a.startsWith('v'))return
  if(/^(v\d|plus|minus|mark|size)/.test(a))fx(['tap','paper','bell','paper','coin','paper','tap','coin','water','paper','coin','paper','scan','scan','plant'][j])
  else fx('click')
 }
 document.addEventListener('visibilitychange',()=>{if(master){mix();if(!document.hidden&&voice)ac.resume().catch(()=>{})}})
 document.addEventListener('click',e=>{
  let a=e.target.closest('button')?.dataset.a
  if(voice&&ac?.state!=='running')ac?.resume().catch(()=>{})
  if(!voice&&prefs.sound!==false&&(['start','new','arc:open','saves'].includes(a)||a==='options'&&prefs.sound===true))enable(true,false)
 },true)
 return {enable,mix,fx,game,pause(v){paused=v},refresh:pump}
})()
