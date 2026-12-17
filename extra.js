const store=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const P=store("dao-p",{pet:"🐒",hat:"",own:[],log:[],tasks:[],pin:"",note:""});
Object.entries(store("dao-units",{})).forEach(([i,d])=>Object.assign(UNITS[i],d));
const keep=()=>put("dao-p",P),today=()=>new Date().toLocaleDateString("vi-VN");
const clean=t=>t.replace(/[<>"&]/g,"").trim();
window.hero=()=>P.hat+P.pet;
let began=Date.now();
STOPS.forEach(s=>{const f=s[2];s[2]=k=>{began=Date.now();f(k)}});
const oldWin=win;
win=(k,r)=>{P.log.push({d:today(),u,k,score:Math.round(r*100),sec:Math.round((Date.now()-began)/1000)});keep();oldWin(k,r)};
const spent=()=>P.own.reduce((a,x)=>a+(x=="👑"?15:8),0);
function pets(){
 const have=Object.values(S.done).reduce((a,b)=>a+b,0)-spent();
 el(`<div class="panel"><div class="big">${hero()}</div><h2>Chọn bạn đồng hành</h2><div class="row">${["🐒","🐯","🦜","🐘","🐸"].map(x=>`<button data-pet="${x}">${x}</button>`).join("")}</div><h2>Cửa hàng (còn ${have} ⭐)</h2><div class="row">${["🎩","🧢","🎀","👑"].map(x=>`<button data-hat="${x}">${x} ${P.own.includes(x)?"Đội":(x=="👑"?15:8)+"⭐"}</button>`).join("")}</div><p class="fb" id="msg"></p></div>`);
 app.querySelectorAll("[data-pet]").forEach(b=>b.onclick=()=>{P.pet=b.dataset.pet;keep();pets()});
 app.querySelectorAll("[data-hat]").forEach(b=>b.onclick=()=>{const x=b.dataset.hat;if(!P.own.includes(x)){if(have<(x=="👑"?15:8)){$("#msg").textContent="Con cần thêm sao nhé!";return}P.own.push(x)}P.hat=x;keep();pets()});
}
function todo(){
 const n=P.log.filter(x=>x.d==today()).length;
 el(`<div class="panel"><h2>Hôm nay con cần làm</h2><p>Qua 3 trạm: ${Math.min(n,3)}/3 ${n>=3?"✅":""}</p><progress max="3" value="${n}"></progress>${P.tasks.map((t,i)=>`<p><label><input type="checkbox" data-t="${i}" ${t.done?"checked":""}> ${t.text}</label></p>`).join("")}<p>${P.note?"💌 "+P.note:""}</p></div>`);
 app.querySelectorAll("[data-t]").forEach(c=>c.onchange=()=>{P.tasks[c.dataset.t].done=c.checked;keep()});
}
let inside=false;
function teacher(){
 if(!inside){
  el(`<div class="panel"><h2>${P.pin?"Nhập mã PIN":"Tạo mã PIN mới"}</h2><input id="pin" type="password"><button id="ok">Vào</button><p id="msg"></p></div>`);
  $("#ok").onclick=()=>{const v=$("#pin").value;if(!v)return;if(!P.pin){P.pin=v;keep()}if(v==P.pin){inside=true;teacher()}else $("#msg").textContent="Sai mã PIN."};return;
 }
 const rows=P.log.slice(-20).reverse().map(x=>`<tr><td>${x.d}</td><td>${UNITS[x.u].name}</td><td>${STOPS[x.k][1]}</td><td>${x.score}%</td><td>${x.sec}s</td></tr>`).join("");
 const weak=Object.entries(S.wrong||{}).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>`${x[0]} (${x[1]})`).join(", ")||"chưa có";
 el(`<div class="panel"><h2>Khu giáo viên</h2><button id="all">${all?"Khoá lại":"Mở khoá tất cả"}</button>
 <h3>Kết quả gần đây</h3><div style="overflow-x:auto"><table>${rows||"<tr><td>Chưa có lượt làm</td></tr>"}</table></div><p>Từ hay sai: ${weak}</p><button id="rep">Tạo báo cáo</button>
 <h3>Giao việc và lời nhắn</h3><input id="task" placeholder="Activity Book trang 5"><button id="add">Giao</button><input id="note" placeholder="Lời khen"><button id="send">Gửi</button>
 <h3>Nạp từ (mỗi dòng: cat - con mèo)</h3><select id="unit">${UNITS.map((n,i)=>`<option value="${i}">${n.name}</option>`).join("")}</select><textarea id="list" rows="5"></textarea><button id="load">Lưu từ</button><p id="msg"></p><textarea id="out" rows="4" hidden></textarea></div>`);
 $("#all").onclick=()=>{all=!all;teacher()};
 $("#add").onclick=()=>{const t=clean($("#task").value);if(t){P.tasks.push({text:t});keep();$("#msg").textContent="Đã giao: "+t}};
 $("#send").onclick=()=>{P.note=clean($("#note").value);keep();$("#msg").textContent="Đã lưu lời nhắn."};
 $("#rep").onclick=()=>{const l=P.log.filter(x=>x.d==today()),o=$("#out");o.hidden=false;o.value=`Báo cáo ${today()}: con hoàn thành ${l.length} trạm${l.length?", điểm trung bình "+Math.round(l.reduce((a,x)=>a+x.score,0)/l.length)+"%":""}. Từ cần ôn: ${weak}.`};
 $("#load").onclick=()=>{const words=$("#list").value.split("\n").map(l=>l.split("-").map(clean)).filter(x=>x[0]&&x[1]).map(x=>[x[0],x[1],"🔤"]);
  if(words.length<3){$("#msg").textContent="Cần ít nhất 3 dòng đúng mẫu.";return}
  const i=$("#unit").value,all_=store("dao-units",{});all_[i]={words};put("dao-units",all_);UNITS[i].words=words;$("#msg").textContent=`Đã lưu ${words.length} từ.`};
}
document.getElementById("unlock").onclick=teacher;
document.getElementById("todo").onclick=todo;
document.getElementById("pets").onclick=pets;
function home(){
 const stars=Object.values(S.done).reduce((a,b)=>a+b,0),next=UNITS.findIndex((_,i)=>!passed(i));
 el(`<section class="hero">
 <span class="leaf" style="left:2%;top:4%">🌴</span><span class="leaf" style="right:3%;top:8%">🌴</span><span class="leaf" style="left:8%;bottom:6%">🌺</span><span class="leaf" style="right:8%;bottom:4%">🦜</span>
 <div class="mascot">${hero()}</div><h2>Cùng khám phá đảo rừng!</h2><p>Học tiếng Anh qua 10 hòn đảo phiêu lưu</p>
 <button id="play">▶ ${stars?"Chơi tiếp":"Bắt đầu phiêu lưu"}</button>
 <p>⭐ ${stars} sao. ${next<0?"Con đã chinh phục mọi đảo!":"Đảo đang đi: "+UNITS[next].name}</p></section>
 <div class="row"><button id="h1">📋 Việc hôm nay</button><button id="h2">🐒 Linh vật của con</button><button id="h3">👩‍🏫 Giáo viên</button></div>`);
 $("#play").onclick=map;$("#h1").onclick=todo;$("#h2").onclick=pets;$("#h3").onclick=teacher;
}
const title=document.querySelector("h1");title.style.cursor="pointer";title.tabIndex=0;
title.onclick=home;title.onkeydown=e=>{if(e.key=="Enter")home()};
home();
