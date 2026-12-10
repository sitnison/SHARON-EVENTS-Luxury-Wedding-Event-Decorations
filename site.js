// Visitors who reach the GitHub Pages copy are sent to the main site (the canonical address in index.html).
if (location.hostname.endsWith(".github.io")) location.replace(document.querySelector("link[rel=canonical]").href);
const IMG = {"logo": "media/site/logo.webp", "emb": "media/site/emb.webp", "founder": "media/site/founder.webp", "fan": "media/site/fan.jpeg", "krishna": "media/site/krishna.jpeg", "mp": "media/site/mp.jpeg", "baby": "media/site/baby.jpeg", "school": "media/site/school.jpeg", "bday": "media/site/bday.jpeg", "ent": "media/site/ent.jpeg"};const VIDEO_POSTERS = ["media/site/poster-1.jpg", "media/site/poster-2.jpg", "media/site/poster-3.jpg", "media/site/poster-4.jpg", "media/site/poster-5.jpg"];
const V = ["media/site/event-1.mp4", "media/site/event-2.mp4", "media/site/event-3.mp4", "media/site/event-4.mp4", "media/site/event-5.mp4"];
function vsrc(video, index) {
  if (video.dataset.clip === String(index)) return;
  video.dataset.clip = index;
  video.poster = VIDEO_POSTERS[index];
  video.preload = "metadata";
  video.src = V[index];
}
function playWhenReady(video) {
  return video.play().then(() => true).catch(() => false);
}
// ===== EDIT HERE =====
const IG="https://www.instagram.com/sharonevents_"; // paste your Instagram profile link
const CATALOGUE = [
  {
    "title": "Wedding",
    "photos": [
      {
        "title": "Krishna–Radha Floral Arch",
        "original": "krishna"
      },
      {
        "title": "Monogram & Glass Doves",
        "original": "mp"
      },
      {
        "title": "Pillared Ceremonial Mandap",
        "cover": "media/catalogue/02-cover.webp",
        "full": "media/catalogue/02-full.webp"
      },
      {
        "title": "Red Floral Mandap",
        "cover": "media/catalogue/03-cover.webp",
        "full": "media/catalogue/03-full.webp"
      },
      {
        "title": "Pastel Floral Pavilion",
        "cover": "media/catalogue/04-cover.webp",
        "full": "media/catalogue/04-full.webp"
      },
      {
        "title": "Marigold Swing",
        "cover": "media/catalogue/05-cover.webp",
        "full": "media/catalogue/05-full.webp"
      },
      {
        "title": "Ivory Mandap with Chandeliers",
        "cover": "media/catalogue/06-cover.webp",
        "full": "media/catalogue/06-full.webp"
      },
      {
        "title": "Golden Peacock Mandap",
        "cover": "media/catalogue/07-cover.webp",
        "full": "media/catalogue/07-full.webp"
      },
      {
        "title": "Gold Pillars & White Florals",
        "cover": "media/catalogue/08-cover.webp",
        "full": "media/catalogue/08-full.webp"
      },
      {
        "title": "Temple-Inspired Wedding Stage",
        "cover": "media/catalogue/09-cover.webp",
        "full": "media/catalogue/09-full.webp"
      },
      {
        "title": "White Floral Wedding Canopy",
        "cover": "media/catalogue/10-cover.webp",
        "full": "media/catalogue/10-full.webp"
      },
      {
        "title": "Red Mandap from the Aisle",
        "cover": "media/catalogue/11-cover.webp",
        "full": "media/catalogue/11-full.webp"
      },
      {
        "title": "Green Floral Wedding Arch",
        "cover": "media/catalogue/12-cover.webp",
        "full": "media/catalogue/12-full.webp"
      },
      {
        "title": "Outdoor Gold Mandap",
        "cover": "media/catalogue/13-cover.webp",
        "full": "media/catalogue/13-full.webp"
      },
      {
        "title": "Red & Green Floral Stage",
        "cover": "media/catalogue/14-cover.webp",
        "full": "media/catalogue/14-full.webp"
      },
      {
        "title": "Red & Green Stage from the Aisle",
        "cover": "media/catalogue/15-cover.webp",
        "full": "media/catalogue/15-full.webp"
      },
      {
        "title": "Ivory Flower Curtain & Green Arch",
        "cover": "media/catalogue/16-cover.webp",
        "full": "media/catalogue/16-full.webp"
      }
    ]
  },
  {
    "title": "Reception",
    "photos": [
      {
        "title": "White Floral Stage",
        "cover": "media/catalogue/17-cover.webp",
        "full": "media/catalogue/17-full.webp"
      },
      {
        "title": "Illuminated Fan Stage",
        "original": "fan"
      },
      {
        "title": "Pastel Floral Backdrop",
        "cover": "media/catalogue/18-cover.webp",
        "full": "media/catalogue/18-full.webp"
      },
      {
        "title": "Blush Stage & Fairy Lights",
        "cover": "media/catalogue/19-cover.webp",
        "full": "media/catalogue/19-full.webp"
      },
      {
        "title": "Circular Greenery Arch",
        "cover": "media/catalogue/20-cover.webp",
        "full": "media/catalogue/20-full.webp"
      },
      {
        "title": "White Sofa & Greenery Wall",
        "cover": "media/catalogue/21-cover.webp",
        "full": "media/catalogue/21-full.webp"
      },
      {
        "title": "Three Floral Frames",
        "cover": "media/catalogue/22-cover.webp",
        "full": "media/catalogue/22-full.webp"
      },
      {
        "title": "Ivory Drapes & Gold Lighting",
        "cover": "media/catalogue/23-cover.webp",
        "full": "media/catalogue/23-full.webp"
      },
      {
        "title": "Scalloped Greenery Backdrop",
        "cover": "media/catalogue/24-cover.webp",
        "full": "media/catalogue/24-full.webp"
      },
      {
        "title": "Gold Sofa & Floral Frames",
        "cover": "media/catalogue/25-cover.webp",
        "full": "media/catalogue/25-full.webp"
      },
      {
        "title": "Pink Florals & Ivory Drapes",
        "cover": "media/catalogue/26-cover.webp",
        "full": "media/catalogue/26-full.webp"
      },
      {
        "title": "Purple-Lit Arches",
        "cover": "media/catalogue/27-cover.webp",
        "full": "media/catalogue/27-full.webp"
      },
      {
        "title": "Lavender Floral Panels",
        "cover": "media/catalogue/28-cover.webp",
        "full": "media/catalogue/28-full.webp"
      },
      {
        "title": "Greenery Canopy & Pendant Lights",
        "cover": "media/catalogue/29-cover.webp",
        "full": "media/catalogue/29-full.webp"
      },
      {
        "title": "Blush Sofa & Floral Ring",
        "cover": "media/catalogue/30-cover.webp",
        "full": "media/catalogue/30-full.webp"
      },
      {
        "title": "Garden-Inspired Backdrop",
        "cover": "media/catalogue/31-cover.webp",
        "full": "media/catalogue/31-full.webp"
      },
      {
        "title": "Yellow Drapes & Gold Sofa",
        "cover": "media/catalogue/32-cover.webp",
        "full": "media/catalogue/32-full.webp"
      },
      {
        "title": "Rose Ring & Ivory Lights",
        "cover": "media/catalogue/33-cover.webp",
        "full": "media/catalogue/33-full.webp"
      },
      {
        "title": "Gold Monogram Stage",
        "cover": "media/catalogue/34-cover.webp",
        "full": "media/catalogue/34-full.webp"
      },
      {
        "title": "Circular Stage from the Aisle",
        "cover": "media/catalogue/35-cover.webp",
        "full": "media/catalogue/35-full.webp"
      },
      {
        "title": "Chandelier & Arched Floral Stage",
        "cover": "media/catalogue/36-cover.webp",
        "full": "media/catalogue/36-full.webp"
      }
    ]
  },
  {
    "title": "Baby Shower & Functions",
    "photos": [
      {
        "title": "Baby Shower Arches",
        "original": "baby"
      },
      {
        "title": "Maroon Backdrop & Floral Swing",
        "cover": "media/catalogue/37-cover.webp",
        "full": "media/catalogue/37-full.webp"
      },
      {
        "title": "Krishna Backdrop & Gold Swing",
        "cover": "media/catalogue/38-cover.webp",
        "full": "media/catalogue/38-full.webp"
      },
      {
        "title": "Illustrated Floral Backdrop",
        "cover": "media/catalogue/39-cover.webp",
        "full": "media/catalogue/39-full.webp"
      },
      {
        "title": "Temple Illustration & Gold Drapes",
        "cover": "media/catalogue/40-cover.webp",
        "full": "media/catalogue/40-full.webp"
      },
      {
        "title": "Maroon & Ivory Patterned Stage",
        "cover": "media/catalogue/41-cover.webp",
        "full": "media/catalogue/41-full.webp"
      },
      {
        "title": "Purple Lotus Stage",
        "cover": "media/catalogue/42-cover.webp",
        "full": "media/catalogue/42-full.webp"
      },
      {
        "title": "Pink Lotus Swing",
        "cover": "media/catalogue/43-cover.webp",
        "full": "media/catalogue/43-full.webp"
      },
      {
        "title": "Mint Backdrop & Hanging Garlands",
        "cover": "media/catalogue/44-cover.webp",
        "full": "media/catalogue/44-full.webp"
      },
      {
        "title": "Maroon Backdrop & Fairy Lights",
        "cover": "media/catalogue/45-cover.webp",
        "full": "media/catalogue/45-full.webp"
      },
      {
        "title": "Krishna & Pink Lotus Backdrop",
        "cover": "media/catalogue/46-cover.webp",
        "full": "media/catalogue/46-full.webp"
      },
      {
        "title": "Krishna Portrait & Gold Frames",
        "cover": "media/catalogue/47-cover.webp",
        "full": "media/catalogue/47-full.webp"
      },
      {
        "title": "Pink Garlands & Patterned Backdrop",
        "cover": "media/catalogue/48-cover.webp",
        "full": "media/catalogue/48-full.webp"
      },
      {
        "title": "Krishna Portrait & Floral Stage",
        "cover": "media/catalogue/49-cover.webp",
        "full": "media/catalogue/49-full.webp"
      },
      {
        "title": "Krishna Portrait & Gift Display",
        "cover": "media/catalogue/50-cover.webp",
        "full": "media/catalogue/50-full.webp"
      }
    ]
  },
  {
    "title": "Birthday",
    "photos": [
      {
        "title": "Golden Birthday Ring",
        "original": "bday"
      }
    ]
  },
  {
    "title": "School & Corporate",
    "photos": [
      {
        "title": "First Day of School",
        "original": "school"
      }
    ]
  },
  {
    "title": "Entrance Décor",
    "photos": [
      {
        "title": "Outdoor Floral Walkway",
        "cover": "media/catalogue/51-cover.webp",
        "full": "media/catalogue/51-full.webp"
      },
      {
        "title": "Floral Entrance Pergola",
        "original": "ent"
      },
      {
        "title": "Evening Entrance Arch",
        "cover": "media/catalogue/52-cover.webp",
        "full": "media/catalogue/52-full.webp"
      },
      {
        "title": "Purple-Lit Entrance Aisle",
        "cover": "media/catalogue/53-cover.webp",
        "full": "media/catalogue/53-full.webp"
      }
    ]
  }
];
const SERV=[["Wedding Decorations","krishna","Traditional and western wedding stages, mandaps and entrances."],["Reception Stages","fan","Statement backdrops and lighting for your big evening."],["Baby Shower & Functions","baby","Elegant themed setups for every family celebration."],["Birthday & Parties","bday","Balloons, neon signs, photo corners and more."],["Corporate & School Events","school","Polished branded setups for launches and school days."],["Entrance & Custom Styling","ent","Grand entrances and bespoke décor, designed from scratch."]];
// =====================
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$("[data-ig]").forEach(a=>a.href=IG);


