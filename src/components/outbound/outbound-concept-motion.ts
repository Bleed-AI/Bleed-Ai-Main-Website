// Generated from the approved Outbound concept script, scoped by ids inside .ob. Returns a cleanup.
/* eslint-disable */
// @ts-nocheck
export function initOutbound(): () => void {
var C=[];
var qs=new URLSearchParams(location.search);
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||qs.has('still');
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var clamp=function(v,a,b){return Math.max(a,Math.min(b,v))};
var EX='';

/* mock engine */
var M={};
function reg(id,build,anim){M[id]={el:document.getElementById(id),build:build,anim:anim,tok:0,played:false}}
function play(id,instant){
 var m=M[id];m.tok++;var my=m.tok;m.build(m.el);
 var fast=instant||reduced;
 var w=function(ms){return fast?Promise.resolve():new Promise(function(res,rej){setTimeout(function(){my===m.tok?res():rej('stop')},ms*(matchMedia('(min-width:1024px)').matches?.55:1))})};
 var ty=function(node,txt,cps){cps=cps||48;if(fast){node.textContent=txt;return Promise.resolve()}
  return (function loop(i){if(i>txt.length)return Promise.resolve();node.textContent=txt.slice(0,i);return w(1000/cps).then(function(){return loop(i+1)})})(1)};
 m.played=true;m.done=false;
 return m.anim(m.el,w,ty,fast).then(function(){if(my===m.tok)m.done=true},function(){});
}
function bar(url,ico){return '<div class="bar"><span class="dots"><i></i><i></i><i></i></span><div class="ttl"><img src="/images/outbound/'+ico+'" alt="">'+url+'</div></div>'}
function count(node,to,ms,w,fmt){return new Promise(function(res){if(reduced||!ms){node.textContent=fmt?fmt(to):to;return res()}
 var t0=performance.now();(function f(t){var p=clamp((t-t0)/ms,0,1);var e=1-Math.pow(1-p,3);node.textContent=fmt?fmt(Math.round(to*e)):Math.round(to*e);if(p<1)requestAnimationFrame(f);else res()})(t0)})}

/* A: list */
var ROWS=[['Northwind Freight','Dana Reyes, VP Sales Ops','Hiring a sales ops lead','c-y'],['Harbor and Pine Logistics','Luis Ortega, COO','New warehouse','c-g'],['Crestline Cargo','Mina Park, Head of Growth','New funding round','c-b'],['Bluepeak Transport','Tom Reilly, CEO','New sales leader','c-p'],['Ashford Supply Co','Priya Shah, Dir. of Ops','New region','c-g'],['Meridian Haulage','Jon Kessler, VP Sales','Hiring 3 sales reps','c-y']];
reg('mA',function(el){
 el.innerHTML=bar('Buyer list · Freight brokers, 50 to 500 staff','brand/gcal.svg')+EX+
 '<div class="stat"><b id="aN">0</b><span>buyers matched on a signal</span></div><div class="meter"><i id="aM"></i></div>'+
 '<table class="tbl"><thead><tr><th>Company</th><th>Who decides</th><th>Signal</th></tr></thead><tbody>'+
 ROWS.map(function(r){return '<tr class="row"><td><b>'+r[0]+'</b></td><td>'+r[1]+'</td><td class="cell-sig"><span class="ob-chip '+r[3]+'">'+r[2]+'</span></td></tr>'}).join('')+'</tbody></table>';
 $('.bar img',el).style.display='none';
},function(el,w,ty,fast){
 var rows=$$('.row',el),n=$('#aN',el),m=$('#aM',el),tot=214;
 var p=Promise.resolve();
 rows.forEach(function(r,i){p=p.then(function(){return w(i?520:300)}).then(function(){r.classList.add('on');return w(260)}).then(function(){r.classList.add('sig');var v=Math.round(tot*(i+1)/rows.length);n.textContent=v;m.style.width=(v/tot*100)+'%'})});
 return p.then(function(){return w(300)}).then(function(){rows[rows.length-1].classList.add('last');n.textContent=tot;m.style.width='100%'});
});

/* B: email */
reg('mB',function(el){
 el.innerHTML=bar('Gmail · New message','brand/gmail.png')+EX+
 '<div class="compose"><div class="fld"><span>From</span><b>Sam Patel</b> &lt;sam@tidewaterrouting.com&gt;</div><div class="fld"><span>To</span><span style="width:auto;color:#202124">Dana Reyes &lt;dana@northwindfreight.com&gt;</span></div><div class="fld"><span>Subject</span><b>Your new Head of Sales Ops</b></div>'+
 '<div class="cbody"><p id="b1"></p><p id="b2" class="sigline"></p><p id="b3"></p><p id="b4"></p></div></div>'+
 '<div class="sigpill ob-pop" id="bSig"><b>Why this email</b>Northwind just posted a Head of Sales Ops role.</div>'+
 '<div class="sendbar"><span class="sendbtn" id="bSend">Send</span><span class="sentnote" id="bNote">Sent from a warmed inbox on a separate domain</span></div>';
},function(el,w,ty,fast){
 var b1=$('#b1',el),b2=$('#b2',el),b3=$('#b3',el),b4=$('#b4',el);
 return w(500).then(function(){return ty(b1,'Hi Dana,')}).then(function(){return w(200)})
 .then(function(){b2.classList.add('cursor');return ty(b2,'Saw Northwind is hiring a Head of Sales Operations. That usually means pipeline is the thing to fix this quarter.',70)})
 .then(function(){b2.classList.remove('cursor');b2.classList.add('ob-hl');$('#bSig',el).classList.add('on');return w(700)})
 .then(function(){return ty(b3,'We help freight teams book more shipper meetings without adding headcount. Worth a 15 minute look?',70)})
 .then(function(){return ty(b4,'Sam',8)}).then(function(){return w(500)})
 .then(function(){$('#bSend',el).classList.add('press');return w(180)})
 .then(function(){var s=$('#bSend',el);s.classList.remove('press');s.classList.add('done');s.textContent='Sent';$('#bNote',el).classList.add('on')});
});

/* C: LinkedIn */
reg('mC',function(el){
 el.innerHTML=bar('linkedin.com/in/dana-reyes','brand/linkedin.png')+EX+
 '<div class="li"><div class="lcard"><div class="lcover"></div><div class="lbody"><div class="lav">DR</div>'+
 '<div style="margin-top:6px"><b style="font-size:17px">Dana Reyes</b> <span id="lDeg" style="color:#666;font-size:13px">· 2nd</span><div style="font-size:13.5px">VP Sales Ops at Northwind Freight</div></div>'+
 '<div class="lbtns"><span class="lb pri" id="lBtn">Connect</span><span class="lb" id="lMsgB" style="display:none">Message</span></div></div></div>'+
 '<div class="lmsg ob-pop" id="lMsg"><div class="av" style="background:#7c4dff">SP</div><div style="flex:1"><div style="font-size:12px;color:#666;margin-bottom:5px">Sam Patel · now</div><div class="ob-bubble" id="lTxt" style="min-height:38px"></div></div></div>'+
 '<div class="samebuyer ob-pop" id="lSame"><img src="/images/outbound/brand/gmail.png" alt="">Same buyer as the email</div>'+
 '<div class="lmodal" id="lModal"><h4>Add a note to your invitation?</h4><div class="lnote" id="lNote"></div><div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px"><span class="lb">Cancel</span><span class="lb pri" id="lSend">Send</span></div></div></div>';
},function(el,w,ty,fast){
 return w(700).then(function(){$('#lBtn',el).style.scale='.94';return w(160)}).then(function(){$('#lBtn',el).style.scale='';$('#lModal',el).classList.add('on');return w(400)})
 .then(function(){return ty($('#lNote',el),'Hi Dana, saw Northwind is hiring a Head of Sales Ops. I sent you a short note by email too. Would be good to connect.',60)})
 .then(function(){return w(500)}).then(function(){$('#lSend',el).style.scale='.94';return w(160)})
 .then(function(){$('#lModal',el).classList.remove('on');var b=$('#lBtn',el);b.textContent='Pending';b.className='lb gray';return w(1100)})
 .then(function(){var b=$('#lBtn',el);b.style.display='none';$('#lMsgB',el).style.display='';$('#lMsgB',el).classList.add('pri');$('#lDeg',el).textContent='· 1st';$('#lMsg',el).classList.add('on');return w(400)})
 .then(function(){return ty($('#lTxt',el),'Thanks for connecting, Dana. Happy to share how Tidewater books shipper meetings without adding headcount.',60)})
 .then(function(){return w(300)}).then(function(){$('#lSame',el).classList.add('on')});
});

/* D: inbox */
var OTH=[['Lena Ortiz','Updated quote for February','Hi Sam, attached is the updated','9:40 AM'],['Sasha Mehta','Re: Intro to the ops team','Thanks for the intro, looping in','9:12 AM'],['Calendar','Invitation: Weekly pipeline review','Weekly on Monday','8:55 AM'],['Marco Bell','Webinar follow-up','Sam, thanks for joining us on','Yesterday'],['Anita Roy','Re: Contract draft','Sending the signed copy over','Yesterday']];
reg('mD',function(el){
 el.innerHTML=bar('Gmail · Inbox','brand/gmail.png')+EX+
 '<div class="inl"><div class="irow newr" id="dNew"><span class="av" style="background:#0b8043;width:26px;height:26px">DR</span><span class="s">Dana Reyes</span><span class="t"><b>Re: Your new Head of Sales Ops</b> · Funny timing, we are hiring for exactly this. What would it look like for us?</span><span class="h"><b>11:02 AM</b></span></div>'+
 OTH.map(function(r){return '<div class="irow dim"><span class="av" style="background:#9aa0a6;width:26px;height:26px">'+r[0][0]+'</span><span class="s">'+r[0]+'</span><span class="t"><b>'+r[1]+'</b> · '+r[2]+'</span><span class="h">'+r[3]+'</span></div>'}).join('')+'</div>'+
 '<div class="toast" id="dToast"><b>Dana Reyes</b> replied: "Funny timing, we are hiring..."</div>'+
 '<div class="thread" id="dTh"><h5>Your new Head of Sales Ops</h5>'+
 '<div class="msg"><span class="av" style="background:#0b8043">DR</span><div><b>Dana Reyes</b> <span style="color:#5f6368;font-size:12px">11:02 AM</span><div>Funny timing, we are hiring for exactly this. What would it look like for us?</div></div></div>'+
 '<div class="msg" style="border-top:0"><span class="av" style="background:#7c4dff">SP</span><div style="flex:1"><div class="draft" id="dDraft"><span class="dts"><i></i><i></i><i></i></span>Drafting a reply in Sam\'s voice</div><div class="replybox"><span id="dTxt"></span></div>'+
 '<span class="timer" id="dTim"><span id="dClk">0:00</span> <span id="dChk">to answer</span></span></div></div></div>';
},function(el,w,ty,fast){
 var clk=function(m){var s=m*60;return Math.floor(m)+':'+('0'+Math.round((m%1)*60)).slice(-2)};
 return w(700).then(function(){$('#dNew',el).classList.add('on');$('#dToast',el).classList.add('on');return w(1200)})
 .then(function(){$$('.irow.dim',el).forEach(function(r){r.classList.remove('dim')});$('#dToast',el).classList.remove('on');return w(900)})
 .then(function(){$('#dTh',el).classList.add('on');return w(700)})
 .then(function(){$('#dTim',el).classList.add('on');var txt='Happy to show you. It takes 20 minutes. Does Tuesday at 10 or Wednesday at 2 work?';
   var t0=performance.now(),run=!fast;
   var tick=function(t){if(!run)return;var p=clamp((t-t0)/3400,0,1);$('#dClk',el).textContent=clk(7*p);if(p<1)requestAnimationFrame(tick)};
   if(!fast)requestAnimationFrame(tick);
   return ty($('#dTxt',el),txt,26).then(function(){run=false;$('#dClk',el).textContent='7:00'})})
 .then(function(){$('#dDraft',el).innerHTML='Reply checked by a person, then sent';$('#dChk',el).textContent='minutes to answer · checked by a person'});
});

/* E: calendar */
function gridHTML(rows,cols,hrStart){var days=['Mon','Tue','Wed','Thu','Fri'];var h='<div class="gc"><div class="hd"></div>'+days.map(function(d){return '<div class="hd">'+d+'</div>'}).join('');
 for(var r=0;r<rows;r++){h+='<div class="hr">'+(((hrStart+r-1)%12)+1)+(hrStart+r<12?' AM':' PM')+'</div>';for(var c=0;c<5;c++)h+='<div class="cl"></div>'}return h+'</div>'}
reg('mE',function(el){
 el.innerHTML=bar('calendar.google.com · Week','brand/gcal.svg')+EX+
 '<div style="padding:10px 14px 0;display:flex;align-items:center;justify-content:space-between"><b style="font-size:16px">This week</b><span class="ob-chip c-b" id="eCnt">0 booked</span></div>'+
 '<div style="position:relative;padding:8px 14px" id="eWrap">'+gridHTML(6,5,8)+
 '<div class="ev old" style="left:calc(44px + (100% - 44px) * .2 + 3px);top:60px;width:calc((100% - 44px)/5 - 6px);height:40px;opacity:1;scale:1;display:none"></div></div>'+
 '<div class="toast" id="eToast"><b>Dana Reyes</b> accepted: Intro call</div>';
 var wrap=$('#eWrap',el);var ev=document.createElement('div');ev.className='ev';ev.id='eEv';ev.innerHTML='Intro call<span class="dsk">: Northwind</span><small>10:00 AM<span class="dsk"> · Meet</span></small>';wrap.appendChild(ev);
 var o=document.createElement('div');o.className='ev old';o.id='eOld';o.innerHTML='Team review';wrap.appendChild(o);
 /* positions computed after layout */
 var place=function(){var g=$('.gc',wrap);var gw=g.clientWidth-44,cw=gw/5;var left=function(c){return 14+44+cw*c+3};var top=function(h){return 8+33+46*h};
  o.style.left=left(0)+'px';o.style.top=top(1)+'px';o.style.width=(cw-6)+'px';o.style.height='40px';
  ev.style.left=left(1)+'px';ev.style.top=top(2)+'px';ev.style.width=(cw-6)+'px';ev.style.height='62px'};
 requestAnimationFrame(place);el._place=place;
},function(el,w,ty,fast){
 if(el._place)el._place();
 return w(600).then(function(){$('#eOld',el).classList.add('on');return w(900)})
 .then(function(){$('#eToast',el).classList.add('on');return w(900)})
 .then(function(){$('#eEv',el).classList.add('on');$('#eCnt',el).textContent='1 booked';return w(1200)})
 .then(function(){$('#eToast',el).classList.remove('on')});
});

/* domains */
var DOMS=[['tidewater-routing.co',100],['tidewaterroutes.com',100],['gotidewater.co',72]];
function buildDom(){var d=$('#dom');if(!d)return;d.innerHTML=DOMS.map(function(x,i){return '<div class="drow"><span class="nm">'+x[0]+'</span><div class="pb"><i data-v="'+x[1]+'"></i></div><span class="dst">Warming</span></div>'}).join('')}
buildDom();
function runDom(){if(!$('#dom'))return;buildDom();var rows=$$('.drow',$('#dom'));var go=function(){rows.forEach(function(r,i){var b=$('i',r);b.style.width=b.dataset.v+'%';setTimeout(function(){if(b.dataset.v==='100'){var s=$('.dst',r);s.textContent='Ready';s.className='dst rd'}},reduced?0:1500+i*150)})};
 if(reduced){rows.forEach(function(r){$('i',r).style.transition='none'});go()}else requestAnimationFrame(function(){requestAnimationFrame(go)})}

/* before / after */
var EVS=[[1,0,'Intro call'],[3,1,'Intro call'],[0,2,'Demo'],[2,2,'Intro call'],[4,0,'Intro call'],[1,3,'Demo'],[3,4,'Intro call'],[0,4,'Intro call'],[2,5,'Demo']];
var VALS=[0,0,1,2,4,5,7,8,9];
function baSetup(){ $('#baCal').innerHTML='<div style="position:relative">'+gridHTML(6,5,9)+'</div>'; var wrap=$('#baCal div');
 EVS.forEach(function(e,i){var d=document.createElement('div');d.className='ev';d.id='bev'+i;d.textContent=e[2];wrap.appendChild(d)});baPlace();}
function baPlace(){var wrap=$('#baCal div');if(!wrap)return;var g=$('.gc',wrap);var cw=(g.clientWidth-44)/5;EVS.forEach(function(e,i){var d=$('#bev'+i);d.style.left=(44+cw*e[0]+3)+'px';d.style.top=(33+38*e[1]+2)+'px';d.style.width=(cw-6)+'px';d.style.height='34px';d.style.background=e[2]==='Demo'?'#0b8043':'#0b57d0'})}
function baGraph(k){var W=420,H=170,px=34,py=14;var pts=VALS.slice(0,k+1);var X=function(i){return px+(W-px-10)*i/8},Y=function(v){return H-py-(H-py*2-6)*v/10};
 var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Meetings booked per week grows from 0 to 9 over 8 weeks">';
 [0,5,10].forEach(function(v){s+='<line x1="'+px+'" x2="'+(W-10)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="#ECECEF"/><text x="4" y="'+(Y(v)+4)+'" font-size="11" fill="#7a7a86">'+v+'</text>'});
 for(var i=0;i<=8;i+=2)s+='<text x="'+X(i)+'" y="'+(H-1)+'" font-size="11" fill="#7a7a86" text-anchor="middle">'+i+'</text>';
 if(pts.length>1){var d=pts.map(function(v,i){return (i?'L':'M')+X(i)+' '+Y(v)}).join(' ');s+='<path d="'+d+' L'+X(pts.length-1)+' '+Y(0)+' L'+X(0)+' '+Y(0)+'Z" fill="rgba(196,22,28,.10)"/><path d="'+d+'" fill="none" stroke="#C4161C" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'}
 s+='<circle cx="'+X(pts.length-1)+'" cy="'+Y(pts[pts.length-1])+'" r="5" fill="#C4161C"/></svg>';$('#baG').innerHTML=s}
var baTok=0;
function baShow(k){ $('#baWk').textContent=k;$('#baN').textContent=VALS[k];baGraph(k);var n=VALS[k];EVS.forEach(function(e,i){$('#bev'+i).classList.toggle('on',i<n)})}
function runBA(){baTok++;var my=baTok;baSetup();baShow(0);if(reduced){baShow(8);return}
 var k=0;(function step(){if(my!==baTok)return;k++;baShow(k);if(k<8)setTimeout(step,780)})();}
$('#baRe').addEventListener('click',runBA);

/* proof */
function countProof(){if(reduced)return;$$('#pgrid b[data-to]').forEach(function(b){count(b,+b.dataset.to,1400)})}

/* scroll-driven blur reveal (mont3 idea): text sharpens as it reaches the middle of the screen */
var bis=$$('.bi');
function blurPass(){if(reduced)return;var vh=innerHeight;bis.forEach(function(e){var r=e.getBoundingClientRect();var c=(r.top+r.bottom)/2;var d=Math.abs(c-vh*.55)/(vh*.5);var b=clamp((d-.45)*9,0,7);e.style.filter=b>.2?'blur('+b.toFixed(1)+'px)':'';e.style.opacity=clamp(1-(d-.7)*1.1,.35,1)})}

/* pinned walk */
var walk=$('#walk'),steps=$$('.ob-step',walk),railA=$$('.rail a'),mq=matchMedia('(min-width:1024px)'),ids=['mA','mB','mC','mD','mE'],cur=-1;
function activate(i){if(i===cur)return;cur=i;steps.forEach(function(s,k){s.classList.toggle('act',k===i)});railA.forEach(function(a,k){a.classList.toggle('act',k===i);a.classList.toggle('done',k<i)});
 ids.forEach(function(id,k){if(k!==i&&M[id].played&&!M[id].done)play(id,true)});
 if(!M[ids[i]].played)play(ids[i]);}
function walkPass(){if(!mq.matches)return;var r=walk.getBoundingClientRect();var tot=walk.offsetHeight-innerHeight;var p=clamp(-r.top/tot,0,.9999);
 $('#railbar').style.width=(p*100)+'%';
 if(r.top>innerHeight*.9||r.bottom<0)return;activate(Math.floor(p*5))}
railA.forEach(function(a){a.addEventListener('click',function(e){if(!mq.matches)return;e.preventDefault();var i=+a.dataset.i;var tot=walk.offsetHeight-innerHeight;scrollTo({top:walk.getBoundingClientRect().top+scrollY+tot*(i+.5)/5,behavior:reduced?'auto':'smooth'})})});
$$('.replay').forEach(function(b){b.addEventListener('click',function(){play(b.dataset.m)});if(reduced)b.hidden=true});

/* phone / tablet: play each mock when it scrolls into view */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting||mq.matches)return;var id=e.target.id;if(!M[id].played)play(id)})},{threshold:.45});
ids.forEach(function(id){io.observe(M[id].el)});
['dom','ba'].forEach(function(id){var el=document.getElementById(id);if(!el)return;var fired=false;new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!fired){fired=true;id==='dom'?runDom():runBA()}},{threshold:.4}).observe(el)});
new IntersectionObserver(function(es,o){if(es[0].isIntersecting){countProof();o.disconnect()}},{threshold:.2}).observe($('#pgrid'));

