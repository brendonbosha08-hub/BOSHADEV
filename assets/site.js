{
const WA="https://wa.me/263778666380?text=";
const q=t=>WA+encodeURIComponent("Hi Bosha, I'd like a quote for "+t+".");
const $=id=>document.getElementById(id);
const put=(id,html)=>{const el=$(id);if(el)el.innerHTML=html;return el};

/* ---------- services ---------- */
const build=[
 {i:"globe",t:"Custom websites & web apps",d:"Fast, secure platforms built with modern frameworks and ready to scale with your users.",l:["Business sites and landing pages","Dashboards and SaaS platforms","Real-time data and API design"]},
 {i:"smartphone",t:"Installable mobile apps",d:"Cross-platform apps with native-grade performance, delivered as APK files or store-ready builds.",l:["React Native and Flutter for Android and iOS","Offline-first and push notifications","Direct APK download for your clients"]},
 {i:"bot",t:"AI-powered automation",d:"Custom agents and workflows powered by large language models that save hours every week.",l:["LLM integration and chatbots","Workflow and document automation","Custom AI agents for your team"]},
 {i:"database",t:"Database & backend systems",d:"Reliable data, authentication and business logic behind your apps.",l:["Supabase and PostgreSQL","Auth, roles and permissions","Payroll, billing, booking and inventory logic"]},
 {i:"layout-dashboard",t:"School, HR & business systems",d:"Management platforms for the way Zimbabwean organisations actually run.",l:["Fees in USD and ZiG, EcoCash, OneMoney, InnBucks","Attendance, payroll, NSSA and PAYE","Multi-branch and multi-school setups"]},
 {i:"graduation-cap",t:"App development & AI tutorials",d:"Hands-on lessons and coaching for teams and individuals learning modern development and AI tools.",l:["One-to-one and group sessions","Practical, project-based lessons","Written guides coming soon"]}
];
const grow=[
 {i:"megaphone",t:"Social media management",d:"Content and campaigns that turn followers into paying customers on the platforms your audience uses.",l:["Facebook, Instagram, TikTok, LinkedIn and WhatsApp Business","Monthly content calendar","Page setup and optimisation"]},
 {i:"palette",t:"Brand identity",d:"A clear, consistent identity so people recognise and trust your business everywhere they meet it.",l:["Logo and visual identity","Colours, fonts and brand voice","Brand guidelines your team can follow"]},
 {i:"image",t:"Content & design",d:"Scroll-stopping posts, reels, fliers and adverts made to your brand.",l:["Post and reel design","Fliers, posters and business cards","Product and offer graphics"]},
 {i:"target",t:"Paid advertising",d:"Targeted Meta ad campaigns that put your offer in front of the right people.",l:["Campaign setup and targeting","Meta Pixel and conversion tracking","Ad spend paid straight to the platform"]},
 {i:"globe",t:"Website or web app included",d:"Every marketing package comes with a website or installable web app for your campaigns to point to.",l:["Mobile-friendly and fast on data","WhatsApp button and enquiry forms","Hosting and SSL included"]},
 {i:"chart-column",t:"Analytics & reporting",d:"Know what your marketing is doing, in plain language.",l:["Analytics and tracking setup","Reach, clicks and enquiries","Advice on what to post next"]}
];
const card=s=>`<article class="card"><div class="ttl"><span class="ic"><i data-lucide="${s.i}"></i></span></div><h3>${s.t}</h3><p>${s.d}</p><ul>${s.l.map(x=>`<li>${x}</li>`).join('')}</ul><a class="q" href="${q(s.t.toLowerCase())}" target="_blank" rel="noopener">Get a quote <i data-lucide="arrow-right" style="width:16px;height:16px"></i></a></article>`;
put("build",build.map(card).join(''));
put("grow",grow.map(card).join(''));

/* ---------- marketing rate card ---------- */
const tiers={
 lineA:[
  {n:"Tier 1",t:"Website only",s:80,m:10,mn:"Hosting",l:["3 to 5 page mobile-friendly website","WhatsApp button and contact form","SSL certificate and cloud hosting"]},
  {n:"Tier 2",t:"Website + social media",s:130,m:35,mn:"Hosting + management",l:["Everything in Tier 1","Social media page optimisation","6 to 8 posts a month (2 a week)","Basic website edits"]},
  {n:"Tier 3",t:"Website + social + ads",s:180,m:70,mn:"Hosting + management",top:1,l:["Everything in Tier 2","Meta Pixel and analytics setup","10 to 12 posts a month","1 to 2 ad campaigns a month (ad spend separate)"]}
 ],
 lineB:[
  {n:"Tier 1",t:"Web app only",s:100,m:10,mn:"Hosting",l:["Website plus installable home-screen app (PWA)","Customer enquiry and booking portal","SSL certificate and hosting"]},
  {n:"Tier 2",t:"Web app + social media",s:150,m:50,mn:"Hosting + management",l:["Everything in Tier 1","Live chat and messaging integration","8 posts a month (2 a week) driving traffic to the app","App maintenance"]},
  {n:"Tier 3",t:"Web app + social + ads",s:200,m:100,mn:"Hosting + management",top:1,l:["Everything in Tier 2","Deep conversion tracking","12 posts a month (3 a week)","2 targeted ad campaigns a month (ad spend separate)"]}
 ]};
const lineName={lineA:"Website",lineB:"Web app"};
const usd=n=>"$"+n;
for(const k in tiers)put(k,tiers[k].map(x=>`<article class="tier${x.top?' top':''}"><span class="tn">${x.n}</span><h4>${x.t}</h4><div class="price"><b>${usd(x.s)}</b><span>one-off setup</span></div><div class="mo"><span>${x.mn}</span><strong>${usd(x.m)} / month</strong></div><ul>${x.l.map(i=>`<li>${i}</li>`).join('')}</ul><a class="btn ${x.top?'pri':'gho'}" href="${WA+encodeURIComponent("Hi Bosha, I'd like the "+lineName[k]+" "+x.n+" package: "+x.t+" ("+usd(x.s)+" setup + "+usd(x.m)+"/month).")}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>Choose ${x.n}</a></article>`).join(''));

/* ---------- process ---------- */
const steps=[
 {i:"search",t:"Discover",d:"We talk through your business, customers and goals."},
 {i:"palette",t:"Brand",d:"Logo, colours and voice that make you recognisable."},
 {i:"code-xml",t:"Build",d:"Website, app or system, shared with you as it grows."},
 {i:"rocket",t:"Launch",d:"Deployment, testing and a launch campaign on social media."},
 {i:"trending-up",t:"Grow",d:"Content, ads and reports, with ongoing support.",g:1}
];
put("route",steps.map(s=>`<div class="st${s.g?' g':''}"><div class="dot"><i data-lucide="${s.i}"></i></div><h3>${s.t}</h3><p>${s.d}</p></div>`).join(''));

/* ---------- software projects ---------- */
const P=[
 {c:"web",ty:"Client website · Construction",t:"CK Construction",img:"ck-home",h:"#f2b134",d:"Website for a construction, plumbing and building-plans company, with a project gallery and quote form.",f:["Construction, plumbing and building plan services","Plans and selected work galleries","Quote request form"],x:["Responsive design","Quote form"],k:[["Request demo",q("a demo of the CK Construction website"),"message-circle"]]},
 {c:"web",ty:"Client website · Furniture",t:"Home Furniture Hub",m:"tiles",h:"#a86b3c",d:"Catalogue website for a furniture maker that builds in its own workshop, with enquiries by WhatsApp or phone.",f:["Browse by room and category","Featured pieces with starting prices","WhatsApp, call and SMS enquiries"],x:["Product catalogue","WhatsApp enquiries"],k:[["Live site","https://homefurniturehub.co.zw","external-link"]]},
 {c:"web",ty:"Client website · Construction",t:"Dynamic Structures",img:"dynamic-mobile",tall:1,m:"build",h:"#d9a21b",d:"Construction company website with project gallery, before and after comparisons and a pricing calculator.",f:["Project gallery and before/after sliders","Pricing guide calculator","Contact forms and lead capture"],x:["Next.js","Tailwind CSS","Image optimisation"],k:[["Live site","https://www.dynamicstructureszim.co.zw","external-link"]]},
 {c:"web",ty:"Web application · Fintech",t:"Nova Fintech Dashboard",img:"nova-mobile",tall:1,m:"chart",h:"#ff7a59",d:"Real-time crypto and stock trading dashboard with portfolio tracking and live analytics.",f:["Live price updates via WebSockets","Interactive charts and portfolio analytics","Price alerts and watchlists"],x:["Next.js","Tailwind CSS","Supabase","Recharts","WebSockets"],k:[["Live demo","https://tinyurl.com/NovaFintech","external-link"]]},
 {c:"saas",ty:"Enterprise SaaS",t:"BOHSA Attendance & Payroll",img:"bohsa-mobile",tall:1,m:"table",h:"#1fa774",d:"Employee attendance and payroll management system with NSSA and PAYE calculations.",f:["Admin: company settings, employees and payroll","Employees: clock in and out, leave, payslips","Real-time updates and automated calculations"],x:["Full-stack web app","Real-time updates","Automated payroll"],k:[["Request demo",q("a demo of BOHSA Attendance & Payroll"),"message-circle"]]},
 {c:"web",ty:"Web platform · Property",t:"ZIMHousing",img:"zimhousing-mobile",tall:1,m:"tiles",h:"#e0832a",d:"Property discovery and rental platform connecting tenants with listings across Zimbabwe.",f:["Searchable property listings","Rental booking flow","Responsive, image-rich gallery"],x:["Next.js","Tailwind CSS","Database integration"],k:[["Request demo",q("a demo of ZIMHousing"),"message-circle"]]},
 {c:"web",ty:"Web platform · Travel",t:"Delux Comfort Lodge Booking",img:"delux-mobile",tall:1,m:"hero",h:"#b8873b",d:"Luxury lodge booking experience with an immersive gallery and reservation flow.",f:["Immersive property gallery","Online reservation flow","Mobile-first responsive design"],x:["Next.js","Tailwind CSS","Image optimisation"],k:[["Request demo",q("a demo of Delux Comfort Lodge"),"message-circle"]]},
 {c:"saas",ty:"Workforce management SaaS",t:"ZimWorkforce",m:"users",h:"#7a5cf0",d:"Employee management system with attendance tracking, payroll and company settings.",f:["Authentication and role-based access","Dashboard analytics","Employee and company management"],x:["Bolt.new","Auth","Dashboard UI","Database"],k:[["Live demo","https://tinyurl.com/ZimWorkforce","external-link"]]},
 {c:"mobile",ty:"Mobile application",t:"Pulse Fitness App",m:"rings",h:"#e0445a",d:"Dark-mode fitness tracking app with workout visualisation and progress rings.",f:["Workout tracking and goal setting","Progress rings and animations","Offline support"],x:["React Native","Expo","Supabase","Reanimated"],k:[["Request the APK",q("the Pulse Fitness APK"),"download"]]}
];
function mock(m,h){
 const b='#1b2431',l='#2a3546';
 const r=(x,y,w,ht,f,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="${rx}" fill="${f}"/>`;
 let s='';
 if(m==="chart"){let p="M0 70",y=60,seed=7;for(let i=1;i<=20;i++){seed=seed*16807%2147483647;y=Math.max(10,Math.min(70,y-(seed%17)+6));p+=` L${i*15} ${y}`}
  s=r(0,0,90,14,b)+r(100,0,90,14,b)+r(200,0,100,14,b)+`<path d="${p} L300 100 L0 100Z" fill="${h}33" transform="translate(0 22) scale(1 .8)"/><path d="${p}" fill="none" stroke="${h}" stroke-width="2.5" transform="translate(0 22) scale(1 .8)"/>`}
 if(m==="table"){s=r(0,0,300,14,h+'55');for(let i=0;i<5;i++){s+=r(0,22+i*16,80,9,l)+r(100,22+i*16,60,9,b)+r(180,22+i*16,50,9,b)+r(250,20+i*16,50,12,i%3?h+'44':h,6)}}
 if(m==="tiles"){s=r(0,0,300,16,b,8);for(let i=0;i<3;i++){s+=r(i*102,24,96,48,i==1?h:h+'55',6)+r(i*102,78,70,8,l)+r(i*102,90,44,7,b)}}
 if(m==="hero"){s=`<defs><linearGradient id="g${h.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${h}"/><stop offset="1" stop-color="#3a2a14"/></linearGradient></defs>`+r(0,0,300,72,`url(#g${h.slice(1)})`,6)+`<path d="M0 72 L70 34 L120 60 L180 22 L240 52 L300 30 L300 72Z" fill="#00000055"/>`+r(16,14,120,10,'#ffffffcc')+r(16,30,80,7,'#ffffff88')+r(0,80,92,20,b)+r(104,80,92,20,b)+r(208,80,92,20,h,6)}
 if(m==="build"){s=r(0,0,146,70,h+'66',6)+r(154,0,146,70,h,6)+`<path d="M150 -2 V72" stroke="#fff" stroke-width="2"/><circle cx="150" cy="35" r="7" fill="#fff"/>`+r(0,80,120,8,l)+r(0,92,80,7,b)+r(220,80,80,20,'#ffffff22',6)}
 if(m==="users"){s=r(0,0,300,14,b);for(let i=0;i<4;i++){s+=`<circle cx="${i*76+18}" cy="40" r="12" fill="${i?h+'66':h}"/>`+r(i*76,58,56,7,l)+r(i*76,69,40,6,b)}s+=r(0,86,300,14,h+'33')}
 if(m==="rings"){s=[[30,h],[22,h+'aa'],[14,h+'66']].map(([R,c],i)=>`<circle cx="70" cy="52" r="${R}" fill="none" stroke="${b}" stroke-width="6"/><circle cx="70" cy="52" r="${R}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${2*Math.PI*R*(.8-i*.15)} 999" transform="rotate(-90 70 52)"/>`).join('')+r(140,18,120,10,l)+r(140,34,90,8,b);for(let i=0;i<7;i++){const v=[30,46,22,52,40,58,36][i];s+=r(140+i*20,96-v*.7,12,v*.7,i==5?h:h+'55')}}
 return `<svg viewBox="0 0 300 100" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${s}</svg>`;
}
const filt=$("filt"),grid=$("grid");
if(filt&&grid){
 const tabs=[["all","All"],["web","Web"],["saas","SaaS"],["mobile","Mobile"]];
 filt.innerHTML=tabs.map(([k,n],i)=>`<button type="button" data-k="${k}" aria-pressed="${i==0}">${n}</button>`).join('');
 grid.innerHTML=P.map((p,i)=>`<article class="pj${i===0?' wide':''}" data-c="${p.c}"><div class="thumb" style="--t1:linear-gradient(150deg,${p.h},${p.h}55 60%,#0d0d0e)">${p.tall?`<img class="tallshot" src="/assets/work/${p.img}.webp" alt="${p.t} on a phone" loading="lazy">`:`<div class="win"><div class="dots"><i></i><i></i><i></i></div>${p.img?`<img class="wideshot" src="/assets/work/${p.img}.webp" alt="${p.t} home page" loading="lazy">`:mock(p.m,p.h)}</div>`}</div><div class="pb"><span class="ty">${p.ty}</span><h3>${p.t}</h3><p>${p.d}</p><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul><div class="tech">${p.x.map(t=>`<span>${t}</span>`).join('')}</div><div class="pl">${p.k.map(([a,u,ic])=>`<a href="${u}" target="_blank" rel="noopener"><i data-lucide="${ic}"></i>${a}</a>`).join('')}</div></div></article>`).join('');
 filt.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  for(const x of filt.children)x.setAttribute("aria-pressed",x===b);
  grid.classList.toggle("all",b.dataset.k==="all");
  for(const c of grid.children)c.hidden=!(b.dataset.k==="all"||c.dataset.c===b.dataset.k)});
}
const stack=[["Frontend",["React","Next.js","TypeScript","Tailwind CSS","HTML5 / CSS3"]],["Backend",["Node.js","Python","Fastify","Supabase","PostgreSQL","Prisma"]],["Mobile",["React Native","Flutter","Expo","Android APK","PWA"]],["AI & tools",["OpenAI API / LLMs","Workflow automation","Git / GitHub","Vercel"]]];
put("stack",stack.map(([h,l])=>`<div><h3>${h}</h3><div class="chips">${l.map(x=>`<span>${x}</span>`).join('')}</div></div>`).join(''));
const posts=[["Web development","Building real-time dashboards with Next.js and WebSockets","A step-by-step guide to live data, charts and alerts."],["Mobile","Shipping an offline-first React Native app","From Expo to an installable APK: the full pipeline."],["AI","Custom LLM agents for business automation","Design workflows that actually save you time."]];
put("posts",posts.map(([c,t,d])=>`<article><span class="ty">${c}</span><h3>${t}</h3><p>${d}</p><span class="soon">Coming soon</span></article>`).join(''));

/* ---------- concept brands (fictional, made to show our marketing style) ---------- */
const ICON={
 cup:`<path d="M12 24h34v13a15 15 0 0 1-15 15h-4a15 15 0 0 1-15-15z" fill="currentColor"/><path d="M46 28h4a8 8 0 0 1 0 16h-6" fill="none" stroke="currentColor" stroke-width="4"/><path d="M22 8c-3 4 3 7 0 11M31 6c-3 4 3 7 0 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="8" y="56" width="44" height="4" rx="2" fill="currentColor"/>`,
 bell:`<path d="M21 26a11 11 0 1 1 22 0" fill="none" stroke="currentColor" stroke-width="6"/><path d="M14 42a18 18 0 0 1 36 0c0 8-3 13-7 16H21c-4-3-7-8-7-16z" fill="currentColor"/>`,
 drop:`<rect x="18" y="28" width="26" height="32" rx="7" fill="currentColor"/><rect x="25" y="18" width="12" height="11" fill="currentColor"/><path d="M27 18V9a4 4 0 0 1 8 0v9z" fill="currentColor"/><path d="M44 22c11-4 16 2 15 11-9 3-16-2-15-11z" fill="currentColor" opacity=".7"/><path d="M48 46c8-2 12 2 11 9-7 2-12-2-11-9z" fill="currentColor" opacity=".45"/>`,
 car:`<path d="M5 42l6-11c2-4 5-6 9-6h24c4 0 7 2 9 6l6 11v9H5z" fill="currentColor"/><path d="M16 31l3-5h26l3 5z" fill="#ffffff55"/><circle cx="18" cy="51" r="7" fill="currentColor" stroke="#00000055" stroke-width="4"/><circle cx="46" cy="51" r="7" fill="currentColor" stroke="#00000055" stroke-width="4"/>`
};
const svg=(k,c)=>`<svg viewBox="0 0 64 64" style="color:${c}" aria-hidden="true">${ICON[k]}</svg>`;
const B=[
 {k:"cup",name:"Mhiri Coffee House",ind:"Café & bakery",font:"'Fraunces',Georgia,serif",fw:700,
  c:{dark:"#2b1a12",light:"#f3e3cc",acc:"#c8553d",mid:"#8a5a3c"},
  tl:"Small-batch coffee, baked fresh every morning.",
  brief:"A neighbourhood café that wants to fill its quiet afternoons and get its pastries in front of office workers nearby.",
  pkg:"Website + social media",tier:"Websites, Tier 2",
  did:["Logo, colour palette and type","A month of posts: new menu items, offers and behind the scenes","Menu website with WhatsApp pre-orders"],
  posts:[{img:"mhiri-1",v:"icon",bg:"light",fg:"dark",ic:"acc",h:"New: iced honey latte",s:"Cold, sweet, made with local honey",tag:"New on the menu"},
         {img:"mhiri-2",v:"badge",bg:"acc",fg:"light",h:"Two-for-one Tuesdays",s:"Every pastry, 2pm to 5pm",disc:"2 for 1"},
         {img:"mhiri-3",v:"type",bg:"dark",fg:"light",h:"Your corner table is waiting.",s:"Open daily from 7am"}],
  site:{img:"mhiri-site",h:"Coffee worth the walk",p:"Freshly roasted beans, warm pastries and a quiet table.",cta:"See the menu"}},
 {k:"bell",name:"Tsoka Fitness",ind:"Gym & training studio",font:"'Archivo Black',Impact,sans-serif",fw:400,
  c:{dark:"#111111",light:"#f4f4f2",acc:"#ff5a1f",mid:"#3a3a3a"},
  tl:"Train hard. Show up. Repeat.",
  brief:"A new training studio that needs members before opening day, with a strong, energetic look that stands out in the feed.",
  pkg:"Website + social + ads",tier:"Websites, Tier 3",
  did:["Bold logo and energetic visual style","Launch campaign: countdown posts and a free-class offer","Meta ad campaign aimed at people near the studio","Class timetable website with sign-up"],
  posts:[{img:"tsoka-1",v:"type",bg:"acc",fg:"dark",h:"6-week strength challenge",s:"Starts Monday. 20 spots."},
         {img:"tsoka-2",v:"icon",bg:"dark",fg:"light",ic:"acc",h:"First class free",s:"Bring a friend, train together",tag:"This month"},
         {img:"tsoka-3",v:"badge",bg:"light",fg:"dark",h:"The 5am crew",s:"Early sessions, Monday to Friday",disc:"5am"}],
  site:{img:"tsoka-site",h:"Stronger every week",p:"Coached classes, open gym and personal training.",cta:"Book a free class"}},
 {k:"drop",name:"Vela Botanics",ind:"Natural skincare",font:"'Cormorant Garamond',Georgia,serif",fw:600,
  c:{dark:"#23392b",light:"#f6ece6",acc:"#c98b7a",mid:"#9caf88"},
  tl:"Gentle skincare from African botanicals.",
  brief:"A small skincare label moving from markets to online orders, needing a calm, premium identity and a shop customers can install.",
  pkg:"Web app + social media",tier:"Web apps, Tier 2",
  did:["Logo, packaging colours and type","Product launch posts and gift-season content","Installable shop app with WhatsApp chat"],
  posts:[{img:"vela-1",v:"icon",bg:"light",fg:"dark",ic:"mid",h:"Baobab oil serum",s:"Light, fast-absorbing, everyday glow",tag:"Just launched"},
         {img:"vela-2",v:"type",bg:"dark",fg:"light",h:"Slow mornings, soft skin.",s:"The morning ritual set"},
         {img:"vela-3",v:"badge",bg:"mid",fg:"dark",h:"Gift sets are here",s:"Wrapped and ready to give",disc:"Gift"}],
  site:{img:"vela-site",h:"Skincare, simply",p:"Small-batch oils and balms made from African botanicals.",cta:"Shop the range"}},
 {k:"car",name:"Gearline Motors",ind:"Car sales",font:"'Oswald',Impact,sans-serif",fw:600,
  c:{dark:"#0f1d3a",light:"#eef1f5",acc:"#e63946",mid:"#9aa6b8"},
  tl:"Quality used cars, honest prices.",
  brief:"A car dealer that wants more serious buyers and fewer time-wasters, with stock that is easy to browse and enquire about.",
  pkg:"Web app + social + ads",tier:"Web apps, Tier 3",
  did:["Logo refresh and showroom signage style","Weekly stock posts and test-drive offers","Targeted ad campaigns with enquiry tracking","Stock browsing app with enquiry and booking"],
  posts:[{img:"gear-1",v:"icon",bg:"dark",fg:"light",ic:"acc",h:"Just in: low-mileage hatchbacks",s:"Inspected, serviced, ready to drive",tag:"New stock"},
         {img:"gear-2",v:"badge",bg:"acc",fg:"light",h:"Trade in, drive out",s:"Bring your car for a same-day valuation",disc:"Trade-in"},
         {img:"gear-3",v:"type",bg:"light",fg:"dark",h:"Test drives this weekend.",s:"Book a slot on WhatsApp"}],
  site:{img:"gear-site",h:"Find your next car",p:"Browse inspected stock, book a test drive and get a fair trade-in offer.",cta:"Browse stock"}}
];
function post(b,p){
 const C=b.c,bg=C[p.bg],fg=C[p.fg];
 const tagBg=p.bg==="acc"?C.dark:C.acc,tagFg=p.bg==="acc"?C.light:(p.bg==="light"?C.light:C.dark);
 const ico=p.v==="icon"?`<div class="ico">${svg(b.k,C[p.ic])}</div>`:p.v==="type"?`<div class="ico" style="width:34%;right:9%;top:9%;opacity:.9">${svg(b.k,p.bg==="acc"?C.dark:C.acc)}</div>`:'';
 const disc=p.disc?`<div class="disc" style="background:${p.bg==="acc"?C.dark:C.acc};color:${p.bg==="acc"?C.light:(p.bg==="dark"?C.dark:C.light)}">${p.disc}</div>`:'';
 const tag=p.tag?`<span class="tag" style="background:${tagBg};color:${tagFg}">${p.tag}</span>`:'';
 if(p.img)return `<div class="sp photo ${p.v}" style="background:${C.dark};color:#fff" role="img" aria-label="${b.name} social post: ${p.h}"><img class="ph" src="/assets/concepts/${p.img}.webp" alt="" loading="lazy" width="768" height="768"><div class="shade"></div>${disc}${tag}<div class="h" style="font-family:${b.font};font-weight:${b.fw}">${p.h}</div><div class="s">${p.s}</div></div>`;
 return `<div class="sp ${p.v}" style="background:${bg};color:${fg}" role="img" aria-label="${b.name} social post: ${p.h}">${ico}${disc}${tag}<div class="h" style="font-family:${b.font};font-weight:${b.fw}">${p.h}</div><div class="s">${p.s}</div></div>`;
}
function board(b){const C=b.c;
 return `<div class="board" style="background:${C.dark};color:${C.light}"><div><div class="lk"><span class="mk">${svg(b.k,C.acc)}</span><b style="font-family:${b.font};font-weight:${b.fw}">${b.name}</b></div><div class="tl">${b.tl}</div></div><div class="row"><div class="sw">${[C.dark,C.light,C.acc,C.mid].map(x=>`<i style="background:${x}"></i>`).join('')}</div><span class="aa" style="font-family:${b.font};font-weight:${b.fw};color:${C.acc}">Aa</span></div></div>`}
function site(b){const C=b.c;
 return `<div class="site" style="background:${C.light};color:${C.dark}"><div class="bar"><i></i><i></i><i></i></div><div class="bd"><div class="nv"><b style="font-family:${b.font};font-weight:${b.fw}">${b.name}</b><span><em style="font-style:normal">Home</em><em style="font-style:normal">About</em><em style="font-style:normal">Contact</em></span></div><div><h5 style="font-family:${b.font};font-weight:${b.fw}">${b.site.h}</h5><p>${b.site.p}</p><span class="cta" style="background:${C.acc};color:${C.light}">${b.site.cta}</span></div><div class="art"><img src="/assets/concepts/${b.site.img}.webp" alt="" loading="lazy" width="1024" height="640"></div></div></div>`}
put("brands",B.map((b,i)=>`<article class="brand${i%2?' flip':''}"><div class="bvis">${board(b)}${b.posts.map(p=>post(b,p)).join('')}${post(b,{v:"type",bg:"mid",fg:"dark",h:b.tl,s:b.name})}${site(b)}</div><div class="btxt"><span class="concept"><i data-lucide="sparkles" style="width:15px;height:15px"></i>Concept work · ${b.ind}</span><h3>${b.name}</h3><p>${b.brief}</p><div class="pk"><span>Package that fits</span><strong>${b.pkg} · ${b.tier}</strong></div><ul>${b.did.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn gho" style="align-self:flex-start" href="${q("a "+b.pkg.toLowerCase()+" package like the "+b.name+" concept")}" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>Get this for my business</a></div></article>`).join(''));
put("collage",[[0,0],[1,1],[2,0],[3,1],[0,1],[2,2]].map(([bi,pi])=>post(B[bi],B[bi].posts[pi])).join(''));
put("trio",[[1,0],[0,1],[2,0]].map(([bi,pi])=>post(B[bi],B[bi].posts[pi])).join(''));

/* ---------- contact form ---------- */
const form=$("form");
if(form){
 const needs=["Website or web app","Mobile app","AI automation","Business or school system","Social media marketing","Brand identity","Paid ads","Tutorials"];
 const pre=(form.dataset.pre||"").split("|");
 put("needs",needs.map((n,i)=>`<label for="nd${i}"><input type="checkbox" id="nd${i}" value="${n}"${pre.includes(n)?' checked':''}>${n}</label>`).join(''));
 form.addEventListener("submit",e=>{e.preventDefault();
  const name=$("fname").value.trim(),biz=$("fbiz").value.trim(),msg=$("fmsg").value.trim(),bud=$("fbudget").value;
  const sel=[...$("needs").querySelectorAll("input:checked")].map(i=>i.value);
  if(!name||(!msg&&!sel.length)){$("ferr").textContent="Please add your name and tell us what you need.";$("sent").classList.remove("on");return}
  $("ferr").textContent="";
  const text=`Hi Bosha, I'm ${name}${biz?` from ${biz}`:''}.\n`+(sel.length?`I need: ${sel.join(', ')}.\n`:'')+(bud?`Budget: ${bud}.\n`:'')+(msg?`\n${msg}`:'');
  $("sendWa").href=WA+encodeURIComponent(text);
  $("sendMail").href="mailto:brendonbosha08@gmail.com?subject="+encodeURIComponent("Project enquiry from "+name)+"&body="+encodeURIComponent(text);
  $("sent").classList.add("on");$("sendWa").focus()});
}

/* ---------- waves ---------- */
function waves(el){if(!el)return;const draw=()=>{const W=el.clientWidth,H=el.clientHeight;if(!W)return;let g='';
 for(let i=0;i<16;i++){const y0=H*(.55+i*.022),a=20+i*3,f=.004+i*.0002;let d=`M-80 ${y0}`;for(let x=-80;x<=W+80;x+=24)d+=` L${x} ${(y0+Math.sin(x*f+i*.5)*a).toFixed(1)}`;g+=`<path d="${d}" fill="none" stroke="#c8d2df" stroke-opacity="${(.05+i*.012).toFixed(3)}" stroke-width="1.2"/>`}
 el.innerHTML=`<g>${g}</g>`};const ro=new ResizeObserver(draw);ro.observe(el)}
document.querySelectorAll("svg.waves").forEach(waves);

const mb=document.querySelector("nav .menu"),nl=document.querySelector("nav .links");
if(mb&&nl){const set=o=>{nl.classList.toggle("open",o);mb.setAttribute("aria-expanded",o)};
 mb.addEventListener("click",()=>set(!nl.classList.contains("open")));
 nl.addEventListener("click",e=>{if(e.target.closest("a"))set(false)})}

if(window.lucide)lucide.createIcons();
}