$("#mq").innerHTML=Array(2).fill("<span>Weddings</span><b>✦</b><span>Receptions</span><b>✦</b><span>Birthdays</span><b>✦</b><span>Corporate</span><b>✦</b><span>Photo Corners</span><b>✦</b>").join("").repeat(2);
const SERV_PAGE={krishna:"wedding-decoration",fan:"reception-decoration",baby:"baby-shower-decoration",bday:"birthday-decoration",school:"birthday-decoration",ent:"entrance-decoration"};
$("#sv").innerHTML=SERV.map(s=>`<article class="sc glass rv"><img src="${IMG[s[1]]}" alt="${s[0]}" loading="lazy"><div><h3>${s[0]}</h3><p>${s[2]}</p><a href="${SERV_PAGE[s[1]]?`./${SERV_PAGE[s[1]]}/`:"#contact"}">${SERV_PAGE[s[1]]?"See photos":"Enquire"} →</a></div></article>`).join("");
const catalogueIndex = $("#catalogue-index");
const catalogueCollection = $("#catalogue-collection");
const catalogueCards = $("#catalogue-cards");
const cataloguePhotos = $("#catalogue-photos");
const catalogueHeading = $("#catalogue-title");
const catalogueBack = $("#catalogue-back");
const catalogueDialog = $("#lb");
let activeAlbum;
let activePhoto = 0;
let previousAlbumButton;

