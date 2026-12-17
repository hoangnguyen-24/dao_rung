const STOPS=[["🃏","Học từ",cards],["🎧","Nghe chọn hình",g=>quiz(g,"listen")],["👀","Nhìn chọn từ",g=>quiz(g,"look")],["🧩","Ghép câu",build],["💎","Kho báu",g=>quiz(g,"chest")]];
let S={done:{}},all=false,mute=false,u=0;
try{S=JSON.parse(localStorage.getItem("dao"))||S}catch(e){}
const app=document.getElementById("app"),$=s=>app.querySelector(s);
const save=()=>{try{localStorage.setItem("dao",JSON.stringify(S))}catch(e){}};
const mix=a=>a.map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const passed=i=>STOPS.every((_,k)=>S.done[i+"-"+k]);
const open=i=>UNITS[i].words.length&&(all||i==0||passed(i-1));
const say=t=>{if(mute||!window.speechSynthesis)return;speechSynthesis.cancel();const m=new SpeechSynthesisUtterance(t);m.lang="en-US";m.rate=.8;speechSynthesis.speak(m)};
const total=()=>document.getElementById("stars").textContent="⭐ "+Object.values(S.done).reduce((a,b)=>a+b,0);
function el(html){app.innerHTML=html;total();scrollTo(0,0)}
function map(){
 el(`<div class="map">${UNITS.map((n,i)=>`<button class="isle ${open(i)?"":"locked"}" data-i="${i}"><div class="land" style="--c1:${n.c1}">${n.deco.map((d,k)=>`<span class="up" style="left:${[22,52,79][k]}%;top:${[60,45,68][k]}%">${d}</span>`).join("")}</div>${passed(i)?"🚩":open(i)?"👇":"🔒"} ${n.name}<br><small>${n.vi}</small></button>`).join("")}</div><p class="fb" id="msg" role="status"></p>`);
 app.querySelectorAll(".isle").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(open(i)){u=i;island()}else{b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");const t=UNITS[i].words.length?"Hãy chinh phục đảo trước nhé!":"Đảo này đang chờ cô nạp bài.";b.querySelector("small").textContent=t}});
}
function island(){
 const n=UNITS[u],P=[[14,91],[48,87],[81,75],[50,62],[18,49],[47,37],[80,25],[45,11]];
 const nx=STOPS.findIndex((_,k)=>!S.done[u+"-"+k]);
 el(`<h2>${n.name}: ${n.vi}</h2><div class="trail"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M14 91L48 87L81 75L50 62L18 49L47 37L80 25L45 11" fill="none" stroke="#f6d991" stroke-width="5" stroke-linecap="round"/></svg>
 ${[[6,20],[82,6],[84,88],[5,66]].map(([x,y],k)=>`<span class="deco" style="left:${x}%;top:${y}%">${n.deco[k%3]}</span>`).join("")}
 ${STOPS.map(([ic,name],k)=>{const s=S.done[u+"-"+k],ok=all||s||k==nx;return `<div class="stop ${k==nx?"next":""}" style="left:${P[k][0]}%;top:${P[k][1]}%">${k==nx?"<div style='font-size:52px'>${window.hero()}</div>":""}<button data-k="${k}" ${ok?"":"disabled"}>${ok?ic:"🔒"}<br>${name}</button>${"⭐".repeat(s||0)}</div>`}).join("")}</div>`);
 app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>STOPS[b.dataset.k][2](+b.dataset.k));
}
function win(k,ratio){
 const s=ratio>=.9?3:ratio>=.7?2:1;S.done[u+"-"+k]=Math.max(s,S.done[u+"-"+k]||0);save();
 el(`<div class="panel"><div class="big">${k==STOPS.length-1?"🏆":"🎉"}</div><h2>Con giỏi lắm!</h2><p>${"⭐".repeat(s)}</p><div class="row"><button id="re">Chơi lại</button><button id="go">Đi tiếp ➜</button></div></div>`);
 $("#re").onclick=()=>STOPS[k][2](k);$("#go").onclick=k==STOPS.length-1?map:island;
 for(let i=0;i<30;i++){const c=document.createElement("span");c.className="conf";c.textContent=["🌸","⭐","🍃"][i%3];c.style.left=Math.random()*95+"vw";c.style.animationDelay=Math.random()+"s";document.body.append(c);setTimeout(()=>c.remove(),3000)}
}
function cards(k){
 const w=UNITS[u].words,seen=new Set();
 el(`<div class="panel"><h2>Bấm từng thẻ để nghe và lật</h2><div class="row">${w.map((x,i)=>`<button class="flip" data-i="${i}"><span style="font-size:60px">${x[2]}</span><br>${x[0]}</button>`).join("")}</div><button id="ok" hidden>Xong rồi!</button></div>`);
 app.querySelectorAll(".flip").forEach(b=>b.onclick=()=>{const x=w[b.dataset.i];say(x[0]);b.innerHTML=`<b>${x[0]}</b><br>${x[1]}`;seen.add(x[0]);if(seen.size==w.length)$("#ok").hidden=false});
 $("#ok").onclick=()=>win(k,1);
}
function quiz(k,mode){
 const w=UNITS[u].words,qs=mix(w).slice(0,5);let i=0,right=0;
 (function ask(){
  const q=qs[i],opts=mix([q,...mix(w.filter(x=>x!=q)).slice(0,2)]),hear=mode!="look";
  el(`<div class="panel"><p>Câu ${i+1}/${qs.length}</p>${hear?`<button id="hear">🔊 Nghe lại</button>`:`<div class="big">${q[2]}</div>`}<div class="row">${opts.map((o,j)=>`<button data-j="${j}"><span style="font-size:${mode=="listen"?60:24}px">${mode=="listen"?o[2]:o[0]}</span></button>`).join("")}</div><p class="fb" role="status"></p><button id="nx" hidden>Câu tiếp ➜</button></div>`);
  if(hear){say(q[0]);$("#hear").onclick=()=>say(q[0])}
  let answered=false;
  app.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=opts[b.dataset.j]==q;if(ok)right++;else{S.wrong=S.wrong||{};S.wrong[q[0]]=(S.wrong[q[0]]||0)+1;save()}say(q[0]);$(".fb").textContent=`${ok?"Đúng rồi!":"Gần đúng rồi, cố lên!"} ${q[2]} ${q[0]} nghĩa là ${q[1]}.`;$("#nx").hidden=false});
  $("#nx").onclick=()=>++i<qs.length?ask():win(k,right/qs.length);
 })();
}
function build(k){
 const f=UNITS[u].frames;let i=0,errors=0;
 (function ask(){
  const [en,vi]=f[i],parts=en.split(" ");let got=[];
  el(`<div class="panel"><p>Ghép câu: <b>${vi}</b></p><p class="fb" id="line">…</p><div class="row">${mix(parts).map(p=>`<button data-w="${p}">${p}</button>`).join("")}</div><p class="fb" id="msg" role="status"></p><button id="nx" hidden>Tiếp ➜</button></div>`);
  app.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{
   if(b.dataset.w==parts[got.length]){got.push(b.dataset.w);b.hidden=true;$("#line").textContent=got.join(" ");$("#msg").textContent="";if(got.length==parts.length){say(en);$("#msg").textContent=`Đúng rồi! "${en}" = ${vi}.`;$("#nx").hidden=false}}
   else{errors++;$("#msg").textContent=`Thử lại nhé. Từ tiếp theo là "${parts[got.length]}".`}
  });
  $("#nx").onclick=()=>++i<f.length?ask():win(k,Math.max(0,1-errors/10));
 })();
}
document.getElementById("home").onclick=map;
document.getElementById("snd").onclick=e=>{mute=!mute;e.target.textContent=mute?"🔇":"🔊"};
document.getElementById("unlock").onclick=e=>{all=!all;e.target.textContent=all?"🔒 Khoá lại":"🔓 Giáo viên";map()};
map();
