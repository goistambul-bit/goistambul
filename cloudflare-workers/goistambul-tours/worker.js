const TARGET="https://goistambul.pages.dev";
const META={
"/city-tours":["Istanbul City Tours & Guided Day Trips | Go Istambul","Guided Istanbul city tours: Sultanahmet, Topkapi Palace, Grand Bazaar, Balat and two-continent tours. Hotel pickup included, free cancellation."],
"/bosphorus-tours":["Bosphorus Tours in Istanbul | Go Istambul","Bosphorus boat tours in Istanbul - dinner cruises, sunset yacht cruises and daytime sightseeing. Book online with Go Istambul."],
"/experiences":["Istanbul Experiences & Activities | Go Istambul","Istanbul experiences: flying dress photo shoot, Turkish bath, whirling dervishes show and food tour. Book online with Go Istambul."],
"/domestic-tours":["Turkey Domestic Tours from Istanbul | Go Istambul","Domestic Turkey tours from Istanbul: Cappadocia, Pamukkale, Ephesus, Bursa, Gallipoli and Sapanca. Book online with Go Istambul."],
"/international-tours":["International Tours from Istanbul | Go Istambul","International tour packages departing from Istanbul, including Northern Cyprus. Book online with Go Istambul."],
"/transfers":["Istanbul Airport Transfers | Go Istambul","Private VIP airport and hotel transfers in Istanbul. Fixed prices, meet and greet. Book with Go Istambul."],
"/tours/bosphorus-sightseeing-cruise":["Bosphorus Sightseeing Cruise Istanbul - EUR 20 | Go Istambul","Daytime Bosphorus sightseeing cruise in Istanbul from EUR 20. Book online with Go Istambul."],
"/tours/sunset-yacht-cruise":["Sunset Yacht Cruise Istanbul - EUR 200 | Go Istambul","Private sunset yacht cruise on the Bosphorus from EUR 200. Book with Go Istambul."],
"/tours/whirling-dervishes-show":["Whirling Dervishes Show Istanbul - EUR 30 | Go Istambul","Whirling dervishes show in Istanbul from EUR 30. Book tickets with Go Istambul."]};
const NEW={
"/city-tours":[["Hagia Sophia Guided Tour","Ayasofya Rehberli Tur",45,"ct-hagia"],["Galata Tower & Istiklal Walk","Galata Kulesi ve Istiklal",35,"ct-galata"],["Basilica Cistern Skip-the-Line","Yerebatan Sirasiz Giris",30,"ct-cistern"]],
"/bosphorus-tours":[["Bosphorus Yacht Party","Bogaz Tekne Partisi",55,"bt-party"]],
"/experiences":[["Marriage Proposal Package","Evlilik Teklifi Paketi",350,"ex-proposal"]]};
const MAP=[["sultanahmet","ct-sultanahmet"],["topkap","ct-topkapi"],["tam gun","ct-private"],["iki kita","ct-2continents"],["kapalicarsi","ct-bazaar"],["dolmabahce","ct-dolmabahce"],["balat","ct-balat"],["yemekli","dc-std"],["gezi turu","bt-day"],["gun batimi","bt-sunset"],["adalar","bt-islands"],["ucan elbise","ex-flying"],["hamam","ex-hamam"],["semazen","ex-sema"],["lezzet","ex-food"],["kapadokya","dt-cappadocia"],["efes","dt-efes"],["pamukkale","dt-pam"],["bursa","dt-bursa"],["gelibolu","dt-gallipoli"],["sapanca","dt-sapanca"],["kibris","it-cyprus"],["transfer","tr-vip"]];
const BADGE={"yemekli":"Most popular","sultanahmet":"Best seller","kapadokya":"Top rated","gun batimi":"New"};
const STYLE='<style>body{padding-bottom:76px!important}.gi-bar{position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#060c1f;border-top:2px solid #C9A227;box-shadow:0 -4px 20px rgba(0,0,0,.6);font-family:Inter,system-ui,sans-serif}.gi-bar-top{background:#0b1a33;color:#E8C766;font-size:10px;text-align:center;padding:6px 8px;letter-spacing:.2px;border-bottom:1px solid #1e2a47;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gi-bar-main{display:flex;align-items:center;gap:12px;justify-content:center;padding:10px 14px}.gi-book{background:#C9A227;color:#060c1f;padding:12px 34px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px;white-space:nowrap}.gi-pair{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 16px}.gi-pay{background:#C9A227;color:#060c1f!important;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap}.gi-later{background:transparent;color:#C9A227!important;border:1px solid #C9A227;padding:11px 20px;border-radius:8px;text-decoration:none;font-weight:700;font-size:13px;white-space:nowrap}.gi-badge{display:inline-block;background:#7A1F2B;color:#fff;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 10px;border-radius:20px;margin:0 0 8px}.gi-help{background:#0d1730;border:1px solid #1e2a47;border-radius:10px;padding:16px 18px;margin:22px 0;font-family:Inter,system-ui,sans-serif}.gi-help h3{margin:0 0 10px;color:#C9A227;font-size:12px;letter-spacing:1px;text-transform:uppercase}.gi-help a{display:inline-block;margin:0 12px 8px 0;color:#E8C766;text-decoration:none;font-size:13px}.gi-bloglink{display:inline-block;margin-top:14px;color:#E8C766;text-decoration:none;font-weight:600;font-size:13px}.gi-new{font-family:Inter,system-ui,sans-serif;padding:34px 18px;background:#0b1a33;border-top:1px solid #1e2a47}.gi-new h2{color:#E8C766;font-size:20px;margin:0 0 18px;text-align:center;letter-spacing:.5px}.gi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;max-width:900px;margin:0 auto}.gi-card{background:#0d1730;border:1px solid #1e2a47;border-radius:12px;padding:16px 18px}.gi-card:hover{border-color:#C9A227}.gi-card h3{margin:0 0 4px;color:#F5EFE0;font-size:15px}.gi-card .tr{color:#8b95ab;font-size:11px;margin:0 0 10px}.gi-card .pr{color:#E8C766;font-size:19px;font-weight:700;margin:0 0 12px}.gi-card .btns{display:flex;gap:8px;flex-wrap:wrap}</style>';
const FAQ='<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"How do I book an Istanbul tour?","acceptedAnswer":{"@type":"Answer","text":"Book online through the Go Istambul reservation form. You receive a confirmation document by email within 24 hours."}},{"@type":"Question","name":"Can I pay online?","acceptedAnswer":{"@type":"Answer","text":"Yes. Choose Pay now online at checkout and you are taken to a secure payment page. Or choose Pay later and pay in cash or by card on the day."}},{"@type":"Question","name":"Is hotel pickup included?","acceptedAnswer":{"@type":"Answer","text":"Hotel pickup is included on the European side for most Go Istambul tours."}},{"@type":"Question","name":"Can I cancel my tour?","acceptedAnswer":{"@type":"Answer","text":"Yes. Free cancellation up to 24 hours before the tour start time."}}]}<\/script>';
const BAR='<div class="gi-bar"><div class="gi-bar-top">TURSAB A-14480 &middot; 5.01&#9733; Google &middot; Free cancellation &middot; No prepayment</div><div class="gi-bar-main"><a class="gi-book" href="/rezervasyon">Book now</a></div></div>';
const HELP='<div class="gi-help"><h3>Need help booking?</h3><a href="https://wa.me/905065878380">WhatsApp +90 506 587 83 80</a><a href="tel:+905065878380">Call us</a><a href="mailto:goistambul@goistambul.com">goistambul@goistambul.com</a><br><a class="gi-bloglink" href="/blog">Read our Bosphorus cruise guides &rarr;</a></div>';
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function matchKey(text){var t=text.toLowerCase();for(var i=0;i<MAP.length;i++){if(t.indexOf(MAP[i][0])>=0)return MAP[i];}return null;}
function addButtons(html){
var re=/<h2([^>]*)>([\s\S]*?)<\/h2>/gi;
return html.replace(re,function(m,attrs,inner){
var txt=inner.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
if(!txt||txt.length>90)return m;
var hit=matchKey(txt);
var id=hit?hit[1]:"";
var q=id?("?tour="+id+"&"):"?";
var badge=hit&&BADGE[hit[0]]?"<div class='gi-badge'>"+esc(BADGE[hit[0]])+"</div>":"";
return badge+m+'<div class="gi-pair"><a class="gi-pay" href="/rezervasyon'+q+'pay=now">Pay now</a><a class="gi-later" href="/rezervasyon'+q+'pay=later">Pay later</a></div>';
});
}
function newSection(path){
var list=NEW[path];if(!list)return "";
var cards="";
for(var i=0;i<list.length;i++){var t=list[i];
cards+='<div class="gi-card"><h3>'+esc(t[0])+'</h3><p class="tr">'+esc(t[1])+'</p><p class="pr">&euro;'+t[2]+'</p><div class="btns"><a class="gi-pay" href="/rezervasyon?tour='+t[3]+'&pay=now">Pay now</a><a class="gi-later" href="/rezervasyon?tour='+t[3]+'&pay=later">Pay later</a></div></div>';}
return '<section class="gi-new"><h2>New tours from Go Istambul</h2><div class="gi-grid">'+cards+'</div></section>';
}
function rewriteBooking(html){
var re=/<a([^>]*?)href=["']([^"']*)["']([^>]*?)>([\s\S]*?)<\/a>/gi;
return html.replace(re,function(m,pre,href,post,inner){
var t=inner.replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
if(/Rezervasyon Yap|Rezervasyon|Book Now|Book now|Book this|Hemen|Reserve/i.test(t)){
if(href.indexOf("/rezervasyon")===0)return m;
return "<a"+pre+'href="/rezervasyon?pay=later"'+post+">"+inner+"</a>";
}
return m;
});
}
function fixImgs(html){
return html.replace(/<img\b([^>]*?)(\/?)>/gi,function(m,attrs,slash){
var a=attrs;
if(!/\balt\s*=/.test(a))a+=' alt="Istanbul tour - Go Istambul"';
if(!/\bdecoding\s*=/.test(a))a+=' decoding="async"';
return "<img"+a+slash+">";
});
}
export default {async fetch(request,env){
var u=new URL(request.url);
var path=u.pathname.replace(/\/$/,"")||"/";
var up=TARGET+u.pathname+u.search;
var r=await fetch(up,{headers:{"user-agent":request.headers.get("user-agent")||"cf-worker"},cf:{cacheTtl:300}});
var ct=r.headers.get("content-type")||"";
if(ct.indexOf("text/html")<0)return r;
var html=await r.text();
html=html.replace(/https:\/\/wa\.me\/905065878380[^"']*/g,"/rezervasyon");
html=html.split("Book on WhatsApp").join("Book online");
html=fixImgs(html);
html=addButtons(html);
html=rewriteBooking(html);
var m=META[path];
if(m){
var ts=html.indexOf("<title>");var te=html.indexOf("</title>");
if(ts>=0&&te>ts)html=html.slice(0,ts)+"<title>"+esc(m[0])+"</title>"+html.slice(te+8);
var dre=/<meta[^>]+name=["']description["'][^>]*>/i;
if(dre.test(html))html=html.replace(dre,'<meta name="description" content="'+esc(m[1])+'">');
else{var h0=html.indexOf("</head>");if(h0>=0)html=html.slice(0,h0)+'<meta name="description" content="'+esc(m[1])+'">'+html.slice(h0);}
if(!/rel=["']canonical["']/i.test(html)){var h1=html.indexOf("</head>");if(h1>=0)html=html.slice(0,h1)+'<link rel="canonical" href="https://goistambul.com'+path+'">'+html.slice(h1);}
var h2=html.indexOf("</head>");
if(h2>=0)html=html.slice(0,h2)+FAQ+STYLE+html.slice(h2);
}
var ns=newSection(path);
var fi=html.lastIndexOf("</footer>");
if(fi>=0)html=html.slice(0,fi)+ns+HELP+html.slice(fi);
else{var ei2=html.lastIndexOf("</body>");if(ei2>=0)html=html.slice(0,ei2)+ns+HELP+html.slice(ei2);}
var ei=html.lastIndexOf("</body>");
if(ei>=0)html=html.slice(0,ei)+BAR+html.slice(ei);
return new Response(html,{status:r.status,headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300"}});
}};