function catalogueImage(photo) {
  return photo.cover || IMG[photo.original];
}

catalogueCards.innerHTML = CATALOGUE.map((album, index) => {
  const cover = album.photos[0];
  return `<button class="catalogue-card" type="button" data-album="${index}">
    <img src="${catalogueImage(cover)}" alt="" loading="lazy" decoding="async">
    <span class="catalogue-card-copy">
      <span class="catalogue-count">${album.photos.length} ${album.photos.length === 1 ? "photo" : "photos"}</span>
      <span class="catalogue-name">${album.title}</span>
    </span>
    <span class="catalogue-arrow" aria-hidden="true">↗</span>
  </button>`;
}).join("");

function focusCatalogue(element) {
  element.focus({preventScroll: true});
  element.scrollIntoView({block: "start", behavior: "instant"});
}

catalogueCards.addEventListener("click", event => {
  const button = event.target.closest("[data-album]");
  if (!button) return;
  previousAlbumButton = button;
  activeAlbum = CATALOGUE[Number(button.dataset.album)];
  catalogueHeading.textContent = activeAlbum.title;
  $("#catalogue-total").textContent = `${activeAlbum.photos.length} ${activeAlbum.photos.length === 1 ? "photo" : "photos"}`;
  cataloguePhotos.innerHTML = activeAlbum.photos.map((photo, index) => `
    <button class="catalogue-photo" type="button" data-photo="${index}">
      <img src="${catalogueImage(photo)}" alt="" loading="lazy" decoding="async">
      <span>${photo.title}</span>
    </button>`).join("");
  catalogueIndex.hidden = true;
  catalogueCollection.hidden = false;
  focusCatalogue(catalogueBack);
});

