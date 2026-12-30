document.getElementById("heroCount").textContent=`${games.length}+ GAMES`;

let activeCat="All";
let visibleLimit=15;
const cards=document.getElementById("cards");
const modalCards=document.getElementById("modalCards");
const modal=document.getElementById("browseModal");
const modalSearch=document.getElementById("modalSearch");
const mainSearch=document.getElementById("search");
const loadMoreBtn=document.getElementById("loadMore");
const pagerInfo=document.getElementById("pagerInfo");

function steamImg(appId){return `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`;}
function wa(name){return "https://wa.me/212713801115?text="+encodeURIComponent("Salam, bghit nswel 3la "+name+" واش متوفرة؟");}
function ig(){return "https://instagram.com/zak__ria__003";}

function cardTemplate(g){
  const sale=(g.orig*0.10).toFixed(2);
  return `
    <article class="game">
      <div class="cover">
        <img src="${steamImg(g.appId)}" alt="${g.name} cover" loading="lazy" decoding="async" onerror="this.src='https://cdn.cloudflare.steamstatic.com/steam/apps/${g.appId}/header.jpg'">
        <span class="badge">-90%</span>
      </div>
      <div class="title-game" title="${g.name}">${g.name}</div>
      <div class="prices"><span class="old">$${g.orig.toFixed(2)}</span><span class="new">$${sale}</span></div>
      <div class="actions">
        <a class="buy wa" href="${wa(g.name)}" target="_blank" rel="noopener">🟢 Buy on WhatsApp</a>
        <a class="buy ig" href="${ig()}" target="_blank" rel="noopener">📸 Buy on Instagram</a>
      </div>
    </article>`;
}

function getFiltered(){
  const q=mainSearch.value.trim().toLowerCase();
  return games.filter(g=>(activeCat==="All"||g.cat===activeCat)&&g.name.toLowerCase().includes(q));
}

function render(){
  const list=getFiltered();
  const slice=list.slice(0,visibleLimit);
  cards.innerHTML=slice.length?slice.map(cardTemplate).join(""):`<p style="grid-column:1/-1;text-align:center;color:#a9b2b5;">No games found.</p>`;
  pagerInfo.textContent=`Showing ${slice.length} of ${list.length} games`;
  loadMoreBtn.style.display=slice.length<list.length?"inline-block":"none";
}

function renderModal(){
  const q=modalSearch.value.trim().toLowerCase();
  const list=games.filter(g=>g.name.toLowerCase().includes(q));
  modalCards.innerHTML=list.length?list.map(cardTemplate).join(""):`<p style="grid-column:1/-1;text-align:center;color:#a9b2b5;">No games found.</p>`;
}

loadMoreBtn.addEventListener("click",()=>{visibleLimit+=15;render();});
document.querySelectorAll(".cat").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".cat").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    activeCat=btn.dataset.cat;
    visibleLimit=15;
    render();
  });
});

function openBrowse(){
  modalSearch.value=mainSearch.value;
  renderModal();
  modal.classList.add("open");
  modalSearch.focus();
}
document.getElementById("openBrowse").addEventListener("click",openBrowse);
document.getElementById("seeAll").addEventListener("click",openBrowse);
document.getElementById("closeBrowse").addEventListener("click",()=>modal.classList.remove("open"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open");});
modalSearch.addEventListener("input",renderModal);
mainSearch.addEventListener("input",()=>{visibleLimit=15;render();});
render();