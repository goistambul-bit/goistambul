const TARGET="https://goistambul.pages.dev";
const CRUISE_BTN="<a href=\"/rezervasyon\" id=\"giCruiseBtn\" class=\"gi-cruise\" title=\"Book your Bosphorus cruise\"><span class=\"gi-cruise-ico\">&#128674;</span><span class=\"gi-cruise-txt\">CRUISES</span></a>";
const BREAD='<script type="application/ld+json">{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://goistambul.com/"},{"@type":"ListItem","position":2,"name":"Bosphorus Dinner Cruise","item":"https://goistambul.com/"},{"@type":"ListItem","position":3,"name":"Book online","item":"https://goistambul.com/rezervasyon"}]}<\/script>';
const ORG='<script type="application/ld+json">{"@context":"https://schema.org","@type":"TravelAgency","name":"Go Istambul","alternateName":"Magic Shuttle Tour Turizm","url":"https://goistambul.com","logo":"https://goistambul.com/assets/img/logo.png","telephone":"+905065878380","email":"goistambul@goistambul.com","priceRange":"EUR 20-790","address":{"@type":"PostalAddress","streetAddress":"Kucukayasofya Mah. Kucukayasofya Cad. No:57/2","addressLocality":"Fatih","addressRegion":"Istanbul","addressCountry":"TR"},"sameAs":["https://www.instagram.com/goistambul/","https://www.tiktok.com/@goistambul","https://www.facebook.com/profile.php?id=61596477489277","https://www.tripadvisor.com/Attraction_Review-g293974-d34844975-Reviews-Go_Istambul-Istanbul.html","https://maps.app.goo.gl/yNkihnYx6hUd2PhWA","https://youtube.com/shorts/P-xIP3yehN0"]}<\/script>';
const VIDEO='<section style="background:#0b1a33;padding:40px 20px;text-align:center;font-family:Inter,system-ui,sans-serif;border-bottom:1px solid #1e2a47"><h2 style="color:#E8C766;font-size:23px;margin:0 0 6px;letter-spacing:.5px">See the cruise before you book</h2><p style="color:#a9b2c7;font-size:14px;margin:0 0 20px">A real night on the Bosphorus with Go Istambul</p><div style="position:relative;width:100%;max-width:330px;margin:0 auto;aspect-ratio:9/16;border-radius:14px;overflow:hidden;border:2px solid #C9A227;box-shadow:0 12px 44px rgba(0,0,0,.55)"><iframe src="https://www.youtube.com/embed/P-xIP3yehN0?rel=0" title="Bosphorus Dinner Cruise Istanbul - Go Istambul" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0"></iframe></div><p style="margin:20px 0 0"><a href="/rezervasyon" class="gi-fancy"><span class="ico gi-h1">&#128674;</span><span>Book your cruise</span></a></p></section>';
const STYLE='<style>body{padding-bottom:0!important}#sb,.cdown,.cdown--sm{display:none!important;visibility:hidden!important;height:0!important;max-height:0!important;overflow:hidden!important;opacity:0!important;pointer-events:none!important}@keyframes giShine{0%{background-position:0% 50%}100%{background-position:200% 50%}}@keyframes giPulse{0%,100%{box-shadow:0 6px 22px rgba(201,162,39,.45)}50%{box-shadow:0 6px 34px rgba(201,162,39,.9)}}@keyframes giBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-3px) rotate(6deg)}}.gi-emo{display:inline-block;font-size:17px;line-height:1;margin-right:6px;animation:giBob 2.2s ease-in-out infinite;vertical-align:-2px}.gi-h1{filter:hue-rotate(0deg) saturate(1.15)}.gi-h2{filter:hue-rotate(45deg) saturate(1.3)}.gi-h3{filter:hue-rotate(120deg) saturate(1.25)}.gi-h4{filter:hue-rotate(200deg) saturate(1.3)}.gi-h5{filter:hue-rotate(280deg) saturate(1.25)}.gi-h6{filter:hue-rotate(330deg) saturate(1.3)}.gi-fancy{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:linear-gradient(135deg,#C9A227 0%,#F0D97A 50%,#C9A227 100%);background-size:200% 200%;color:#060c1f!important;text-decoration:none!important;font-family:Inter,system-ui,sans-serif;font-weight:800;font-size:14px;letter-spacing:.3px;padding:13px 26px;border-radius:12px;border:2px solid #8E6B12;box-shadow:0 6px 22px rgba(201,162,39,.45);animation:giShine 3s linear infinite,giPulse 2.4s ease-in-out infinite;transition:transform .2s ease,filter .2s ease;white-space:nowrap}.gi-fancy .ico{display:inline-block;font-size:18px;line-height:1;animation:giBob 2.2s ease-in-out infinite}.gi-fancy:hover{transform:translateY(-3px) scale(1.06);filter:brightness(1.1);box-shadow:0 10px 36px rgba(201,162,39,.95)}.gi-fancy:active{transform:translateY(0) scale(.96)}.gi-fancy.gi-later{background:linear-gradient(135deg,#0d1730 0%,#1a2a4a 50%,#0d1730 100%);background-size:200% 200%;color:#E8C766!important;border-color:#C9A227}.gi-fancy.gi-later:hover{filter:brightness(1.25)}.gi-cruise{position:fixed;left:14px;bottom:24px;z-index:99996;width:88px;height:88px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:linear-gradient(135deg,#C9A227 0%,#F0D97A 50%,#C9A227 100%);background-size:200% 200%;color:#060c1f!important;text-decoration:none!important;font-family:Inter,system-ui,sans-serif;font-weight:900;font-size:10px;letter-spacing:1.2px;border:3px solid #8E6B12;box-shadow:0 8px 32px rgba(201,162,39,.6);animation:giShine 3s linear infinite,giPulse 2.4s ease-in-out infinite;transition:transform .2s ease}.gi-cruise-ico{font-size:27px;line-height:1;display:block;animation:giBob 2.2s ease-in-out infinite;filter:hue-rotate(0deg) saturate(1.15)}.gi-cruise-txt{display:block;line-height:1}.gi-cruise:hover{transform:scale(1.12);box-shadow:0 10px 44px rgba(201,162,39,1)}.gi-cruise:active{transform:scale(.95)}@media(max-width:480px){.gi-cruise{width:78px;height:78px;font-size:9px;left:10px;bottom:18px}.gi-cruise-ico{font-size:24px}.gi-fancy{font-size:13px;padding:12px 20px}.gi-fancy .ico{font-size:16px}.gi-emo{font-size:15px}}.gi-pair{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0 16px}a.btn,a.btn--wa,a.btn--block,.btn{background:linear-gradient(135deg,#C9A227 0%,#F0D97A 50%,#C9A227 100%)!important;background-size:200% 200%!important;color:#060c1f!important;font-weight:800!important;border:2px solid #8E6B12!important;border-radius:12px!important;box-shadow:0 6px 22px rgba(201,162,39,.45)!important;animation:giShine 3s linear infinite,giPulse 2.4s ease-in-out infinite!important;transition:transform .2s ease,filter .2s ease!important}a.btn:hover,a.btn--wa:hover,a.btn--block:hover,.btn:hover{transform:translateY(-3px) scale(1.06)!important;filter:brightness(1.1)!important;box-shadow:0 10px 36px rgba(201,162,39,.95)!important}a.btn:active,a.btn--wa:active,a.btn--block:active,.btn:active{transform:scale(.96)!important}@media (prefers-reduced-motion: reduce){.gi-fancy,.gi-fancy .ico,.gi-cruise,.gi-cruise-ico,a.btn,a.btn--wa,a.btn--block,.btn,.gi-emo{animation:none!important;transition:none!important}}</style>';
const CTA='<p style="margin:14px 0 0;font-size:15px"><a href="/rezervasyon" class="gi-fancy"><span class="ico gi-h2">&#127915;</span><span>Check availability</span></a></p>';
const BLOGLINK='<a href="/blog" style="color:inherit;text-decoration:none;padding:0 10px;font-weight:600">&#128221; Blog</a>';
const PKGIDS=["dc-std","dc-std-alc","dc-vip","dc-vip-alc"];
const FOOTLINKS='<p style="margin-top:12px"><a href="/blog" style="color:#E8C766;text-decoration:none;font-weight:600">&#128221; Blog</a> &nbsp;&middot;&nbsp; <a href="/fiyat-listesi" style="color:#E8C766;text-decoration:none;font-weight:600">&#128196; Price list (PDF)</a></p>';
function pair(id){return '<div class="gi-pair"><a class="gi-fancy" href="/rezervasyon?tour='+id+'&pay=now"><span class="ico gi-h3">&#128179;</span><span>Pay now</span></a><a class="gi-fancy gi-later" href="/rezervasyon?tour='+id+'&pay=later"><span class="ico gi-h4">&#128336;</span><span>Pay later</span></a></div>';}
function emojiText(html){
html=html.replace(/>([\s]*)Other Tours([\s]*)</g,'><span class="gi-emo gi-h5">&#128332;</span>$1Other Tours$2<');
html=html.replace(/>([\s]*)Book now([\s]*)</g,'><span class="gi-emo gi-h2">&#127915;</span>$1Book now$2<');
html=html.replace(/>([\s]*)Book([\s]*)</g,'><span class="gi-emo gi-h1">&#128674;</span>$1Book$2<');
html=html.replace(/>([\s]*)Reserve([\s]*)</g,'><span class="gi-emo gi-h6">&#127915;</span>$1Reserve$2<');
return html;
}
function dedupeLogos(html){var seen={};return html.replace(/<img\b[^>]*logo[^>]*>/gi,function(m){var src=(m.match(/src=["']([^"']+)["']/i)||[])[1]||"";var w=(m.match(/width=["']?([0-9]+)/i)||[])[1]||"";var h=(m.match(/height=["']?([0-9]+)/i)||[])[1]||"";var key=src+"|"+w+"|"+h;if(seen[key])return "";seen[key]=1;return m;});}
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
html=html.replace(/<a([^>]*class="[^"]*btn--wa[^"]*btn--block[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){var id=PKGIDS[idx]||"dc-std";idx++;return pair(id);});
html=html.replace(/<a([^>]*class="[^"]*btn--block[^"]*btn--wa[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){var id=PKGIDS[idx]||"dc-std";idx++;return pair(id);});
html=html.replace(/<a([^>]*class="[^"]*btn--wa[^"]*"[^>]*)>[\s\S]*?<\/a>/g,function(m,attrs){var a=attrs.replace(/\s*wa-pk/g,"").replace(/\s*data-pk="[^"]*"/g,"").replace(/\s*target="_blank"/g,"").replace(/\s*rel="noopener"/g,"").replace(/\s*style="[^"]*"/g,"");return "<a"+a+' class="gi-fancy">Book</a>';});
html=html.split("Book on WhatsApp").join("Book");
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
html=emojiText(html);
var ts=html.indexOf("<title>");var te=html.indexOf("</title>");
if(ts>=0&&te>ts)html=html.slice(0,ts)+"<title>Bosphorus Dinner Cruise Istanbul - "+price+" EUR | Go Istambul</title>"+html.slice(te+8);
var hs=html.indexOf("</head>");
if(hs>=0)html=html.slice(0,hs)+BREAD+ORG+STYLE+html.slice(hs);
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
var ei=html.lastIndexOf("</body>");
if(ei>=0)html=html.slice(0,ei)+CRUISE_BTN+html.slice(ei);
return new Response(html,{status:r.status,headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store"}});
}};