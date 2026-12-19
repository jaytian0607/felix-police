/* Felix the Police Officer: missions and mini games (uniform, police-car maze chase, lost child, footprints, traffic) */
(()=>{
const F=window.FX,{S,say,SFX,L,tx,esc,ART}=F;const $=s=>document.querySelector(s);
document.head.insertAdjacentHTML('beforeend',`<style>
#play{position:fixed;inset:0;z-index:20;background:#8fd16f;touch-action:none;-webkit-user-select:none;user-select:none}
#play[hidden]{display:none}
#pc{position:absolute;inset:0;width:100%;height:100%;display:block}
.phud{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));pointer-events:none;z-index:3}
.phud>*{pointer-events:auto}
.px{width:60px;height:60px;border-radius:50%;background:#fff;color:var(--red);display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.2);flex:none}
.px svg{width:28px;height:28px}
.pt{font-weight:800;font-size:clamp(17px,2.4vw,25px);color:#24304d;background:rgba(255,255,255,.9);border-radius:22px;padding:6px 16px;line-height:1.15}
.pt:empty{display:none}
.pi{display:flex;gap:12px;align-items:center;margin-left:auto;background:rgba(255,255,255,.9);border-radius:999px;padding:8px 16px;font-weight:800;font-size:22px;color:#24304d;flex:none}
.pi:empty{display:none}
.pctl{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;padding:0 max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));pointer-events:none;z-index:3}
.pctl:empty{display:none}
.pb{pointer-events:auto;width:clamp(104px,14vw,140px);height:clamp(104px,14vw,140px);border-radius:50%;background:#fff;box-shadow:0 7px 0 rgba(0,0,0,.25);display:grid;place-items:center;touch-action:none}
.pb svg{width:64%;height:64%;pointer-events:none}
.pb.on{transform:translateY(4px);box-shadow:0 3px 0 rgba(0,0,0,.25)}
.pb.hint{animation:hint .8s ease-in-out infinite}
@keyframes hint{50%{box-shadow:0 7px 0 rgba(0,0,0,.25),0 0 0 14px rgba(255,200,61,.95)}}
.dpad{--d:clamp(78px,min(9.2vw,11vh),110px);pointer-events:none;display:grid;grid-template-columns:repeat(3,var(--d));grid-template-rows:repeat(3,var(--d));gap:6px}
.dpad .pb{width:var(--d);height:var(--d);border-radius:24px}
.dpad .pb.sir{border-radius:50%;background:#24304d}
.pb.red{background:#e63b2e}.pb.green{background:#3cc47c}
.ppage{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(8px,2vh,18px);padding:84px 18px 18px;text-align:center;overflow:auto;z-index:2;background:#eef4ff}
.ppage[hidden]{display:none}
.ppage h2{margin:0;font-size:clamp(28px,4.6vw,46px);line-height:1.1;color:#24304d}
.ppage p{margin:0;font-size:clamp(20px,2.8vw,28px);font-weight:800;line-height:1.25;max-width:900px}
.ppage .bigart{width:min(26vh,240px)}
.ppage .bigart svg{width:100%;height:auto;display:block}
.ppage .row{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center}
.ppage.ring{animation:alb .5s steps(2) infinite}
@keyframes alb{0%{background:#ffd9d4}50%{background:#cfe0ff}}
.ppage .gobig{min-height:90px;min-width:240px;border-radius:999px;background:var(--red);color:#fff;font-size:34px;font-weight:800;box-shadow:0 8px 0 var(--red2);line-height:1.05;padding:8px 30px}
.ppage .gobig.green{background:var(--green);box-shadow:0 8px 0 #25935b}
.ppage .gobig.white{background:#fff;color:var(--red);box-shadow:0 8px 0 var(--line)}
.ppage .gobig.ear{min-width:90px;padding:8px 22px}
.ppage .gain{font-size:clamp(26px,4vw,40px);font-weight:800;color:#d9a300}
.gear{display:grid;grid-template-columns:1fr auto 1fr;gap:clamp(10px,3vw,40px);align-items:center;width:100%;max-width:1000px}
.gcol{display:flex;flex-direction:column;gap:clamp(10px,2vh,18px);align-items:center}
.gi{width:clamp(92px,min(13vw,17vh),140px);aspect-ratio:1;border-radius:26px;background:#fff;box-shadow:0 6px 0 var(--line);padding:8px;transition:opacity .3s,transform .3s}
.gi svg{width:100%;height:100%;pointer-events:none}
.gi.on{opacity:.15;transform:scale(.85);pointer-events:none}
.gi.hint{animation:hint .8s ease-in-out infinite}
.gff .ffsvg{width:clamp(180px,min(30vw,46vh),330px);height:auto;display:block}
.chs{display:flex;gap:clamp(14px,3vw,36px);justify-content:center;flex-wrap:wrap}
.chs button{width:clamp(150px,min(26vw,32vh),240px);aspect-ratio:1;border-radius:30px;background:#fff;box-shadow:0 6px 0 var(--line);padding:10px;border:6px solid transparent;transition:opacity .3s,transform .3s}
.chs.k4 button{width:clamp(130px,min(20vw,26vh),200px);aspect-ratio:3/4}
.chs button svg{width:100%;height:100%;pointer-events:none}
.chs button.hl{border-color:var(--yel);transform:scale(1.06)}
.chs button.no{opacity:.15;pointer-events:none}
.chs button.ok{border-color:var(--green);transform:scale(1.1)}
.mud{width:min(30vh,240px);aspect-ratio:1;border-radius:30px;background:#c89a62;display:grid;place-items:center;box-shadow:inset 0 0 0 8px #b0824c}
.mud svg{height:86%}
.chs.shoe button svg{height:100%}
</style>`);
document.body.insertAdjacentHTML('beforeend',`<div id="play" hidden><canvas id="pc"></canvas><div class="phud"><button class="px" id="pX" aria-label="close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg></button><div class="pt" id="pT"></div><div class="pi" id="pI"></div></div><div class="pctl" id="pC"></div><div class="ppage" id="pP" hidden></div></div>`);
const play=$('#play'),cv=$('#pc'),pT=$('#pT'),pI=$('#pI'),pC=$('#pC'),pP=$('#pP');

/* ---------- original pictures ---------- */
const spr=(svg,w,h)=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ',`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `));return i};
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const BG=col=>`<circle cx="60" cy="60" r="58" fill="${col}"/>`;
const starD=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.45:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return d+'z'};
const heartD=(x,y,s)=>`M${x} ${y+s*0.9}C${x-s*1.7} ${y-s*0.2} ${x-s*0.6} ${y-s*1.4} ${x} ${y-s*0.45}C${x+s*0.6} ${y-s*1.4} ${x+s*1.7} ${y-s*0.2} ${x} ${y+s*0.9}z`;
const chk=(x,y,w,h,n)=>{let r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;for(let i=0;i<n;i+=2)r+=`<rect x="${x+i*w/n}" y="${y}" width="${w/n}" height="${h}" fill="#1f57c3"/>`;return r};
/* a person drawn from the feet up, (0,0) between the feet */
const kidG=(sh,hat,sk='#f3c9a4',hr='#6b4a2e',lg='#3d5afe',long=0)=>`${long?`<path d="M-12 -36q-2 18 4 22h16q6-4 4-22z" fill="${hr}"/>`:''}<path d="M-11 -20l-7 16M11 -20l7 16" stroke="${sh}" stroke-width="6" stroke-linecap="round"/><circle cx="-18" cy="-3" r="3.2" fill="${sk}"/><circle cx="18" cy="-3" r="3.2" fill="${sk}"/><path d="M-11 -22h22l3 24h-28z" fill="${sh}"/><rect x="-9" y="1" width="7" height="18" rx="3" fill="${lg}"/><rect x="2" y="1" width="7" height="18" rx="3" fill="${lg}"/><circle cx="0" cy="-34" r="10" fill="${sk}"/><path d="M-10 -36q1-12 10-12t10 12q-3-6-10-6t-10 6z" fill="${hr}"/><circle cx="-3.5" cy="-34" r="1.4" fill="#24304d"/><circle cx="3.5" cy="-34" r="1.4" fill="#24304d"/><path d="M-3 -30q3 2.5 6 0" stroke="#24304d" stroke-width="1.5" fill="none"/>${hat?`<path d="M-11 -39q0-12 11-12t11 12z" fill="${hat}"/><rect x="-2" y="-41" width="17" height="4" rx="2" fill="${hat}"/>`:''}`;
const kidSvg=(...a)=>`<svg viewBox="-24 -54 48 76">${kidG(...a)}</svg>`;
const thiefG=up=>up===2?`<path d="M-11 -20l-6 17M11 -20l6 17" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-17" cy="-2" r="3.2" fill="#f3c9a4"/><circle cx="17" cy="-2" r="3.2" fill="#f3c9a4"/><path d="M-11 -22h22l3 24h-28z" fill="#fff"/><path d="M-12 -17h24M-13 -11h26M-13 -5h26M-14 1h28" stroke="#24304d" stroke-width="3"/><rect x="-9" y="1" width="7" height="19" rx="3" fill="#24304d"/><rect x="2" y="1" width="7" height="19" rx="3" fill="#24304d"/><g transform="rotate(12 0 -34)"><circle cx="0" cy="-34" r="10" fill="#f3c9a4"/><path d="M-11 -36q0-13 11-13t11 13z" fill="#3a3f52"/><rect x="-12" y="-38" width="24" height="4" rx="2" fill="#5a6585"/><path d="M-6 -33q2-2 4 0M2 -33q2-2 4 0" stroke="#24304d" stroke-width="1.5" fill="none"/><path d="M-3 -27q3-2.5 6 0" stroke="#24304d" stroke-width="1.5" fill="none"/><circle cx="-6" cy="-30" r="2" fill="#ff9ab0" opacity=".7"/><circle cx="6" cy="-30" r="2" fill="#ff9ab0" opacity=".7"/></g><path d="M-17 -40c-2-4-7-1-4 2l4 3 4-3c3-3-2-6-4-2z" fill="#ff5a7a"/>`:`${up?'<path d="M22 6q12-2 13 10 0 8-10 8-9 0-8-10z" fill="#c4a06a"/><path d="M-11 -20l-9 -20M11 -20l9 -20" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-20" cy="-41" r="3.4" fill="#f3c9a4"/><circle cx="20" cy="-41" r="3.4" fill="#f3c9a4"/>':'<path d="M12 -20q6-3 12 2" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M-11 -20l-7 16" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="-18" cy="-3" r="3.2" fill="#f3c9a4"/>'}<path d="M-11 -22h22l3 24h-28z" fill="#fff"/><path d="M-12 -17h24M-13 -11h26M-13 -5h26M-14 1h28" stroke="#24304d" stroke-width="3"/><rect x="-9" y="1" width="7" height="19" rx="3" fill="#24304d"/><rect x="2" y="1" width="7" height="19" rx="3" fill="#24304d"/><circle cx="0" cy="-34" r="10" fill="#f3c9a4"/><path d="M-11 -36q0-13 11-13t11 13z" fill="#3a3f52"/><rect x="-12" y="-38" width="24" height="4" rx="2" fill="#5a6585"/><rect x="-9.5" y="-36" width="19" height="5.5" rx="2.7" fill="#111"/><circle cx="-4" cy="-33.3" r="1.6" fill="#fff"/><circle cx="4" cy="-33.3" r="1.6" fill="#fff"/>${up?'<ellipse cx="0" cy="-27.5" rx="2.2" ry="2.6" fill="#24304d"/><path d="M13 -42q3 4 0 6q-3-2 0-6z" fill="#8fd6ff"/>':'<path d="M-3 -28q3 2 6 0" stroke="#24304d" stroke-width="1.5" fill="none"/><path d="M18 -22q14-2 15 12 1 13-12 13-11 0-9-13z" fill="#c4a06a"/><path d="M19 -22q4-4 8 0" stroke="#8a6a3a" stroke-width="2" fill="none"/>'}`;
const thiefSvg=up=>`<svg viewBox="-28 -58 68 82">${thiefG(up)}</svg>`;
const THIEF=spr(thiefSvg(0),136,164),THIEFUP=spr(thiefSvg(1),136,164);
const PUPG='<path d="M86 80q14-4 12-18" stroke="#f0c890" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="86" rx="26" ry="17" fill="#f0c890"/><circle cx="54" cy="56" r="20" fill="#f0c890"/><ellipse cx="36" cy="56" rx="7" ry="14" fill="#a0672e"/><ellipse cx="72" cy="56" rx="7" ry="14" fill="#a0672e"/><circle cx="47" cy="52" r="2.6" fill="#24304d"/><circle cx="61" cy="52" r="2.6" fill="#24304d"/><ellipse cx="54" cy="62" rx="5" ry="4" fill="#24304d"/><path d="M50 70q4 4 8 0" stroke="#e63b2e" stroke-width="3" fill="none"/><rect x="42" y="72" width="26" height="5" rx="2" fill="#e63b2e"/>';
const PUP=spr(`<svg viewBox="24 32 84 80">${PUPG}</svg>`,170,160);
const DEST={mall:spr(ART.mall,240,240),crossing:spr(ART.crossing,240,240)};
const KIDC=['#e63b2e','#3aa7e8','#ffc83d','#3cc47c','#a46bd6','#ff8a3d'],SKIN=['#f3c9a4','#e0a77a','#c68650','#8d5a3b'],HAIR=['#6b4a2e','#24304d','#8a5a34','#d9a300'];
const KIDS=KIDC.map((s,i)=>spr(kidSvg(s,i%3===1?'#ffc83d':null,SKIN[i%4],HAIR[(i+1)%4]),96,152));
const FACE=new Image();FACE.src='img/face-grin.jpg';
const FBODY=spr(F.ff({shirt:1,pants:1,shoes:1,badge:1,radio:1},'grin'),240,340);
const FCAP=spr(`<svg viewBox="0 0 120 170"><path d="M31 40q0-30 29-30t29 30z" fill="#1d2d5a"/>${chk(31,33,58,8,8)}<path d="M27 41h66q2 7-6 9H33q-8-2-6-9z" fill="#111"/><path d="${starD(60,20,6)}" fill="#ffc83d"/></svg>`,240,340);
/* items the thief gives back */
const ITEM={
 bike:{svg:`<svg viewBox="0 0 120 120">${BG('#dff1ff')}<g fill="none" stroke="#e63b2e" stroke-width="5"><circle cx="34" cy="76" r="18"/><circle cx="88" cy="76" r="18"/><path d="M34 76l18-28h26l10 28M52 48l12 28h24"/></g><path d="M46 44h12M76 40l4 8" stroke="#24304d" stroke-width="5" stroke-linecap="round"/></svg>`,
  zh:'小偷说：对不起，我不该拿小朋友的自行车。我把它还回去。',en:'The thief says: I’m sorry. I shouldn’t take the bike. I’ll give it back.'},
 candy:{svg:`<svg viewBox="0 0 120 120">${BG('#ffe3df')}<rect x="57" y="62" width="6" height="46" rx="3" fill="#fff" stroke="#c9ccd6"/><circle cx="60" cy="44" r="28" fill="#ff5a7a"/><path d="M60 44m-18 0a18 18 0 1 0 18-18a12 12 0 1 1-12 12a6 6 0 1 0 6-6" stroke="#fff" stroke-width="5" fill="none"/></svg>`,
  zh:'小偷说：对不起，我没有付钱。我把糖果还回去。',en:'The thief says: I’m sorry, I didn’t pay. I’ll give the sweets back.'},
 jewel:{svg:`<svg viewBox="0 0 120 120">${BG('#f3e8ff')}<path d="M32 46l14-18h28l14 18-28 44z" fill="#3aa7e8" stroke="#1f57c3" stroke-width="3"/><path d="M32 46h56M46 28l14 18 14-18M60 46v44" stroke="#bfe6ff" stroke-width="3" fill="none"/><path d="${starD(92,26,8)}" fill="#ffc83d"/></svg>`,
  zh:'小偷说：对不起，宝石是博物馆的。我把它还回去。',en:'The thief says: I’m sorry. The jewel belongs to the museum. I’ll give it back.'},
 teddy:{svg:`<svg viewBox="0 0 120 120">${BG('#fff0d6')}<circle cx="38" cy="30" r="12" fill="#a0672e"/><circle cx="82" cy="30" r="12" fill="#a0672e"/><ellipse cx="60" cy="86" rx="26" ry="24" fill="#a0672e"/><circle cx="60" cy="46" r="24" fill="#a0672e"/><ellipse cx="60" cy="54" rx="10" ry="8" fill="#e8c49a"/><circle cx="51" cy="42" r="3" fill="#24304d"/><circle cx="69" cy="42" r="3" fill="#24304d"/><circle cx="60" cy="51" r="3" fill="#24304d"/><path d="M44 72q16 10 32 0" stroke="#e63b2e" stroke-width="5" fill="none"/></svg>`,
  zh:'小偷说：对不起，我不该拿小朋友的小熊。我把它还回去。',en:'The thief says: I’m sorry. I shouldn’t take the teddy. I’ll give it back.'}};

/* ---------- canvas helpers ---------- */
let c=null,W=0,H=0,DPR=1,K=1;
function fit(){const d=Math.min(2,devicePixelRatio||1),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;if(w!==W||h!==H||d!==DPR){W=w;H=h;DPR=d;cv.width=Math.round(w*d);cv.height=Math.round(h*d)}c=cv.getContext('2d');c.setTransform(DPR,0,0,DPR,0,0);K=Math.min(W/1100,H/760);return true}
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function circ(x,y,r){c.beginPath();c.arc(x,y,r,0,Math.PI*2)}
function img(i,x,y,w,h){if(ok(i))c.drawImage(i,x,y,w,h)}
function face(x,y,r){c.fillStyle='#f3c9a4';circ(x,y,r);c.fill();if(ok(FACE)){c.save();circ(x,y,r*0.92);c.clip();const iw=FACE.naturalWidth,ih=FACE.naturalHeight,s=Math.max(2*r/iw,2*r/ih);c.drawImage(FACE,x-iw*s/2,y-ih*s/2,iw*s,ih*s);c.restore()}}
/* Officer Felix standing; (x,y) between his feet, s = scale of the 120x170 drawing */
function felix(x,y,s){const ox=x-60*s,oy=y-160*s;img(FBODY,ox,oy,120*s,170*s);face(ox+60*s,oy+58*s,23*s);img(FCAP,ox,oy,120*s,170*s)}
/* police car seen from above, facing angle a */
function pcar(x,y,s,a,t,lights){const Lg=s,Wd=s*0.62;c.save();c.translate(x,y);c.rotate(a);
 c.fillStyle='rgba(0,0,0,.18)';rr(-Lg/2+3,-Wd/2+5,Lg,Wd,Wd*0.32);c.fill();
 c.fillStyle='#fff';rr(-Lg/2,-Wd/2,Lg,Wd,Wd*0.32);c.fill();c.strokeStyle='#c9ccd6';c.lineWidth=2;c.stroke();
 c.fillStyle='#1f57c3';c.fillRect(-Lg*0.4,-Wd/2,Lg*0.8,Wd*0.15);c.fillRect(-Lg*0.4,Wd/2-Wd*0.15,Lg*0.8,Wd*0.15);
 c.fillStyle='#24304d';rr(Lg*0.12,-Wd*0.34,Lg*0.15,Wd*0.68,4);c.fill();rr(-Lg*0.44,-Wd*0.3,Lg*0.08,Wd*0.6,3);c.fill();
 c.fillStyle='#ffe066';circ(Lg/2-4,-Wd*0.3,3.5);c.fill();circ(Lg/2-4,Wd*0.3,3.5);c.fill();
 const on=Math.floor(t*6)%2;c.fillStyle=lights&&on?'#ff3b30':'#a3332c';rr(-Lg*0.02,-Wd*0.4,Lg*0.11,Wd*0.38,3);c.fill();c.fillStyle=lights&&!on?'#3aa7ff':'#2b5fa0';rr(-Lg*0.02,Wd*0.02,Lg*0.11,Wd*0.38,3);c.fill();
 if(lights){const g=c.createRadialGradient(Lg*0.03,on?-Wd*0.2:Wd*0.2,0,Lg*0.03,on?-Wd*0.2:Wd*0.2,s*0.7);g.addColorStop(0,on?'rgba(255,60,50,.55)':'rgba(60,150,255,.55)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;circ(Lg*0.03,0,s*0.7);c.fill()}
 c.restore();
 const fx=x-Math.cos(a)*Lg*0.22,fy=y-Math.sin(a)*Lg*0.22,fr=Wd*0.3;c.fillStyle='#fff';circ(fx,fy,fr*1.15);c.fill();face(fx,fy,fr);
 c.fillStyle='#1d2d5a';c.beginPath();c.arc(fx,fy-fr*0.35,fr*0.95,Math.PI,0);c.fill();c.fillStyle='#111';c.fillRect(fx-fr*1.05,fy-fr*0.4,fr*2.1,fr*0.22)}
function starC(x,y,r,col='#ffc83d'){c.fillStyle=col;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.45:r;i?c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):c.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()}

/* ---------- play shell ---------- */
let G=null,raf=0,last=0,M=null;
const ARR=r=>`<svg viewBox="0 0 64 64"><path transform="rotate(${r} 32 32)" d="M60 32L30 6v15H6v22h24v15z" fill="#1f57c3"/></svg>`;
const BTN={siren:'<svg viewBox="0 0 64 64"><rect x="10" y="44" width="44" height="10" rx="3" fill="#fff"/><path d="M16 44V30a16 16 0 0 1 16-16v30z" fill="#e63b2e"/><path d="M32 14a16 16 0 0 1 16 16v14H32z" fill="#3aa7e8"/><path d="M6 20l6 4M58 20l-6 4M32 2v7" stroke="#ffc83d" stroke-width="4" stroke-linecap="round"/></svg>',
 red:'<svg viewBox="0 0 64 64"><path d="M20 30V14a4 4 0 0 1 8 0v14V10a4 4 0 0 1 8 0v18V13a4 4 0 0 1 8 0v20l3-6a4 4 0 0 1 7 4l-8 16q-4 9-14 9h-4q-12 0-12-12z" fill="#fff"/></svg>',
 green:'<svg viewBox="0 0 64 64"><circle cx="34" cy="10" r="6" fill="#fff"/><path d="M30 18h8l5 14 8 4-2 5-11-5-2-6-3 10 8 8v14h-6V50l-8-8-4 20h-6l6-30-5 4v8h-5V32l10-10z" fill="#fff"/></svg>'};
const DPAD=`<span></span><div class="dpad"><button class="pb" data-a="up" style="grid-area:1/2" aria-label="up">${ARR(-90)}</button><button class="pb" data-a="left" style="grid-area:2/1" aria-label="left">${ARR(180)}</button><button class="pb sir" data-a="siren" style="grid-area:2/2" aria-label="siren">${BTN.siren}</button><button class="pb" data-a="right" style="grid-area:2/3" aria-label="right">${ARR(0)}</button><button class="pb" data-a="down" style="grid-area:3/2" aria-label="down">${ARR(90)}</button></div>`;
function open(){play.hidden=false;pP.hidden=true;pC.innerHTML='';pI.innerHTML='';pT.innerHTML='';document.body.classList.add('playing');cancelAnimationFrame(raf);last=performance.now();fit();raf=requestAnimationFrame(loop)}
function close(){F.hush();F.siren(false);G=null;M=null;cancelAnimationFrame(raf);play.hidden=true;pP.hidden=true;pP.className='ppage';F.show('home')}
$('#pX').addEventListener('click',()=>{SFX.tap();close()});
function loop(now){raf=requestAnimationFrame(loop);let dt=Math.min(0.05,(now-last)/1000);last=now;if(!fit())return;
 if(F.isModal()||(window.KB&&KB.isOpen())||document.hidden)dt=0;
 const g=G;if(g&&g.draw){if(dt&&g.update)g.update(dt);if(G===g)g.draw()}else c.clearRect(0,0,W,H)}
function page(html,cls=''){G=null;pC.innerHTML='';pI.innerHTML='';pP.className='ppage '+cls;pP.innerHTML=html;pP.hidden=false;pP.onclick=null}
function canvasMode(title,ctl){pP.hidden=true;pP.className='ppage';pT.innerHTML=title;pC.innerHTML=ctl||'';pI.innerHTML=''}
pC.addEventListener('pointerdown',e=>{const b=e.target.closest('.pb');if(!b||!G)return;e.preventDefault();F.ac();b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}if(G.press)G.press(b.dataset.a,true)});
const rel=e=>{const b=e.target.closest&&e.target.closest('.pb');if(!b)return;b.classList.remove('on');if(G&&G.press)G.press(b.dataset.a,false)};
['pointerup','pointercancel','lostpointercapture'].forEach(t=>pC.addEventListener(t,rel));
const KEYS={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',' ':'siren',s:'siren',Enter:'siren',r:'red',g:'green'};
document.addEventListener('keydown',e=>{if(play.hidden||!G||!G.press||e.repeat)return;const a=KEYS[e.key];if(a){e.preventDefault();G.press(a,true)}});
document.addEventListener('keyup',e=>{if(play.hidden||!G||!G.press)return;const a=KEYS[e.key];if(a)G.press(a,false)});
const hint=(a,on)=>{const b=pC.querySelector(`[data-a="${a}"]`);if(b)b.classList.toggle('hint',on)};
const unhint=()=>pC.querySelectorAll('.pb.hint').forEach(b=>b.classList.remove('hint'));
cv.addEventListener('pointerdown',e=>{if(!G||!G.pdown)return;e.preventDefault();F.ac();try{cv.setPointerCapture(e.pointerId)}catch(_){}const r=cv.getBoundingClientRect();G.pdown(e.clientX-r.left,e.clientY-r.top)});
cv.addEventListener('pointermove',e=>{if(!G||!G.pmove)return;const r=cv.getBoundingClientRect();G.pmove(e.clientX-r.left,e.clientY-r.top)});
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>{if(G&&G.pup)G.pup()}));

