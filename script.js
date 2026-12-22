const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.textContent="☰";}));
const progress=document.getElementById("progress");window.addEventListener("scroll",()=>{const h=document.documentElement.scrollHeight-innerHeight;progress.style.width=(h>0?scrollY/h*100:0)+"%";});
document.getElementById("year").textContent=new Date().getFullYear();
const cards=[...document.querySelectorAll(".cert-card")],lightbox=document.getElementById("lightbox"),lbImg=document.getElementById("lightboxImg"),lbCaption=document.getElementById("lightboxCaption");let current=0;
function showCert(i){current=(i+cards.length)%cards.length;const c=cards[current];lbImg.src=c.querySelector("img").src;lbImg.alt=c.dataset.title+" certificate";lbCaption.innerHTML=`${c.dataset.title} <span>· ${c.dataset.org} · ${c.dataset.date}</span>`;lightbox.classList.add("open");lightbox.setAttribute("aria-hidden","false");document.body.classList.add("no-scroll");}
function closeCert(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");document.body.classList.remove("no-scroll");}
cards.forEach(c=>c.addEventListener("click",()=>showCert(Number(c.dataset.index))));
document.getElementById("lightboxClose").addEventListener("click",closeCert);
document.getElementById("lightboxPrev").addEventListener("click",()=>showCert(current-1));
document.getElementById("lightboxNext").addEventListener("click",()=>showCert(current+1));
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeCert();});
document.addEventListener("keydown",e=>{if(!lightbox.classList.contains("open"))return;if(e.key==="Escape")closeCert();if(e.key==="ArrowLeft")showCert(current-1);if(e.key==="ArrowRight")showCert(current+1);});
