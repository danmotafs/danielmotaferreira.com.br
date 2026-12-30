(function(){
  const supported=["en","pt"];
  const params=new URLSearchParams(location.search);
  const lang=supported.includes(params.get("lang"))?params.get("lang"):"en";
  document.documentElement.lang=lang==="pt"?"pt-BR":"en";
  document.querySelectorAll("[data-lang]").forEach(el=>{el.hidden=el.dataset.lang!==lang;});
  document.querySelectorAll("[data-route]").forEach(a=>{
    const url=new URL(a.getAttribute("href"),location.href);
    if(lang==="pt")url.searchParams.set("lang","pt");
    else url.searchParams.delete("lang");
    a.href=url.href;
  });
  document.querySelectorAll("[data-language]").forEach(a=>{
    const next=a.dataset.language;
    const url=new URL(location.href);
    if(next==="pt")url.searchParams.set("lang","pt");else url.searchParams.delete("lang");
    a.href=url.href;
    if(next===lang)a.setAttribute("aria-current","true");else a.removeAttribute("aria-current");
  });
  const titles=document.querySelectorAll("[data-title]");
  titles.forEach(el=>{if(el.dataset.lang===lang)document.title=el.dataset.title;});
})();