/* ---------- missions ---------- */
const MIS={
 bike:{art:'bikestolen',zh:'公园里，小朋友的自行车被小偷拿走了！',en:'At the park, a thief took a child’s bike!',steps:['alarm','dress','maze','sorry','done'],mz:{mode:'chase'},item:'bike',
  ty:['自行车还给小朋友了！小朋友说：谢谢你，{n}警官！','The bike is back! The child says: thank you, Officer {n}!']},
 lost:{art:'lostkid',zh:'商场里有个小朋友走丢了，找不到妈妈！',en:'A child is lost at the shopping centre and can’t find mum!',steps:['alarm','dress','maze','find','done'],mz:{mode:'goto',dest:'mall'},
  ty:['小朋友找到妈妈了！走丢了不要乱跑，找警察帮忙。','The child found mum! If you get lost, stay put and ask a police officer.']},
 candy:{art:'candyshop',zh:'有人拿了糖果店的糖，没有付钱就跑了！',en:'Someone took sweets from the shop and ran off without paying!',steps:['alarm','dress','prints','maze','sorry','done'],mz:{mode:'chase'},item:'candy',rounds:1,
  ty:['糖果还给糖果店了！买东西要先付钱哦。','The sweets are back at the shop! We always pay first.']},
 light:{art:'trafficjam',zh:'路口的红绿灯坏了，汽车和小朋友都过不去！',en:'The traffic lights are broken at the crossing!',steps:['alarm','dress','maze','cross','done'],mz:{mode:'goto',dest:'crossing'},
  ty:['大家都安全过马路了！红灯停，绿灯行！','Everyone crossed safely! Red means stop, green means go!']},
 puppy:{art:'puppylost',zh:'奶奶的小狗跑丢了！',en:'Grandma’s puppy ran away!',steps:['alarm','dress','maze','done'],mz:{mode:'puppy'},
  ty:['小狗回家了！奶奶说：谢谢你，{n}警官！','The puppy is home! Grandma says: thank you, Officer {n}!']},
 museum:{art:'museum',zh:'博物馆的蓝宝石被小偷拿走了！',en:'A thief took the blue jewel from the museum!',steps:['alarm','dress','prints','maze','sorry','done'],mz:{mode:'chase',big:1},item:'jewel',rounds:2,
  ty:['蓝宝石回到博物馆了！你是警察英雄！','The jewel is back in the museum! You are a police hero!']}};
