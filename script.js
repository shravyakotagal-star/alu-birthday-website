const screens=[...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
document.getElementById("yes").addEventListener("click",()=>{show("home");burst();});
let noCount=0;document.getElementById("no").addEventListener("click",()=>{noCount++;document.getElementById("hint").textContent=["Hmm. Try again? 🥺","That button seems broken…","Alu. You know the answer. 😂"][Math.min(noCount-1,2)];});
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.open)));
const modal=document.getElementById("modal");
document.querySelectorAll("[data-note]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("modaltext").textContent=b.dataset.note;modal.classList.add("show");}));
document.getElementById("close").addEventListener("click",()=>modal.classList.remove("show"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("show")});
function burst(){const symbols=["♡","✿","✦","♥","✨"];for(let i=0;i<34;i++){const el=document.createElement("span");el.className="confetti";el.textContent=symbols[Math.floor(Math.random()*symbols.length)];el.style.left=Math.random()*100+"vw";el.style.animationDelay=Math.random()*.8+"s";document.body.appendChild(el);setTimeout(()=>el.remove(),3500);}}
document.getElementById("magic").addEventListener("click",burst);
