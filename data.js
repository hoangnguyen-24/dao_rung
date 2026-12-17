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
// Unit 2-9: "từ,nghĩa,hình|..." và "câu=nghĩa|..."
[["mum,mẹ,👩|dad,bố,👨|baby,em bé,👶|grandma,bà,👵|grandpa,ông,👴","This is my mum=Đây là mẹ mình|I love my dad=Mình yêu bố"],
["cow,con bò,🐮|duck,con vịt,🦆|pig,con lợn,🐷|horse,con ngựa,🐴|sheep,con cừu,🐑","I can see a duck=Mình thấy một con vịt|The pig is big=Con lợn to"],
["banana,quả chuối,🍌|apple,quả táo,🍎|bread,bánh mì,🍞|milk,sữa,🥛|egg,quả trứng,🥚","I like apples=Mình thích táo|Can I have some milk=Cho mình xin ít sữa nhé"],
["kite,con diều,🪁|ball,quả bóng,⚽|robot,người máy,🤖|car,ô tô,🚗|doll,búp bê,🪆","I have a kite=Mình có con diều|My robot is new=Người máy của mình mới"],
["lion,sư tử,🦁|monkey,con khỉ,🐒|elephant,con voi,🐘|snake,con rắn,🐍|giraffe,hươu cao cổ,🦒","The lion is big=Sư tử to|I like monkeys=Mình thích khỉ"],
["run,chạy,🏃|swim,bơi,🏊|jump,nhảy,🤸|ride,đạp xe,🚴|dance,múa,💃","I can swim=Mình biết bơi|Can you jump=Bạn nhảy được không"],
["bed,cái giường,🛏️|bath,bồn tắm,🛁|sofa,ghế sô pha,🛋️|door,cái cửa,🚪|lamp,cái đèn,💡","The lamp is on=Đèn đang bật|Where is the bed=Cái giường ở đâu"],
["beach,bãi biển,🏖️|sun,mặt trời,☀️|shell,vỏ sò,🐚|boat,con thuyền,⛵|fish,con cá,🐟","I can see a boat=Mình thấy con thuyền|The sun is hot=Mặt trời nóng"]
].forEach(([w,f],i)=>{const n=UNITS[i+2];n.vi="Unit "+(i+2);n.words=w.split("|").map(x=>x.split(","));n.frames=f.split("|").map(x=>x.split("="))});