const ORDER=['bike','lost','candy','light','puppy','museum'];
function mission(id){F.ac();id=id||ORDER[(S.mi||0)%ORDER.length];S.mi=(S.mi||0)+1;F.save();M={id,m:MIS[id],i:0};open();runStep()}
function free(kind){F.ac();const m={steps:[kind,'reward'],rounds:3};
 if(kind==='maze'){m.steps=['maze','sorry','reward'];m.mz={mode:'chase'};m.item=F.pick(['bike','teddy'])}
 M={free:kind,i:0,m};open();runStep()}
function nextStep(){if(!M)return;M.i++;runStep()}
function runStep(){unhint();const st=M.m.steps[M.i];({alarm,dress,maze,sorry,find,prints,cross,done:missionDone,reward})[st]()}

function alarm(){const m=M.m;page(`<div class="bigart">${ART[m.art]}</div><h2>${tx('呼叫警察！','Calling the police!')}</h2><p>${tx(m.zh,m.en)}</p><button class="gobig" id="goM">${tx('出发！','Let’s go!')}</button>`,'ring');pT.innerHTML='';
 SFX.radio();say('呼叫警察！呼叫警察！','Calling the police! Calling the police!');say(m.zh,m.en,true);
 $('#goM').onclick=()=>{F.hush();F.siren(true);setTimeout(()=>F.siren(false),1500);pP.className='ppage';nextStep()}}

