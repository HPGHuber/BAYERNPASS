(() => {
  const steps=[...document.querySelectorAll(".wizard-step")];
  const bars=[...document.querySelectorAll(".wizard-progress span")];
  let current=1;
  function showStep(n){current=n;steps.forEach(s=>{const active=Number(s.dataset.step)===n;s.hidden=!active;s.classList.toggle("active",active)});bars.forEach((b,i)=>b.classList.toggle("progress-active",i<n));document.querySelector(".step-badge").textContent=String(n).padStart(2,"0")+" / 03";}
  document.querySelectorAll(".next").forEach(b=>b.addEventListener("click",()=>showStep(Math.min(3,current+1))));
  document.querySelectorAll(".back").forEach(b=>b.addEventListener("click",()=>showStep(Math.max(1,current-1))));
  const result=document.getElementById("result");
  document.getElementById("show-result").addEventListener("click",()=>{
    const request=document.querySelector('input[name="request"]:checked')?.value||"Antrag";
    const classes=[...document.querySelectorAll('input[name="classes"]:checked')].map(x=>x.value);
    const postal=document.getElementById("postal").value.trim();
    const town=document.getElementById("town").value.trim();
    document.getElementById("result-title").textContent="Dein Wegweiser ist bereit.";
    document.getElementById("result-summary").textContent="Anliegen: "+request+". "+(classes.length?"Gewählte Klasse(n): "+classes.join(", ")+". ":"")+"Wohnortangabe: "+([postal,town].filter(Boolean).join(" ")||"noch nicht angegeben")+". Öffne das offizielle BayernPortal, um das passende Verfahren und die zuständige Behörde zu prüfen.";
    steps.forEach(s=>s.hidden=true);result.hidden=false;bars.forEach(b=>b.classList.add("progress-active"));document.querySelector(".step-badge").textContent="FERTIG";
    result.scrollIntoView({behavior:"smooth",block:"center"});
  });
  document.getElementById("restart").addEventListener("click",()=>{document.querySelectorAll('input[name="classes"]').forEach(x=>x.checked=false);document.getElementById("postal").value="";document.getElementById("town").value="";document.querySelector('input[name="request"][value="Ersterteilung"]').checked=true;result.hidden=true;showStep(1);});
})();