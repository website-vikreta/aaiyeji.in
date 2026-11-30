import "./style.css";
/* ============ CONTENT: events (per language; page markup carries the rest) ============ */
const TIMES = [
  {start:"20261226T103000Z", end:"20261226T123000Z", icon:"haldi"},
  {start:"20261227T131700Z", end:"20261227T151500Z", icon:"kalash"},
  {start:"20261227T123000Z", end:"20261227T173000Z", icon:"thali"}
];
const I18N = {
  en: {
    couple: "Abhishek & Rutika",
    addToCalendar: "Add to calendar",
    playMusic: "Play music",
    pauseMusic: "Pause music",
    events: [
      {name:"Haldi", date:"Saturday, 26 December 2026", time:"4:00 PM onwards"},
      {name:"Wedding", date:"Sunday, 27 December 2026", time:"6:47 PM onwards"},
      {name:"Pritibhoj", date:"Sunday, 27 December 2026", time:"6:00 PM to 11:00 PM"}
    ]
  },
  mr: {
    couple: "अभिषेक आणि ऋतिका",
    addToCalendar: "कॅलेंडरमध्ये जोडा",
    playMusic: "संगीत सुरू करा",
    pauseMusic: "संगीत थांबवा",
    events: [
      {name:"हळद", date:"शनिवार, २६ डिसेंबर २०२६", time:"दुपारी ४:०० वाजता"},
      {name:"शुभविवाह", date:"रविवार, २७ डिसेंबर २०२६", time:"सायंकाळी ६:४७ वाजता"},
      {name:"स्नेहभोजन", date:"रविवार, २७ डिसेंबर २०२६", time:"सायं. ६:०० ते रात्री ११:००"}
    ]
  }
};
const T = I18N[document.documentElement.lang] || I18N.en;
const EVENTS = T.events.map((e,i)=>({...e, ...TIMES[i]}));
// Kept in English so Google Calendar / Maps resolve the place.
const VENUE = "Star Lawns, Bhusawal";
const COUPLE = T.couple;