/* uniform: tap each piece to put it on */
const DRESS=[
 ['cap',ART.policecap,'警帽，戴好！','Police cap on!'],
 ['shirt',ART.uniform,'警察衬衫，穿上！','Police shirt on!'],
 ['pants',`<svg viewBox="0 0 120 120">${BG('#e4ecff')}<path d="M34 20h52l-2 80H66l-6-50-6 50H36z" fill="#1d2d5a"/><rect x="34" y="20" width="52" height="8" fill="#24304d"/><rect x="55" y="20" width="10" height="8" fill="#ffc83d"/></svg>`,'警察裤子，穿上！','Police pants on!'],
 ['shoes',`<svg viewBox="0 0 120 120">${BG('#e1f7ea')}<g fill="#15151c"><path d="M12 38h22v18q20 3 22 24v6H10z"/><path d="M66 38h22v18q20 3 22 24v6H64z"/></g><path d="M12 76h44M66 76h44" stroke="#5a6585" stroke-width="4"/><path d="M38 62q8 2 12 8M92 62q8 2 12 8" stroke="#fff" stroke-width="3" opacity=".55" fill="none"/></svg>`,'黑皮鞋，跑得快！','Black shoes, ready to run!'],
 ['badge',`<svg viewBox="0 0 120 120">${BG('#fff0d6')}<path d="${starD(60,62,40)}" fill="#ffc83d" stroke="#d9a300" stroke-width="4"/><circle cx="60" cy="64" r="12" fill="#1f57c3"/></svg>`,'警徽，闪闪亮！','My shiny badge!'],
 ['radio',ART.radio,'对讲机，和警察局说话！','My radio, to talk to the station!']];
function dress(){const on={},mm=M,si=M.i,live=()=>M===mm&&M.i===si;pT.innerHTML='';
 const gi=([k,a])=>`<button class="gi ${on[k]?'on':''}" data-g="${k}" aria-label="${k}">${a}</button>`;
 const draw=()=>{pP.innerHTML=`<div class="gear"><div class="gcol">${DRESS.slice(0,3).map(gi).join('')}</div><div class="gff">${F.ff(on,Object.keys(on).length===6?'grin':'smile')}</div><div class="gcol">${DRESS.slice(3).map(gi).join('')}</div></div>`};
 page('');pT.innerHTML=tx('穿上警察制服！','Put on your uniform!');draw();say('警察要穿好制服。点一点，帮{n}穿上！','Police officers wear a uniform. Tap each one to put it on!');
 let tmo=setTimeout(function nag(){if(!live()||pP.hidden||Object.keys(on).length===6)return;const b=pP.querySelector('.gi:not(.on)');if(b)b.classList.add('hint');tmo=setTimeout(nag,6000)},7000);
 pP.onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=DRESS.find(x=>x[0]===b.dataset.g);on[g[0]]=1;SFX.ding();draw();say(g[2],g[3]);
  if(Object.keys(on).length===6){clearTimeout(tmo);pP.onclick=null;setTimeout(()=>{if(!live())return;SFX.win();F.confetti();say('制服穿好了！{n}警官，出发！','Uniform on! Officer {n}, let’s go!',true);setTimeout(()=>{if(live()&&!pP.hidden){pP.innerHTML='';nextStep()}},2600)},700)}}}

/* ---------- the police-car maze ---------- */
const SZ=[[5,4],[6,4],[7,5],[8,5],[9,6],[10,6],[11,7]];
const DIRS={up:[0,-1,1,4],right:[1,0,2,8],down:[0,1,4,1],left:[-1,0,8,2]},OPP={up:'down',down:'up',left:'right',right:'left'},ANG={right:0,down:Math.PI/2,left:Math.PI,up:-Math.PI/2};
function genMaze(C,R){const w=new Array(C*R).fill(15),seen=new Uint8Array(C*R),st=[0];seen[0]=1;
 while(st.length){const cur=st[st.length-1],x=cur%C,y=(cur/C)|0,nb=[];
  for(const k in DIRS){const nx=x+DIRS[k][0],ny=y+DIRS[k][1];if(nx>=0&&ny>=0&&nx<C&&ny<R&&!seen[ny*C+nx])nb.push(k)}
  if(!nb.length){st.pop();continue}
  const k=nb[Math.random()*nb.length|0],n=(y+DIRS[k][1])*C+x+DIRS[k][0];w[cur]&=~DIRS[k][2];w[n]&=~DIRS[k][3];seen[n]=1;st.push(n)}
 return w}