/* big quote reveal (homepage .ob-rv motion) */
var bq=document.getElementById('bigq');$$('#said .ob-rv').forEach(function(e){if(reduced){e.classList.add('ob-in')}else{new IntersectionObserver(function(es,o){if(es[0].isIntersecting){e.classList.add('ob-in');o.disconnect()}},{threshold:.2}).observe(e)}});if(reduced){bq.classList.add('ob-in')}else{new IntersectionObserver(function(es,o){if(es[0].isIntersecting){bq.classList.add('ob-in');o.disconnect()}},{threshold:.25}).observe(bq)}
/* hero cursor parallax (homepage idea): layers drift 40 to 64px, icons lean toward the cursor */
(function(){var hero=document.querySelector('.ob-hero');if(!hero)return;
 var io2=new IntersectionObserver(function(es){hero.classList.toggle('ob-is-off',!es[0].isIntersecting)});io2.observe(hero);
 if(reduced||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 var ics=Array.prototype.slice.call(hero.querySelectorAll('.ic')).map(function(e){return {el:e,mag:e.querySelector('.ob-mag'),d:+e.dataset.depth,x:0,y:0,tx:0,ty:0,mx:0,my:0,tmx:0,tmy:0,r:0,tr:0}});
 var box=null,last=null,raf=0;
 function measure(){var r=hero.getBoundingClientRect();box={l:r.left,t:r.top,w:r.width,h:r.height};ics.forEach(function(g){var b=g.el.getBoundingClientRect();g.cx=b.left+b.width/2-g.x;g.cy=b.top+b.height/2-g.y})}
 function loop(){raf=0;if(!box)measure();var nx=last?(last.clientX-box.l)/box.w-.5:0,ny=last?(last.clientY-box.t)/box.h-.5:0;var busy=false;
  ics.forEach(function(g){g.tx=nx*g.d;g.ty=ny*g.d;var dx=last?last.clientX-(g.cx+g.x):0,dy=last?last.clientY-(g.cy+g.y):0;var dist=last?Math.hypot(dx,dy):9999;var k=dist<260?1-dist/260:0;g.tmx=dist?dx/dist*22*k:0;g.tmy=dist?dy/dist*22*k:0;g.tr=dx/260*10*k;
   g.x+=(g.tx-g.x)*.08;g.y+=(g.ty-g.y)*.08;g.mx+=(g.tmx-g.mx)*.14;g.my+=(g.tmy-g.my)*.14;g.r+=(g.tr-g.r)*.14;
   g.el.style.transform='translate('+g.x.toFixed(1)+'px,'+g.y.toFixed(1)+'px)';g.mag.style.transform='translate('+g.mx.toFixed(1)+'px,'+g.my.toFixed(1)+'px) rotate('+g.r.toFixed(1)+'deg)';
   if(Math.abs(g.tx-g.x)>.1||Math.abs(g.ty-g.y)>.1||Math.abs(g.tmx-g.mx)>.1||Math.abs(g.tmy-g.my)>.1)busy=true});
  if(busy||last)raf=requestAnimationFrame(loop)}
 hero.addEventListener('pointermove',function(e){last=e;if(!raf)raf=requestAnimationFrame(loop)});
 hero.addEventListener('pointerleave',function(){last=null;if(!raf)raf=requestAnimationFrame(loop)});
 var rb=function(){box=null};addEventListener('scroll',rb,{passive:true});addEventListener('resize',rb);C.push(function(){removeEventListener('scroll',rb);removeEventListener('resize',rb)});
})();
/* torn paper edges (same algorithm and seeds as Taha's Pieces.tsx) */
function tornPath(seed,amp,base,w,step){w=w||1440;step=step||13;var s=(seed*7919+13)%2147483647;var r=function(){s=(s*16807)%2147483647;return s/2147483647};var y=base,d='M0 '+base;for(var x=step;x<w;x+=step*(0.6+r()*0.9)){y+=(r()-0.5)*amp;y=Math.max(base-amp,Math.min(base+amp*0.8,y+(base-y)*0.16));d+='L'+x.toFixed(0)+' '+y.toFixed(1)}return d+'L'+w+' '+base+'L'+w+' 24L0 24Z'}
$$('.band').forEach(function(b){var seed=+b.dataset.seed,ink=b.classList.contains('ink');var fill=ink?'#17171A':'#F4F1EA',fib=ink?'#CFC8B8':'#E3DDCF';[['t',seed],['b',seed+3]].forEach(function(e){b.insertAdjacentHTML('afterbegin','<svg class="torn '+e[0]+'" viewBox="0 0 1440 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+tornPath(e[1]+40,8,7)+'" fill="'+fib+'"/><path d="'+tornPath(e[1],8,11)+'" fill="'+fill+'"/></svg>')})});
/* initial states */
ids.forEach(function(id){M[id].build(M[id].el)});
baSetup();baShow(0);
if(reduced){walk.classList.add('flat');ids.forEach(function(id){play(id,true)});runDom();runBA();steps.forEach(function(s){s.classList.add('act')})}
var tick=false;function onS(){if(tick)return;tick=true;requestAnimationFrame(function(){tick=false;walkPass();blurPass()})}
var onR=function(){baPlace();M.mE.el._place&&M.mE.el._place();onS()};addEventListener('scroll',onS,{passive:true});addEventListener('resize',onR);C.push(function(){removeEventListener('scroll',onS);removeEventListener('resize',onR)});
if(!reduced)onS();else bis.forEach(function(e){e.style.filter='';e.style.opacity=''});
if(mq.matches&&!reduced)activate(0);
return function(){C.forEach(function(f){f()});};
}
