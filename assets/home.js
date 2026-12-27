const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const menu=$(".menu"),links=$("#links");
const setMenu=o=>{links.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.addEventListener("click",()=>setMenu(!links.classList.contains("open")));
links.addEventListener("click",()=>setMenu(false));

const reel=$("#reel"),pause=$("#pause");
let paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
const label=()=>{pause.textContent=paused?"▶":"⏸";pause.setAttribute("aria-label",paused?"Play":"Pause")};
if(!paused)reel.play().catch(()=>{paused=true;label()});
pause.addEventListener("click",()=>{paused=!paused;label();paused?reel.pause():reel.play()});
label();

// walkthrough videos load only when asked for
const player=$("#player"),film=player.querySelector("video");
all(".watch").forEach(btn=>btn.addEventListener("click",()=>{reel.pause();film.src=btn.dataset.video;player.showModal();film.play().catch(()=>{})}));
player.addEventListener("close",()=>{film.pause();film.removeAttribute("src");film.load();if(!paused)reel.play().catch(()=>{})});
player.querySelector(".shut").addEventListener("click",()=>player.close());
player.addEventListener("click",e=>{if(e.target===player)player.close()});

$("#form").addEventListener("submit",e=>{e.preventDefault();const f=e.target.elements;
  const svc=all("[name=svc]:checked").map(x=>x.value).join(", ");
  location.href="https://wa.me/263778666380?text="+encodeURIComponent(`Hi Bosha, I'm ${f.name.value.trim()}.\n${svc?`I need: ${svc}.\n`:""}${f.msg.value.trim()}`)});