const isOpen=(z,i,k)=>!(z.w[i]&DIRS[k][2]);
const nbr=(z,i,k)=>i+DIRS[k][0]+DIRS[k][1]*z.C;
function bfs(z,from){const d=new Int16Array(z.C*z.R).fill(-1),q=[from];d[from]=0;for(let h=0;h<q.length;h++){const i=q[h];for(const k in DIRS){if(!isOpen(z,i,k))continue;const n=nbr(z,i,k);if(d[n]<0){d[n]=d[i]+1;q.push(n)}}}return d}
function maze(){fit();const mm=M;const P=M.m.mz||{mode:'chase'},mode=P.mode;const lv=Math.min(SZ.length-1,(S.mz||0)+(P.big?1:0));let[C,R]=SZ[lv];if(H>W)[C,R]=[R,C];
 const z={C,R,w:genMaze(C,R)},d0=bfs(z,0);let mx=0;for(const v of d0)mx=Math.max(mx,v);
 const cells=[...Array(C*R).keys()],far=cells.filter(i=>d0[i]===mx),target=F.pick(far);
 const mid=cells.filter(i=>d0[i]>=mx*0.5&&d0[i]<=mx*0.8&&i!==target);
 const th={i:mode==='chase'?(mid.length?F.pick(mid):target):-1,to:-1,p:0,dir:'left',frozen:0,wait:0};
 const car={i:0,to:-1,p:0,dir:'right',ang:0,want:null,moving:false};
 const stars=F.shuffle(cells.filter(i=>d0[i]>=2&&i!==target&&i!==th.i)).slice(0,3).map(i=>({i,got:0}));
 let paws=[];if(mode==='puppy'){const dt=bfs(z,target);let i=0;while(i!==target){let nx=-1,nk='right';for(const k in DIRS)if(isOpen(z,i,k)&&dt[nbr(z,i,k)]===dt[i]-1){nx=nbr(z,i,k);nk=k}if(nx<0)break;paws.push({i,k:nk});i=nx}}
 const flowers=[];for(let n=0;n<(C+R)*2;n++)flowers.push({x:Math.random()*(C+1)|0,y:Math.random()*(R+1)|0,col:F.pick(['#ff9ac0','#ffe066','#fff'])});
 const g={dbg:()=>({z,car,th,target,mode}),kind:'maze',t:0,won:0,idle:0,sir:0,cool:0,hold:null,fing:false,fx:0,fy:0,got:0,hdir:null,said:{}};G=g;
 canvasMode(mode==='chase'?tx('开警车，抓小偷！','Drive and catch the thief!'):mode==='puppy'?tx('跟着脚印找小狗！','Follow the paw prints!'):P.dest==='mall'?tx('开到商场去！','Drive to the shopping centre!'):tx('开到路口去！','Drive to the crossing!'),DPAD);
 const hud=()=>{pI.innerHTML=`<span style="color:#d9a300">★ ${g.got}/3</span>`};hud();
 if(mode==='chase')say('小偷在迷宫里！按箭头开警车，去抓住他！','The thief is in the maze! Press the arrows to drive and catch him!');
 else if(mode==='puppy')say('小狗走丢了。跟着小脚印，开警车去找它！','A puppy is lost. Follow the paw prints to find it!');
 else if(P.dest==='mall')say('走丢的小朋友在商场。开警车去商场！','The lost child is at the shopping centre. Drive there!');
 else say('路口的红绿灯坏了。开警车去路口！','The traffic lights at the crossing are broken. Drive there!');
 if(!S.tMz)say('按箭头，警车就会走。','Press an arrow and the police car will drive.',true);
 const lay=()=>{const d=pC.querySelector('.dpad'),r=d?d.getBoundingClientRect():{width:300,height:300},top=84;let ax,ay,aw,ah;
  if(W>=H){ax=16;ay=top;aw=W-ax-r.width-44;ah=H-top-14}else{ax=12;ay=top;aw=W-24;ah=H-top-r.height-40}
  const cs=Math.min(aw/(C+0.4),ah/(R+0.4));return{cs,x:ax+(aw-cs*C)/2,y:ay+(ah-cs*R)/2}};
 const cpos=e=>{const a=e.i,b=e.to>=0?e.to:e.i,p=e.to>=0?e.p:0;return[(a%C)+0.5+((b%C)-(a%C))*p,((a/C)|0)+0.5+(((b/C)|0)-((a/C)|0))*p]};
 const wants=()=>{if(g.fing){const[px,py]=cpos(car),dx=g.fx-px,dy=g.fy-py;if(Math.abs(dx)<0.3&&Math.abs(dy)<0.3)return[];const h=dx>0?'right':'left',v=dy>0?'down':'up';const r=Math.abs(dx)>Math.abs(dy)?[h]:[v];const s=Math.abs(dx)>Math.abs(dy)?[v,Math.abs(dy)]:[h,Math.abs(dx)];if(s[1]>0.3)r.push(s[0]);return r}
  const r=[];if(car.want)r.push(car.want);if(g.hold&&g.hold!==car.want)r.push(g.hold);return r};
 const goal=()=>mode==='chase'?(th.to>=0&&th.p>0.5?th.to:th.i):target;
 const startMove=k=>{car.to=nbr(z,car.i,k);car.dir=k;car.p=0;car.moving=true;g.idle=0;if(g.hdir){g.hdir=null;unhint()}if(!S.tMz){S.tMz=1;F.save()}};
 const win=()=>{g.won=0.01;g.hdir=null;unhint();F.siren(false);S.mz=(S.mz||0)+1;F.save();SFX.win();F.confetti();
  if(mode==='chase'){F.hush();say('抓住小偷了！','You caught the thief!');say('小偷说：对不起，我错了。','The thief says: I’m sorry, I was wrong.',true)}
  else if(mode==='puppy'){SFX.bark();say('找到小狗了！汪汪！','You found the puppy! Woof!')}
  else{say('到了！','We’re here!')}};
 const arrive=()=>{const s=stars.find(o=>o.i===car.i&&!o.got);if(s){s.got=1;g.got++;SFX.coin();F.addStars(1);hud()}
  if(mode!=='chase'&&car.i===target&&!g.won)win()};
 const sirenGo=()=>{F.siren(true);clearTimeout(g.sto);g.sto=setTimeout(()=>F.siren(false),2000);g.sir=2;hint('siren',false);
  if(mode==='chase'&&!g.won&&g.cool<=0){th.frozen=2.6;g.cool=4.5;if(!S.tSir){S.tSir=1;F.save()}say('站住！我是警察！','Stop! Police!')}};
 g.press=(a,dn)=>{if(g.won)return;if(a==='siren'){if(dn)sirenGo();return}if(!DIRS[a])return;if(dn){car.want=a;g.hold=a;g.idle=0}else if(g.hold===a)g.hold=null};
 g.pdown=(x,y)=>{const l=lay();g.fing=true;g.fx=(x-l.x)/l.cs;g.fy=(y-l.y)/l.cs;g.idle=0};
 g.pmove=(x,y)=>{if(!g.fing)return;const l=lay();g.fx=(x-l.x)/l.cs;g.fy=(y-l.y)/l.cs};
 g.pup=()=>{g.fing=false};
 g.update=dt=>{g.t+=dt;if(g.sir>0)g.sir-=dt;if(g.cool>0)g.cool-=dt;
  let da=ANG[car.dir]-car.ang;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;car.ang+=da*Math.min(1,dt*14);
  if(g.won){g.won+=dt;if(g.won>(mode==='chase'?3.4:2.4)&&!g.fin){g.fin=1;nextStep()}return}
  /* the police car */
  const CS=3.0;
  if(car.to>=0){const w=wants()[0];if(w===OPP[car.dir]){const t0=car.i;car.i=car.to;car.to=t0;car.p=1-car.p;car.dir=w;car.want=null}
   car.p+=CS*dt;if(car.p>=1){car.i=car.to;car.to=-1;car.p=0;arrive()}}
  if(car.to<0&&!g.won){const ws=wants();let go=null;for(const k of ws)if(isOpen(z,car.i,k)){go=k;break}
   if(go){if(go===car.want)car.want=null;startMove(go)}
   else if(g.fing&&!ws.length)car.moving=false;
   else if(car.moving){const ex=Object.keys(DIRS).filter(k=>isOpen(z,car.i,k)&&k!==OPP[car.dir]);if(ex.length===1)startMove(ex[0]);else{car.moving=false;car.want=null}}
   else if(car.want){F.tone(140,0.12,'square',0,0.06);car.want=null}}
  /* the thief runs away from the car */
  if(mode==='chase'&&!g.won){if(th.frozen>0)th.frozen-=dt;else{const sp=Math.min(2.2,1.5+lv*0.1);
    if(th.to>=0){th.p+=sp*dt;if(th.p>=1){th.i=th.to;th.to=-1;th.p=0}}
    if(th.to<0){if(th.wait>0)th.wait-=dt;else{const dc=bfs(z,car.to>=0&&car.p>0.5?car.to:car.i),cur=dc[th.i];let best=null,bd=-1;
     const ex=Object.keys(DIRS).filter(k=>isOpen(z,th.i,k));
     if(cur>=7){const fw=ex.filter(k=>k!==OPP[th.dir]);const k=F.pick(fw.length?fw:ex);if(Math.random()<0.25)th.wait=0.6;else{best=k}}
     else for(const k of ex){const v=dc[nbr(z,th.i,k)];if(v>bd){bd=v;best=k}}
     if(best&&(cur>=7||bd>cur)){th.to=nbr(z,th.i,best);th.dir=best;th.p=0}else if(!best||bd<=cur)th.wait=0.3}}}
   const[a,b]=cpos(car),[p,q]=cpos(th);if(Math.hypot(a-p,b-q)<0.6)win();
   else if(!S.tSir&&!g.said.sir&&Math.hypot(a-p,b-q)<2.6){g.said.sir=1;hint('siren',true);say('快按警笛！小偷会站住！','Press the siren! The thief will stop!')}}
  /* help: a flashing arrow when the car has been still for a while */
  if(!car.moving&&car.to<0)g.idle+=dt;else g.idle=0;
  if(g.idle>5&&!g.hdir){const dg=bfs(z,goal());for(const k in DIRS)if(isOpen(z,car.i,k)&&dg[nbr(z,car.i,k)]<dg[car.i]){g.hdir=k;hint(k,true);if(!g.said.arrow){g.said.arrow=1;say('跟着闪闪的箭头走！','Follow the flashing arrow!')}break}}
  if(mode==='chase'&&g.t>200&&!g.failed){g.failed=1;F.siren(false);G={draw:g.draw};setTimeout(()=>F.gate(()=>{if(M===mm)maze()},['小偷跑掉了！','The thief got away!']),500)}};
 g.draw=()=>{const l=lay(),cs=l.cs,t=g.t,w=cs*0.17,X=i=>l.x+((i%C)+0.5)*cs,Y=i=>l.y+(((i/C)|0)+0.5)*cs;
  c.fillStyle='#8fd16f';c.fillRect(0,0,W,H);
  c.fillStyle='#2f8f4e';rr(l.x-w,l.y-w,cs*C+2*w,cs*R+2*w,w);c.fill();
  c.fillStyle='#c3c8d6';for(let i=0;i<C*R;i++){const x=l.x+(i%C)*cs,y=l.y+((i/C)|0)*cs,b=z.w[i];c.fillRect(x+w,y+w,cs-2*w,cs-2*w);if(!(b&2))c.fillRect(x+cs-w-1,y+w,2*w+2,cs-2*w);if(!(b&4))c.fillRect(x+w,y+cs-w-1,cs-2*w,2*w+2)}
  c.fillStyle='#3fae63';for(let y=0;y<=R;y++)for(let x=0;x<=C;x++){circ(l.x+x*cs,l.y+y*cs,w*1.1);c.fill()}
  for(const f of flowers){c.fillStyle=f.col;circ(l.x+f.x*cs+w*0.4,l.y+f.y*cs-w*0.3,w*0.35);c.fill()}
  /* the start: a little police garage */
  c.fillStyle='rgba(31,87,195,.18)';rr(l.x+w,l.y+w,cs-2*w,cs-2*w,6);c.fill();
  for(const[n,p]of paws.entries()){if(n===0)continue;const x=X(p.i),y=Y(p.i),a=ANG[p.k],o=(n%2?1:-1)*cs*0.1;c.save();c.translate(x-Math.sin(a)*o,y+Math.cos(a)*o);c.rotate(a+Math.PI/2);c.fillStyle='rgba(138,90,52,.55)';const r=cs*0.07;circ(0,r*0.8,r*1.3);c.fill();for(const[dx,dy]of[[-1.3,-1],[-0.45,-1.7],[0.45,-1.7],[1.3,-1]]){circ(dx*r,dy*r,r*0.55);c.fill()}c.restore()}
  for(const s of stars)if(!s.got)starC(X(s.i),Y(s.i),cs*(0.2+0.03*Math.sin(t*5+s.i)));
  if(mode==='goto'){const im=DEST[P.dest],s=cs*0.92;img(im,X(target)-s/2,Y(target)-s/2-Math.abs(Math.sin(t*3))*4*K,s,s)}
  if(mode==='puppy'){const s=cs*0.8;img(PUP,X(target)-s/2,Y(target)-s*0.52+(g.won?-Math.abs(Math.sin(t*9))*10*K:0),s,s*0.95)}
  if(mode==='chase'){const[p,q]=cpos(th),x=l.x+p*cs,y=l.y+q*cs,h=cs*0.92,ww=h*68/82,mv=th.to>=0&&th.frozen<=0&&!g.won;
   img(g.won?THIEFUP:THIEF,x-ww*0.45,y-h*0.6-(mv?Math.abs(Math.sin(t*14))*4*K:0),ww,h);
   if(th.frozen>0&&!g.won){for(let k=0;k<3;k++){const a=t*4+k*2.1;starC(x+Math.cos(a)*cs*0.3,y-h*0.55+Math.sin(a)*cs*0.08,cs*0.07)}}}
  const[cx,cy]=cpos(car);pcar(l.x+cx*cs,l.y+cy*cs,cs*0.74,car.ang,t,g.sir>0||g.won||mode==='chase');
  if(g.hdir&&!g.won){const a=ANG[g.hdir],px=l.x+cx*cs+Math.cos(a)*cs*(0.6+0.08*Math.sin(t*8)),py=l.y+cy*cs+Math.sin(a)*cs*(0.6+0.08*Math.sin(t*8));c.save();c.translate(px,py);c.rotate(a);c.fillStyle='#ffc83d';c.strokeStyle='#24304d';c.lineWidth=3;c.beginPath();c.moveTo(cs*0.2,0);c.lineTo(-cs*0.12,-cs*0.18);c.lineTo(-cs*0.12,cs*0.18);c.closePath();c.fill();c.stroke();c.restore()}
  if(g.fing&&!g.won){c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;circ(l.x+g.fx*cs,l.y+g.fy*cs,cs*0.25);c.stroke()}};}

