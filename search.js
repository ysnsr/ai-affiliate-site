
(function(){
  const idx = window.__POST_INDEX__ || [];
  function render(results){
    const wrap = document.getElementById("search-results");
    if(!wrap) return;
    wrap.innerHTML = "";
    results.slice(0, 20).forEach(r=>{
      const li = document.createElement("li");
      li.className = "p-4 border rounded-xl hover:shadow";
      li.innerHTML = `<a href="${r.url}" class="font-semibold">${r.title}</a><p class="text-sm mt-1">${r.snippet}</p>`;
      wrap.appendChild(li);
    });
  }
  function search(q){
    q = (q||"").toLowerCase();
    if(!q){ render(idx); return; }
    const results = idx.filter(p => (p.title+p.snippet+p.tags.join(" ")).toLowerCase().includes(q));
    render(results);
  }
  document.addEventListener("DOMContentLoaded", ()=>{
    const input = document.getElementById("site-search");
    if(!input) return;
    input.addEventListener("input", (e)=> search(e.target.value));
    search("");
  });
})();
