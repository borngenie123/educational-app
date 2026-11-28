
"use strict";

(() => {

const region=(shape,attrs)=>
 `<${shape} ${attrs} data-region="true"
 fill="#ffffff" stroke="#252535"
 stroke-width="2" stroke-linejoin="round"/>`;

const path=d=>region("path",`d="${d}"`);

const circle=(x,y,r)=>region("circle",
 `cx="${x}" cy="${y}" r="${r}"`);

const ellipse=(x,y,rx,ry)=>region("ellipse",
 `cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"`);

const rect=(x,y,w,h,r=0)=>region("rect",
 `x="${x}" y="${y}" width="${w}"
 height="${h}" rx="${r}"`);

const polygon=points=>region("polygon",
 `points="${points}"`);

const line=d=>
 `<path d="${d}" fill="none"
 stroke="#252535" stroke-width="2"
 stroke-linecap="round"
 pointer-events="none"/>`;

const svg=content=>
 `<svg xmlns="http://www.w3.org/2000/svg"
 viewBox="0 0 400 400"
 preserveAspectRatio="xMidYMid meet">
 ${content}
 </svg>`;

function flower(){

 let s=path("M192 200 L208 200 L208 360 L192 360Z");

 s+=path("M192 310 Q100 220 65 280 Q110 340 192 310Z");
 s+=path("M208 290 Q300 200 340 260 Q300 320 208 290Z");

 for(let i=0;i<8;i++){
  s+=`<g transform="rotate(${i*45} 200 150)">
  ${ellipse(200,83,28,50)}
  </g>`;
 }

 s+=circle(200,150,42);
 return svg(s);
}

function butterfly(){

 let s="";

 for(const side of [1,-1]){
  s+=`<g transform="translate(200 0) scale(${side} 1)">`;

  s+=path("M0 190 Q30 35 140 55 Q210 110 100 210 Q165 280 95 335 Q25 355 0 220Z");
  s+=ellipse(80,135,38,55);
  s+=circle(115,100,17);
  s+=ellipse(72,265,32,42);
  s+=circle(110,285,14);

  s+="</g>";
 }

 s+=ellipse(200,220,16,105);
 s+=circle(200,100,23);
 s+=line("M190 80 Q160 35 140 55");
 s+=line("M210 80 Q240 35 260 55");

 return svg(s);
}

function castle(){

 let s=rect(0,315,400,85);

 s+=rect(105,140,190,175);
 s+=rect(40,105,80,210);
 s+=rect(280,105,80,210);

 s+=polygon("25,105 80,25 135,105");
 s+=polygon("265,105 320,25 375,105");

 s+=rect(155,75,90,65);
 s+=polygon("140,75 200,10 260,75");

 for(let i=0;i<3;i++){
  s+=rect(130+i*55,175,30,48,12);
 }

 s+=rect(65,145,30,50,12);
 s+=rect(305,145,30,50,12);

 s+=path("M170 315 V265 Q200 215 230 265 V315Z");
 s+=line("M200 240 V315");

 for(let i=0;i<4;i++){
  s+=line(`M105 ${230+i*20} H170`);
  s+=line(`M230 ${230+i*20} H295`);
 }

 return svg(s);
}

function car(){

 let s=rect(0,320,400,80);

 s+=path("M30 240 L65 180 L110 180 L155 105 L270 105 L325 180 L365 205 L380 275 L20 275Z");

 s+=polygon("165,120 195,120 195,175 130,175");
 s+=polygon("210,120 260,120 305,175 210,175");

 s+=rect(110,195,100,65,5);
 s+=rect(210,195,100,65,5);

 s+=rect(175,205,25,8,3);
 s+=rect(275,205,25,8,3);

 s+=rect(30,220,40,20,5);
 s+=rect(340,215,30,20,5);

 for(const x of [95,305]){
  s+=circle(x,275,43);
  s+=circle(x,275,25);
  s+=circle(x,275,10);
 }

 return svg(s);
}

function dinosaur(){

 let s=path("M145 225 Q50 180 15 230 Q55 260 150 275Z");

 s+=path("M110 235 Q105 155 220 150 Q290 165 290 245 Q270 310 180 300 Q120 290 110 235Z");

 s+=path("M235 190 Q220 100 265 65 Q320 25 360 85 L380 120 Q365 160 295 150 L285 235Z");

 s+=path("M140 265 L175 265 L170 355 L120 355Z");
 s+=path("M230 265 L265 265 L280 355 L230 355Z");

 for(let i=0;i<5;i++){
  s+=polygon(`${115+i*25},165 ${130+i*25},125 ${145+i*25},165`);
 }

 s+=circle(320,95,17);
 s+=circle(325,95,7);

 s+=line("M330 130 Q350 140 370 125");

 s+=ellipse(175,210,25,15);
 s+=ellipse(225,235,30,20);
 s+=ellipse(155,260,18,12);

 return svg(s);
}

function space(){

 let s=rect(0,0,400,400);

 s+=circle(305,95,55);
 s+=ellipse(305,95,85,13);

 for(let i=0;i<12;i++){
  const x=20+(i*73)%360;
  const y=15+(i*47)%340;

  s+=polygon(
   `${x},${y-8} ${x+3},${y-3}
   ${x+8},${y} ${x+3},${y+3}
   ${x},${y+8} ${x-3},${y+3}
   ${x-8},${y} ${x-3},${y-3}`
  );
 }

 s+=path("M150 250 Q130 135 200 55 Q270 135 250 250Z");

 s+=path("M150 210 L100 290 L150 270Z");
 s+=path("M250 210 L300 290 L250 270Z");

 s+=circle(200,150,33);
 s+=circle(200,150,23);

 s+=rect(165,250,70,30,4);

 s+=path("M170 280 Q140 330 200 385 Q260 330 230 280Z");
 s+=path("M185 280 Q175 325 200 350 Q225 325 215 280Z");

 return svg(s);
}

function city(){

 let s=rect(0,0,400,400);

 s+=circle(310,65,40);

 const buildings=[
 [10,145,65,205],
 [80,95,70,255],
 [155,175,65,175],
 [225,45,75,305],
 [305,125,85,225]
 ];

 for(const [x,y,w,h] of buildings){

  s+=rect(x,y,w,h);

  for(let wy=y+15;wy<y+h-20;wy+=30){
   for(let wx=x+10;wx<x+w-15;wx+=22){
    s+=rect(wx,wy,13,19,2);
   }
  }

  s+=rect(x+w/2-10,y+h-30,20,30);
 }

 s+=rect(0,350,400,50);

 for(let x=10;x<400;x+=55){
  s+=rect(x,373,30,5);
 }

 return svg(s);
}

function mandala(){

 let s=circle(200,200,190);
 s+=circle(200,200,170);

 for(let i=0;i<16;i++){
  s+=`<g transform="rotate(${i*22.5} 200 200)">
  ${path("M200 200 Q155 115 200 35 Q245 115 200 200Z")}
  ${path("M200 130 Q180 100 200 65 Q220 100 200 130Z")}
  </g>`;
 }

 s+=circle(200,200,100);

 for(let i=0;i<12;i++){
  s+=`<g transform="rotate(${i*30} 200 200)">
  ${ellipse(200,140,16,36)}
  </g>`;
 }

 s+=circle(200,200,40);
 s+=circle(200,200,20);

 return svg(s);
}

function portrait(){

 let s=path("M120 70 Q200 -5 280 70 Q340 130 310 315 L90 315 Q60 130 120 70Z");

 s+=path("M160 280 Q75 290 45 395 H355 Q325 290 240 280Z");

 s+=path("M165 245 V290 Q200 330 235 290 V245Z");

 s+=ellipse(115,180,18,30);
 s+=ellipse(285,180,18,30);

 s+=path("M115 110 Q200 45 285 110 L280 205 Q270 255 200 280 Q130 255 120 205Z");

 s+=path("M105 150 Q65 50 150 30 Q230 0 285 55 Q330 95 290 160 Q270 120 250 85 Q180 140 120 120Z");

 s+=path("M150 30 Q200 10 240 30 Q215 90 120 120 Q165 75 150 30Z");

 for(const x of [155,245]){
  s+=ellipse(x,175,24,13);
  s+=circle(x,175,10);
  s+=circle(x,175,4);
 }

 s+=path("M180 232 Q200 220 220 232 Q200 250 180 232Z");

 s+=line("M180 232 H220");
 s+=line("M200 180 L190 210 L205 212");

 s+=line("M130 155 Q155 140 177 155");
 s+=line("M223 155 Q245 140 270 155");

 s+=circle(115,210,9);
 s+=circle(285,210,9);

 s+=polygon("165,285 200,320 155,345 130,290");
 s+=polygon("235,285 200,320 245,345 270,290");

 for(let i=0;i<3;i++){
  s+=circle(200,345+i*20,5);
 }

 return svg(s);
}

function advanced(){

 let s=circle(200,200,190);

 for(let i=0;i<24;i++){
  s+=`<g transform="rotate(${i*15} 200 200)">
  ${path("M200 200 Q165 110 200 12 Q235 110 200 200Z")}
  ${ellipse(200,65,8,23)}
  </g>`;
 }

 s+=circle(200,200,130);

 for(let i=0;i<16;i++){
  s+=`<g transform="rotate(${i*22.5} 200 200)">
  ${path("M200 200 Q150 125 200 75 Q250 125 200 200Z")}
  ${ellipse(200,115,9,24)}
  </g>`;
 }

 s+=circle(200,200,72);

 for(let i=0;i<8;i++){
  s+=`<g transform="rotate(${i*45} 200 200)">
  ${ellipse(200,155,13,25)}
  </g>`;
 }

 s+=circle(200,200,25);
 s+=circle(200,200,12);

 return svg(s);
}

window.DRAWINGS=[

 {id:"flower",book:"art-1",age:"3-5",
 es:"Flor de colores",en:"Colorful Flower",
 svg:flower()},

 {id:"butterfly",book:"art-2",age:"3-5",
 es:"Mariposa",en:"Butterfly",
 svg:butterfly()},

 {id:"castle",book:"art-3",age:"6-8",
 es:"Castillo encantado",en:"Enchanted Castle",
 svg:castle()},

 {id:"car",book:"art-4",age:"6-8",
 es:"Automóvil deportivo",en:"Sports Car",
 svg:car()},

 {id:"dinosaur",book:"art-5",age:"9-11",
 es:"Dinosaurio",en:"Dinosaur",
 svg:dinosaur()},

 {id:"space",book:"art-6",age:"9-11",
 es:"Aventura espacial",en:"Space Adventure",
 svg:space()},

 {id:"city",book:"art-7",age:"12-13",
 es:"Ciudad moderna",en:"Modern City",
 svg:city()},

 {id:"mandala",book:"art-8",age:"12-13",
 es:"Mandala geométrico",en:"Geometric Mandala",
 svg:mandala()},

 {id:"portrait",book:"art-9",age:"14-16",
 es:"Retrato artístico",en:"Artistic Portrait",
 svg:portrait()},

 {id:"advanced",book:"art-10",age:"14-16",
 es:"Mandala avanzado",en:"Advanced Mandala",
 svg:advanced()}

];

window.getDrawings=function(age,bookId){
 return window.DRAWINGS.filter(d=>
  (!age || d.age===age) &&
  (!bookId || d.book===bookId)
 );
};

window.getDrawing=function(id){
 return window.DRAWINGS.find(d=>d.id===id);
};

})();