/* the thief says sorry and gives it back */
function sorry(){const it=ITEM[M.m.item]||ITEM.bike;page(`<div class="row"><div class="bigart">${thiefSvg(2)}</div><div class="bigart">${it.svg}</div></div><p>${tx(it.zh,it.en)}</p><p style="color:var(--red)">${tx('别人的东西不能拿。拿错了，要还回去，说对不起。','We don’t take things that aren’t ours. If we do, we give them back and say sorry.')}</p><button class="gobig green" id="okS">${tx('好的！','OK!')}</button>`);
 pT.innerHTML='';say(it.zh,it.en);say('别人的东西不能拿。拿错了，要还回去，说对不起。','We don’t take things that aren’t ours. If we do, we give them back and say sorry.',true);
 $('#okS').onclick=()=>{F.hush();SFX.ding();nextStep()}}

/* find the lost child from the description */
const SH=['#e63b2e','#3aa7e8','#ffc83d','#3cc47c'],HT=[null,'#ffc83d','#3aa7e8'];
const DESC={'00':['走丢的小朋友穿红衣服，没有戴帽子。','The lost child has a red shirt and no hat.'],'01':['走丢的小朋友穿红衣服，戴黄帽子。','The lost child has a red shirt and a yellow hat.'],'02':['走丢的小朋友穿红衣服，戴蓝帽子。','The lost child has a red shirt and a blue hat.'],
 '10':['走丢的小朋友穿蓝衣服，没有戴帽子。','The lost child has a blue shirt and no hat.'],'11':['走丢的小朋友穿蓝衣服，戴黄帽子。','The lost child has a blue shirt and a yellow hat.'],'12':['走丢的小朋友穿蓝衣服，戴蓝帽子。','The lost child has a blue shirt and a blue hat.'],
 '20':['走丢的小朋友穿黄衣服，没有戴帽子。','The lost child has a yellow shirt and no hat.'],'21':['走丢的小朋友穿黄衣服，戴黄帽子。','The lost child has a yellow shirt and a yellow hat.'],'22':['走丢的小朋友穿黄衣服，戴蓝帽子。','The lost child has a yellow shirt and a blue hat.'],
 '30':['走丢的小朋友穿绿衣服，没有戴帽子。','The lost child has a green shirt and no hat.'],'31':['走丢的小朋友穿绿衣服，戴黄帽子。','The lost child has a green shirt and a yellow hat.'],'32':['走丢的小朋友穿绿衣服，戴蓝帽子。','The lost child has a green shirt and a blue hat.']};
