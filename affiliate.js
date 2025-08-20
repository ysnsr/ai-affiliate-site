
(function(){
  function augmentLink(a){
    const href = a.getAttribute("href")||"";
    if(href.includes("amazon.")){
      const url = new URL(href);
      url.searchParams.set("tag", window.AISiteConfig.affiliate.amazonTag || "jouw-tag-21");
      a.href = url.toString();
    }
    if(href.includes("bol.com")){
      const url = new URL(href);
      const sub = window.AISiteConfig.affiliate.bolcomSubId || "jouw-subid";
      if (sub) url.searchParams.set("referrer", sub);
      a.href = url.toString();
    }
    if(href.includes("coolblue.")){
      const url = new URL(href);
      const qp = (window.AISiteConfig.affiliate.coolblueParam||"").split("&").filter(Boolean);
      qp.forEach(p=>{
        const [k,v] = p.split("=");
        if(k && v) url.searchParams.set(k,v);
      });
      a.href = url.toString();
    }
  }
  function run(){
    document.querySelectorAll("a[data-aff]").forEach(augmentLink);
  }
  document.addEventListener("DOMContentLoaded", run);
})();
