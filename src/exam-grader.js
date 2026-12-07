/* ===== Scratch exam: remedial score (answer: teacher's flowchart). Ask a score into the variable score;
   repeat until score > 60 or score = 60 { say 進行教學; ask again }; if score < 80 say 剛好及格 else say 很棒.
   (A last line 您的成績是…恭喜你完成測驗 is no longer asked for; it is allowed but earns nothing.) Strict: a say line with a typo (close to the right words but not exact) costs 10 points each (spaces and commas aside),
   the variable must be called score; blocks alone are worth at most 40, the 8 test runs 60. ===== */
const EX_NORM=s=>String(s==null?'':s).replace(/[\s　]/g,'').replace(/[,，、]/g,'').replace(/[!！。.~～]+$/,'');
const EX_W={teach:'進行教學',great:'很棒',pass:'剛好及格',pre:'您的成績是',post:'恭喜你完成測驗'};
/* which line a message is meant to be: exact, or close enough to count as a typo (a typo costs 10 points, see below) */
function exLev(a,b){ a=[...a]; b=[...b]; const d=Array.from({length:a.length+1},(_,i)=>[i]); for(let j=1;j<=b.length;j++) d[0][j]=j;
  for(let i=1;i<=a.length;i++) for(let j=1;j<=b.length;j++) d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1)); return d[a.length][b.length]; }
function exRole(msg){ const n=EX_NORM(msg); if(!n) return {role:null,exact:false};
  for(const [k,w] of [['teach',EX_W.teach],['pass',EX_W.pass],['great',EX_W.great]]) if(n===w) return {role:k,exact:true};
  if(n.indexOf(EX_W.pre)===0&&n.slice(-EX_W.post.length)===EX_W.post) return {role:'done',exact:true};
  const near=[['teach',EX_W.teach,2],['pass',EX_W.pass,2],['great',EX_W.great,1]].map(([k,w,lim])=>({k,d:exLev(n,w),lim})).filter(x=>x.d<=x.lim).sort((a,b)=>a.d-b.d)[0];
  return near?{role:near.k,exact:false}:{role:null,exact:false}; }
function exCat(msg){ return exRole(msg).role; }
/* run with answers in order; after they run out the program gets 100, so a loop that never ends still stops */
function exRun(ws,answers){
  const r=sbRunFn(ws,(q,k)=>k<answers.length?answers[k]:'100');
  const cats=r.says.map(exCat), teach=cats.filter(c=>c==='teach').length, lastTeach=cats.lastIndexOf('teach');
  const result=cats.slice(lastTeach+1).find(c=>c==='great'||c==='pass')||null;
  const last=r.says.length?r.says[r.says.length-1]:'', odd=r.says.filter((s,i)=>cats[i]===null);
  return {...r,cats,teach,result,last,odd};
}
const EX_CASES=[{a:[90],exp:'great'},{a:[70],exp:'pass'},{a:[80],exp:'great'},{a:[79],exp:'pass'},{a:[60],exp:'pass'},
  {a:[59,75],exp:'pass'},{a:[30,45,95],exp:'great'},{a:[10,60],exp:'pass'}];