catalogueBack.addEventListener("click", () => {
  catalogueCollection.hidden = true;
  catalogueIndex.hidden = false;
  focusCatalogue(previousAlbumButton);
});

function showCataloguePhoto(index) {
  const {photos, title} = activeAlbum;
  activePhoto = (index + photos.length) % photos.length;
  const photo = photos[activePhoto];
  const image = $("#li");
  image.src = photo.full || catalogueImage(photo);
  image.alt = photo.title;
  $("#lt").textContent = photo.title;
  $("#lc").textContent = `${title} · ${activePhoto + 1} / ${photos.length}`;
  $("#lp").hidden = $("#ln").hidden = photos.length < 2;
}
cataloguePhotos.addEventListener("click", event => {
  const button = event.target.closest("[data-photo]");
  if (!button) return;
  showCataloguePhoto(Number(button.dataset.photo));
  catalogueDialog.showModal();
});
$("#lx").addEventListener("click", () => catalogueDialog.close());
$("#lp").addEventListener("click", () => showCataloguePhoto(activePhoto - 1));
$("#ln").addEventListener("click", () => showCataloguePhoto(activePhoto + 1));
catalogueDialog.addEventListener("click", event => {
  if (event.target === catalogueDialog) catalogueDialog.close();
});
catalogueDialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") showCataloguePhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showCataloguePhoto(activePhoto + 1);
});

const nv=$("#nv");addEventListener("scroll",()=>nv.classList.toggle("s",scrollY>40),{passive:true});
$("#hm").onclick=()=>$("#lk").classList.toggle("o");$$("#lk a").forEach(a=>a.onclick=()=>$("#lk").classList.remove("o"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);const n=e.target.querySelector("[data-n]");if(n){let v=0,t=+n.dataset.n;const id=setInterval(()=>{v+=2;n.textContent=Math.min(v,t)+(v>=t?"+":"");if(v>=t)clearInterval(id)},30)}}}),{threshold:.12});$$(".rv").forEach(e=>io.observe(e));
// cursor + magnetic
const cu=$("#cu");addEventListener("mousemove",e=>{cu.style.left=e.clientX+"px";cu.style.top=e.clientY+"px"});
$$("a,button,.it").forEach(e=>{e.addEventListener("mouseenter",()=>cu.classList.add("h"));e.addEventListener("mouseleave",()=>cu.classList.remove("h"))});
$$(".mg").forEach(b=>{b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});
const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("#vb").innerHTML = V.map(() => '<video muted loop playsinline preload="none"></video>').join("");
const heroVideos = $$("#vb video");
let heroIndex = 0;
let heroSwitching = false;
heroVideos[0].poster = VIDEO_POSTERS[0];
heroVideos[0].classList.add("on");

