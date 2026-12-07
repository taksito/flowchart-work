/* ===== Scratch exam: remedial score (answer: teacher's flowchart). Ask a score into the variable score;
   repeat until score > P or score = P { say 進行教學; ask again }; if score < G say <pass word> else say <great word>.
   Each student gets a variant from class + seat: P 55–65, G 75–85, pass word 剛好及格／剛好過關／剛好通過, great word 很棒／優秀／厲害.
   (A last line 您的成績是…恭喜你完成測驗 is no longer asked for; it is allowed but earns nothing.) Strict: a say line with a typo (close to the right words but not exact) costs 10 points each (spaces and commas aside),
   the variable must be called score; blocks alone are worth at most 40, the 8 test runs 60. ===== */
const EX_NORM=s=>String(s==null?'':s).replace(/[\s　]/g,'').replace(/[,，、]/g,'').replace(/[!！。.~～]+$/,'');
const EX_W={teach:'進行教學',great:'很棒',pass:'剛好及格',pre:'您的成績是',post:'恭喜你完成測驗'};
const EX_PASSW=['剛好及格','剛好過關','剛好通過'], EX_GREATW=['很棒','優秀','厲害'];
const EX_DEF={p:60,g:80,pass:'剛好及格',great:'很棒'};
/* the same class + seat always gets the same variant, so a regrade gives the same result */
function exVariantFor(cls,seat){
  const key=String(cls||'').trim()+'-'+Number(String(seat||'').trim());
  let h=2166136261; for(const ch of key){ h^=ch.codePointAt(0); h=Math.imul(h,16777619)>>>0; }
  const r=k=>{ h^=h>>>13; h=Math.imul(h,0x5bd1e995)>>>0; h^=h>>>15; h>>>=0; return h%k; };
  return {p:55+r(11),g:75+r(11),pass:EX_PASSW[r(3)],great:EX_GREATW[r(3)]};
}
function exVariantRandom(){ const r=k=>Math.floor(Math.random()*k); return {p:55+r(11),g:75+r(11),pass:EX_PASSW[r(3)],great:EX_GREATW[r(3)]}; }
function exVariantOf(work){
  const w=work||{}, ok=v=>v&&isFinite(v.p)&&isFinite(v.g)&&v.pass&&v.great;
  if(w.examTest&&ok(w.exV)) return w.exV;
  if(String(w.cls||'').trim()&&String(w.seat||'').trim()) return exVariantFor(w.cls,w.seat);
  return ok(w.exV)?w.exV:EX_DEF;
}
/* which line a message is meant to be: exact, or close enough to count as a typo (a typo costs 10 points, see below) */
function exLev(a,b){ a=[...a]; b=[...b]; const d=Array.from({length:a.length+1},(_,i)=>[i]); for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }
function exRole(msg,V){ V=V||EX_DEF; const n=EX_NORM(msg); if(!n) return {role:null,exact:false};
  for(const [k,w] of [['teach',EX_W.teach],['pass',V.pass],['great',V.great]]) if(n===w) return {role:k,exact:true};
  if(n.indexOf(EX_W.pre)===0&&n.slice(-EX_W.post.length)===EX_W.post) return {role:'done',exact:true};
  const near=[['teach',EX_W.teach,2],['pass',V.pass,2],['great',V.great,1]].map(([k,w,lim])=>({k,d:exLev(n,w),lim})).filter(x=>x.d<=x.lim).sort((a,b)=>a.d-b.d)[0];
  return near?{role:near.k,exact:false}:{role:null,exact:false}; }
function exCat(msg,V){ return exRole(msg,V).role; }
/* run with answers in order; after they run out the program gets 100, so a loop that never ends still stops */
function exRun(ws,answers,V){
  const r=sbRunFn(ws,(q,k)=>k<answers.length?answers[k]:'100');
  const cats=r.says.map(m=>exCat(m,V)), teach=cats.filter(c=>c==='teach').length, lastTeach=cats.lastIndexOf('teach');
  const result=cats.slice(lastTeach+1).find(c=>c==='great'||c==='pass')||null;
  const last=r.says.length?r.says[r.says.length-1]:'', odd=r.says.filter((s,i)=>cats[i]===null);
  return {...r,cats,teach,result,last,odd};
}
function exCases(V){ const P=V.p, G=V.g, up=x=>Math.min(100,x);
  return [{a:[up(G+10)],exp:'great'},{a:[P+5],exp:'pass'},{a:[G],exp:'great'},{a:[G-1],exp:'pass'},{a:[P],exp:'pass'},
    {a:[P-1,G-5],exp:'pass'},{a:[P-30,P-15,up(G+12)],exp:'great'},{a:[10,P],exp:'pass'}]; }
