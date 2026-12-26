/* formula cards: click to open an enlarged copy */
(function(){
  const dlg=document.createElement("dialog"); dlg.className="fzoom"; document.body.appendChild(dlg);
  document.querySelectorAll(".fcard").forEach(c=>{
    if(!c.querySelector(".zoom")){const z=document.createElement("span");z.className="zoom";z.textContent="⤢ הגדלה";c.appendChild(z);}
    c.tabIndex=0; c.setAttribute("role","button"); c.setAttribute("aria-label","הגדלת הנוסחה: "+(c.querySelector(".fname")||{}).textContent);
    const open=()=>{const part=c.closest("[data-part]"); dlg.innerHTML=""; if(part) dlg.dataset.part=part.dataset.part;
      const b=document.createElement("button");b.className="close";b.textContent="סגירה ✕";b.onclick=()=>dlg.close();
      const k=c.cloneNode(true); k.querySelector(".zoom")?.remove(); k.removeAttribute("tabindex"); k.removeAttribute("role");
      dlg.append(b,k); dlg.showModal();};
    c.addEventListener("click",open); c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
  dlg.addEventListener("click",e=>{if(e.target===dlg) dlg.close();});
})();

(function(){
  const r=document.documentElement, b=document.getElementById("themeBtn");
  try{ const t=localStorage.getItem("chem_theme"); if(t) r.dataset.theme=t; }catch(e){}
  b.onclick=()=>{ const dark = r.dataset.theme ? r.dataset.theme==="dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    r.dataset.theme = dark ? "light" : "dark"; try{ localStorage.setItem("chem_theme", r.dataset.theme); }catch(e){} };
})();

/* arrows at the ends of the top bar when it is wider than the screen */
(function(){
  const bar=document.querySelector(".topbar"), box=bar&&bar.querySelector(".in");
  if(!box) return;
  const mk=(side,label,path)=>{ const b=document.createElement("button"); b.type="button"; b.className="navarr"; b.hidden=true; b.setAttribute("aria-label",label); b.title=label;
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>';
    b.onclick=()=>box.scrollBy({left:side*box.clientWidth*.7,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"}); return b; };
  const R=mk(1,"הפריטים הקודמים בתפריט","M9 5l7 7-7 7"), L=mk(-1,"עוד פריטים בתפריט","M15 5l-7 7 7 7");
  box.before(R); box.after(L);
  const ends=()=>{ const x=Math.abs(box.scrollLeft), max=box.scrollWidth-box.clientWidth; R.disabled=x<3; L.disabled=x>max-3; };
  const fit=()=>{ const x=box.scrollLeft; R.hidden=L.hidden=true; const over=box.scrollWidth>box.clientWidth+2; R.hidden=L.hidden=!over; bar.classList.toggle("arrows",over); box.scrollLeft=x; ends(); };
  box.addEventListener("scroll",ends,{passive:true}); addEventListener("resize",fit); addEventListener("load",fit); document.fonts?.ready.then(fit); fit();
})();
