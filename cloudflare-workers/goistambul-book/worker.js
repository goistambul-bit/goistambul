const TARGET="https://goistambul.pages.dev";
const THEME_CSS='<style>html[data-gi-theme="light"] body{background:#F5EFE0!important;color:#060c1f!important}html[data-gi-theme="light"] header,html[data-gi-theme="light"] nav{background:#fff!important;border-bottom:1px solid #E6DECB!important}html[data-gi-theme="light"] footer{background:#fff!important;border-top:1px solid #E6DECB!important}html[data-gi-theme="light"] h1,html[data-gi-theme="light"] h2,html[data-gi-theme="light"] h3{color:#7A1F2B!important}html[data-gi-theme="light"] .gi-bar{background:#fff!important;border-top:2px solid #C9A227!important}html[data-gi-theme="light"] .gi-bar-top{background:#F7F2E4!important;color:#7A1F2B!important;border-bottom:1px solid #E6DECB!important}html[data-gi-theme="light"] .gi-bar-l,html[data-gi-theme="light"] .gi-bar-l b{color:#060c1f!important}html[data-gi-theme="light"] .gi-bar-l span{color:#7A6A45!important}html[data-gi-theme="light"] .gi-pay,html[data-gi-theme="light"] .gi-book{background:#C9A227!important;color:#060c1f!important}html[data-gi-theme="light"] .gi-later{color:#7A1F2B!important;border-color:#7A1F2B!important}</style>';
const THEME_JS='<div id="giThemeBtn" onclick="giThemeToggle()" role="button" tabindex="0" title="Light / Dark theme" style="position:fixed;bottom:112px;left:14px;z-index:99997;width:46px;height:46px;border-radius:50%;background:#0d1730;border:2px solid #C9A227;display:flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.45);user-select:none;-webkit-tap-highlight-color:transparent">&#127769;</div><script>function giThemeApply(){var t=document.documentElement.getAttribute("data-gi-theme")||"dark";var b=document.getElementById("giThemeBtn");if(b){b.innerHTML=(t==="light")?"&#9728;&#65039;":"&#127769;";b.style.background=(t==="light")?"#F5EFE0":"#0d1730";b.style.borderColor=(t==="light")?"#7A1F2B":"#C9A227";}}function giThemeToggle(){var cur=document.documentElement.getAttribute("data-gi-theme")||"dark";var next=(cur==="light")?"dark":"light";document.documentElement.setAttribute("data-gi-theme",next);try{localStorage.setItem("gi-theme",next);}catch(e){}giThemeApply();return false;}try{var saved=localStorage.getItem("gi-theme");if(saved){document.documentElement.setAttribute("data-gi-theme",saved);}}catch(e){}giThemeApply();</script>';
const BREAD='<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://goistambul.com/"},{"@type":"ListItem","position":2,"name":"Bosphorus Dinner Cruise","item":"https://goistambul.com/"},{"@type":"ListItem","position":3,"name":"Book online","item":"https://goistambul.com/rezervasyon"}]}<\/script>';
const ORG='<script type="application/ld+json">{"@context":"https://schema.org","@type":"TravelAgency","name":"Go Istambul","alternateName":"Magic Shuttle Tour Turizm","url":"https://goistambul.com","logo":"https://goistambul.com/assets/img/logo.png","telephone":"+905065878380","email":"goistambul@goistambul.com","priceRange":"EUR 20-790","address":{"@type":"PostalAddress","streetAddress":"Kucukayasofya Mah. Kucukayasofya Cad. No:57/2","addressLocality":"Fatih","addressRegion":"Istanbul","addressCountry":"TR"},"sameAs":["https://www.instagram.com/goistambul/","https://www.tiktok.com/@goistambul","https://www.facebook.com/profile.php?id=61596477489277","https://www.tripadvisor.com/Attraction_Review-g293974-d34844975-Reviews-Go_Istambul-Istanbul.html","https://maps.app.goo.gl/yNkihnYx6hUd2PhWA","https://youtube.com/shorts/P-xIP3yehN0"]}<\/script>';
const VIDEO='<section style="background:#0b1a33;padding:40px 20px;text-align:center;font-family:Inter,system-ui,sans-serif;border-bottom:1px solid #1e2a47"><div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;max-width:760px;margin:0 auto 22px"><span style="border:1px solid #C9A227;border-radius:999px;padding:7px 12px;color:#F5EFE0;font-size:11px">TÜRSAB A-14480</span><span style="border:1px solid #C9A227;border-radius:999px;padding:7px 12px;color:#F5EFE0;font-size:11px">Free cancellation up to 24h</span><span style="border:1px solid #C9A227;border-radius:999px;padding:7px 12px;color:#F5EFE0;font-size:11px">Free European-side pickup</span></div><h2 style="color:#E8C766;font-size:25px;margin:0 0 8px;letter-spacing:.4px">See the Bosphorus. Feel Istanbul.</h2><p style="color:#a9b2c7;font-size:14px;margin:0 0 20px">Your Istanbul night begins here. Explore the cruise and reserve online.</p><div style="position:relative;width:100%;max-width:330px;margin:0 auto;aspect-ratio:9/16;border-radius:14px;overflow:hidden;border:2px solid #C9A227;box-shadow:0 12px 44px rgba(0,0,0,.55)"><iframe src="https://www.youtube.com/embed/P-xIP3yehN0?rel=0" title="Bosphorus Dinner Cruise Istanbul - Go Istambul" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0"></iframe></div><p style="margin:20px 0 0"><a href="/rezervasyon" style="display:inline-block;background:#C9A227;color:#060c1f;padding:14px 34px;border-radius:8px;text-decoration:none;font-weight:700;font-size:15px">Book your cruise</a></p></section>';
const STYLE='<style>body{padding-bottom:96px!important}.gi-bar{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#060c1f;border-top:2px solid #C9A227;box-shadow:0 -4px 20px rgba(0,0,0,.6);font-family:Inter,system-ui,sans-serif}.gi-bar-top{background:#0b1a33;color:#E8C766;font-size:10px;text-align:center;padding:5px 8px;letter-spacing:.2px;border-bottom:1px solid #1e2a47;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gi-bar-main{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:9px 12px}.gi-bar-l{color:#F5EFE0;font-size:12px;line-height:1.25;flex:1;min-width:0}.gi-bar-l b{color:#E8C766;font-size:16px;display:block}.gi-bar-l span{color:#a9b2c7;font-size:10px}.gi-book{background:#C9A227;color:#060c1f;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap}.gi-pair{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 14px}.gi-pay{background:#C9A227;color:#060c1f!important;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap;display:inline-block}.gi-later{background:transparent;color:#C9A227!important;border:1px solid #C9A227;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap;display:inline-block}@media(min-width:900px){.gi-bar-main{justify-content:center;gap:24px}.gi-bar-l{flex:0 0 auto}}</style>';
const CLEAN='<script>(function(){try{var kill=["Hotel pickup areas we cover","Photos of the Bosphorus dinner cruise"];var hs=document.querySelectorAll("h2");for(var i=0;i<hs.length;i++){var t=hs[i].textContent.replace(/\\s+/g," ").trim();if(kill.indexOf(t)>=0){var s=hs[i].closest("section")||hs[i].parentElement;if(s&&s.parentNode)s.parentNode.removeChild(s);}}}catch(e){}})();<\/script>';
const CTA='<p style="margin:14px 0 0;font-size:15px"><a href="/rezervasyon" style="color:#C9A227;font-weight:600;text-decoration:underline">Check availability and book online</a></p>';
const BLOGLINK='<a href="/blog" style="color:inherit;text-decoration:none;padding:0 10px;font-weight:600">Blog</a>';
const PKGIDS=["dc-std","dc-std-alc","dc-vip","dc-vip-alc"];
const FOOTLINKS='<p style="margin-top:12px"><a href="/blog" style="color:#E8C766;text-decoration:none;font-weight:600">Blog</a> &nbsp;&middot;&nbsp; <a href="/fiyat-listesi" style="color:#E8C766;text-decoration:none;font-weight:600">Price list (PDF)</a></p>';
function bar(price){return '<div class="gi-bar"><div class="gi-bar-top">BOSPHORUS NIGHT DINNER CRUISE &middot; TURSAB A-14480 &middot; Free cancellation</div><div class="gi-bar-main"><div class="gi-bar-l"><b>From EUR '+price+'</b><span>per person &middot; hotel pickup included</span></div><div class="gi-pair" style="margin:0"><a class="gi-pay" href="/rezervasyon?tour=dc-std&amp;pay=now">PAY NOW</a><a class="gi-later" href="/rezervasyon?tour=dc-std&amp;pay=later">PAY LATER</a></div></div></div>';}
function pair(id){return '<div class="gi-pair"><a class="gi-pay" href="/rezervasyon?tour='+id+'&pay=now">Pay now</a><a class="gi-later" href="/rezervasyon?tour='+id+'&pay=later">Pay later</a></div>';}
function dedupeLogos(html){
var seen={};
return html.replace(/<img\b[^>]*logo[^>]*>/gi,function(m){
var src=(m.match(/src=["']([^"']+)["']/i)||[])[1]||"";
var w=(m.match(/width=["']?([0-9]+)/i)||[])[1]||"";
var h=(m.match(/height=["']?([0-9]+)/i)||[])[1]||"";
var key=src+"|"+w+"|"+h;
if(seen[key])return "";
seen[key]=1;
return m;
});
}
function fixImgs(html){
return html.replace(/<img\b([^>]*?)(\/?)>/gi,function(m,attrs,slash){
var a=attrs;
if(!/\balt\s*=/.test(a)){
var s=a.match(/src\s*=\s*["']([^"']+)["']/i);
var alt="Bosphorus dinner cruise Istanbul";
if(s){var f=s[1].split("/").pop().split("?")[0].replace(/\.[a-z0-9]+$/i,"").replace(/[-_]+/g," ").trim();
if(f&&f.length>2)alt=f.charAt(0).toUpperCase()+f.slice(1)+" - Go Istambul";}
a+=' alt="'+alt.replace(/"/g,"")+'"';
}
if(!/\bdecoding\s*=/.test(a))a+=' decoding="async"';
return "<img"+a+slash+">";
});
}
const HOME_ONLY="<style>.gi-home-pay{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0}.gi-home-pay a{flex:1;text-align:center;min-width:125px}@media(max-width:700px){.gi-bar-main{gap:6px}.gi-bar .gi-pair{flex:1}.gi-bar .gi-pay,.gi-bar .gi-later{padding:11px 10px;font-size:12px;text-align:center;flex:1}}</style><script>(function(){if(location.pathname!==\"/\")return;function run(){var root=document.querySelector(\"main\")||document.body;var keep=/bosphorus|night|dinner|cruise|gece|boğaz/i;root.querySelectorAll(\".tour-card,.package-card,.activity-card,.excursion-card,article\").forEach(function(card){var txt=(card.innerText||\"\").slice(0,1200);var hasLink=Array.from(card.querySelectorAll(\"a\")).some(function(a){return /\\/(tours?|activities|excursions)\\//i.test(a.getAttribute(\"href\")||\"\")});if(hasLink&&!keep.test(txt))card.remove();});Array.from(root.querySelectorAll(\"h1,h2,h3\")).forEach(function(h){if(/other tours|our tours|all tours|popular tours|diğer turlar|tüm turlar|diğer geziler/i.test(h.textContent||\"\")){var sec=h.closest(\"section\")||h.parentElement;if(sec&&sec!==root)sec.remove();}});root.querySelectorAll(\"a\").forEach(function(a){var href=a.getAttribute(\"href\")||\"\";var txt=(a.textContent||\"\").trim();if(!/rezervasyon/i.test(href)||!/book|reserve|availability|rezervasyon/i.test(txt)||a.closest(\"header,nav,footer,.gi-bar,.gi-home-pay\"))return;if(a.nextElementSibling&&a.nextElementSibling.classList.contains(\"gi-home-pay\"))return;var id=\"dc-std\";try{id=new URL(href,location.origin).searchParams.get(\"tour\")||id}catch(e){}var box=document.createElement(\"div\");box.className=\"gi-home-pay\";box.innerHTML=\"<a class=\\\"gi-pay\\\" href=\\\"/rezervasyon?tour=\"+encodeURIComponent(id)+\"&pay=now\\\">PAY NOW</a><a class=\\\"gi-later\\\" href=\\\"/rezervasyon?tour=\"+encodeURIComponent(id)+\"&pay=later\\\">PAY LATER</a>\";a.insertAdjacentElement(\"afterend\",box);});}if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",run);else run();})();<\\/script>";
const CRUISE_WIDGET="<style>\n#giCruiseFab{position:fixed;left:14px;bottom:112px;z-index:2147483000;display:flex;align-items:center;gap:9px;padding:9px 14px 9px 9px;border:1px solid #f5d66e;border-radius:999px;background:linear-gradient(135deg,#17264b,#071126);color:#ffe39a;font:800 12px/1 Inter,system-ui,sans-serif;letter-spacing:1px;box-shadow:0 0 12px #e4b83d99,0 0 26px #d9a62d66,0 8px 24px #0009;cursor:pointer;animation:giGlow 2.4s ease-in-out infinite}\n#giCruiseFab .gi-ship{width:35px;height:35px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(145deg,#f9df86,#b9851c);color:#09142b;font-size:21px;box-shadow:0 0 13px #f5d66eaa;animation:giFloat 2.2s ease-in-out infinite}\n#giCruiseFab:after{content:'';position:absolute;inset:-5px;border:1px solid #e9c45d99;border-radius:999px;animation:giRing 2.2s ease-out infinite;pointer-events:none}\n#giCruiseMenu{position:fixed;left:14px;bottom:168px;z-index:2147483001;width:min(260px,calc(100vw - 34px));padding:10px;border:1px solid #c9a227;border-radius:18px;background:linear-gradient(155deg,#142344,#060d20);box-shadow:0 12px 38px #000b,0 0 22px #d5a52c44;display:none}\n#giCruiseMenu.gi-open{display:block;animation:giIn .22s ease-out}\n#giCruiseMenu .gi-menu-title{padding:8px 10px 11px;color:#f2d47e;font:800 11px/1.3 Inter,system-ui,sans-serif;letter-spacing:1.3px}\n#giCruiseMenu a{display:flex;align-items:center;gap:10px;margin:4px 0;padding:13px 12px;border-radius:11px;background:#ffffff0c;border:1px solid #ffffff18;color:#fff;text-decoration:none;font:650 14px/1.25 Inter,system-ui,sans-serif}\n#giCruiseMenu a.gi-primary{background:linear-gradient(110deg,#f1cf67,#c69624);color:#091226;border:0;justify-content:center;font-weight:850}\n#giCruiseMenu .gi-menu-icon{font-size:19px;width:25px;text-align:center}\n@keyframes giGlow{0%,100%{box-shadow:0 0 9px #e4b83d88,0 0 20px #d9a62d55,0 8px 24px #0009}50%{box-shadow:0 0 16px #ffe18a,0 0 32px #d9a62d99,0 8px 24px #0009}}\n@keyframes giFloat{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-4px) rotate(3deg)}}\n@keyframes giRing{0%{transform:scale(.96);opacity:.8}100%{transform:scale(1.22);opacity:0}}\n@keyframes giIn{from{opacity:0;transform:translateY(-7px)}to{opacity:1;transform:translateY(0)}}\n@media(prefers-reduced-motion:reduce){#giCruiseFab,#giCruiseFab:after,#giCruiseFab .gi-ship,#giCruiseMenu.gi-open{animation:none}}\n</style>\n<button id=\"giCruiseFab\" type=\"button\" aria-expanded=\"false\" aria-controls=\"giCruiseMenu\"><span class=\"gi-ship\" aria-hidden=\"true\">🚢</span><span>CRUISES</span><span aria-hidden=\"true\">⌄</span></button>\n<div id=\"giCruiseMenu\" role=\"menu\" aria-label=\"Cruise options\"><div class=\"gi-menu-title\">DISCOVER ISTANBUL BY SEA</div><a role=\"menuitem\" href=\"/#tours\"><span class=\"gi-menu-icon\">🌉</span><span>Bosphorus Dinner Cruise</span></a><a role=\"menuitem\" href=\"/#other-tours\"><span class=\"gi-menu-icon\">🛥️</span><span>Other Tours</span></a><a class=\"gi-primary\" role=\"menuitem\" href=\"/rezervasyon\">BOOK YOUR CRUISE →</a></div>\n<script>(function(){var b=document.getElementById('giCruiseFab'),m=document.getElementById('giCruiseMenu');if(!b||!m)return;function close(){m.classList.remove('gi-open');b.setAttribute('aria-expanded','false')}b.addEventListener('click',function(){var o=!m.classList.contains('gi-open');m.classList.toggle('gi-open',o);b.setAttribute('aria-expanded',String(o))});document.addEventListener('click',function(e){if(!b.contains(e.target)&&!m.contains(e.target))close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})})();</script>";
const CRUISE_WIDGET_FINAL=CRUISE_WIDGET.replace("</style>","body{padding-bottom:0!important}</style>");
async function getPrice(env){
try{var raw=await env.RESERVATIONS.get("tours:all","json");
if(raw&&raw.length){for(var i=0;i<raw.length;i++){if(raw[i].id==="dc-std"&&raw[i].p>0)return raw[i].p;}}}
catch(e){}
return 24;
}
export default {async fetch(request,env){
var u=new URL(request.url);
var up=TARGET+u.pathname+u.search;
var r=await fetch(up,{headers:{"user-agent":request.headers.get("user-agent")||"cf-worker"},cf:{cacheTtl:300}});
var ct=r.headers.get("content-type")||"";
if(ct.indexOf("text/html")<0)return r;
var html=await r.text();
var price=await getPrice(env);
html=html.replace(/https:\/\/wa\.me\/905065878380[^"']*/g,"/rezervasyon");
html=html.replace(/<svg[^>]*>\s*<use[^>]*#i-wa[^>]*>[\s\S]*?<\/svg>/gi,"");
var idx=0;
html=html.replace(/<a([^>]*class="[^"]*btn--wa[^"]*btn--block[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){
var id=PKGIDS[idx]||"dc-std";idx++;
return pair(id);
});
html=html.replace(/<a([^>]*class="[^"]*btn--block[^"]*btn--wa[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){
var id=PKGIDS[idx]||"dc-std";idx++;
return pair(id);
});
html=html.replace(/<a([^>]*class="[^"]*btn--wa[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){
var a=attrs.replace(/\s*wa-pk/g,"").replace(/\s*data-pk="[^"]*"/g,"").replace(/\s*target="_blank"/g,"").replace(/\s*rel="noopener"/g,"").replace(/\s*style="[^"]*"/g,"");
return "<a"+a+' style="background:#C9A227;color:#060c1f;border-color:#C9A227">BOOK NOW</a>';
});
html=html.split("Book on WhatsApp").join("BOOK NOW");
html=html.split("Your night on the Bosphorus is one message away").join("Book your Bosphorus dinner cruise");
if(price!==24){
html=html.split("\u20ac24").join("\u20ac"+price);
html=html.split("EUR 24").join("EUR "+price);
html=html.split("24 EUR").join(price+" EUR");
var pct=Math.round((56-price)/56*100);
if(pct>0&&pct<100){html=html.replace(/\d+% OFF/g,pct+"% OFF");}
}
html=fixImgs(html);
html=dedupeLogos(html);
var ts=html.indexOf("<title>");var te=html.indexOf("</title>");
if(ts>=0&&te>ts)html=html.slice(0,ts)+"<title>Bosphorus Dinner Cruise Istanbul - "+price+" EUR | Go Istambul</title>"+html.slice(te+8);
var hs=html.indexOf("</head>");
if(hs>=0)html=html.slice(0,hs)+BREAD+ORG+STYLE+THEME_CSS+html.slice(hs);
var marker="Bosphorus dinner cruise packages &amp; prices</h2>";
var mi=html.indexOf(marker);
if(mi>=0){var after=mi+marker.length;html=html.slice(0,after)+CTA+html.slice(after);}
var faq=html.indexOf(">FAQ</a>");
if(faq>=0){var fe=faq+8;html=html.slice(0,fe)+BLOGLINK+html.slice(fe);}
var bi=html.indexOf("<body");
var heroEnd=bi>=0?html.indexOf("</section>",bi):-1;
if(heroEnd>0){html=html.slice(0,heroEnd+10)+VIDEO+html.slice(heroEnd+10);}
else{var fi0=html.lastIndexOf("</footer>");if(fi0>=0)html=html.slice(0,fi0)+VIDEO+html.slice(fi0);}
var fi=html.lastIndexOf("</footer>");
if(fi>=0)html=html.slice(0,fi)+FOOTLINKS+html.slice(fi);
if(u.pathname==="/rezervasyon"){var logoScript='<script>(function(){var overlay=null;function locate(){var heading=Array.prototype.slice.call(document.querySelectorAll("h1,h2,h3")).find(function(x){return /book your tour|turunuzu rezerve edin|rezervasyon/i.test(x.textContent||"");});var candidates=Array.prototype.slice.call(document.querySelectorAll("img,svg"));var best=null,score=1e9;candidates.forEach(function(el){var r=el.getBoundingClientRect();if(r.width<65||r.height<65||r.width>400||r.height>400||r.top<0||r.top>600)return;var center=Math.abs((r.left+r.width/2)-window.innerWidth/2);if(center>150)return;var below=heading?Math.max(0,heading.getBoundingClientRect().top-r.bottom):0;var s=center+below*.1;if(s<score){score=s;best=el;}});if(!best)return;var r=best.getBoundingClientRect();if(!overlay){overlay=document.createElement("a");overlay.href="/";overlay.setAttribute("aria-label","Go Istambul ana sayfa");overlay.title="Go Istambul ana sayfa";overlay.style.cssText="position:fixed;z-index:2147483647;display:block;background:transparent;cursor:pointer;-webkit-tap-highlight-color:transparent;";overlay.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();window.location.href="https://goistambul.com/";},true);document.body.appendChild(overlay);}overlay.style.left=r.left+"px";overlay.style.top=r.top+"px";overlay.style.width=r.width+"px";overlay.style.height=r.height+"px";}function run(){locate();window.addEventListener("resize",locate);window.addEventListener("scroll",locate,{passive:true});var n=0,t=setInterval(function(){locate();if(++n>=20)clearInterval(t);},300);}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();})();<\/script>';var lp=html.lastIndexOf("</body>");if(lp>=0)html=html.slice(0,lp)+logoScript+html.slice(lp);}var ei=html.lastIndexOf("</body>");
if(ei>=0)html=html.slice(0,ei)+CRUISE_WIDGET_FINAL+CLEAN+(u.pathname==="/" ? HOME_ONLY : "")+html.slice(ei);
return new Response(html,{status:r.status,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=60"}});
}};