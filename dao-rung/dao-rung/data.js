// DỮ LIỆU: thêm unit chỉ cần sửa ở đây. words: [từ, nghĩa, hình]; frames: [câu, nghĩa]
const UNITS=[
{name:"Hello",vi:"Cổng rừng chào đón",c1:"#ff9bbd",c2:"#8fd3ff",deco:["🌴","🌈","🎈"],
 words:[["red","màu đỏ","🔴"],["blue","màu xanh dương","🔵"],["green","màu xanh lá","🟢"],["yellow","màu vàng","🟡"],["one","số một","1️⃣"],["two","số hai","2️⃣"]],
 frames:[["My name is Lily","Tên mình là Lily"],["I like blue","Mình thích màu xanh"],["I am seven","Mình bảy tuổi"]]},
{name:"School",vi:"Trường học trên cây",c1:"#b79cff",c2:"#ffd23f",deco:["🌴","🏫","🌺"],
 words:[["book","quyển sách","📘"],["pen","bút mực","🖊️"],["bag","cặp sách","🎒"],["chair","cái ghế","🪑"],["ruler","thước kẻ","📏"],["pencil","bút chì","✏️"]],
 frames:[["This is my book","Đây là sách của mình"],["I have a pen","Mình có một cây bút"],["Where is my bag","Cặp của mình đâu"]]},
...[["Family","🏡"],["Farm","🐮"],["Picnic","🍌"],["Toys","🪁"],["Zoo","🦒"],["Sports","⚽"],["House","🏮"],["Holiday","🏖️"]].map(([n,e],i)=>({name:n,vi:"Unit "+(i+2)+" (chờ nạp bài)",c1:["#ff7a6b","#7ee0b5","#8fd3ff","#ff9bbd"][i%4],deco:["🌴",e,"🌿"],words:[],frames:[]}))
];
