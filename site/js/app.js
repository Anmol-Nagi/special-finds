var BRAND="Special Finds",PHONE="917678462823";
var COL={Magazines:"#ffd500",Posters:"#00a3e0",Frames:"#e6007e",Stickers:"#9be564","Poster Sticking":"#ff9f43"};
var CATS=Object.keys(COL);
var P=[
["Magazines","Magazine 8 Pages","Basic Collection. 25–30 photos.","₹300","images/mockups/mag1.svg"],
["Magazines","Magazine 10 Pages","Basic Collection. 30–35 photos.","₹400","images/mockups/mag2.svg"],
["Magazines","Magazine 12 Pages","Most Loved Collection. 30–40 photos.","₹450","images/mockups/mag3.svg"],
["Magazines","Magazine 16 Pages","Most Loved Collection. 45–50 photos.","₹599","images/mockups/mag1.svg"],
["Magazines","Magazine 20 Pages","Premium Story Collection. 55–60 photos.","₹699","images/mockups/mag2.svg"],
["Magazines","Magazine 24 Pages","Premium Story Collection. 65–70 photos.","₹750","images/mockups/mag3.svg"],
["Magazines","Magazine 28 Pages","Premium Story Collection. 70–80 photos.","₹799","images/mockups/mag1.svg"],
["Posters","Aesthetic Poster A3","Aesthetic poster, A3 size. Pick a template or send your own.","₹50","images/mockups/poster_a3.svg"],
["Frames","Photo Frame A4","Photo frame, A4 size.","₹350","images/mockups/frame_a4.svg"],
["Frames","Photo Frame A3","Photo frame, A3 size.","₹500","images/mockups/frame_a3.svg"],
["Stickers","Custom Stickers","Made to order. Send your design and size.","Price on request","images/mockups/stickers.svg"],
["Poster Sticking","Poster Sticking Service","Per poster or per job.","Price on request","images/mockups/sticking.svg"]
];
/* Poster template photos: add file names from images/posters/ here, e.g. "images/posters/p1.jpg" */
var TEMPLATES=["images/posters/p1.svg","images/posters/p2.svg","images/posters/p3.svg","images/posters/p4.svg","images/posters/p5.svg","images/posters/p6.svg","images/posters/p7.svg","images/posters/p8.svg","images/posters/p9.svg"];
var CIMG={Magazines:"images/mockups/mag1.svg",Posters:"images/mockups/poster_a3.svg",Frames:"images/mockups/frame_a4.svg",Stickers:"images/mockups/stickers.svg","Poster Sticking":"images/mockups/sticking.svg"};
var GAL=["images/posters/p1.svg","images/posters/p3.svg","images/posters/p5.svg","images/posters/p4.svg","images/mockups/mag1.svg","images/mockups/frame_a3.svg","images/mockups/stickers.svg","images/mockups/sticking.svg","images/posters/p2.svg","images/posters/p7.svg","images/posters/p8.svg","images/posters/p9.svg"];
function q(k){return new URLSearchParams(location.search).get(k)}
function wa(t){return "https://wa.me/"+PHONE+"?text="+encodeURIComponent(t)}
function ol(n){return "order.html?p="+encodeURIComponent(n)}
var pg=document.body.getAttribute("data-page");
var NAV=[["index.html","Home","home"],["magazines.html","Magazines","magazines"],["shop.html","Shop","shop"],["gallery.html","Gallery","gallery"],["about.html","About","about"],["contact.html","Contact","contact"],["order.html","Order","order"]];
document.getElementById("hd").innerHTML='<header><div class="wrap"><a class="logo" href="index.html">'+BRAND+'</a><nav aria-label="Main">'+NAV.map(function(n){return '<a href="'+n[0]+'"'+(n[2]===pg?' class="on"':'')+'>'+n[1]+'</a>'}).join("")+'</nav></div></header>';
document.getElementById("ft").innerHTML='<footer><div class="wrap"><h3>'+BRAND+'</h3><p>WhatsApp: <a href="https://wa.me/'+PHONE+'">+91 76784 62823</a><br>Address: Delhi, India<br>Hours: Mon–Sat, 10 am – 8 pm</p><p>© 2026 '+BRAND+'</p></div></footer><a class="btn wa fab" target="_blank" rel="noopener" href="'+wa("Hi "+BRAND+", I have a question.")+'">Chat on WhatsApp</a>';
if(pg==="shop"){
  var cat=q("cat")||"All";
  document.getElementById("tabs").innerHTML=["All"].concat(CATS).map(function(c){return '<a href="shop.html'+(c==="All"?'':'?cat='+encodeURIComponent(c))+'"'+(c===cat?' class="on"':'')+'>'+c+'</a>'}).join("");
  document.getElementById("grid").innerHTML=P.map(function(p){return cat==="All"||p[0]===cat?'<div class="card"><img class="pi" src="'+p[4]+'" alt="'+p[1]+'" loading="lazy"><div class="b"><h3>'+p[1]+'</h3><p>'+p[2]+'</p><div class="price">'+p[3]+'</div><a class="btn" href="'+ol(p[1])+'">Order this</a></div></div>':''}).join("");
  if(TEMPLATES.length&&(cat==="All"||cat==="Posters")){
    document.getElementById("tpl").innerHTML='<h2 style="margin-top:48px">Poster templates</h2><p class="sub">Pick a template and mention its number in your order.</p><div class="gal">'+TEMPLATES.map(function(t,i){return '<figure style="margin:0"><img src="'+t+'" alt="Poster template '+(i+1)+'" loading="lazy" style="width:100%;border-radius:10px;display:block"><figcaption>Template '+(i+1)+'</figcaption></figure>'}).join("")+'</div>';
  }
}
if(pg==="order"){
  var s=document.getElementById("prod"),pn=q("p");
  s.innerHTML=P.map(function(p){return '<option value="'+p[1]+'"'+(p[1]===pn?' selected':'')+'>'+p[1]+' – '+p[3]+'</option>'}).join("");
}
if(pg==="gallery"){
  document.getElementById("gal").innerHTML=GAL.map(function(g){return '<img src="'+g+'" alt="Sample work" loading="lazy" style="width:100%;border-radius:10px;display:block;aspect-ratio:3/4;object-fit:cover">'}).join("");
}
if(pg==="home"){
  document.getElementById("cats").innerHTML=CATS.map(function(c){return '<a class="card" href="shop.html?cat='+encodeURIComponent(c)+'"><img class="pi" src="'+CIMG[c]+'" alt="'+c+'" loading="lazy"><div class="b"><h3>'+c+'</h3><p>See all '+c.toLowerCase()+'</p></div></a>'}).join("");
}
(function(){
  var hd=document.querySelector("header");
  function sc(){if(hd)hd.classList.toggle("sc",window.scrollY>8)}
  addEventListener("scroll",sc,{passive:true});sc();
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var h1=document.querySelector(".hero h1");
  if(h1)h1.innerHTML=h1.textContent.split(" ").map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join(" ");
  if(!("IntersectionObserver" in window))return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.1,rootMargin:"0px 0px -30px 0px"});
  document.querySelectorAll(".hero p,.hero .cta,.fan,.card,.steps li,section h2,section .sub,.page h2,.page .sub,.tabs,.gal>*,.two>div,.note,table,form>*").forEach(function(el){
    var i=Array.prototype.indexOf.call(el.parentNode.children,el);
    el.style.setProperty("--d",Math.min(i,8)*80+"ms");
    el.classList.add("rv");io.observe(el);
  });
})();