(function(){
  document.body.classList.add("locked");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

  /* ---------- image slots ----------
     One webp per slot, in two widths: 720px for 1x/small 2x screens, 1024px otherwise.
     Opener + hero load straight away; the rest load ~1.5 screens before they scroll in.
     If an image fails, the painted fallback (gradient + SVG decor) stays. */
  const BASE = import.meta.env.BASE_URL;
  const BIG = Math.min(innerWidth, 480) * (devicePixelRatio || 1) > 760;
  const srcFor = (name) => `${BASE}${name}${BIG ? "" : "-720"}.webp`;
  function load(el){
    if(el.dataset.loaded) return; el.dataset.loaded = "1";
    const url = srcFor(el.dataset.img), im = new Image();
    im.decoding = "async";
    im.onload = ()=>{ el.style.backgroundImage = `url("${url}")`; el.classList.add("has-img"); };
    im.onerror = ()=>{ el.classList.add("no-img"); paintDecor(); };
    im.src = url;
  }
  const slots = $$("[data-img]");
  const eager = slots.filter(el=>el.closest("#opener,#hero"));
  eager.forEach(load);
  const lazy = slots.filter(el=>!eager.includes(el));
  // Held back until the envelope opens so they don't compete with the first paint.
  function startLazy(){
    if("IntersectionObserver" in window){
      const lio = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ load(e.target); lio.unobserve(e.target);} }),{rootMargin:"150% 0px"});
      lazy.forEach(el=>lio.observe(el));
    } else lazy.forEach(load);
  }

  /* ---------- painted fallback decor (garlands, banana leaves, diyas) ---------- */
  function jasmine(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-4.2" rx="2.6" ry="4.4" fill="#FFFDF7" stroke="#E9DCC4" stroke-width=".5" transform="rotate(${a})"/>`).join("")}<circle r="1.8" fill="#F1D28A"/></g>`}
  function rose(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="6" fill="#B5222F"/><circle r="4.2" fill="#C93441"/><path d="M-3 -1a3 3 0 0 1 6 0M-2 2a2 2 0 0 0 4 0" stroke="#8A1622" stroke-width=".9" fill="none"/></g>`}
  function marigold(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="6.5" fill="#E98A1E"/><circle r="6.5" fill="none" stroke="#F6B14A" stroke-width="2" stroke-dasharray="1.6 1.8"/><circle r="3.2" fill="#F5A72E"/></g>`}
  function strand(x,len,step,seed){
    let g=`<line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="#7E9C55" stroke-width=".8"/>`;
    for(let y=8,i=0;y<len;y+=step,i++){
      g += (i+seed)%5===2 ? rose(x,y,.9) : jasmine(x+((i%2)?1.5:-1.5),y,1);
    }
    return g+rose(x,len+4,.7);
  }
  function leaf(x,y,rot,sc,flip){
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip?-sc:sc} ${sc})">
      <path d="M0 0C-34-70-40-170-8-260C34-170 38-70 0 0Z" fill="url(#lg)"/>
      <path d="M0 0C-4-90-6-170-8-260" stroke="#2F5A26" stroke-width="2" fill="none"/>
      ${[...Array(9)].map((_,i)=>`<path d="M${-2-i*.6} ${-24-i*26}l${i%2?-24:22} -18" stroke="#3C6A2E" stroke-opacity=".55" stroke-width="1.1"/>`).join("")}
    </g>`;
  }
  function diya(x,y,s){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-22" rx="6" ry="13" fill="#FFC85A" opacity=".35"/><path d="M0-30c-5 8-5 13 0 17 5-4 5-9 0-17z" fill="#FFB43A"/><path d="M-24-12h48c-3 12-13 18-24 18s-21-6-24-18z" fill="#C99640"/><path d="M-24-12h48" stroke="#8E6526" stroke-width="2"/></g>`}
  const DEFS=`<defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6C9A47"/><stop offset="1" stop-color="#3E6E32"/></linearGradient></defs>`;
  const W=480;
  const decor = {
    opener:(h)=>`${strand(18,h*.62,15,0)}${strand(40,h*.42,15,3)}${strand(W-18,h*.62,15,1)}${strand(W-40,h*.42,15,4)}
      ${leaf(-10,h+20,24,1.3,0)}${leaf(40,h+30,8,1.05,0)}${leaf(W+10,h+20,-24,1.3,1)}${leaf(W-40,h+30,-8,1.05,1)}
      ${diya(70,h-40,1)}${diya(W-70,h-40,1)}${[...Array(7)].map((_,i)=>marigold(110+i*44,h-18-(i%2)*8,1.1)).join("")}`,
    hero:(h)=>`${leaf(-20,h*.6,30,1.2,0)}${leaf(W+20,h*.55,-28,1.15,1)}${[...Array(6)].map((_,i)=>marigold(30+i*16,h*.58+(i%2)*10,1)).join("")}${[...Array(5)].map((_,i)=>jasmine(40+i*14,h*.55-(i%2)*8,1.4)).join("")}`,
    blessings:(h)=>`${strand(W-22,h*.7,15,2)}${strand(W-44,h*.5,15,0)}${leaf(W+30,h,-20,1.25,1)}${leaf(-30,h+10,22,1,0)}${diya(W-80,h-30,1.2)}`,
    kolam:(h)=>`${[...Array(8)].map((_,i)=>marigold(20+i*62,h-30-(i%3)*12,1.4)).join("")}${diya(W/2,h*.62,1.6)}${diya(W/2-110,h*.7,1.1)}${diya(W/2+110,h*.7,1.1)}`,
    mandap:(h)=>`${[...Array(13)].map((_,i)=>strand(W*.2+i*W*.05,h*.28+(Math.sin(i)*.06*h),14,i)).join("")}${leaf(-10,h,26,1.4,0)}${leaf(W+10,h,-26,1.4,1)}`,
    celebrations:(h)=>`${strand(20,h*.55,15,1)}${strand(36,h*.38,15,3)}${leaf(W+40,h*.32,-40,1.05,1)}${leaf(W+30,h*.98,-18,1,1)}${leaf(-30,h*.95,26,1.1,0)}${diya(70,h-40,1)}`,
    venue:(h)=>`${leaf(-20,h,24,1.5,0)}${leaf(W+20,h,-24,1.5,1)}${[...Array(6)].map((_,i)=>diya(90+i*60,h-40-i*28,.9-i*.08)).join("")}`
  };
  function paintDecor(){
    $$("[data-decor]").forEach(el=>{
      const slot = el.parentElement.querySelector("[data-img]");
      if(slot && !slot.classList.contains("no-img")) return;
      const h = Math.round(el.offsetHeight * W / el.offsetWidth);
      el.innerHTML = `<svg viewBox="0 0 ${W} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${DEFS}${decor[el.dataset.decor](h)}</svg>`;
    });
  }
  // lace around seal
  $("#lace").innerHTML = [...Array(11)].map((_,i)=>{const a=Math.PI*(i/10);const x=100-Math.cos(a)*78,y=44+Math.sin(a)*-26+26;return i%3===1?rose(x,y,.8):jasmine(x,y,1.35)}).join("");

  /* ---------- events ---------- */
  const ICONS={
    haldi:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 25h32c-1.2 9-6.4 14-16 14S9.2 34 8 25Z"/><path d="M6.5 25h35"/><path d="M16 24c1.5-6 4.4-9 8-9s6.5 3 8 9"/><path d="M24 15V8m0 2c-3.4-2.4-5-4.6-5-7 3.2.4 5 2 5 7Zm0 0c3.4-2.4 5-4.6 5-7-3.2.4-5 2-5 7Z"/></svg>`,
    kalash:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 24h20l-2.2 13a4 4 0 0 1-4 3.4h-7.6a4 4 0 0 1-4-3.4L14 24Z"/><path d="M12.5 23.5h23M19 24v-4h10v4"/><path d="M24 20c-3.4-1.6-5-4-5-7.4 2.8.2 4.6 1.8 5 4.4.4-2.6 2.2-4.2 5-4.4 0 3.4-1.6 5.8-5 7.4Z"/><path d="M10 12c2.5-1.6 4.6-1.6 6.4 0M31.6 12c1.8-1.6 3.9-1.6 6.4 0"/></svg>`,
    thali:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="24" cy="25" r="17"/><circle cx="24" cy="25" r="12.5"/><circle cx="24" cy="25" r="4.6"/><circle cx="24" cy="13.5" r="2.6"/><circle cx="35" cy="25" r="2.6"/><circle cx="24" cy="36.5" r="2.6"/><circle cx="13" cy="25" r="2.6"/></svg>`
  };
  const lotusSep=`<svg class="sep" viewBox="0 0 20 12" fill="currentColor"><path d="M10 0c-2 3-2 6 0 9 2-3 2-6 0-9zM10 9C7 9 4 7 3 4c3 0 6 2 7 5zm0 0c3 0 6-2 7-5-3 0-6 2-7 5z"/></svg>`;
  $("#events").innerHTML = EVENTS.map((e,i)=>{
    const g = "https://calendar.google.com/calendar/render?"+new URLSearchParams({action:"TEMPLATE",text:`${e.name} · ${COUPLE}`,dates:`${e.start}/${e.end}`,location:VENUE,ctz:"Asia/Kolkata"});
    return (i?lotusSep:"")+`<div class="event rv"><div class="ic">${ICONS[e.icon]}</div><div><h3>${e.name}</h3><p class="dt">${e.date}</p><p class="tm">${e.time}</p><a href="${g}" target="_blank" rel="noopener">${T.addToCalendar}</a></div></div>`;
  }).join("");

  /* ---------- petals ---------- */
  const COLORS=["#C8323C","#B5222F","#E06A5A","#E98A1E","#F2A3A0","#C8323C"];
  $("#petals").innerHTML = reduce ? "" : [...Array(18)].map((_,i)=>{
    const s=9+Math.random()*9;
    return `<span class="petal" style="left:${(i*5.7+Math.random()*4)%100}%;width:${s}px;height:${s*.78}px;background:radial-gradient(circle at 30% 30%,${COLORS[i%6]}cc,${COLORS[(i+1)%6]});--d:${9+Math.random()*8}s;--dl:${-Math.random()*14}s;--x:${(Math.random()-.5)*120}px;--r:${(Math.random()>.5?1:-1)*(200+Math.random()*260)}deg"></span>`;
  }).join("");

  /* ---------- music ---------- */
  const audio=$("#audio"), mBtn=$("#music");
  let playing=false;
  function setM(){mBtn.classList.toggle("on",playing);mBtn.setAttribute("aria-pressed",playing);mBtn.setAttribute("aria-label",playing?T.pauseMusic:T.playMusic)}
  audio.src = `${BASE}audio/kudmayi.mp3`;
  function play(){audio.volume=.45;audio.play().then(()=>{playing=true;setM()}).catch(()=>{playing=false;setM()})}
  mBtn.addEventListener("click",()=>{ if(playing){audio.pause();playing=false;setM()} else play() });

  /* ---------- envelope open ---------- */
  const opener=$("#opener"), env=$(".env-wrap");
  let done=false;
  function open(){
    if(done) return; done=true;
    play();
    startLazy();
    env.classList.add("opening");
    setTimeout(()=>env.classList.add("opened"),600);
    setTimeout(()=>{ opener.classList.add("gone"); document.body.classList.remove("locked"); mBtn.classList.add("show"); reveal(); },reduce?100:2300);
    setTimeout(()=>opener.remove(),reduce?600:3500);
  }
  $("#seal").addEventListener("click",open);
  opener.addEventListener("click",e=>{ if(e.target.closest(".envelope,.tap")) open(); });

  /* ---------- reveal + parallax ---------- */
  let io;
  function reveal(){
    io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }),{threshold:.18});
    $$(".rv").forEach((el,i)=>{ el.style.transitionDelay = (el.closest("#hero") ? (0.25+i*0.12) : 0)+"s"; io.observe(el); });
  }
  const layers=$$("main [data-speed]");
  let tick=false;
  function frame(){
    tick=false; if(reduce) return;
    const vh=innerHeight;
    layers.forEach(el=>{
      const r=el.parentElement.getBoundingClientRect();
      if(r.bottom<-100||r.top>vh+100) return;
      const p=(r.top+r.height/2-vh/2)/vh;
      el.style.transform=`translate3d(0,${(-p*parseFloat(el.dataset.speed)*100).toFixed(2)}px,0) scale(1.02)`;
    });
  }
  addEventListener("scroll",()=>{ if(!tick){tick=true;requestAnimationFrame(frame)} },{passive:true});
  addEventListener("resize",()=>{paintDecor();frame()},{passive:true});
  frame();
})();
