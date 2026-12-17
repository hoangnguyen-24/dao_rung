// Trạm bổ sung theo bộ prompt: nhớ chữ, phát âm, nhiệm vụ, từ khó
function letters(k){
 const w=mix(UNITS[u].words).slice(0,5);let i=0,right=0;
 (function ask(){
  const [word,vi,pic]=w[i],p=Math.floor(Math.random()*word.length),c=word[p];
  const opts=mix([c,...mix([..."abdemnopqrst"].filter(x=>x!=c.toLowerCase())).slice(0,2)]);let done=false;
  el(`<div class="panel"><div class="big">${pic}</div><p>${vi}</p><h2>${word.slice(0,p)}_${word.slice(p+1)}</h2><div class="row">${opts.map(o=>`<button data-c="${o}">${o}</button>`).join("")}</div><p class="fb" id="msg"></p><button id="nx" hidden>Tiếp ➜</button></div>`);
  app.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{if(done)return;done=true;const ok=b.dataset.c==c;if(ok)right++;else{S.wrong=S.wrong||{};S.wrong[word]=(S.wrong[word]||0)+1;save()}say(word);$("#msg").textContent=`${ok?"Đúng rồi!":"Cố lên nhé!"} Đáp án: ${word} = ${vi}.`;$("#nx").hidden=false});
  $("#nx").onclick=()=>++i<w.length?ask():win(k,right/w.length);
 })();
}
function speak(k){
 const w=UNITS[u].words.slice(0,5);let i=0;
 (function ask(){
  const [word,vi,pic]=w[i];let rec,url;
  el(`<div class="panel"><div class="big">${pic}</div><h2>${word}</h2><p>${vi}</p><div class="row"><button id="m">🔊 Nghe mẫu</button><button id="r">🎙️ Thu âm</button><button id="pl" hidden>▶ Nghe con đọc</button></div><p id="msg">Giọng của con không được lưu hay gửi đi.</p><button id="nx">Con đọc xong ➜</button></div>`);
  $("#m").onclick=()=>say(word);
  $("#r").onclick=async e=>{const b=e.currentTarget;if(rec&&rec.state=="recording"){rec.stop();b.textContent="🎙️ Thu lại";return}
   try{const st=await navigator.mediaDevices.getUserMedia({audio:true}),data=[],play=$("#pl");rec=new MediaRecorder(st);rec.ondataavailable=x=>data.push(x.data);rec.onstop=()=>{st.getTracks().forEach(t=>t.stop());url=URL.createObjectURL(new Blob(data));play.hidden=false};rec.start();b.textContent="⏹ Dừng"}
   catch(x){$("#msg").textContent="Không mở được micro. Con cứ đọc to cùng ba mẹ nhé."}};
  $("#pl").onclick=()=>new Audio(url).play();
  $("#nx").onclick=()=>{if(rec&&rec.state=="recording")rec.stop();++i<w.length?ask():win(k,1)};
 })();
}
function mission(k){
 const [word,vi,pic]=mix(UNITS[u].words)[0];
 el(`<div class="panel"><div class="big">${pic}</div><h2>Nhiệm vụ ngoài đời</h2><p>Con hãy tìm hoặc diễn tả "<b>${word}</b>" (${vi}), rồi nói to từ đó cho ba mẹ nghe.</p><button id="ok">Ba mẹ xác nhận đã làm ✅</button></div>`);
 $("#ok").onclick=()=>win(k,1);
}
STOPS.splice(4,0,["✏️","Nhớ chữ",letters],["🎙️","Phát âm",speak],["🌏","Nhiệm vụ",mission]);
const GUIDE=["Cho con bấm từng thẻ và đọc theo.","Để con nghe lại nhiều lần trước khi chọn.","Hỏi con: đây là gì?","Đọc cả câu cùng con sau khi ghép xong.","Cho con đọc từng chữ cái của từ.","Khen khi con chịu đọc, không cần đúng hoàn toàn.","Cùng con tìm đồ vật quanh nhà.","Để con tự làm, ba mẹ chỉ động viên."];
const oldIsland=island;
island=()=>{
 oldIsland();
 app.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const k=+b.dataset.k,[ic,name,play]=STOPS[k];
  el(`<div class="panel"><div class="big">${ic}</div><h2>Trạm ${k+1}: ${name}</h2><button id="go">Chơi!</button><details><summary>Hướng dẫn cho ba mẹ</summary><p>${GUIDE[k]}</p></details><button id="back">Về đảo</button></div>`);
  $("#go").onclick=()=>play(k);$("#back").onclick=island});
};
function hard(){
 const list=Object.keys(S.wrong||{}),words=UNITS.flatMap(n=>n.words).filter(x=>list.includes(x[0]));
 el(`<div class="panel"><h2>Từ khó của con</h2><p>${words.length?"Bấm để nghe lại.":"Chưa có từ nào. Con làm tốt lắm!"}</p><div class="row">${words.map(x=>`<button data-s="${x[0]}">${x[2]} ${x[0]}<br>${x[1]}</button>`).join("")}</div></div>`);
 app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>say(b.dataset.s));
}
document.getElementById("hard").onclick=hard;