function exTests(ws,V){
  V=V||EX_DEF; const P=V.p, G=V.g, NAME={great:V.great,pass:V.pass};
  return exCases(V).map(c=>{
    const r=exRun(ws,c.a.map(String),V), n=c.a.length;
    const ok=!r.err&&r.asks.length===n&&r.teach===n-1&&r.result===c.exp&&!r.odd.length;
    let why='';
    if(r.err) why='程式停不下來：重複裡要再詢問一次成績';
    else if(r.odd.length) why=`說的話跟題目不一樣：「${r.odd[0]}」`;
    else if(r.asks.length<n) why=n>1?`只問了 ${r.asks.length} 次：不到 ${P} 分要在重複裡再詢問一次`:'要用 ask 詢問成績';
    else if(r.asks.length>n) why=c.a[n-1]===P?`剛好 ${P} 分已經及格，不用再教學（score > ${P} or score = ${P}）`:`問了 ${r.asks.length} 次：成績到 ${P} 分就要停止重複`;
    else if(r.teach!==n-1) why=r.teach<n-1?`不到 ${P} 分要說「進行教學」`:'及格的成績不用說「進行教學」';
    else if(!r.result) why=`重複結束後要說「${V.great}」或「${V.pass}」`;
    else if(r.result!==c.exp) why=c.exp==='great'?(c.a[n-1]===G?`${G} 分要說「${V.great}」（score < ${G} 才是${V.pass}）`:`${G} 分以上要說「${V.great}」`):`${P} 到 ${G-1} 分要說「${V.pass}」`;
    return {a:c.a,exp:NAME[c.exp],got:r.result?NAME[r.result]:(r.last||null),asks:r.asks.length,needAsks:n,teach:r.teach,last:r.last,ok,why,lab:`輸入 ${c.a.join('、')}`};
  });
}
function gradeScratchExam(work){
  const ws=work.workspace||{}, F=sbFacts(ws), items=[], bad=new Set(), V=exVariantOf(work), P=V.p, G=V.g;
  const add=(group,label,max,got,note)=>items.push({group,label,max,got:Math.max(0,Math.min(max,got)),note:note||''});
  const isScore=n=>String(n||'').trim()==='score';
  /* blocks: 40 */
  add('結構','有「當綠旗被點擊」',3,F.flags.length?3:0,F.flags.length?'':'程式要從「when ⚑ clicked 當綠旗被點擊」開始');
  add('結構','沒有散落的積木',2,F.loose.length?0:2,F.loose.length?`有 ${F.loose.length} 組積木沒有接在綠旗下面`:'');
  F.loose.forEach(b=>bad.add(b.id));
  const hasVar=F.varNames.some(isScore), stored=F.stores.some(isScore);
  add('變數','建立變數 score',2,hasVar?2:0,hasVar?'':'要建立一個叫 score 的變數（Make a Variable）');
  add('變數','把答案存進 score（set score to answer）',3,stored?3:0,stored?'':'詢問後用「set score to (answer)」把成績存到 score');
  const loops=F.inFlag.filter(b=>b.type==='sc_until'||b.type==='sc_repeat'||b.type==='sc_forever');
  const inLoop=[]; loops.forEach(l=>{ const d=l.inputs&&l.inputs.DO&&l.inputs.DO.block; if(d) sbWalk(d,b=>inLoop.push(b)); });
  const askOut=F.asks.some(b=>!inLoop.includes(b)), askIn=inLoop.some(b=>b.type==='sc_ask');
  add('輸入','先詢問一次成績',4,askOut?4:0,askOut?'':'重複之前先用「ask 詢問並等待」詢問成績');
  add('輸入','不及格時在重複裡再詢問一次',4,askIn?4:0,askIn?'':'在 repeat until 裡面再放一個「ask 詢問」');
  const nums=x=>{ const out=[]; if(x) sbWalk(x,y=>{ if(y.type==='sc_num') out.push(sbNum(sbField(y,'NUM'))); if(y.type==='sc_text'&&isFinite(Number(sbField(y,'TEXT')))&&String(sbField(y,'TEXT')).trim()!=='') out.push(Number(sbField(y,'TEXT'))); }); return out; };
  const usesScore=x=>{ let k=false; if(x) sbWalk(x,y=>{ if(y.type==='sc_var'&&isScore(sbVarOf(y,F.names))) k=true; }); return k; };
  const until=loops.find(b=>b.type==='sc_until'), cond=until&&sbIn(until,'COND');
  const c60=!!cond&&usesScore(cond)&&nums(cond).some(v=>v===P-1||v===P);
  add('判斷','使用重複直到（repeat until）',4,until?4:0,until?'':`用「repeat until 重複直到」：成績不到 ${P} 就一直重複`);
  add('判斷',`重複的條件：score > ${P} or score = ${P}`,3,c60?3:0,c60?'':`重複的條件要用 score 和 ${P} 比較：score > ${P} or score = ${P}`);
  const ifAfter=F.inFlag.filter(b=>b.type==='sc_ifelse'&&!inLoop.includes(b));
  const if80=ifAfter.some(b=>{ const c=sbIn(b,'COND'); return usesScore(c)&&nums(c).some(v=>v===G-1||v===G); });
  add('判斷','重複結束後用「如果…否則」',4,ifAfter.length?4:0,ifAfter.length?'':'重複結束後用「if … else 如果…否則」');
  add('判斷',`如果的條件：score < ${G}`,3,if80?3:0,if80?'':`如果的條件用 score 和 ${G} 比較：score < ${G} 說${V.pass}，否則說${V.great}`);
  const sayIn=b=>b.type==='sc_say'||b.type==='sc_saysecs';
  const sayText=b=>{ const t=[]; sbWalk(sbIn(b,'MSG')||{},x=>{ if(x.type==='sc_text') t.push(String(sbField(x,'TEXT')||'')); }); return t.join(''); };
  const allSays=F.inFlag.filter(sayIn), loopSays=inLoop.filter(sayIn);
  const teachIn=loopSays.some(b=>exCat(sayText(b),V)==='teach');
  const hasGreat=allSays.some(b=>exCat(sayText(b),V)==='great'), hasPass=allSays.some(b=>exCat(sayText(b),V)==='pass');
  add('輸出','重複裡說「進行教學」',4,teachIn?4:0,teachIn?'':'在 repeat until 裡說「進行教學」');
  add('輸出',`說「${V.pass}」和「${V.great}」`,4,(hasPass?2:0)+(hasGreat?2:0),hasPass&&hasGreat?'':`if 裡說「${V.pass}」，else 裡說「${V.great}」`);
  /* typos: every say line whose words are close to this student's words but not exactly right costs 10 points */
  const typos=allSays.map(sayText).filter(t=>{ const r=exRole(t,V); return r.role&&r.role!=='done'&&!r.exact; });
  /* test runs: 60 */
  const full=exTests(ws,V), fp=full.filter(t=>t.ok).length;
  add('執行測試','執行測試（8 組輸入，每組 7.5 分）',60,60*fp/full.length,`${fp} / ${full.length} 題正確`);
  const CJK=/[㐀-鿿]/; const units=[...F.texts,...F.varNames]; const zh=units.filter(t=>CJK.test(t));
  const english=units.length?Math.round(100*(units.length-zh.length)/units.length):0;
  const groups={}; items.forEach(i=>{ if(i.group==='文字') return; const g=groups[i.group]||(groups[i.group]={got:0,max:0}); g.got+=i.got; g.max+=i.max; });
  if(typos.length) items.push({group:'文字',label:'說的話打錯字（一行扣 10 分）',max:0,got:-10*typos.length,note:'打錯字：'+typos.map(t=>'「'+t+'」').join('、')+'，應該是「進行教學」「'+V.pass+'」「'+V.great+'」'});
  const total=Math.max(0,Math.round(items.reduce((s,i)=>s+i.got,0)));
  const fixes=typos.length?[items[items.length-1].note]:[]; items.filter(i=>i.group!=='文字'&&i.got<i.max-1e-9&&i.note&&!/題正確$/.test(i.note)).forEach(i=>fixes.push(i.note));
  full.filter(t=>!t.ok&&t.why).slice(0,2).forEach(t=>fixes.push(`${t.lab}：${t.why}`));
  const level=total>=90?'優秀':total>=75?'良好':total>=60?'及格':'需加強';
  return {task:'exam',variant:V,total,level,items,groups,logic:[],full,fixes:[...new Set(fixes)],bad:[...bad],passed:total>=100,english,zhWords:[],enTips:[],facts:F};
}
function feedbackScratchExam(work,g){
  if(g.passed) return {en:'All 8 tests passed.',zh:'8 組測試全部通過。'};
  return {en:`${g.full.filter(t=>t.ok).length} of 8 tests passed.`,zh:g.fixes.slice(0,3).join('；')||'請檢查程式。'};
}
(function(){
  const _taskOf=taskOf, _grade=gradeTask, _fb=feedbackTask;
  taskOf=function(w){ if(w&&w.task==='exam') return 'exam'; return _taskOf(w); };
  gradeTask=function(w){ return taskOf(w)==='exam'?gradeScratchExam(w):_grade(w); };
  feedbackTask=function(w,g){ return (g&&g.task||taskOf(w))==='exam'?feedbackScratchExam(w,g):_fb(w,g); };
})();
if(typeof module!=='undefined') Object.assign(module.exports,{gradeScratchExam,feedbackScratchExam,exVariantFor,exVariantOf,exCat,exRun,exTests,gradeTask,feedbackTask,taskOf});
