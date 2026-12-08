/* ===== Sign in with 新北市教育局 OpenID (校務行政帳號); the Apps Script checks it with the OpenID server ===== */
function NtpcLogin(o){
  /* One sign-in is shared by every page and tab of this site (localStorage). Students stay signed in for one class period
     (CLASS_MIN minutes from signing in), then sign in again, so the next class on the same computer starts signed out. */
  const SK='ntpc-v2', OLD='ntpc-v1', CLASS_MIN=50, OP='https://openid.ntpc.edu.tw/OpenId/Provider', ANY='http://specs.openid.net/auth/2.0/identifier_select';
  const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const MSG={login_off:'Sign-in is not turned on yet. Tell your teacher. 老師的雲端程式還沒開啟登入功能。',
    login_required:'Sign in first. 請先用校務行政帳號登入。',
    bad_token:'Sign-in failed. Try again. 登入失敗，請再登入一次。', login_expired:'Sign-in expired. Sign in again. 登入過期了，請再登入一次。',
    ntpc_cancel:'You cancelled the sign-in. 你取消了登入。',
    not_school:'This account is not from our school. 這個帳號不是本校的學生或老師。',
    bad_openid:'Sign-in could not be checked. Try again. 登入驗證失敗，請再登入一次。',
    ntpc_no_data:'Your name was not shared. Press 同意 on the sign-in page. 沒有收到姓名資料，請在授權畫面按「同意」。',
    ntpc_no_class:'Your class and seat are missing. Tell your teacher. 校務行政系統裡沒有你的班級座號，請告訴老師。',
    server_error:'The server had a problem. Try again. 雲端程式出錯了，請再試一次。'};
  const end=u=>Math.min(Number(u.exp)*1000, Number(u.until)||Infinity);
  const ok=u=>u&&u.token&&end(u)>Date.now()+60000?u:null;
  const stamp=u=>{ if(u&&!u.until) u.until=(u.role&&u.role!=='學生')?Number(u.exp)*1000:Date.now()+CLASS_MIN*60000; return u; };
  const read=()=>{ try{ return ok(JSON.parse(localStorage.getItem(SK)||'null')); }catch(err){ return null; } };
  const write=u=>{ try{ if(u) localStorage.setItem(SK,JSON.stringify(u)); else localStorage.removeItem(SK); }catch(err){} };
  let user=read(), note='', popup=null, watch=null, busy=false;
  try{ sessionStorage.removeItem(OLD); }catch(err){}
  if(!user) write(null);
  /* back from a sign-in in this same window: …#ntpc=… */
  const h=location.hash.match(/[#&]ntpc=([\w-]+)/);
  if(h){
    try{ const d=JSON.parse(decodeURIComponent(escape(atob(h[1].replace(/-/g,'+').replace(/_/g,'/')))));
      if(d&&d.type==='ntpc-login'){ if(d.ok&&ok(d.user)){ user=stamp(d.user); write(user); } else note=MSG[d.error]||'Sign-in failed. 登入失敗。'; } }catch(err){}
    try{ history.replaceState(null,'',location.href.split('#')[0]); }catch(err){}
  }
  function done(){ busy=false; clearInterval(watch); watch=null; }
  function setUser(u,quiet){ user=u?stamp(u):null; done(); if(!quiet) write(user); render(); if(user&&o.onUser) o.onUser(user); if(!user&&o.onOut) o.onOut(); }
  function status(t,bad){ const s=o.box&&o.box.querySelector('.gst'); if(s){ s.textContent=t||''; s.classList.toggle('err',!!bad); } }
  function authUrl(){
    const back=o.url+'?back='+encodeURIComponent(location.href.split('#')[0]);
    return OP+'?'+new URLSearchParams({'openid.ns':'http://specs.openid.net/auth/2.0','openid.mode':'checkid_setup','openid.claimed_id':ANY,'openid.identity':ANY,
      'openid.return_to':back,'openid.realm':o.url,'openid.ns.sreg':'http://openid.net/extensions/sreg/1.1','openid.sreg.required':'fullname,email,country,language,timezone'});
  }
  function start(){
    if(busy&&popup&&!popup.closed){ try{ popup.focus(); }catch(err){} return; }
    const u=authUrl(); popup=window.open(u,'ntpc-login','width=560,height=720');
    if(!popup){ status('Opening the sign-in page… 正在前往登入頁…'); location.href=u; return; }   // pop-ups blocked: sign in in this window and come back
    busy=true; render(); status('Sign in in the new window. It may take a few seconds after you press 登入. 請在跳出的視窗登入；按下登入後要等幾秒，請不要重複按。');
    clearInterval(watch); const t0=Date.now(); let cut=false;
    watch=setInterval(()=>{ const u2=read(); if(u2){ setUser(u2,true); return; }
      let closed=false; try{ closed=popup.closed; }catch(err){}
      if(closed&&Date.now()-t0<2500) cut=true;   // the sign-in site can cut the link to its window at once: then "closed" says nothing
      if((closed&&!cut)||Date.now()-t0>180000){ done(); render(); status('No sign-in yet. If you finished signing in, wait a moment; otherwise press the button again. 還沒收到登入結果：剛登入完請稍等幾秒，沒有的話請再按一次。',true); } },700);
  }
  window.addEventListener('message',ev=>{
    const d=ev.data; if(!d||d.type!=='ntpc-login') return;
    if(!/^https:\/\/([\w-]+\.)*(googleusercontent\.com|script\.google\.com)$/.test(ev.origin)) return;
    if(d.ok&&ok(d.user)) setUser(d.user); else { done(); render(); status(MSG[d.error]||('Sign-in failed. 登入失敗。'+(d.error?`（${e(d.error)}）`:'')),true); }
  });
  /* signed in or out in another tab of this site */
  window.addEventListener('storage',ev=>{ if(ev.key!==SK) return; const u2=read();
    if(u2&&(!user||u2.token!==user.token)) setUser(u2,true); else if(!u2&&user) setUser(null,true); });
  /* the class period is over: sign out on this computer */
  setInterval(()=>{ if(user&&!ok(user)){ setUser(null); status(MSG.login_expired,true); } },30000);
  function left(){ const m=Math.round((end(user)-Date.now())/60000); return m>0&&m<=CLASS_MIN?` · ${m} 分鐘後自動登出`:''; }
  function render(){
    const b=o.box; if(!b) return;
    if(user){ b.innerHTML=`<div class="glogin on"><span class="gok">✓</span><span class="gwho"><b>${e(user.student||user.name)}</b><small>新北市 OpenID · ${e(user.email)}${user.role&&user.role!=='學生'?' · '+e(user.role):''}${left()}</small><small>Not you? Press Sign out. 不是你嗎？請按「登出」。</small></span><button type="button" class="btn" data-gout>Sign out 登出</button></div>`;
      b.querySelector('[data-gout]').onclick=()=>setUser(null); return; }
    b.innerHTML=`<div class="glogin"><p>${o.optional?'Sign in with your school account (you can also skip it and type your name below). 可以用新北市校務行政帳號登入，班級姓名會自動帶入，也能查自己的成績；不登入就在下面填寫班級座號姓名。':'Sign in with your school account first. 請先用新北市校務行政系統的帳號密碼登入（OpenID）。'}</p><div class="gbtn"><button type="button" class="btn primary" data-gin${busy?' disabled':''}>${busy?'Signing in… 登入中…':'新北市 OpenID 登入 Sign in'}</button></div><span class="status gst"></span></div>`;
    b.querySelector('[data-gin]').onclick=start;
    if(note){ status(note,true); note=''; }
  }
  if(user&&o.onUser) setTimeout(()=>o.onUser(user),0);
  return {
    user:()=>user,
    token:()=>user&&ok(user)?user.token:null,
    expired:()=>{ setUser(null); status(MSG.login_expired,true); },
    message:k=>MSG[k],
    start,
    render
  };
}
/* ===== Sign in with the school Google account; the Apps Script looks the student up in the roster ===== */
function GLogin(o){
  const SK='glogin-v1', domain=String(o.domain||'').trim();
  const e=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let user=null, ready=false, waiting=false;
  try{ const s=JSON.parse(sessionStorage.getItem(SK)||'null'); if(s&&s.exp*1000>Date.now()+60000) user=s; }catch(err){}
  const MSG={not_in_roster:'This account is not on the class list. Tell your teacher. 名單裡找不到這個帳號，請告訴老師。',
    bad_domain:`Use your school account${domain?' (@'+domain+')':''}. 請用學校的帳號登入${domain?'（@'+domain+'）':''}。`,
    no_roster:'Your teacher has not added the class list yet. 老師還沒放學生名單。',
    login_off:'Sign-in is not turned on yet. Tell your teacher. 老師的雲端程式還沒開啟登入功能。',
    login_required:'Sign in first. 請先用學校帳號登入。',
    bad_token:'Sign-in failed. Try again. 登入失敗，請再試一次。', login_expired:'Sign-in expired. Sign in again. 登入過期了，請再登入一次。'};
  function setUser(u){ user=u; try{ if(u) sessionStorage.setItem(SK,JSON.stringify(u)); else sessionStorage.removeItem(SK); }catch(err){} render(); if(u&&o.onUser) o.onUser(u); if(!u&&o.onOut) o.onOut(); }
  function status(t,bad){ const s=o.box.querySelector('.gst'); if(s){ s.textContent=t||''; s.classList.toggle('err',!!bad); } }
  function render(){
    const b=o.box; if(!b) return;
    if(user){ b.innerHTML=`<div class="glogin on"><span class="gok">✓</span><span class="gwho"><b>${e(user.student)}</b><small>${e(user.email)}</small></span><button type="button" class="btn" data-gout>Sign out 登出</button></div>`;
      b.querySelector('[data-gout]').onclick=()=>{ try{ google.accounts.id.disableAutoSelect(); }catch(err){} setUser(null); }; return; }
    b.innerHTML=`<div class="glogin"><p>Sign in with your school Google account first. 請先用學校的 Google 帳號登入${domain?'（…@'+e(domain)+'）':''}。</p><div class="gbtn"></div><span class="status gst"></span></div>`;
    if(ready) button(); else load();
  }
  function button(){ const el=o.box.querySelector('.gbtn'); if(!el) return; try{ google.accounts.id.renderButton(el,{type:'standard',theme:'outline',size:'large',text:'signin_with',shape:'pill',locale:'zh-TW'}); }catch(err){ status('Could not show the sign-in button. 無法顯示登入按鈕。',true); } }
  function load(){
    if(waiting) return; waiting=true;
    const s=document.createElement('script'); s.src='https://accounts.google.com/gsi/client'; s.async=true;
    s.onload=()=>{ try{ const opt={client_id:o.clientId,callback:onCred,auto_select:false,cancel_on_tap_outside:true,ux_mode:'popup'}; if(domain) opt.hd=domain; google.accounts.id.initialize(opt); ready=true; button(); }catch(err){ status('Sign-in is not available. 無法使用登入。',true); } };
    s.onerror=()=>status('Cannot reach Google. Check the internet. 連不上 Google，請確認網路。',true);
    document.head.appendChild(s);
  }
  async function onCred(resp){
    status('Checking… 確認中…');
    try{ const r=await fetch(o.url,{method:'POST',body:JSON.stringify({action:'whoami',idToken:resp.credential})}); const res=await r.json();
      if(res&&res.ok){ setUser({cls:res.who.cls,seat:res.who.seat,name:res.who.name,student:res.who.student,email:res.email,exp:res.exp,token:resp.credential}); return; }
      const m=MSG[res&&res.error]||('Sign-in failed. 登入失敗。'+(res&&res.error?`（${res.error}）`:''));
      status(m+(res&&res.email?' '+res.email:''),true);
    }catch(err){ status('Cannot reach Google Drive. 連不上雲端。',true); }
  }
  return {
    user:()=>user,
    token:()=>user&&user.exp*1000>Date.now()+30000?user.token:null,
    expired:()=>{ setUser(null); status(MSG.login_expired,true); },
    message:k=>MSG[k],
    render
  };
}

/* ===== A random code for this computer's browser, made once and remembered (e.g. PC-7F3K) ===== */
function flowDeviceId(){
  const K='flowchart-device-id';
  try{ const v=localStorage.getItem(K); if(/^PC-[A-Z0-9]{4}$/.test(v||'')) return v; }catch(e){}
  const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let r=new Uint8Array(4); try{ crypto.getRandomValues(r); }catch(e){ r=r.map(()=>Math.floor(Math.random()*256)); }
  const id='PC-'+[...r].map(x=>A[x%A.length]).join('');
  try{ localStorage.setItem(K,id); }catch(e){}
  return id;
}
