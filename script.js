const $=s=>document.querySelector(s),fmt=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,D=x=>RM?1:x,EASE='cubic-bezier(.2,.8,.2,1)';
const CATS=[{id:'food',name:'Food',tag:'MEALS · SNACKS · CHAI',lim:2400,col:'#D9412B'},{id:'travel',name:'Travel',tag:'BUS · METRO · AUTO',lim:1200,col:'#1F3FB0'},{id:'study',name:'Study',tag:'BOOKS · PRINTS · FEES',lim:1200,col:'#1b1b1b'},{id:'fun',name:'Fun',tag:'MOVIES · GAMES · OUTINGS',lim:1200,col:'#D98A1A'}];
const ICON={
food:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
travel:'<path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/>',
study:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
fun:'<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>'};
const ico=(id,stroke)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>`;
CATS.forEach(c=>{c.kj=ico(c.id,'currentColor')});
let TODAY=19,DAYS=31;let BUDGET=CATS.reduce((a,c)=>a+c.lim,0),EX=[],nid=1,filter='all',fresh=0;
const seed=()=>{EX=[]};seed();
const cat=id=>CATS.find(c=>c.id===id);
function st(p){return p>1?{k:'bad',col:'#D9412B',l:'OVER BUDGET'}:p>=.85?{k:'bad',col:'#D9412B',l:'NEARLY OUT'}:p>=.6?{k:'warn',col:'#D98A1A',l:'WATCH IT'}:{k:'ok',col:'#1F3FB0',l:'ON TRACK'}}
function stat(c){const sp=EX.filter(e=>e.c===c.id).reduce((a,e)=>a+e.a,0),p=sp/c.lim;return{sp,p,left:c.lim-sp,pct:Math.round(p*100),s:st(p),last:Math.max(1,...EX.filter(e=>e.c===c.id).map(e=>e.d))}}
const total=()=>EX.reduce((a,e)=>a+e.a,0);
/* ---- build tapes ---- */
const stage=$('#stage'),N=12,tapes=[];
for(let v=0;v<N;v++){const c=CATS[v%4],el=document.createElement('div');el.className='tp';el.dataset.v=v;el.style.setProperty('--c',c.col);
el.innerHTML=`<div class="sp"><div class="sg" style="background:${c.col}">${c.kj}</div><div class="st">${c.name}</div><div class="ss"></div><div class="bx">VHS</div></div><div class="cv"><div class="vb">VHS</div><div class="ct">A POCKET MONEY FILE</div><div class="gl" style="--c:${c.col}">${ico(c.id,c.col)}</div><div class="cn">${c.name}</div><div class="ca"></div><div class="cb"><i></i></div><div class="cf"><span class="u"></span><span class="lm"></span></div></div>`;
stage.append(el);tapes.push({el,sp:el.querySelector('.sp'),cv:el.querySelector('.cv'),c,lift:0})}
function paint(){tapes.forEach(t=>{const s=stat(t.c);t.sp.querySelector('.ss').textContent=fmt(s.left)+' LEFT';t.cv.querySelector('.ca').textContent=fmt(s.sp);
const f=t.cv.querySelector('.cb i');f.style.width=Math.min(100,s.p*100)+'%';f.style.background=s.s.col;t.cv.querySelector('.u').textContent=s.pct+'% USED';t.cv.querySelector('.lm').textContent=fmt(t.c.lim)+' LIMIT'})}
/* ---- geometry ---- */
let H,ws,d,gap,U,XS=[],W,cyPx;const P=1400;
function measure(){H=$('#probe').offsetHeight;ws=H*142/840;d=H*474/900;gap=H*.035;U=H*(innerWidth<768?1.05:1.3);W=innerWidth;
XS=[0];for(let u=0,a=0;u<=3*U;u+=2){a+=2/(1+Math.pow(u/U,1.6));XS.push(a)}
tapes.forEach(t=>{Object.assign(t.sp.style,{width:ws+'px',height:H+'px',left:-ws/2+'px',top:-H/2+'px',transform:`translateZ(${d/2}px)`});
Object.assign(t.cv.style,{width:d+'px',height:H+'px',left:-d/2+'px',top:-H/2+'px',transform:`rotateY(90deg) translateZ(${ws/2}px)`})});
const r=$('#shelf').getBoundingClientRect();cyPx=r.top+r.height/2}
const mod=(a,n)=>((a%n)+n)%n,rel=(v,s)=>mod(v-s+N/2,N)-N/2,sm=x=>x*x*(3-2*x);
const B=r=>Math.abs(r)<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5;
const F=r=>r*(ws+gap)+(d-ws+1.4*gap)*B(r),scl=u=>1/(1+Math.pow(Math.abs(u)/U,1.6));
const xsc=u=>{const i=Math.abs(u)/2,a=Math.floor(i),f=i-a,x=(XS[Math.min(a,XS.length-2)]||0)*(1-f)+(XS[Math.min(a+1,XS.length-1)]||0)*f;return Math.sign(u)*x};
/* ---- state ---- */
let s=4,T=4,tiltX=0,tiltY=0,mx=0,my=0,hov=-1,det=false,drag=null,cur=0,dotX=0,idle;
function layout(dt){
 const settled=Math.abs(T-s)<.3,onCv=!det&&settled&&Math.abs(mx-W/2)<.55*d&&Math.abs(my-cyPx)<.55*H;
 const ty=onCv?(mx-W/2)/(.55*d)*8:(mx-W/2)/W*4,tx=onCv?-(my-cyPx)/(H/2)*5:0,e=RM?1:1-Math.exp(-7*dt);tiltY+=(ty-tiltY)*e;tiltX+=(tx-tiltX)*e;
 tapes.forEach((t,v)=>{const r=rel(v,s),o=sm(Math.max(0,1-Math.abs(r))),u=F(r);
  if(Math.abs(u)>U*1.95){t.el.style.display='none';return}t.el.style.display='';
  const tl=(hov===v&&Math.abs(r)>.5&&!drag?1:0);t.lift+=(tl-t.lift)*(RM?1:1-Math.exp(-12*dt));
  const sc=scl(u),k=1/sc,z=P*(1-k)+o*H*.1,x=xsc(u)*k,y=(H*.5*(1-sc)*.42+o*H*.012-t.lift*H*.05)*k;
  const ry=Math.sign(u)*Math.min(1,Math.abs(u)/U)*26*(1-o)-90*o+tiltY*o;
  t.el.style.transform=`translate3d(${x}px,${y}px,${z}px) rotateX(${tiltX*o}deg) rotateY(${ry}deg)`;t.el.style.zIndex=Math.round(5000+z);
  t.sp.style.setProperty('--shade',Math.min(.6,o*.55+(1-sc)*.32));t.cv.style.setProperty('--shade',(1-o)*.82)});
 const rs=det?0:sm(Math.max(0,1-Math.abs(T-s)*3));$('#ring').style.transform=`translate(${W/2-d/2+100}px,${cyPx+.30*H}px) scale(${rs})`;$('#ring').style.pointerEvents=rs>.5?'auto':'none';
 const c=mod(Math.round(s),4);if(c!==cur){const dir=Math.sign(T-s)||1;cur=c;setCap(dir);tlMarks()}
 const tgt=stat(CATS[cur]).last;dotX+=(tgt-dotX)*(RM?1:1-Math.exp(-14*dt));$('#dot').style.left=(dotX-1)/(DAYS-1)*100+'%';
 const cr=cursor;if(!det){const over=onCv&&rs>.9;cr.el.classList.toggle('open',over&&cr.k==='')}
}
let last=0;function loop(t){const dt=Math.min(.05,(t-last)/1000||.016);last=t;
 const k=drag&&drag.on?18:5.2;s+=(T-s)*(RM?1:1-Math.exp(-k*dt));if(RM)s=T;if(Math.abs(s)>24){const sh=Math.round(s/12)*12;s-=sh;T-=sh}
 layout(dt);cursorTick(dt);requestAnimationFrame(loop)}
/* ---- caption ---- */
const mk={t:$('#cT'),s:$('#cS'),y:$('#cY')};let capKey='';
function swap(m,html,dir){const n=document.createElement('span');n.innerHTML=html;const old=[...m.children];m.append(n);
 n.animate([{transform:`translateY(${dir*105}%)`},{transform:'none'}],{duration:D(650),easing:EASE,fill:'both'});
 old.forEach(o=>{const cs=getComputedStyle(o).transform;const a=o.animate([{transform:cs==='none'?'none':cs},{transform:`translateY(${-dir*105}%)`}],{duration:D(650),easing:EASE,fill:'both'});a.onfinish=()=>o.remove()})}
function setCap(dir,force){const c=CATS[cur],x=stat(c),key=c.id+x.sp;if(key===capKey&&!force)return;capKey=key;
 swap(mk.t,c.name,dir);swap(mk.s,`${c.ro} / ${c.kj}`,dir);swap(mk.y,`${fmt(x.left)} LEFT — ${x.pct}% USED — ${x.s.l}`,dir);$('#cY').style.setProperty('--st',x.s.col)}
/* ---- summary ---- */
function summary(pulse){const sp=total(),left=BUDGET-sp,p=sp/BUDGET,x=st(p),dl=DAYS-TODAY+1;
 $('#sSp').textContent=fmt(sp);$('#sLeft').textContent=fmt(left);$('#sFill').style.width=Math.min(100,p*100)+'%';$('#sum').style.setProperty('--st',x.col);
 $('#sInfo').innerHTML=`${Math.round(p*100)}% of <button type="button" class="amt" title="Click to edit your budget">${fmt(BUDGET)} ✎</button> · ${left>0?fmt(left/dl)+' safe / day':'over budget'} · ${dl} days left`;$('#fday').textContent='DEC 2026 · DAY '+TODAY;$('#dot').dataset.d=TODAY;$('#sBud').textContent='Budget '+fmt(BUDGET)+' ✎';
 if(pulse){const s=$('#sum');s.classList.remove('pulse');void s.offsetWidth;s.classList.add('pulse')}}
/* ---- timeline ---- */
const tlEl=$('#tl');for(let i=1;i<=DAYS;i++){const k=document.createElement('div');k.className='tk'+(i===1||i%5===0?' M':'');k.style.left=(i-1)/(DAYS-1)*100+'%';k.innerHTML=`<em>${i}</em>`;k.dataset.d=i;tlEl.append(k)}
function tlMarks(){const days=new Set(EX.filter(e=>e.c===CATS[cur].id).map(e=>e.d));tlEl.querySelectorAll('.tk').forEach(k=>k.classList.toggle('has',days.has(+k.dataset.d)))}
tlEl.addEventListener('click',e=>{const r=tlEl.getBoundingClientRect(),day=1+(e.clientX-r.left)/r.width*(DAYS-1);
 let best=0,bd=1e9;CATS.forEach((c,i)=>{const df=Math.abs(stat(c).last-day);if(df<bd){bd=df;best=i}});goCat(best)});
function goCat(i){let dl=mod(i-Math.round(T),4);if(dl>2)dl-=4;T=Math.round(T)+dl}
/* ---- inputs ---- */
const shelf=$('#shelf');let downEl=null;
shelf.addEventListener('pointerdown',e=>{downEl=e.target;drag={x:e.clientX,T0:T,on:false};});
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cursor.x=e.clientX;cursor.y=e.clientY;
 const t=e.target;cursor.k=t.closest('input')?'txt':t.closest('button,a,label,.tl,.chip')?'btn':t.closest('.tp')&&!det?'spine':'';
 if(drag){const dx=e.clientX-drag.x;if(!drag.on&&Math.abs(dx)>5)drag.on=true;if(drag.on)T=drag.T0-dx/(ws+gap)}});
addEventListener('pointerup',()=>{if(!drag)return;const was=drag.on;if(was){T=Math.round(T);}else if(downEl){const tp=downEl.closest&&downEl.closest('.tp');if(tp&&!det){const v=+tp.dataset.v,r=rel(v,T);if(Math.abs(r)<.5)openDetail();else T=Math.round(T+r)}}drag=null;downEl=null});
shelf.addEventListener('pointerover',e=>{const t=e.target.closest('.tp');hov=t?+t.dataset.v:-1});shelf.addEventListener('pointerleave',()=>hov=-1);
addEventListener('wheel',e=>{if(det)return;const dl=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;T+=dl/(ws+gap)*.5;clearTimeout(idle);idle=setTimeout(()=>T=Math.round(T),160)},{passive:true});
$('#pv').onclick=()=>T=Math.round(T)-1;$('#nx').onclick=()=>T=Math.round(T)+1;
addEventListener('keydown',e=>{const typing=/INPUT/.test(document.activeElement.tagName);
 if(e.key==='Escape'&&det)closeDetail();if(det||typing)return;if(e.key==='ArrowLeft')T=Math.round(T)-1;if(e.key==='ArrowRight')T=Math.round(T)+1;if(e.key==='Enter')openDetail()});
$('#home').onclick=e=>{e.preventDefault();det&&closeDetail()};
/* ---- cursor ---- */
const cursor={el:$('#cur'),x:-100,y:-100,px:-100,py:-100,k:''};
function cursorTick(dt){const e=1-Math.exp(-16*dt);cursor.px+=(cursor.x-cursor.px)*e;cursor.py+=(cursor.y-cursor.py)*e;const c=cursor.el;
 c.style.transform=`translate(${cursor.px}px,${cursor.py}px)`;c.classList.toggle('spine',cursor.k==='spine'&&!c.classList.contains('open'));c.classList.toggle('btn',cursor.k==='btn');c.classList.toggle('txt',cursor.k==='txt');if(cursor.k!==''&&cursor.k!=='spine')c.classList.remove('open')}
/* ---- toast ---- */
let tt;function toast(msg){const sp=$('#toast span');sp.textContent=msg;clearTimeout(tt);sp.getAnimations().forEach(a=>a.cancel());
 sp.animate([{transform:'translateY(110%)'},{transform:'none'}],{duration:D(600),easing:EASE,fill:'forwards'});
 tt=setTimeout(()=>sp.animate([{transform:'none'},{transform:'translateY(-110%)'}],{duration:D(500),easing:EASE,fill:'forwards'}),2800)}
/* ---- detail ---- */
const det_=$('#detail');let rpAnim;
function chipsHTML(){$('#fCats').innerHTML=CATS.map((c,i)=>`<label class="chip" style="--c:${c.col}"><input type="radio" name="cat" value="${c.id}" ${c.id===CATS[cur].id?'checked':''}><span>${c.name}</span></label>`).join('');
 $('#flt').innerHTML=['all',...CATS.map(c=>c.id)].map(id=>`<button type="button" class="chip all${filter===id?' on':''}" data-f="${id}" style="--c:${id==='all'?'#141414':cat(id).col}"><span>${id==='all'?'All':cat(id).name}</span></button>`).join('')}
function renderList(anim){const rows=EX.filter(e=>filter==='all'||e.c===filter).sort((a,b)=>b.d-a.d||b.id-a.id);
 $('#cLbl').textContent=`${rows.length} expense${rows.length===1?'':'s'}${filter==='all'?'':' · '+cat(filter).name}`;$('#cSum').textContent=fmt(rows.reduce((a,e)=>a+e.a,0));
 $('#list').innerHTML=rows.length?rows.map(e=>`<li data-id="${e.id}" class="${e.id===fresh?'new':''}" style="--c:${cat(e.c).col}"><span class="d">DEC ${e.d}</span><span>${e.n.replace(/</g,'&lt;')}</span><span class="k">${cat(e.c).name}</span><b>${fmt(e.a)}</b><button class="x" aria-label="Delete expense">×</button></li>`).join(''):'<div class="empty">No expenses yet. Add your first one above.</div>';
 if(anim&&!RM)[...$('#list').children].slice(0,14).forEach((li,i)=>li.animate([{clipPath:'inset(0 100% 0 0)',transform:'translateX(-12px)'},{clipPath:'inset(0)',transform:'none'}],{duration:520,delay:i*35,easing:EASE,fill:'backwards'}))}
function renderBars(go){$('#bars').innerHTML=CATS.map(c=>{const x=stat(c);return`<div class="row"><div class="h"><span>${c.name} <small style="font-size:.5em;letter-spacing:.14em;color:${x.s.col}">${x.s.l}</small></span><span class="lbl">${fmt(x.sp)} / ${fmt(c.lim)}</span></div><div class="trk" style="--st:${x.s.col}"><i style="width:${go?Math.min(100,x.p*100):0}%"></i><u style="left:85%"></u></div></div>`}).join('');
 const dl=DAYS-TODAY+1,left=BUDGET-total();$('#note').innerHTML=left>=0?`You can spend about <b>${fmt(left/dl)}</b> a day for the rest of the month. <i>The thin line marks 85% of each limit.</i>`:`You are <b>${fmt(-left)}</b> over budget. <i>Time to pause the small spends.</i>`}
function renderMeta(){$('#dMeta').textContent=`DECEMBER 2026 / ${fmt(total())} spent / ${fmt(BUDGET-total())} left`}
/* ---- MONTHLY PIE CHART ---- */

function updateMonthlySummary() {

    const pocketUsed = EX
        .filter(e => (e.source || 'pocket') === 'pocket')
        .reduce((sum, e) => sum + e.a, 0);

    const extraUsed = EX
        .filter(e => e.source === 'extra')
        .reduce((sum, e) => sum + e.a, 0);

    const remaining = Math.max(0, BUDGET - pocketUsed);

    const chartTotal = pocketUsed + extraUsed + remaining;

    const pocketPercent = chartTotal
        ? pocketUsed / chartTotal * 100 : 0;

    const extraPercent = chartTotal
        ? extraUsed / chartTotal * 100 : 0;

    const remainingPercent = chartTotal
        ? remaining / chartTotal * 100 : 0;

    $('#expensePie').style.background = chartTotal
        ? `conic-gradient(
            #5264B8 0% ${pocketPercent}%,
            #D58B72 ${pocketPercent}% ${pocketPercent + extraPercent}%,
            #8BA68B ${pocketPercent + extraPercent}% 100%
        )`
        : '#D8D2C8';

    $('#pieTotal').textContent = fmt(chartTotal);

    $('#pocketUsed').textContent = fmt(pocketUsed);
    $('#extraUsed').textContent = fmt(extraUsed);
    $('#pocketRemaining').textContent = fmt(remaining);
    $('#summaryBudget').textContent = fmt(BUDGET);
}
function renderDetail(){fillBudget();chipsHTML();renderList(false);renderBars(false);renderMeta();$('#fDay').value=TODAY}
const rectOf=()=>tapes[mod(Math.round(T),N)].cv.getBoundingClientRect();
function clipFrom(r){return`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 3px)`}
function openDetail(focus){if(det)return;T=Math.round(T);s=T;layout(.016);det=true;const r=rectOf();renderDetail();det_.hidden=false;document.body.style.cursor='';
 det_.animate([{clipPath:clipFrom(r)},{clipPath:'inset(0 round 0)'}],{duration:D(1050),easing:'cubic-bezier(.76,0,.18,1)',fill:'both'});
 det_.querySelectorAll('[data-r]').forEach((el,i)=>el.animate([{clipPath:'inset(100% 0 0 0)',transform:'translateY(40px)'},{clipPath:'inset(0)',transform:'none'}],{duration:D(900),delay:D(620+i*75),easing:EASE,fill:'both'}));
 $('#rp').animate([{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(150% at 50% 50%)'}],{duration:D(1250),delay:D(520),easing:'cubic-bezier(.33,1,.68,1)',fill:'both'});
 setTimeout(()=>{renderBars(true)},D(900));if(focus)setTimeout(()=>$('#fAmt').focus(),D(1100))}
function closeDetail(){if(!det)return;det=false;const r=rectOf();const a=det_.animate([{clipPath:'inset(0 round 0)'},{clipPath:clipFrom(r)}],{duration:D(850),easing:'cubic-bezier(.76,0,.18,1)',fill:'both'});
 a.onfinish=()=>{det_.hidden=true;det_.getAnimations({subtree:true}).forEach(x=>x.cancel())}}
$('#close').onclick=closeDetail;$('#nOv').onclick=closeDetail;$('#nAdd').onclick=()=>openDetail(true);
/* ---- MONTHLY SUMMARY NAVIGATION ---- */

const monthlySummary = $('#monthlySummary');

$('#nSummary').onclick = () => {
    updateMonthlySummary();
    monthlySummary.hidden = false;
};

$('#closeSummary').onclick = () => {
    monthlySummary.hidden = true;
};$('#ring').onclick=()=>openDetail(true);$('#burger').onclick=()=>det?closeDetail():openDetail();
$('#flt').addEventListener('click',e=>{const b=e.target.closest('[data-f]');if(!b)return;filter=b.dataset.f;[...$('#flt').children].forEach(x=>x.classList.toggle('on',x===b));renderList(true)});
$('#list').addEventListener('click',e=>{const x=e.target.closest('.x');if(!x)return;const li=x.closest('li'),id=+li.dataset.id,ex=EX.find(q=>q.id===id);
 const a=li.animate([{clipPath:'inset(0)'},{clipPath:'inset(0 0 0 100%)'}],{duration:D(380),easing:EASE,fill:'forwards'});a.onfinish=()=>{EX=EX.filter(q=>q.id!==id);refresh(false);toast(`Removed ${fmt(ex.a)} · ${cat(ex.c).name}`)}});
function refresh(pulse) {
    save();
    paint();
    summary(pulse);
    renderList(false);
    renderBars(true);
    renderMeta();
    setCap(1);
    tlMarks();
    updateMonthlySummary();
}
$('#form').addEventListener('submit',e=>{e.preventDefault();const a = Math.round(+$('#fAmt').value);
const n = $('#fNote').value.trim() || 'Expense';
const day = Math.round(+$('#fDay').value);
const c = document.querySelector('input[name=cat]:checked').value;
const source = $('#fSource').value;
const er = $('#err');
 if(!(a>0)){er.textContent='Enter an amount greater than ₹0.';$('#fAmt').focus();return}if(!(day>=1&&day<=DAYS)){er.textContent='Day must be between 1 and 31.';$('#fDay').focus();return}er.textContent='';
const ex = {
    id: nid++,
    c,
    n,
    a,
    d: day,
    source: source
};EX.push(ex);fresh=ex.id;if(filter!=='all'&&filter!==c)filter=c;chipsHTML();
 document.querySelector(`input[name=cat][value=${c}]`).checked=true;refresh(true);
 const li=$('#list li.new');if(li)li.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:D(700),easing:EASE});
 const i=CATS.findIndex(q=>q.id===c),x=stat(cat(c));goCat(i);toast(`${fmt(a)} added to ${cat(c).name} — ${x.left>=0?fmt(x.left)+' left':fmt(-x.left)+' over'}`);
 $('#fAmt').value='';$('#fNote').value='';$('#fAmt').focus();setTimeout(()=>fresh=0,3000)});
$('#nReset').onclick=()=>{if(EX.length&&!confirm('Clear all expenses?'))return;seed();filter='all';fresh=0;refresh(true);if(det)renderDetail();toast('All expenses cleared')};
$('#home').addEventListener('keydown',()=>{});
/* ---- editable budget + saving ---- */
const KEY='pm-v1';
function save(){try{localStorage.setItem(KEY,JSON.stringify({EX,nid,lims:CATS.map(c=>c.lim)}))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(!d)return;EX = (d.EX || []).map(e => ({
    ...e,
    source: e.source || 'pocket'
}));nid=d.nid||1;(d.lims||[]).forEach((v,i)=>{if(v>0&&CATS[i])CATS[i].lim=v});BUDGET=CATS.reduce((a,c)=>a+c.lim,0)}catch(e){}}
function fillBudget(){$('#bTot').value=BUDGET;CATS.forEach(c=>$('#b_'+c.id).value=c.lim);$('#berr').textContent=''}
$('#bform').addEventListener('input',e=>{if(e.target.id&&e.target.id.startsWith('b_'))$('#bTot').value=CATS.reduce((a,c)=>a+(+$('#b_'+c.id).value||0),0)});
$('#bform').addEventListener('submit',e=>{e.preventDefault();
 const old=CATS.map(c=>c.lim),oldSum=BUDGET,tot=Math.round(+$('#bTot').value),ls=CATS.map(c=>Math.round(+$('#b_'+c.id).value));
 const nl=(ls.every((v,i)=>v===old[i])&&tot!==oldSum&&tot>0)?old.map(v=>Math.max(1,Math.round(v*tot/oldSum))):ls;
 if(nl.some(v=>!(v>0))){$('#berr').textContent='Every limit must be greater than ₹0.';return}
 CATS.forEach((c,i)=>c.lim=nl[i]);BUDGET=nl.reduce((a,b)=>a+b,0);fillBudget();refresh(true);setCap(1,true);
 toast(`Budget set to ${fmt(BUDGET)} — ${fmt(BUDGET-total())} left`)});
/* ---- edit the budget right on the summary bar ---- */
const sBud=$('#sBud'),sIn=$('#sBudIn');let editing=false;
function showBudIn(){editing=true;sBud.hidden=true;sIn.hidden=false;sIn.value=BUDGET;sIn.focus();sIn.select()}
function hideBudIn(){editing=false;sIn.hidden=true;sBud.hidden=false}
function commitBud(){if(!editing)return;const tot=Math.round(+sIn.value);
 if(!(tot>=CATS.length)){toast('Enter a budget greater than ₹0');sIn.focus();return}
 const old=CATS.map(c=>c.lim),sum=BUDGET;
 CATS.forEach((c,i)=>c.lim=Math.max(1,Math.round(old[i]*tot/sum)));
 CATS[0].lim=Math.max(1,CATS[0].lim+tot-CATS.reduce((a,c)=>a+c.lim,0));
 BUDGET=CATS.reduce((a,c)=>a+c.lim,0);hideBudIn();fillBudget();refresh(true);setCap(1,true);
 toast(`Budget set to ${fmt(BUDGET)} — ${fmt(BUDGET-total())} left`)}
sBud.onclick=showBudIn;
$('#sInfo').addEventListener('click',e=>{if(e.target.closest('.amt'))showBudIn()});
$('#sLeft').title='Click to edit your monthly budget';$('#sLeft').onclick=showBudIn;
sIn.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitBud()}if(e.key==='Escape')hideBudIn()});
sIn.addEventListener('blur',()=>{if(editing)commitBud()});
/* ---- init ---- */
load();
addEventListener('resize', measure);
measure();
paint();
summary(false);
tlMarks();
setCap(1, true);
dotX = stat(CATS[0]).last;
updateMonthlySummary();dotX=stat(CATS[0]).last;
document.fonts&&document.fonts.ready.then(measure);requestAnimationFrame(loop);