const EAR='<svg viewBox="0 0 24 24" width="36" height="36"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15 8q3 4 0 8M18 5q6 7 0 14" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
function find(){M.r=(M.r||0);const mm=M,si=M.i,live=()=>M===mm&&M.i===si;const s=Math.random()*4|0,h=Math.random()*3|0,key=''+s+h,d=DESC[key];
 const pool=[];for(let a=0;a<4;a++)for(let b=0;b<3;b++)if(a!==s||b!==h)pool.push([a,b]);
 const pk=[];const same=F.shuffle(pool.filter(([a,b])=>a===s));const sameh=F.shuffle(pool.filter(([a,b])=>b===h&&a!==s));pk.push(same[0],sameh[0]);
 for(const o of F.shuffle(pool))if(pk.length<3&&!pk.includes(o))pk.push(o);
 const kids=F.shuffle([[s,h,1],...pk.map(([a,b])=>[a,b,0])]).map(([a,b,t])=>({a,b,t,sk:F.pick(SKIN),hr:F.pick(HAIR)}));
 page(`<p>${tx(d[0],d[1])}</p><div class="chs k4">${kids.map((k,i)=>`<button data-k="${i}" aria-label="child">${kidSvg(SH[k.a],HT[k.b],k.sk,k.hr)}</button>`).join('')}</div><button class="gobig white ear" id="rep" aria-label="again">${EAR}</button>`);
 pT.innerHTML=tx('找一找，哪个是走丢的小朋友？','Which one is the lost child?');
 say('找一找，哪个是走丢的小朋友？','Which one is the lost child?');say(d[0],d[1],true);
 $('#rep').onclick=e=>{e.stopPropagation();F.hush();say(d[0],d[1])};
 pP.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=kids[+b.dataset.k];F.hush();
  if(!k.t){SFX.no();b.classList.add('no');say('不是这个小朋友，再找找。','Not this one. Look again.');say(d[0],d[1],true);return}
  pP.onclick=null;b.classList.add('ok');SFX.win();F.confetti();
  setTimeout(()=>{if(!live())return;const mum=`<g transform="translate(-24 18) scale(1.45)">${kidG('#a46bd6',null,k.sk,k.hr,'#5a6585',1)}</g><g transform="translate(24 18)">${kidG(SH[k.a],HT[k.b],k.sk,k.hr)}</g><path d="M0 -60c-5-8-18 0-10 8l10 9 10-9c8-8-5-16-10-8z" fill="#ff5a7a"/>`;
   page(`<div class="bigart" style="width:min(34vh,300px)"><svg viewBox="-60 -74 120 100">${mum}</svg></div><h2>${tx('找到妈妈啦！','Mum is here!')}</h2><p>${tx('走丢了不要乱跑，站在原地，找警察帮忙。','If you get lost, stay where you are and ask a police officer for help.')}</p>`);pT.innerHTML='';
   say('找到妈妈啦！小朋友说：谢谢警察！','Mum is here! The child says: thank you, police officer!');say('走丢了不要乱跑，站在原地，找警察帮忙。','If you get lost, stay where you are and ask a police officer for help.',true);
   setTimeout(()=>{if(!live())return;M.r++;if(M.free&&M.r<(M.m.rounds||1)){F.hush();find()}else{M.r=0;nextStep()}},7000)},1200)}}

/* footprint detective: which shoe made the print? */
const PATS=[['star','星星鞋底','Star soles'],['heart','爱心鞋底','Heart soles'],['dots','圆点鞋底','Dotty soles'],['zig','波浪鞋底','Wavy soles'],['stripe','条纹鞋底','Stripy soles']];
let SID=0;
function sole(p,col,pc){const id='so'+(++SID),D='M40 6q26 0 26 34 0 18-7 32-5 12-3 26 2 30-16 34-18-4-16-34 2-14-3-26-7-14-7-32 0-34 26-34z';let m='';
 if(p==='star')m=[30,68,108].map(y=>`<path d="${starD(40,y,12)}"/>`).join('');
 if(p==='heart')m=[30,68,108].map(y=>`<path d="${heartD(40,y,10)}"/>`).join('');
 if(p==='dots')for(const y of[22,44,66,90,114])for(const x of[29,51])m+=`<circle cx="${x}" cy="${y}" r="6"/>`;
 if(p==='zig')m=[24,52,80,108].map(y=>`<path d="M8 ${y}l8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8" stroke="${pc}" stroke-width="6" fill="none"/>`).join('');
 if(p==='stripe')for(let y=14;y<136;y+=18)m+=`<rect x="0" y="${y}" width="80" height="8"/>`;
 return`<svg viewBox="0 0 80 140"><defs><clipPath id="${id}"><path d="${D}"/></clipPath></defs><path d="${D}" fill="${col}"/><g clip-path="url(#${id})" fill="${pc}">${m}</g></svg>`}
function prints(){M.r=(M.r||0);const mm=M,si=M.i,live=()=>M===mm&&M.i===si;const pats=F.shuffle(PATS.slice()),ans=pats[0],opts=F.shuffle(pats.slice(0,3));
 page(`<div class="row"><div class="mud">${sole(ans[0],'#6e4524','#b98a55')}</div></div><p>${tx('小偷留下了脚印。哪只鞋的鞋底一样？','The thief left a footprint. Which shoe matches?')}</p><div class="chs shoe">${opts.map((o,i)=>`<button data-o="${i}" aria-label="${o[0]}">${sole(o[0],'#3a3f52','#c9ccd6')}</button>`).join('')}</div>`);
 pT.innerHTML=tx('脚印侦探','Footprint detective');
 say('小偷留下了脚印。哪只鞋的鞋底一样？','The thief left a footprint. Which shoe matches?');
 opts.forEach((o,i)=>{F.cue(()=>pP.querySelectorAll('.chs button').forEach((b,j)=>b.classList.toggle('hl',j===i)));say(o[1],o[2],true)});F.cue(()=>pP.querySelectorAll('.chs button').forEach(b=>b.classList.remove('hl')));
 pP.onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;F.hush();pP.querySelectorAll('.chs button').forEach(x=>x.classList.remove('hl'));const o=opts[+b.dataset.o];
  if(o!==ans){SFX.no();b.classList.add('no');say('不一样，再看看。','Not the same. Look again.');return}
  b.classList.add('ok');pP.onclick=null;SFX.win();M.r++;const more=M.r<(M.m.rounds||1);
  if(more)say('对了！还有一个脚印！','Yes! There is another footprint!');else if(M.free)say('对了！你是脚印侦探！','Yes! You are a footprint detective!');else say('对了！是这只鞋！小偷往那边跑了，快追！','Yes! That shoe! The thief ran that way. After him!');
  setTimeout(()=>{if(!live())return;if(more)prints();else{M.r=0;nextStep()}},2600)}}

