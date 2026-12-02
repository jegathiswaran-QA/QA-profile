// Typing effect — edit the words below
const words=["bug-free apps","quality at every release","great user experience"];
let w=0,c=0,del=false;const el=document.getElementById("typed");
(function type(){
  const word=words[w];
  el.textContent=word.slice(0,c);
  if(!del&&c===word.length){del=true;return setTimeout(type,1400)}
  if(del&&c===0){del=false;w=(w+1)%words.length}
  c+=del?-1:1;setTimeout(type,del?40:90);
})();

// Scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("visible");else if(e.intersectionRatio===0)e.target.classList.remove("visible")}),{threshold:[0,.15]});
document.querySelectorAll(".reveal").forEach(s=>io.observe(s));

// Theme toggle (remembered)
const themeBtn=document.getElementById("theme");
const syncTheme=()=>{
  const isLight=document.body.classList.contains("light");
  themeBtn.setAttribute("aria-checked",isLight);
  themeBtn.setAttribute("aria-label",isLight?"Switch to dark theme":"Switch to light theme");
};
if(localStorage.theme==="dark")document.body.classList.remove("light");
syncTheme();
themeBtn.onclick=()=>{
  document.body.classList.toggle("light");
  localStorage.theme=document.body.classList.contains("light")?"light":"dark";
  syncTheme();
};
document.getElementById("yr").textContent=new Date().getFullYear();

// Stagger indexes for skills animation
document.querySelectorAll(".sgroup").forEach((g,i)=>{g.style.setProperty("--i",i);g.querySelectorAll(".chips span").forEach((s,k)=>s.style.setProperty("--k",k))});

// Skills: show each group header as it enters, open its content while scrolling
const showIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("shown");else if(e.intersectionRatio===0)e.target.classList.remove("shown")}),{rootMargin:"0px 0px -8% 0px",threshold:[0,.01]});
const openIO=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle("open",e.isIntersecting)}),{rootMargin:"-38% 0px -38% 0px"});
document.querySelectorAll(".sgroup").forEach(g=>{showIO.observe(g);openIO.observe(g)});

// Count-up numbers
const cio=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target,n=+el.dataset.count;clearInterval(el._t);if(!e.isIntersecting){if(e.intersectionRatio===0)el.textContent=0;return}let v=0;el.textContent=0;el._t=setInterval(()=>{el.textContent=++v;if(v>=n)clearInterval(el._t)},n>5?110:300)}),{threshold:[0,.6]});
document.querySelectorAll("[data-count]").forEach(el=>cio.observe(el));

// Modals (Hire me & Certificate preview)
const bindModal=(el,sel,focusSel=".modal-x")=>{
  if(!el)return()=>{};
  let last=null;
  const open=e=>{e&&e.preventDefault();last=document.activeElement;el.classList.add("open");el.setAttribute("aria-hidden","false");setTimeout(()=>el.querySelector(focusSel)?.focus(),250)};
  const close=()=>{if(!el.classList.contains("open"))return;el.classList.remove("open");el.setAttribute("aria-hidden","true");last?.focus?.()};
  document.querySelectorAll(sel).forEach(b=>b.addEventListener("click",open));
  el.querySelector(".modal-x")?.addEventListener("click",close);
  el.addEventListener("click",e=>{if(e.target===el)close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
  return close;
};
const closeHire=bindModal(document.getElementById("hire"),"[data-open-hire]","input");
bindModal(document.getElementById("certModal"),"[data-open-cert]",".modal-x");
document.getElementById("hireForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.target,note=document.getElementById("formNote"),btn=form.querySelector("button[type=submit]");
  const d=Object.fromEntries(new FormData(form));
  btn.disabled=true;btn.textContent="Sending...";note.style.color="";note.textContent="";
  try{
    const r=await fetch("https://formsubmit.co/ajax/jegathiswaran.u@gmail.com",{
      method:"POST",
      headers:{"Content-Type":"application/json",Accept:"application/json"},
      body:JSON.stringify({...d,_subject:"Hiring enquiry from "+d.name,_replyto:d.email,_template:"table",_captcha:"false"})
    });
    const j=await r.json();
    if(!r.ok||j.success==="false")throw new Error(j.message||"failed");
    note.textContent="✅ Message sent! I'll get back to you soon.";
    form.reset();
    setTimeout(closeHire,2500);
  }catch(err){
    note.style.color="#ff6b6b";
    note.textContent="Could not send right now. Please email jegathiswaran.u@gmail.com directly.";
  }finally{btn.disabled=false;btn.textContent="Send message"}
});
// Mobile menu
const burger=document.getElementById("burger"),menu=document.querySelector(".nav nav");
const setMenu=o=>{menu.classList.toggle("open",o);burger.classList.toggle("open",o);burger.setAttribute("aria-expanded",o)};
burger.onclick=()=>setMenu(!menu.classList.contains("open"));
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
document.addEventListener("click",e=>{if(!e.target.closest(".nav"))setMenu(false)});

// ===== Scroll animations =====
// 1) progress bar, nav hide/show, back-to-top, parallax, timeline fill
const bar=document.getElementById("progress"),nav=document.querySelector(".nav"),top_=document.getElementById("toTop"),tl=document.querySelector(".timeline");
let lastY=0,tick=false;
function onScroll(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform=`scaleX(${max>0?y/max:0})`;
  top_.classList.toggle("show",y>500);
  nav.classList.toggle("hide",y>lastY&&y>300&&!document.querySelector(".nav nav.open"));
  lastY=y;
  if(tl){const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.7-r.top)/r.height));tl.style.setProperty("--tl",p*100+"%")}
  tick=false;
}
addEventListener("scroll",()=>{if(!tick){requestAnimationFrame(onScroll);tick=true}},{passive:true});
onScroll();
top_.onclick=()=>scrollTo({top:0,behavior:"smooth"});