function startHeroVideo() {
  const video = heroVideos[heroIndex];
  vsrc(video, heroIndex);
  if (video.paused) playWhenReady(video);
}
requestAnimationFrame(() => requestAnimationFrame(() => {
  if (!window.hoff) startHeroVideo();
}));
new IntersectionObserver(([{isIntersecting}]) => {
  window.hoff = !isIntersecting;
  if (isIntersecting) startHeroVideo();
  else heroVideos.forEach(video => video.pause());
}).observe($("#home"));
setInterval(async () => {
  if (window.hoff || document.hidden || heroSwitching || heroVideos.length < 2) return;
  heroSwitching = true;
  try {
    const previous = heroVideos[heroIndex];
    const nextIndex = (heroIndex + 1) % heroVideos.length;
    const next = heroVideos[nextIndex];
    vsrc(next, nextIndex);
    next.currentTime = 0;
    const playing = await playWhenReady(next);
    if (!playing || window.hoff) {
      next.pause();
      return;
    }
    heroIndex = nextIndex;
    previous.classList.remove("on");
    next.classList.add("on");
    setTimeout(() => previous.pause(), 1600);
  } finally {
    heroSwitching = false;
  }
}, 6000);

$("#rl").innerHTML = V.map(() => '<div class="rc"><video muted loop playsinline preload="none"></video><button class="sd" aria-label="Toggle sound">🔇</button></div>').join("");
const reels = $$("#rl video");
reels.forEach((video, index) => {
  video.dataset.reel = index;
  video.nextElementSibling.onclick = () => {
    const unmute = video.muted;
    reels.forEach(reel => {
      reel.muted = true;
      reel.nextElementSibling.textContent = "🔇";
    });
    if (unmute) {
      video.muted = false;
      video.nextElementSibling.textContent = "🔊";
      vsrc(video, index);
      playWhenReady(video);
    }
  };
});
const reelObserver = new IntersectionObserver(entries => entries.forEach(({target, isIntersecting}) => {
  if (isIntersecting) {
    vsrc(target, Number(target.dataset.reel));
    playWhenReady(target);
  } else {
    target.pause();
  }
}), {threshold: .3});
reels.forEach(video => reelObserver.observe(video));
// particles
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=$("#cv"),x=c.getContext("2d");let w,h;const P=[];const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener("resize",rs);
for(let i=0;i<(innerWidth<700?25:55);i++)P.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.4,v:Math.random()*.4+.1,l:Math.random()<.3});
(function f(){if(window.hoff){requestAnimationFrame(f);return}x.clearRect(0,0,w,h);P.forEach(p=>{p.y-=p.v;if(p.y<0){p.y=h;p.x=Math.random()*w}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=p.l?"rgba(198,255,61,.7)":"rgba(190,150,255,.6)";x.fill()});requestAnimationFrame(f)})()})();
// form → WhatsApp (no fake success)
$("#f").onsubmit=e=>{e.preventDefault();const f=e.target,m=$("#msg");if(!f.n.value.trim()||f.p.value.replace(/\D/g,"").length<10){m.textContent="Please enter your name and a valid phone number.";return}
if(f.e.value&&!/^\S+@\S+\.\S+$/.test(f.e.value)){m.textContent="Please check your email address.";return}
const t=`Hello Sharon Events! I’m ${f.n.value}. Phone: ${f.p.value}. Event: ${f.t.value}. Date: ${f.d.value||"TBD"}. Location: ${f.l.value||"TBD"}. ${f.m.value}`;
m.textContent="Review your enquiry in WhatsApp before sending.";
window.open("https://wa.me/919487090615?text="+encodeURIComponent(t),"_blank","noopener,noreferrer");
};
$("#f button[type=submit]").disabled = false;

