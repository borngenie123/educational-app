
"use strict";

(() => {

const NS="http://www.w3.org/2000/svg";

const palette=[
 "#000000","#333333","#777777","#bbbbbb",
 "#ffffff","#f44336","#e91e63","#9c27b0",
 "#673ab7","#3f51b5","#2196f3","#03a9f4",
 "#00bcd4","#009688","#4caf50","#8bc34a",
 "#cddc39","#ffeb3b","#ffc107","#ff9800",
 "#ff5722","#795548","#607d8b","#f5c49b",
 "#e8a87c","#b97a57","#70452c","#ffe0bd",
 "#ffb6c1","#dda0dd","#add8e6","#98fb98",
 "#800000","#808000","#008080","#000080",
 "#800080","#ff00ff","#00ffff","#ffd700",
 "#c0c0c0","#ff7f50","#6495ed","#dc143c",
 "#006400","#483d8b","#ff1493","#b8860b",
 "#4682b4","#2e8b57","#a0522d","#d2691e",
 "#f08080","#9370db","#40e0d0","#87ceeb",
 "#faf0e6","#fffacd","#e6e6fa","#f0fff0",
 "#ffc0cb","#b0c4de","#d8bfd8","#f4a460"
];

function node(tag,attrs={}){
 const el=document.createElementNS(NS,tag);
 Object.entries(attrs).forEach(([k,v])=>
  el.setAttribute(k,v));
 return el;
}

window.openArt=function(container,drawingId,
 lang="es",onExit=()=>{}){

 if(typeof container==="string"){
  container=document.querySelector(container);
 }

 if(!container)return;

 const free=drawingId==="free";

 const drawing=free?{
  id:"free",
  es:"Dibujo libre",
  en:"Free Drawing",
  svg:`<svg xmlns="${NS}" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="white"/>
  </svg>`
 }:window.getDrawing(drawingId);

 if(!drawing)return;

 const es=lang!=="en";
 const t=(a,b)=>es?a:b;

 let color="#6355db";
 let tool=free?"pencil":"fill";
 let width=8;
 let opacity=1;
 let penOnly=false;
 let pressure=true;
 let zoom=1;
 let active=null;
 let history=[];
 let future=[];
 let counter=0;

 const storageKey="genius-art-"+drawing.id;

 document.body.classList.remove("quiz-mode");
 document.body.classList.add("art-mode");

 container.innerHTML=`
 <div class="topbar">
  <button class="secondary" id="artExit">
   ← ${t("Salir","Exit")}
  </button>
  <strong>${es?drawing.es:drawing.en}</strong>
  <button class="primary" id="artSave">
   💾
  </button>
 </div>

 <div class="art-workspace">

  <div class="art-toolbar" id="artTools">
   <button data-tool="fill">
    🪣 ${t("Rellenar","Fill")}
   </button>
   <button data-tool="brush">
    🖌️ ${t("Pincel","Brush")}
   </button>
   <button data-tool="pencil">
    ✏️ ${t("Lápiz","Pencil")}
   </button>
   <button data-tool="eraser">
    ◻ ${t("Borrar","Erase")}
   </button>
  </div>

  <div class="art-toolbar">
   <button id="artUndo">↶</button>
   <button id="artRedo">↷</button>
   <button id="artZoomIn">＋</button>
   <button id="artZoomOut">−</button>
   <button id="artReset">
    ${t("Limpiar","Clear")}
   </button>
   <button id="artDownload">
    ⬇ PNG
   </button>
  </div>

  <div style="display:flex;gap:10px;
   align-items:center;font-size:12px">
   <label style="flex:1">
    ${t("Grosor","Size")}
    <input id="artWidth" type="range"
     min="1" max="40" value="8"
     style="width:100%">
   </label>

   <label style="flex:1">
    ${t("Opacidad","Opacity")}
    <input id="artOpacity" type="range"
     min="10" max="100" value="100"
     style="width:100%">
   </label>

   <input id="artColor" type="color"
    value="#6355db"
    style="width:40px;height:40px">
  </div>

  <div class="art-canvas" id="artCanvas"
   style="overflow:auto;min-height:100px">
  </div>

  <div id="artPalette" class="palette"
   style="max-height:80px;overflow:auto">
  </div>

  <div style="display:flex;gap:12px;
   justify-content:center;font-size:12px;
   flex-wrap:wrap">

   <label>
    <input type="checkbox" id="artPenOnly">
    ${t("Solo lápiz","Pen only")}
   </label>

   <label>
    <input type="checkbox" id="artPressure"
     checked>
    ${t("Presión","Pressure")}
   </label>

  </div>

  <small id="artStatus"
   style="text-align:center;min-height:16px">
  </small>

 </div>`;

 const $=id=>container.querySelector("#"+id);

 const canvas=$("artCanvas");

 canvas.innerHTML=drawing.svg;

 let svg=canvas.querySelector("svg");

 function prepare(){

  svg.querySelectorAll("[data-region]")
  .forEach((r,i)=>{
   r.dataset.rid="region-"+i;
   r.style.cursor="crosshair";
  });

  if(!svg.querySelector("defs")){
   svg.prepend(node("defs"));
  }

  if(!svg.querySelector("#freeLayer")){
   svg.append(node("g",{id:"freeLayer"}));
  }

  applyZoom();
 }

 function status(message){
  $("artStatus").textContent=message;
 }

 function snapshot(){
  return svg.innerHTML;
 }

 function remember(){
  history.push(snapshot());

  if(history.length>30){
   history.shift();
  }

  future=[];
 }

 function restore(data){
  svg.innerHTML=data;
  prepare();
 }

 function save(){
  try{
   localStorage.setItem(storageKey,snapshot());
   status(t("Obra guardada ✓","Artwork saved ✓"));
  }catch(e){
   status(t("No se pudo guardar","Unable to save"));
  }
 }

 function applyZoom(){
  svg.style.width=(zoom*100)+"%";
  svg.style.height=(zoom*100)+"%";
  svg.style.maxWidth="none";
 }

 function point(event){

  const p=svg.createSVGPoint();

  p.x=event.clientX;
  p.y=event.clientY;

  const matrix=svg.getScreenCTM();

  return matrix?
   p.matrixTransform(matrix.inverse()):
   p;
 }

 function findRegion(event){

  const elements=document.elementsFromPoint(
   event.clientX,event.clientY
  );

  return elements.find(el=>
   svg.contains(el) &&
   el.hasAttribute("data-region")
  );
 }

 function makeClip(region){

  const id="clip-"+Date.now()+"-"+counter++;

  const clip=node("clipPath",{
   id:id,
   clipPathUnits:"userSpaceOnUse"
  });

  const copy=region.cloneNode(false);

  copy.removeAttribute("data-region");
  copy.removeAttribute("data-rid");
  copy.removeAttribute("style");
  copy.setAttribute("fill","white");
  copy.setAttribute("stroke","none");

  clip.append(copy);

  svg.querySelector("defs").append(clip);

  return id;
 }

 function makeLayer(region){

  if(!region){
   return svg.querySelector("#freeLayer");
  }

  const id=region.dataset.rid;

  let layer=region.parentNode.querySelector(
   `g[data-paint-for="${id}"]`
  );

  if(layer)return layer;

  const clip=makeClip(region);

  layer=node("g",{
   "data-paint-for":id,
   "clip-path":`url(#${clip})`,
   "pointer-events":"none"
  });

  region.after(layer);

  const outline=region.cloneNode(false);

  outline.removeAttribute("data-region");
  outline.removeAttribute("data-rid");
  outline.removeAttribute("style");

  outline.setAttribute("fill","none");
  outline.setAttribute("pointer-events","none");
  outline.setAttribute("data-outline",id);

  layer.after(outline);

  return layer;
 }

 function clearRegion(region){

  const id=region.dataset.rid;

  const layer=region.parentNode.querySelector(
   `g[data-paint-for="${id}"]`
  );

  if(layer)layer.replaceChildren();
 }

 function strokeWidth(event){

  let size=tool==="pencil"?
   Math.max(1,width*.45):width;

  if(pressure && event.pointerType==="pen"){
   size*=Math.max(.15,event.pressure)*1.6;
  }

  return Math.max(.7,size);
 }

 function localPoint(event,layer){

  const p=svg.createSVGPoint();

  p.x=event.clientX;
  p.y=event.clientY;

  const matrix=layer.getScreenCTM();

  return matrix?
   p.matrixTransform(matrix.inverse()):
   point(event);
 }

 function drawSegment(layer,a,b,size,ink){

  const path=node("path",{
   d:`M${a.x} ${a.y} L${b.x} ${b.y}`,
   fill:"none",
   stroke:ink,
   "stroke-width":size,
   "stroke-linecap":"round",
   "stroke-linejoin":"round",
   "stroke-opacity":opacity,
   "pointer-events":"none"
  });

  layer.append(path);
 }

 function down(event){

  if(active)return;

  if(penOnly && event.pointerType!=="pen"){
   return;
  }

  if(event.button!==0 &&
   event.pointerType==="mouse")return;

  event.preventDefault();

  const region=findRegion(event);

  if(tool==="fill" && !free){

   if(!region)return;

   remember();

   clearRegion(region);
   region.setAttribute("fill",color);

   return;
  }

  if(tool==="eraser" && !free){

   if(!region)return;

   remember();

   region.setAttribute("fill","white");
   clearRegion(region);

   return;
  }

  if(!free && !region)return;

  remember();

  const layer=makeLayer(region);

  const p=localPoint(event,layer);

  active={
   id:event.pointerId,
   layer:layer,
   last:p,
   ink:tool==="eraser"?"white":color
  };

  svg.setPointerCapture(event.pointerId);

  drawSegment(
   layer,p,p,strokeWidth(event),active.ink
  );
 }

 function move(event){

  if(!active ||
   event.pointerId!==active.id)return;

  event.preventDefault();

  const events=event.getCoalescedEvents?
   event.getCoalescedEvents():[event];

  for(const e of events.length?events:[event]){

   const p=localPoint(e,active.layer);

   drawSegment(
    active.layer,
    active.last,
    p,
    strokeWidth(e),
    active.ink
   );

   active.last=p;
  }
 }

 function up(event){

  if(!active ||
   event.pointerId!==active.id)return;

  active=null;

  if(svg.hasPointerCapture(event.pointerId)){
   svg.releasePointerCapture(event.pointerId);
  }
 }

 function selectTool(value){

  tool=value;

  container.querySelectorAll("[data-tool]")
  .forEach(b=>{
   b.classList.toggle(
    "active",b.dataset.tool===tool
   );
  });
 }

 function selectColor(value){

  color=value;

  $("artColor").value=value;

  container.querySelectorAll(".color-swatch")
  .forEach(b=>{
   b.classList.toggle(
    "selected",b.dataset.color===color
   );
  });
 }

 try{
  const saved=localStorage.getItem(storageKey);
  if(saved)svg.innerHTML=saved;
 }catch(e){}

 prepare();

 svg.addEventListener("pointerdown",down);
 svg.addEventListener("pointermove",move);
 svg.addEventListener("pointerup",up);
 svg.addEventListener("pointercancel",up);
 svg.addEventListener("lostpointercapture",up);

 svg.addEventListener("contextmenu",e=>
  e.preventDefault());

 $("artTools").querySelectorAll("[data-tool]")
 .forEach(b=>{
  if(free && b.dataset.tool==="fill"){
   b.disabled=true;
  }
  b.onclick=()=>selectTool(b.dataset.tool);
 });

 palette.forEach(c=>{

  const button=document.createElement("button");

  button.className="color-swatch";
  button.style.background=c;
  button.dataset.color=c;
  button.title=c;
  button.setAttribute("aria-label",c);
  button.onclick=()=>selectColor(c);

  $("artPalette").append(button);
 });

 $("artColor").oninput=e=>
  selectColor(e.target.value);

 $("artWidth").oninput=e=>
  width=Number(e.target.value);

 $("artOpacity").oninput=e=>
  opacity=Number(e.target.value)/100;

 $("artPenOnly").onchange=e=>
  penOnly=e.target.checked;

 $("artPressure").onchange=e=>
  pressure=e.target.checked;

 $("artUndo").onclick=()=>{

  if(!history.length)return;

  future.push(snapshot());
  restore(history.pop());
 };

 $("artRedo").onclick=()=>{

  if(!future.length)return;

  history.push(snapshot());
  restore(future.pop());
 };

 $("artZoomIn").onclick=()=>{
  zoom=Math.min(4,zoom+.25);
  applyZoom();
 };

 $("artZoomOut").onclick=()=>{
  zoom=Math.max(1,zoom-.25);
  applyZoom();
 };

 $("artReset").onclick=()=>{

  if(!confirm(t(
   "¿Limpiar todo el dibujo?",
   "Clear the entire drawing?"
  )))return;

  remember();

  const temp=document.createElement("div");

  temp.innerHTML=drawing.svg;

  restore(temp.querySelector("svg").innerHTML);
 };

 $("artSave").onclick=save;

 $("artExit").onclick=()=>{
  save();
  document.body.classList.remove("art-mode");
  onExit();
 };

 $("artDownload").onclick=()=>{

  const copy=svg.cloneNode(true);

  copy.removeAttribute("style");
  copy.setAttribute("xmlns",NS);
  copy.setAttribute("width","1200");
  copy.setAttribute("height","1200");

  const data=new XMLSerializer()
   .serializeToString(copy);

  const blob=new Blob([data],{
   type:"image/svg+xml;charset=utf-8"
  });

  const url=URL.createObjectURL(blob);

  const image=new Image();

  image.onload=()=>{

   const output=document.createElement("canvas");

   output.width=1200;
   output.height=1200;

   const ctx=output.getContext("2d");

   ctx.fillStyle="white";
   ctx.fillRect(0,0,1200,1200);
   ctx.drawImage(image,0,0,1200,1200);

   URL.revokeObjectURL(url);

   output.toBlob(file=>{

    if(!file)return;

    const downloadURL=URL.createObjectURL(file);

    const a=document.createElement("a");

    a.href=downloadURL;
    a.download=drawing.id+".png";

    document.body.append(a);
    a.click();
    a.remove();

    setTimeout(()=>
     URL.revokeObjectURL(downloadURL),2000);

   },"image/png");
  };

  image.onerror=()=>{
   URL.revokeObjectURL(url);
   status(t("Error al exportar","Export error"));
  };

  image.src=url;
 };

 selectTool(tool);
 selectColor(color);

};

})();
