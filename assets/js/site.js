(()=>{
"use strict";
const images=/\.(png|jpe?g|webp|gif|avif)$/i, videos=/\.(mp4|webm|ogv)$/i;
const isMedia=p=>typeof p==="string"&&(/^assets\/(screenshots|videos)\/(kitsmith|envium|gittools|tree-generator)\//.test(p)||p.startsWith("assets/images/tree-generator/"))&&!p.split("/").some(s=>s===".."||s===".");
const url=p=>"/"+p.split("/").map(encodeURIComponent).join("/");
const label=p=>p.split("/").pop().replace(/\.[^.]+$/,"").replace(/[-_]+/g," ").replace(/^\d+\s+/,"").trim();
const el=(tag,cls="",txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;};
const empty=(r,t)=>r.replaceChildren(el("p","empty",t));
async function json(u,options={}){const r=await fetch(u,{headers:{Accept:"application/json"},...options});if(!r.ok)throw Error("HTTP "+r.status);return r.json();}
const galleryFiles=(root,list)=>list.filter(p=>p.startsWith("assets/screenshots/"+root.dataset.gallery+"/")&&images.test(p)&&(!root.dataset.galleryPrefix||p.split("/").pop().replace(/^\d+-/,"").startsWith(root.dataset.galleryPrefix)));
const mediaPaths=list=>[...new Set(list.filter(isMedia).filter(p=>images.test(p)||videos.test(p)))].sort();
const artDir="assets/images/tree-generator/";
const artNames={cover:["cover","showcase"],logo:["logo"],background:["background"]};
const artExtensions=["webp","png","jpg","jpeg","avif","gif"];
function treeArtwork(list){
 for(const img of document.querySelectorAll("[data-tree-art]")){
  const names=artNames[img.dataset.treeArt];if(!names)continue;
  const preferred=names.flatMap(name=>artExtensions.map(ext=>artDir+name+"."+ext));
  const available=preferred.flatMap(path=>list.filter(p=>p.toLowerCase()===path.toLowerCase()));
  // Try files in the generated index first. Direct paths also work if both indexes are unavailable.
  const candidates=[...new Set([...available,...preferred])];
  const container=img.closest("[data-art-container]")||img;
  let i=0;
  function next(){
   if(i>=candidates.length){img.removeAttribute("src");return;}
   img.src=url(candidates[i++]);
  }
  img.addEventListener("error",next);
  img.addEventListener("load",()=>{
   img.removeEventListener("error",next);
   img.hidden=false;container.hidden=false;
   const card=container.closest("#tree-generator");
   if(card)card.classList.add("gittools-home-card");
  },{once:true});
  next();
 }
}
async function paths(galleries=[]){
 // A newly deployed index must not be masked by an older browser or CDN response.
 const fresh="?v="+Date.now();
 let local=null;
 try{
  const a=await json("/media-index.json"+fresh,{cache:"no-store"});
  if(!Array.isArray(a))throw Error("Invalid listing");
  local=mediaPaths(a);
  if(galleries.every(g=>galleryFiles(g,local).length>0))return local;
 }catch{}
 // Recover from a missing/stale index or an empty gallery. A genuinely empty
 // gallery is valid, and the deployed index remains usable if GitHub is down.
 try{
  const a=await json("https://api.github.com/repos/Dahskii/dahskii.github.io/git/trees/main?recursive=1",{cache:"no-cache"});
  if(!Array.isArray(a.tree)||a.truncated)throw Error("Media listing unavailable");
  return mediaPaths([...(local||[]),...a.tree.filter(x=>x.type==="blob").map(x=>x.path)]);
 }catch(e){if(local!==null)return local;throw e;}
}
// Media sections and their links are hidden by default in HTML. Reveal only
// sections containing rendered media; a failed image can hide an empty gallery again.
const products=["gittools","kitsmith","envium","tree-generator"];
let availableVideos=new Set();
function refreshMediaVisibility(){
 const sections=[...document.querySelectorAll("[data-media-section]")];
 for(const section of sections){
  section.hidden=![...section.querySelectorAll("[data-gallery],[data-tutorials]")].some(root=>root.dataset.mediaReady==="true");
 }
 for(const link of document.querySelectorAll("[data-media-link]")){
  const href=link.getAttribute("href")||"";
  if(href.startsWith("/tutorials/")){
   const product=href.split("#")[1];
   link.hidden=product?!availableVideos.has(product):availableVideos.size===0;
  }else if(href.startsWith("#")){
   const target=document.getElementById(href.slice(1));
   link.hidden=!target||target.hidden;
  }
 }
 for(const nav of document.querySelectorAll("[data-media-nav]")){
  nav.hidden=![...nav.querySelectorAll("a")].some(link=>!link.hidden);
 }
}
function gallery(root,list){
 const files=galleryFiles(root,list);
 root.replaceChildren();
 root.dataset.mediaReady=String(files.length>0);
 for(const p of files){
  const f=el("figure"),a=el("a"),img=el("img");
  a.href=url(p);a.target="_blank";a.rel="noopener";
  img.src=a.href;img.alt=label(p);img.loading="lazy";img.decoding="async";
  img.addEventListener("error",()=>{
   f.remove();root.dataset.mediaReady=String(root.childElementCount>0);
   refreshMediaVisibility();
  },{once:true});
  a.append(img);f.append(a,el("figcaption","",label(p)));root.append(f);
 }
}
function youtubeId(s){if(typeof s!=="string")return null;if(/^[\w-]{11}$/.test(s))return s;try{const u=new URL(s);if(u.protocol!=="https:")return null;let id=null;if(u.hostname==="youtu.be")id=u.pathname.split("/")[1];else if(["youtube.com","www.youtube.com","m.youtube.com","www.youtube-nocookie.com"].includes(u.hostname))id=u.searchParams.get("v")||(/^\/(embed|shorts|live)\//.test(u.pathname)?u.pathname.split("/")[2]:null);return /^[\w-]{11}$/.test(id||"")?id:null;}catch{return null;}}
function categoryOf(file, prefix, category) {
 const types=["demonstrations","tutorials","dev-vlogs"];
 if(types.includes(category))return category;
 const dir=file.startsWith(prefix)?file.slice(prefix.length).split("/")[0]:"";
 return types.includes(dir)?dir:"tutorials";
}
function entries(product,list,cfg){
 const prefix="assets/videos/"+product+"/",result=[],seen=new Set();
 for(const x of Array.isArray(cfg)?cfg:[]){
  if(!x||x.product!==product||typeof x.title!=="string")continue;
  const id=youtubeId(x.youtube),file=typeof x.file==="string"?x.file.replace(/^\/+/,""):"",key=id?"yt:"+id:list.includes(file)&&file.startsWith(prefix)&&videos.test(file)?"file:"+file:null;
  if(!key||seen.has(key))continue;
  seen.add(key);
  result.push({id,file:id?null:file,title:x.title,description:typeof x.description==="string"?x.description:"",category:categoryOf(file,prefix,x.category)});
 }
 for(const file of list.filter(p=>p.startsWith(prefix)&&videos.test(p))){
  if(!seen.has("file:"+file)){seen.add("file:"+file);result.push({file,id:null,title:label(file),description:"",category:categoryOf(file,prefix)});}
 }
 return result;
}
function render(root,items){root.dataset.mediaReady=String(items.length>0);if(!items.length){root.replaceChildren();return;}const shell=el("div","tutorial-player"),screen=el("div","player-screen"),detail=el("div","player-details"),title=el("h3"),desc=el("p"),link=el("a"),playlist=el("div","playlist");link.target="_blank";link.rel="noopener";detail.append(title,desc,link);shell.append(screen,detail,playlist);root.replaceChildren(shell);const buttons=items.map((item,i)=>{const b=el("button","",item.title);b.type="button";b.addEventListener("click",()=>select(i));playlist.append(b);return b;});function select(i){const item=items[i];screen.replaceChildren();title.textContent=item.title;desc.textContent=item.description;desc.hidden=!item.description;buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));if(item.id){link.href="https://www.youtube.com/watch?v="+item.id;link.textContent="Watch on YouTube";const play=el("button","btn primary","Play YouTube video");play.type="button";play.addEventListener("click",()=>{const f=el("iframe");f.src="https://www.youtube-nocookie.com/embed/"+item.id+"?autoplay=1";f.title=item.title;f.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";screen.replaceChildren(f);},{once:true});screen.append(play);}else{const v=el("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.src=url(item.file);v.addEventListener("error",()=>screen.replaceChildren(el("p","","Video unavailable. Try the direct file link below.")),{once:true});screen.append(v);link.href=v.src;link.textContent="Open video file";}}select(0);}
async function main(){if(location.pathname==="/"||location.pathname==="/index.html"){const h=location.hash;if(h==="#docs"||/^#doc-[a-z-]+$/.test(h)){location.replace("/products/kitsmith/documentation.html"+h);return;}if(h==="#support"){location.replace("/support/");return;}}
const gs=[...document.querySelectorAll("[data-gallery]")],ps=[...document.querySelectorAll("[data-tutorials]")];
 const links=document.querySelectorAll("[data-media-link]");
 if(!gs.length&&!ps.length&&!links.length&&!document.querySelector("[data-tree-art]"))return;
 const [a,b]=await Promise.allSettled([paths(gs),json("/tutorials/videos.json?v="+Date.now(),{cache:"no-store"})]);
 const list=a.status==="fulfilled"?a.value:[],cfg=b.status==="fulfilled"?b.value:[];
 const byProduct=new Map(products.map(product=>[product,entries(product,list,cfg)]));
 availableVideos=new Set(products.filter(product=>byProduct.get(product).length>0));
 treeArtwork(list);
 for(const g of gs)gallery(g,list);
 for(const p of ps){
  const items=(byProduct.get(p.dataset.tutorials)||[]).filter(x=>!p.dataset.category||x.category===p.dataset.category);
  render(p,items);
 }
 refreshMediaVisibility();
}

async function store(){
 const links=[...document.querySelectorAll("[data-store]")];
 if(!links.length)return;
 let config;
 try{config=await json("/products/store.json");}catch{return;}
 const labels={kitsmith:"Buy Now",envium:"Purchase early access",gittools_unity:"Download Unity edition",gittools_godot:"Download Godot edition",gittools_unity_source:"Source on GitHub",gittools_godot_source:"Source on GitHub"};
 for(const a of links){
  const key=a.dataset.store,v=config?.[key];
  if(typeof v!=="string"||!v)continue;
  let u;try{u=new URL(v);}catch{continue;}
  if(u.protocol!=="https:")continue;
  a.href=u.href;a.hidden=false;
  if(Object.prototype.hasOwnProperty.call(labels,key))a.textContent=labels[key];
  for(const status of document.querySelectorAll("[data-download-pending]"))if(status.dataset.downloadPending===key)status.hidden=true;
 }
}

function httpsUrl(value){try{const u=new URL(value);return u.protocol==="https:"?u.href:null;}catch{return null;}}
function renderReviews(root,items){
 const published=(Array.isArray(items)?items:[]).filter(r=>r&&typeof r.name==="string"&&r.name.trim()&&typeof r.text==="string"&&r.text.trim());
 if(!published.length)return empty(root,"No reviews published yet.");
 root.replaceChildren();
 const list=el("div","review-grid");
 for(const r of published){
  const card=el("article","plain-card review-card");
  const score=Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5?r.rating:null;
  if(score!==null){const rating=el("div","review-rating","★".repeat(score)+"☆".repeat(5-score));rating.setAttribute("aria-label",score+" out of 5 stars");card.append(rating);}
  if(typeof r.title==="string"&&r.title.trim())card.append(el("h3","",r.title));
  const quote=el("blockquote","review-text",r.text);
  const meta=el("p","review-meta",r.name+(typeof r.date==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)?" · "+r.date:"")+(typeof r.source==="string"&&r.source.trim()?" · "+r.source:""));
  card.append(quote,meta);
  const href=httpsUrl(r.url);
  if(href){const a=el("a","","Read original review");a.href=href;a.target="_blank";a.rel="noopener noreferrer";card.append(a);}
  list.append(card);
 }
 root.append(list);
}
async function reviews(){
 const roots=[...document.querySelectorAll("[data-reviews]")];
 for(const root of roots){
  const p=root.dataset.reviews;
  if(!["kitsmith","envium","gittools"].includes(p))continue;
  try{
   const data=await json("/products/"+p+"/reviews.json");
   if(!data||!Array.isArray(data.reviews))throw Error("Invalid reviews");
   renderReviews(root,data.reviews);
   const href=httpsUrl(data.marketplaceUrl);
   if(href)for(const a of document.querySelectorAll("[data-review-source]")){if(a.dataset.reviewSource===p){a.href=href;a.hidden=false;a.target="_blank";a.rel="noopener noreferrer";}}
  }catch{empty(root,"Reviews temporarily unavailable.");}
 }
}

main();store();reviews();
})();