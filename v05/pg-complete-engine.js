/* Pequeños Genios: ampliación curricular y talleres de aplicación.
   Conserva los identificadores de las lecciones existentes. */
(function(w){
"use strict";
const rows=[w.PG_COMPLETE_SPANISH,w.PG_COMPLETE_ENGLISH,w.PG_COMPLETE_SCIENCE,w.PG_COMPLETE_HISTORY,w.PG_COMPLETE_LOGIC,w.PG_COMPLETE_ART,w.PG_COMPLETE_LIFE].join("\n").trim().split("\n");
const shuffle=items=>{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const tr=v=>typeof v==="object"&&v!==null?String(v.es??v.en??""):String(v??"");
function question(prompt,answer,alternatives,explanation){
 answer=tr(answer);const options=shuffle([...new Set([answer,...alternatives.map(tr).filter(Boolean)])].slice(0,4));
 return {question:prompt,answer,options,correct:options.indexOf(answer),explanation};
}
const group={};
for(const line of rows){
 const [course,level,...cells]=line.split("|");const k=course+":"+level;
 for(const cell of cells){const [title,theory,example,prompt,answer,...wrong]=cell.split("~");
  if(!title||!theory||!example||!prompt||!answer||wrong.length<2)throw Error("Lección incompleta: "+k);
  (group[k]??=[]).push({course,level:Number(level),title,theory,example,prompt,answer,wrong});
 }
}
function apply(x){return question(x.prompt,x.answer,x.wrong,"Respuesta: "+x.answer+". "+x.theory+" Ejemplo: "+x.example)}
function concept(x,others){return question("¿Qué concepto corresponde a esta explicación? "+x.theory,x.title,others.map(y=>y.title),x.theory+" Ejemplo: "+x.example)}
function rule(x,others){return question("¿Qué explicación corresponde a "+x.title+"?",x.theory,others.map(y=>y.theory),x.theory+" Ejemplo: "+x.example)}
function example(x,others){return question("¿Cuál es el ejemplo estudiado de "+x.title+"?",x.example,others.map(y=>y.example),x.theory+" Ejemplo: "+x.example)}
function error(x){return question("Al resolver este ejercicio, ¿cuál respuesta es correcta? "+x.prompt,x.answer,x.wrong,"Comprueba con la regla: "+x.theory+" Respuesta: "+x.answer)}
function distinct(x,arr){return arr.filter(y=>y!==x&&y.title!==x.title&&y.theory!==x.theory&&y.example!==x.example)}
function lesson(x,i,others){
 const variations=[()=>apply(x),()=>concept(x,others),()=>rule(x,others),()=>example(x,others),()=>error(x)];
 return {id:"pg-new-"+x.course+"-"+x.level+"-"+(i+1),course:x.course,level:x.level,order:1300+i,title:x.title,objective:"Comprender, explicar y aplicar "+x.title.toLowerCase()+".",theory:x.theory,example:x.example+"\nEjercicio resuelto: "+x.prompt+" Respuesta: "+x.answer+".",steps:["Identifica el concepto: "+x.title+".","Aplica esta regla: "+x.theory,"Observa el ejemplo: "+x.example,"Resuelve: "+x.prompt,"Comprueba: "+x.answer+". "+x.theory],hint:x.theory,generator:()=>variations[Math.floor(Math.random()*variations.length)]()};
}
const authored=[];
for(const [k,items] of Object.entries(group)){const course=items[0].course;const pool=Object.values(group).flat().filter(x=>x.course===course);items.forEach((x,i)=>authored.push(lesson(x,i,distinct(x,pool))))}
w.PG_AUTHORED_LESSONS=authored;
w.PG_buildPractice=function(base){
 const activities=[];
 for(const course of w.EDU_COURSES){
  if(course.id.startsWith("math-"))continue;
  for(let level=1;level<=6;level++){
   const old=base.filter(l=>l.course===course.id&&l.level===level);
   const items=group[course.id+":"+level]||[];
   if(!items.length||!old.length)continue;
   const pool=Object.values(group).flat().filter(x=>x.course===course.id);
   const prior=old.filter(l=>typeof l.generator==="function");
   const ideas=[...items.map(x=>({title:x.title,theory:x.theory,example:x.example})),...prior.filter(l=>!l.id.startsWith("pg-new-")).map(l=>({title:tr(l.title),theory:tr(l.theory),example:tr(l.example)}))];
   const plans=[
    ["Reconocer y explicar conceptos","Distingue las ideas principales mediante sus definiciones.",x=>concept(x,distinct(x,pool))],
    ["Aplicar las reglas","Selecciona la regla que explica cada situación y comprueba su significado.",x=>rule(x,distinct(x,pool))],
    ["Analizar ejemplos","Relaciona una situación concreta con el concepto estudiado.",x=>example(x,distinct(x,pool))],
    ["Resolver problemas","Aplica lo aprendido a una pregunta concreta y revisa la respuesta.",apply],
    ["Detectar y corregir errores","Compara posibles respuestas, elimina las incorrectas y justifica la correcta.",error],
    ["Repaso acumulativo","Recupera los conocimientos del nivel y practica distintos tipos de preguntas.",null],
    ["Preparación para la evaluación","Practica sin mirar la teoría y explica después tus resultados.",null],
    ["Integración de conocimientos","Combina conceptos del nivel mediante preguntas de las lecciones estudiadas.",null]
   ];
   // Keep old optional workshop IDs for existing student records, even after thematic expansion.
   const original=old.filter(l=>!/^pg-new-(?:history-(?:ancient|geography)|science-nature|science-biology|science-anatomy|science-chemistry|science-physics|spanish-grammar|english-grammar)-[1-6]-[3-8]$/.test(l.id));
   const count=Math.max(0,9-original.length);
   for(let j=0;j<count;j++){
    const [title,objective,fn]=plans[j%plans.length];
    const x=items[j%items.length];
    const guide=ideas.slice(0,4).map(y=>y.title+": "+y.theory).join("\n");
    const examples=items.map(y=>y.example+" Ejercicio: "+y.prompt+" Respuesta: "+y.answer+".").join("\n");
    const focus=fn?items.map(y=>()=>fn(y)):[];
    const mixed=prior.map(y=>()=>y.generator("es"));
    const generators=shuffle([...focus,...mixed,...items.flatMap(y=>[()=>apply(y),()=>concept(y,distinct(y,pool)),()=>rule(y,distinct(y,pool)),()=>example(y,distinct(y,pool))])]);
    let cursor=0;
    activities.push({id:"pg-workshop-"+course.id+"-"+level+"-"+(j+1),course:course.id,level,order:2000+j,title:"Taller: "+title,objective,theory:guide,example:examples,steps:["Lee y explica las reglas del nivel con tus palabras.","Estudia este ejemplo: "+x.example,"Intenta resolver: "+x.prompt,"Verifica: "+x.answer+". "+x.theory,"Practica los otros conceptos y revisa cualquier error."],hint:x.theory,generator:()=>generators[(cursor++)%generators.length]()});
   }
  }
 }
 return activities;
};
})(window);
