(()=>{
 const game=document.currentScript.dataset.game
 if(!['hongligame.pages.dev','yaohongli3690-web.github.io'].includes(location.hostname)||navigator.webdriver||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||!window.crypto?.getRandomValues)return
 const q=new URLSearchParams(location.search)
 if(q.has('range')||q.get('mode')==='three'||q.has('preview'))return
 const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
 const source=(q.get('utm_source')||'').toLowerCase(),code=q.get('src')||''
 const src=/^[yftiv]7[1-6]$/.test(code)?code[0]:new Map([['youtube','y'],['yt','y'],['tiktok','t'],['facebook','f'],['instagram','i'],['trailer','v'],['video','v']]).get(source)||(/^(video|shorts)$/.test(q.get('utm_medium'))?'v':'?')
 let uid=token(),rid=token(),stage=0,active=false,done=false
 const key='play.browser.'+game
 try{
  const prev=localStorage.getItem(key)||(/^(night-loading|line-armor|armor-tactics)$/.test(game)?localStorage.getItem('arcade-visitor'):null)
  if(prev&&/^[0-9a-f]{32}$/.test(prev))uid=prev
  localStorage.setItem(key,uid)
 }catch{}
 const sent=new Set()
 function send(kind){
  if(sent.has(kind))return
  sent.add(kind)
  try{fetch('https://hongligame.pages.dev/api/steps',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,body:JSON.stringify({game,uid,rid,stage,src,kind})}).catch(()=>{})}catch{}
 }
 send('visit')
 window.playStats={
  round(n){if(!Number.isInteger(n)||n<1)return;rid=token();stage=n;active=done=false;sent.clear();send('start')},
  action(){if(stage&&!done){active=true;send('action')}},
  learned(){if(active)send('learned')},
  end(win){if(active&&!done){done=true;send(win?'win':'loss')}}
 }
})()
