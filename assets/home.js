const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu=$(".menu"),links=$("#links");
const setMenu=o=>{links.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.addEventListener("click",()=>setMenu(!links.classList.contains("open")));
links.addEventListener("click",()=>setMenu(false));

const reel=$("#reel"),pause=$("#pause"),picks=all("[data-clip]");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
let i=0,paused=calm;
const label=()=>{pause.textContent=paused?"▶":"⏸";pause.setAttribute("aria-label",paused?"Play":"Pause")};
const play=()=>{if(!paused)reel.play().catch(()=>{paused=true;label()})};
function show(n){i=n;const b=picks[n];
  picks.forEach(x=>x.setAttribute("aria-pressed",x===b));
  $("#now-name").textContent=b.textContent;$("#now-note").textContent=b.dataset.note;
  reel.poster=`/assets/home/${b.dataset.clip}.webp`;reel.src=`/assets/home/${b.dataset.clip}.mp4`;play()}
reel.addEventListener("ended",()=>show((i+1)%picks.length));
picks.forEach((b,n)=>b.addEventListener("click",()=>show(n)));
pause.addEventListener("click",()=>{paused=!paused;label();paused?reel.pause():reel.play()});
label();play();

// other videos load only when scrolled into view
const seen=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;
  if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!calm)v.play().catch(()=>{})}else v.pause()}),{threshold:.25});
all("video.lazy").forEach(v=>{if(calm)v.controls=true;seen.observe(v)});

$("#form").addEventListener("submit",e=>{e.preventDefault();const f=e.target.elements;
  const svc=all("[name=svc]:checked").map(x=>x.value).join(", ");
  location.href="https://wa.me/263778666380?text="+encodeURIComponent(`Hi Bosha, I'm ${f.name.value.trim()}.\n${svc?`I need: ${svc}.\n`:""}${f.msg.value.trim()}`)});