// 2) active nav link
const links=[...document.querySelectorAll(".nav nav a[href^='#']:not([data-open-hire])")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
links.forEach(a=>{const s=document.querySelector(a.getAttribute("href"));s&&spy.observe(s)});

// 3) staggered child reveals
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add("in");else if(e.intersectionRatio===0)e.target.classList.remove("in")}),{threshold:[0,.15],rootMargin:"0px 0px -6% 0px"});
function tag(sel,cls,step=.12,cycle=0){
  document.querySelectorAll(sel).forEach((el,i)=>{
    el.classList.add("rv",...cls.split(" ").filter(Boolean));
    el.style.setProperty("--d",(cycle?(i%cycle):i)*step+"s");
    rvIO.observe(el);
  });
}
tag(".avatar","zoom",0);
tag(".about p","from-r",0);
tag(".stat","",.15);
tag(".item","from-l",.1);
tag(".grid.two .card","",.15);
tag(".dcard","",.1,3);
tag(".award-media","from-l",0);
tag(".award-info","from-r",.1);
tag("#contact .center,#contact .cta,#contact .title","",.15);
// alternate left/right for domain cards by column
document.querySelectorAll(".dcard").forEach((el,i)=>el.classList.add(i%3===0?"from-l":i%3===2?"from-r":"zoom"));
document.querySelectorAll(".item").forEach(el=>el.addEventListener("animationend",()=>{},{once:true}));

// Education card entrance
document.querySelectorAll(".ecard").forEach((el,i)=>{el.classList.add("rv",i?"from-r":"from-l");el.style.setProperty("--d",i*.15+"s");rvIO.observe(el)});

// ===== Hero interactive banner =====
(()=>{
  const hero=document.getElementById("home"),spot=document.getElementById("heroSpot"),card=document.getElementById("qaCard");
  if(hero&&spot&&matchMedia("(pointer:fine)").matches){
    hero.addEventListener("pointermove",e=>{
      const r=hero.getBoundingClientRect();
      hero.style.setProperty("--hx",(e.clientX-r.left)+"px");
      hero.style.setProperty("--hy",(e.clientY-r.top)+"px");
    },{passive:true});
  }
  if(card&&matchMedia("(pointer:fine)").matches){
    card.addEventListener("pointermove",e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      card.style.setProperty("--cx",(x*100).toFixed(1)+"%");
      card.style.setProperty("--cy",(y*100).toFixed(1)+"%");
      card.style.setProperty("--rx",((.5-y)*7).toFixed(2)+"deg");
      card.style.setProperty("--ry",((x-.5)*8).toFixed(2)+"deg");
    },{passive:true});
    card.addEventListener("pointerleave",()=>{
      card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg");
    });
  }
  const tabs=[...document.querySelectorAll(".qa-tab")],panes=[...document.querySelectorAll(".qa-pane")];
  if(!tabs.length)return;
  let idx=0,paused=false;
  const setTab=i=>{
    idx=i;
    const key=tabs[i].dataset.tab;
    tabs.forEach((t,k)=>{t.classList.toggle("active",k===i);t.setAttribute("aria-selected",k===i)});
    panes.forEach(p=>p.classList.toggle("active",p.dataset.pane===key));
  };
  tabs.forEach((t,i)=>t.addEventListener("click",()=>{paused=true;setTab(i)}));
  if(card){
    card.addEventListener("pointerenter",()=>paused=true);
    card.addEventListener("pointerleave",()=>paused=false);
  }
  setInterval(()=>{if(!paused&&!document.hidden)setTab((idx+1)%tabs.length)},3800);
})();
