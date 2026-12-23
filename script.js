let currentLang = localStorage.getItem("sc-lang") || "en";
function applyLanguage(){
 document.documentElement.lang=currentLang;
 document.querySelectorAll("[data-en][data-zh]").forEach(el=>{el.innerHTML=el.dataset[currentLang]});
 document.querySelectorAll(".lang-toggle").forEach(b=>b.textContent=currentLang==="en"?"中 / EN":"EN / 中");
 document.querySelectorAll(".project-card").forEach(card=>renderCardText(card));
}
function renderCardText(card){
 const p=window.PROJECTS.find(x=>x.slug===card.dataset.slug); if(!p)return;
 card.querySelector(".project-title").textContent=currentLang==="en"?p.title:p.titleZh;
 card.querySelector(".project-category").textContent=currentLang==="en"?p.category:p.categoryZh;
 card.querySelector(".project-summary").textContent=currentLang==="en"?p.summary:p.summaryZh;
}
function makeCard(p){
 const a=document.createElement("a");a.className="project-card";a.dataset.slug=p.slug;a.href=`project.html?project=${encodeURIComponent(p.slug)}`;
 const visual=document.createElement("div");visual.className=`project-visual ${p.tone||"sand"}`;
 if(p.cover){visual.style.backgroundImage=`url('${p.cover}')`;visual.classList.add("has-image")}
 else visual.innerHTML=`<span class="visual-number">${p.id}</span><span class="visual-word">${p.title.toUpperCase()}</span><span class="visual-mark">SC / SELECTED WORK</span>`;
 a.innerHTML=`<div class="project-info"><span class="project-category"></span><span>${p.year}</span></div><h3 class="project-title"></h3><p class="project-summary"></p><span class="card-arrow">DISCOVER ↗</span>`;
 a.prepend(visual);renderCardText(a);return a;
}
const grid=document.getElementById("projectGrid");
if(grid&&window.PROJECTS){window.PROJECTS.forEach(p=>grid.appendChild(makeCard(p)));const c=document.getElementById("archiveCount");if(c)c.textContent=String(window.PROJECTS.length).padStart(2,"0");}
document.querySelectorAll(".lang-toggle").forEach(b=>b.addEventListener("click",()=>{currentLang=currentLang==="en"?"zh":"en";localStorage.setItem("sc-lang",currentLang);applyLanguage();if(window.renderDetailLanguage)window.renderDetailLanguage()}));
applyLanguage();