const EX_NAME={great:'很棒',pass:'剛好及格'};
function exTests(ws){
  return EX_CASES.map(c=>{
    const r=exRun(ws,c.a.map(String)), n=c.a.length, fin=String(c.a[n-1]);
    const ok=!r.err&&r.asks.length===n&&r.teach===n-1&&r.result===c.exp&&!r.odd.length;
    let why='';
    if(r.err) why='程式停不下來：重複裡要再詢問一次成績';
    else if(r.odd.length) why=`說的話跟題目不一樣（字打錯？）：「${r.odd[0]}」`;
    else if(r.asks.length<n) why=n>1?`只問了 ${r.asks.length} 次：不到 60 分要在重複裡再詢問一次`:'要用 ask 詢問成績';
    else if(r.asks.length>n) why=c.a[n-1]===60?'剛好 60 分已經及格，不用再教學（score > 60 or score = 60）':`問了 ${r.asks.length} 次：成績到 60 分就要停止重複`;
    else if(r.teach!==n-1) why=r.teach<n-1?'不到 60 分要說「進行教學」':'及格的成績不用說「進行教學」';
    else if(!r.result) why='重複結束後要說「很棒」或「剛好及格」';
    else if(r.result!==c.exp) why=c.exp==='great'?(c.a[n-1]===80?'80 分要說「很棒」（score < 80 才是剛好及格）':'80 分以上要說「很棒」'):'60 到 79 分要說「剛好及格」';
    return {a:c.a,exp:EX_NAME[c.exp],got:r.result?EX_NAME[r.result]:(r.last||null),asks:r.asks.length,needAsks:n,teach:r.teach,last:r.last,ok,why,lab:`輸入 ${c.a.join('、')}`};
  });
}
function gradeScratchExam(work){
  const ws=work.workspace||{}, F=sbFacts(ws), items=[], bad=new Set();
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
  const c60=!!cond&&usesScore(cond)&&nums(cond).some(v=>v===59||v===60);
  add('判斷','使用重複直到（repeat until）',4,until?4:0,until?'':'用「repeat until 重複直到」：成績不到 60 就一直重複');
  add('判斷','重複的條件：score > 60 or score = 60',3,c60?3:0,c60?'':'重複的條件要用 score 和 60 比較：score > 60 or score = 60');
  const ifAfter=F.inFlag.filter(b=>b.type==='sc_ifelse'&&!inLoop.includes(b));
  const if80=ifAfter.some(b=>{ const c=sbIn(b,'COND'); return usesScore(c)&&nums(c).some(v=>v===79||v===80); });
  add('判斷','重複結束後用「如果…否則」',4,ifAfter.length?4:0,ifAfter.length?'':'重複結束後用「if … else 如果…否則」');
  add('判斷','如果的條件：score < 80',3,if80?3:0,if80?'':'如果的條件用 score 和 80 比較：score < 80 說剛好及格，否則說很棒');
  const sayIn=b=>b.type==='sc_say'||b.type==='sc_saysecs';
  const sayText=b=>{ const t=[]; sbWalk(sbIn(b,'MSG')||{},x=>{ if(x.type==='sc_text') t.push(String(sbField(x,'TEXT')||'')); }); return t.join(''); };
  const allSays=F.inFlag.filter(sayIn), loopSays=inLoop.filter(sayIn);
  const teachIn=loopSays.some(b=>exCat(sayText(b))==='teach');
  const hasGreat=allSays.some(b=>exCat(sayText(b))==='great'), hasPass=allSays.some(b=>exCat(sayText(b))==='pass');
  add('輸出','重複裡說「進行教學」',4,teachIn?4:0,teachIn?'':'在 repeat until 裡說「進行教學」');
  add('輸出','說「剛好及格」和「很棒」',4,(hasPass?2:0)+(hasGreat?2:0),hasPass&&hasGreat?'':'if 裡說「剛好及格」，else 裡說「很棒」');
  /* typos: every say line whose words are close to 進行教學／剛好及格／很棒 but not exactly right costs 10 points */
  const typos=allSays.map(sayText).filter(t=>{ const r=exRole(t); return r.role&&r.role!=='done'&&!r.exact; });
  /* test runs: 60 */
  const full=exTests(ws), fp=full.filter(t=>t.ok).length;
  add('執行測試','執行測試（8 組輸入，每組 7.5 分）',60,60*fp/full.length,`${fp} / ${full.length} 題正確`);
  const CJK=/[㐀-鿿]/; const units=[...F.texts,...F.varNames]; const zh=units.filter(t=>CJK.test(t));
  const english=units.length?Math.round(100*(units.length-zh.length)/units.length):0;
  const groups={}; items.forEach(i=>{ if(i.group==='文字') return; const g=groups[i.group]||(groups[i.group]={got:0,max:0}); g.got+=i.got; g.max+=i.max; });
  if(typos.length) items.push({group:'文字',label:'說的話打錯字（一行扣 10 分）',max:0,got:-10*typos.length,note:'打錯字：'+typos.map(t=>'「'+t+'」').join('、')+'，應該是「進行教學」「剛好及格」「很棒」'});
  const total=Math.max(0,Math.round(items.reduce((s,i)=>s+i.got,0)));
  const fixes=typos.length?[items[items.length-1].note]:[]; items.filter(i=>i.group!=='文字'&&i.got<i.max-1e-9&&i.note&&!/題正確$/.test(i.note)).forEach(i=>fixes.push(i.note));
  full.filter(t=>!t.ok&&t.why).slice(0,2).forEach(t=>fixes.push(`${t.lab}：${t.why}`));
  const level=total>=90?'優秀':total>=75?'良好':total>=60?'及格':'需加強';
  return {task:'exam',total,level,items,groups,logic:[],full,fixes:[...new Set(fixes)],bad:[...bad],passed:total>=100,english,zhWords:[],enTips:[],facts:F};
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
if(typeof module!=='undefined') Object.assign(module.exports,{gradeScratchExam,feedbackScratchExam,exCat,exRun,exTests,gradeTask,feedbackTask,taskOf});