/* traffic officer: red stops the cars so children can cross; green lets the cars go */
const CARCOL=['#3aa7e8','#3cc47c','#a46bd6','#ffb020','#ff6b8a','#e63b2e'];
function cross(){const g={kind:'cross',t:0,red:false,cars:[],kids:[],nk:1.2,nc:0.6,kidsDone:0,carsDone:0,won:0,waitK:0,waitC:0,said:{},spawnedK:0};G=g;
 canvasMode(tx('指挥交通','Direct the traffic'),`<button class="pb red" data-a="red" aria-label="red">${BTN.red}</button><button class="pb green" data-a="green" aria-label="green">${BTN.green}</button>`);
 const NK=5,NC=6;
 const hud=()=>{pI.innerHTML=`<span>🧒 ${Math.min(g.kidsDone,NK)}/${NK}</span><span>🚗 ${Math.min(g.carsDone,NC)}/${NC}</span>`};hud();
 say('{n}警官，你来指挥交通！按红灯，汽车停下，小朋友过马路。按绿灯，汽车走。','Officer {n}, you direct the traffic! Red stops the cars so children can cross. Green lets the cars go.');
 const lay=()=>{const rt=H*0.42,rh=H*0.28;return{rt,rh,zx:W*0.5,zw:Math.max(90*K,W*0.1),l0:rt+rh*0.27,l1:rt+rh*0.73,cl:Math.min(W*0.16,rh*0.62),sw0:rt-H*0.08,sw1:rt+rh+H*0.08}};
 g.press=(a,dn)=>{if(!dn||g.won)return;if(a==='red'&&!g.red){g.red=true;SFX.whistle();say('红灯停！','Red light, stop!');unhint();g.waitK=0}
  else if(a==='green'&&g.red){g.red=false;SFX.whistle();say('绿灯行！','Green light, go!');unhint();g.waitC=0}};
 g.update=dt=>{g.t+=dt;const l=lay(),V=W*0.2;
  if(g.won){g.won+=dt;if(g.won>2.6&&!g.fin){g.fin=1;nextStep()}}
  const onZ=g.kids.some(k=>k.st==='cross'&&k.y>l.rt-6*K&&k.y<l.rt+l.rh+6*K);
  const zL=l.zx-l.zw/2,zR=l.zx+l.zw/2,carOnZ=g.cars.some(o=>o.x+o.len/2>zL&&o.x-o.len/2<zR);
  /* spawn */
  g.nc-=dt;if(g.nc<=0&&!g.won){const ln=Math.random()<0.5?0:1,x0=ln?-l.cl:W+l.cl,clear=!g.cars.some(o=>o.ln===ln&&Math.abs(o.x-x0)<l.cl*1.6);if(clear){g.cars.push({ln,x:x0,len:l.cl,col:F.pick(CARCOL),v:0,cnt:0})}g.nc=1.4+Math.random()*1.4}
  const waiting=g.kids.filter(k=>k.st==='wait');
  g.nk-=dt;if(g.nk<=0&&waiting.length<3&&g.spawnedK<NK+2&&!g.won){g.kids.push({st:'walk',x:-30*K,y:l.sw1,im:F.pick(KIDS),q:waiting.length,dl:0});g.spawnedK++;g.nk=3.5+Math.random()*2}
  /* cars */
  for(const o of g.cars){const s=o.ln?1:-1,front=o.x+s*o.len/2,stop=o.ln?zL-12*K:zR+12*K;let lim=Infinity;
   const need=(g.red||onZ);const before=o.ln?front<=stop+1:front>=stop-1;if(need&&before)lim=Math.abs(stop-front);
   for(const p of g.cars){if(p===o||p.ln!==o.ln)continue;const gap=o.ln?(p.x-p.len/2)-front:front-(p.x+p.len/2);if(gap>-1)lim=Math.min(lim,Math.max(0,gap-o.len*0.25))}
   const step=Math.min(V*dt,lim);o.v=step/dt;o.x+=s*step;
   if(!o.cnt&&(o.ln?o.x-o.len/2>zR:o.x+o.len/2<zL)){o.cnt=1;g.carsDone++;hud();if(g.carsDone<=NC)SFX.tap()}}
  g.cars=g.cars.filter(o=>o.x>-l.cl*2&&o.x<W+l.cl*2);
  /* children */
  let qi=0;for(const k of g.kids){if(k.st==='walk'||k.st==='wait'){const tx0=l.zx-l.zw*0.2-qi*44*K;qi++;if(k.x<tx0){k.x=Math.min(tx0,k.x+W*0.12*dt);k.st='walk'}else{k.x=tx0;k.st='wait'}}}
  const first=g.kids.find(k=>k.st==='wait'&&k.x>=l.zx-l.zw*0.2-2);
  if(first&&g.red&&!carOnZ&&(!g.lastGo||g.t-g.lastGo>0.8)){first.st='cross';first.x=l.zx+(Math.random()-0.5)*l.zw*0.3;g.lastGo=g.t}
  for(const k of g.kids){if(k.st==='cross'){k.y-=H*0.13*dt;if(k.y<=l.sw0){k.y=l.sw0;k.st='off';g.kidsDone++;hud();SFX.ding();if(g.kidsDone===1)say('谢谢警察！','Thank you, police officer!')}}else if(k.st==='off'){k.x+=W*0.1*dt}}
  g.kids=g.kids.filter(k=>k.x<W+60*K);
  /* gentle reminders */
  if(!g.won){if(!g.red&&g.kids.some(k=>k.st==='wait'))g.waitK+=dt;else g.waitK=0;
   if(g.red&&!g.kids.some(k=>k.st==='wait'||k.st==='cross')&&g.cars.some(o=>o.v<1))g.waitC+=dt;else g.waitC=0;
   if(g.waitK>5){g.waitK=-7;hint('red',true);say('小朋友在等着过马路！按红灯，让汽车停下来！','Children are waiting to cross! Press red to stop the cars!')}
   if(g.waitC>4){g.waitC=-7;hint('green',true);say('小朋友都过去了。按绿灯，让汽车走吧！','The children have crossed. Press green to let the cars go!')}
   if(g.kidsDone>=NK&&g.carsDone>=NC){g.won=0.01;unhint();SFX.win();F.confetti();say('交通指挥得真好！','Great traffic directing!')}}};
 g.draw=()=>{const l=lay(),t=g.t;
  c.fillStyle='#8fd16f';c.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){const x=(i+0.5)*W/7;c.fillStyle='#8a5a34';c.fillRect(x-6*K,l.sw0-H*0.16,12*K,H*0.08);c.fillStyle='#3cc47c';circ(x,l.sw0-H*0.17,30*K);c.fill()}
  c.fillStyle='#d8dae3';c.fillRect(0,l.sw0-H*0.05,W,l.rt-l.sw0+H*0.05);c.fillRect(0,l.rt+l.rh,W,l.sw1-l.rt-l.rh+H*0.05);
  c.fillStyle='#6f7590';c.fillRect(0,l.rt,W,l.rh);
  c.strokeStyle='#ffe066';c.lineWidth=5*K;c.setLineDash([40*K,30*K]);c.beginPath();c.moveTo(0,l.rt+l.rh/2);c.lineTo(W,l.rt+l.rh/2);c.stroke();c.setLineDash([]);
  c.fillStyle='#fff';const n=7,bh=l.rh/(n*2-1);for(let i=0;i<n;i++)c.fillRect(l.zx-l.zw/2,l.rt+i*2*bh,l.zw,bh);
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(l.zx-l.zw/2-16*K,l.rt+l.rh/2,5*K,l.rh/2);c.fillRect(l.zx+l.zw/2+11*K,l.rt,5*K,l.rh/2);
  for(const o of g.cars){c.save();c.translate(o.x,o.ln?l.l1:l.l0);if(!o.ln)c.rotate(Math.PI);const L=o.len,Wd=Math.min(L*0.5,l.rh*0.36);
   c.fillStyle='rgba(0,0,0,.2)';rr(-L/2+3,-Wd/2+5,L,Wd,Wd*0.3);c.fill();c.fillStyle=o.col;rr(-L/2,-Wd/2,L,Wd,Wd*0.3);c.fill();
   c.fillStyle='#e3f5ff';rr(L*0.1,-Wd*0.36,L*0.16,Wd*0.72,4);c.fill();rr(-L*0.36,-Wd*0.32,L*0.1,Wd*0.64,3);c.fill();c.fillStyle='#ffe066';circ(L/2-4,-Wd*0.3,3.5*K);c.fill();circ(L/2-4,Wd*0.3,3.5*K);c.fill();c.restore()}
  /* traffic light for the cars */
  const tx0=l.zx+l.zw/2+40*K,ty0=l.sw0-H*0.2,th0=H*0.16;c.fillStyle='#5a6585';c.fillRect(tx0-4*K,ty0+th0,8*K,l.rt-ty0-th0);c.fillStyle='#24304d';rr(tx0-th0*0.22,ty0,th0*0.44,th0,10*K);c.fill();
  c.fillStyle=g.red?'#ff3b30':'#4a4f60';circ(tx0,ty0+th0*0.27,th0*0.15);c.fill();c.fillStyle=g.red?'#4a4f60':'#3cc47c';circ(tx0,ty0+th0*0.73,th0*0.15);c.fill();
  const kh=Math.min(H*0.11,80*K*1.3);
  for(const k of g.kids){const bob=k.st!=='wait'?Math.abs(Math.sin(t*10+k.x))*4*K:0;img(k.im,k.x-kh*0.32,k.y-kh-bob,kh*0.63,kh)}
  const fs=Math.min(H*0.24,190*K)/170,fx=l.zx+l.zw/2+120*K,fy=l.sw1+H*0.075;felix(fx,fy,fs)};}

function missionDone(){const m=M.m,id=M.id,first=F.sticker(id);F.addStars(3);SFX.win();F.confetti();
 page(`<div class="bigart">${F.ff(true,'grin')}</div><h2>${tx('任务完成！','Mission complete!')}</h2><p>${tx(m.ty[0],m.ty[1])}</p><div class="gain">+3 ★${first?' · '+esc(L('新贴纸！','New sticker!')):''}</div><div class="row"><button class="gobig green" id="nxM">${tx('下一个任务','Next mission')}</button><button class="gobig white" id="hmM">${tx('回警察局','Back to station')}</button></div>`);pT.innerHTML='';
 say('任务完成！','Mission complete!');say(m.ty[0],m.ty[1],true);if(first)say('你得到了一张新贴纸！','You got a new sticker!',true);
 $('#nxM').onclick=()=>{SFX.tap();mission()};$('#hmM').onclick=()=>{SFX.tap();close()}}
function reward(){const k=M.free,first=F.sticker(k);F.addStars(1);SFX.win();F.confetti();
 page(`<div class="bigart">${F.ff(true,'grin')}</div><h2>${tx('太棒了！','Awesome!')}</h2><div class="gain">+1 ★${first?' · '+esc(L('新贴纸！','New sticker!')):''}</div><div class="row"><button class="gobig green" id="agM">${tx('再玩一次','Play again')}</button><button class="gobig white" id="hmM">${tx('回警察局','Back to station')}</button></div>`);pT.innerHTML='';
 say('太棒了！','Awesome!');if(first)say('你得到了一张新贴纸！','You got a new sticker!',true);
 $('#agM').onclick=()=>{SFX.tap();free(k)};$('#hmM').onclick=()=>{SFX.tap();close()}}

window.GAMES={mission,free,close,_:()=>({G,M,W,H})};
})();