// 3D tilt for about scene
(()=>{const w=$("#s3"),t=$("#st3");if(!w||matchMedia("(prefers-reduced-motion:reduce)").matches)return;w.addEventListener("pointermove",e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`rotateY(${x*28}deg) rotateX(${-y*22}deg)`});w.addEventListener("pointerleave",()=>t.style.transform="")})();
// video frames shown instantly + start on first interaction if the browser blocks autoplay
["pointerdown", "keydown"].forEach(event => addEventListener(event, () => {
  if (!window.hoff) startHeroVideo();
}, {passive: true, once: true}));

// ===== FUNKY MOTION =====
(()=>{const lerp=(a,b,t)=>a+(b-a)*t;
function sp(n,st){[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(!w.trim()){f.append(" ");return}const s=document.createElement("span");s.className="w";[...w].forEach(ch=>{const l=document.createElement("span");l.className="q";l.textContent=ch;l.style.setProperty("--i",st.i++);s.append(l)});f.append(s)});c.replaceWith(f)}else if(c.nodeType==1)sp(c,st)})}
const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");hio.unobserve(e.target)}}),{threshold:.25});
$$("h2").forEach(h=>{sp(h,{i:0});h.classList.add("k");hio.observe(h)});
document.addEventListener("pointerover",e=>{const q=e.target.closest&&e.target.closest(".q");if(q&&!q.classList.contains("j")){q.classList.add("j");setTimeout(()=>q.classList.remove("j"),700)}});
$$(".it").forEach(it=>{it.addEventListener("pointermove",e=>{const r=it.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;it.style.transform=`perspective(800px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.04)`});it.addEventListener("pointerleave",()=>it.style.transform="")});
const mq=$(".mq"),pb=$("#pb");let ly=scrollY,raf=0,sto;
const onS=()=>{raf=0;const y=scrollY,v=y-ly;ly=y;mq.style.transform=`skewX(${Math.max(-12,Math.min(12,-v*.6))}deg)`;pb.style.transform=`scaleX(${y/Math.max(1,document.body.scrollHeight-innerHeight)})`;clearTimeout(sto);sto=setTimeout(()=>mq.style.transform="",120)};
addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(onS)},{passive:true});
let cx=0,cy=0,tx=0,ty=0,cr=0;function cm(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cu.style.left=cx+"px";cu.style.top=cy+"px";cr=Math.abs(tx-cx)+Math.abs(ty-cy)>.5?requestAnimationFrame(cm):0}
addEventListener("mousemove",e=>{tx=e.clientX;ty=e.clientY;if(!cr)cr=requestAnimationFrame(cm)});

// elegant parallax for about emblem
const box=$("#pg");if(box){box.addEventListener("pointermove",e=>{const r=box.getBoundingClientRect();box.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(3));box.style.setProperty("--my",((e.clientY-r.top)/r.height-.5).toFixed(3))});box.addEventListener("pointerleave",()=>{box.style.setProperty("--mx",0);box.style.setProperty("--my",0)})}
})();

// About film loads when the section comes into view.
(() => {
  const panel = $("#cw");
  panel.innerHTML = '<video muted loop playsinline preload="none"></video><video muted loop playsinline preload="none"></video><div class="bd glass"><b>70+</b><small>events · happy clients</small></div>';
  const players = [...panel.querySelectorAll("video")];
  let visible = false;
  let active = 0;
  let clip = 0;
  let switching = false;
  players[0].classList.add("on");
  new IntersectionObserver(([{isIntersecting}]) => {
    visible = isIntersecting;
    if (visible) {
      vsrc(players[active], clip);
      playWhenReady(players[active]);
    } else {
      players.forEach(video => video.pause());
    }
  }, {threshold: .15}).observe(panel);
  setInterval(async () => {
    if (!visible || document.hidden || switching || V.length < 2) return;
    switching = true;
    try {
      const previous = players[active];
      const next = players[1 - active];
      const nextClip = (clip + 1) % V.length;
      vsrc(next, nextClip);
      next.currentTime = 0;
      const playing = await playWhenReady(next);
      if (!playing || !visible) {
        next.pause();
        return;
      }
      active = 1 - active;
      clip = nextClip;
      previous.classList.remove("on");
      next.classList.add("on");
      setTimeout(() => previous.pause(), 850);
    } finally {
      switching = false;
    }
  }, 5500);
})();
