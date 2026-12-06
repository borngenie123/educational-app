/* Foundational vocabulary: exact concepts, source-linked word origins, course glossary. */
(function(w){
"use strict";
const parse=(raw,subject)=>Object.fromEntries(raw.split("\n").map(line=>{
 const cells=line.split("|");
 const [id,title,definition]=cells;
 const [origin,purpose,example,terms]=subject?cells.slice(3):["",...cells.slice(3)];
 return [id,{id,title,definition,origin,purpose,example,terms:terms.split(";").map(x=>{const i=x.indexOf(":");return {term:x.slice(0,i),definition:x.slice(i+1)}})}]
}));
const subjects=parse(w.PG_FOUNDATION_SUBJECTS,true),courses=parse(w.PG_FOUNDATION_COURSES,false);
const normalize=x=>String(x??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const tr=x=>x==null?"":typeof x==="object"?String(x.es??x.en??""):String(x);
const origins={
 "historia":["Del latín historia, del griego historía; asociado a conocer mediante indagación.","historia"],
 "historia y geografia":["Historia procede del latín historia y del griego historía; geografía, del griego geōgraphía a través del latín.","historia"],
 "prehistoria":["Pre- indica anterioridad; historia designa aquí el periodo con documentación escrita. El límite depende de cada región.","prehistoria"],
 "historia antigua y prehistoria":["Prehistoria se forma con pre- (anterioridad) e historia. No significa ausencia de pasado humano.","prehistoria"],
 "arqueologia":["Del griego archaiología, relacionado con la antigüedad; en uso moderno investiga sociedades a partir de restos materiales.","arqueología"],
 "cronologia":["Crono- se relaciona con el tiempo y -logía con estudio o tratado.","cronología"],
 "geografia":["Del latín geographia, del griego geōgraphía: raíces relacionadas con Tierra y descripción.","geografía"],
 "algebra":["Del árabe clásico al-jabr, a través del latín tardío, asociado a la reducción o restauración en el cálculo.","álgebra"],
 "biologia":["Del francés biologie, formado con el griego bíos (vida) y -logía (estudio).","biología"],
 "aritmetica":["Del latín arithmetica y del griego arithmētikḗ, relacionado con arithmós, número.","aritmético"],
 "geometria":["De raíces griegas geo- (Tierra) y -metría (medición). El significado matemático actual es más amplio.","geometría"],
 "trigonometria":["De elementos relacionados con triángulo y medición; estudia relaciones angulares y métricas.","trigonometría"],
 "ortografia":["Del griego orthographía a través del latín: orto- se relaciona con lo correcto y -grafía con escritura.","ortografía"],
 "anatomia":["Del griego anatomḗ a través del latín, relacionado con disección o separación mediante cortes.","anatomía"],
 "astronomia":["Del griego astronomía a través del latín; raíces relacionadas con astros y reglas o leyes.","astronomía"],
 "algoritmo":["Nombre relacionado históricamente con el matemático al-Juarismi, a través de formas latinizadas.","algoritmo"],
 "etimologia":["Del latín etymologia, del griego etymología. Estudia el origen y la evolución formal y semántica de palabras.","etimología"],
 "porcentaje":["Formación transparente a partir de por ciento; expresa una relación por cada cien unidades.","porcentaje"],
 "precalculo":["Pre- indica anterioridad o preparación: conocimientos previos al cálculo.","precálculo"]
};
const explicit=[
 ["historia","Investigación del pasado humano mediante preguntas, comparación de fuentes y explicaciones revisables."],
 ["prehistoria","Periodos de sociedades anteriores a sus registros escritos disponibles; también se investigan mediante restos y otras evidencias."],
 ["arqueologia","Disciplina que estudia sociedades mediante sus huellas materiales, como herramientas, edificios y cerámica."],
 ["cronologia","Organización de hechos según sus fechas o su sucesión temporal."],
 ["fuente primaria","Evidencia directamente vinculada con la época o fenómeno estudiado; su valor depende de la pregunta de investigación."],
 ["fuente secundaria","Estudio o interpretación que analiza evidencias y conocimientos anteriores."],
 ["datacion","Estimación de la fecha o edad de un material, objeto o acontecimiento."],
 ["vestigio","Huella o resto que permanece de una actividad o proceso anterior."],
 ["sedentarismo","Establecimiento relativamente permanente de grupos humanos en un lugar; no equivale automáticamente a agricultura."],
 ["nomadismo","Forma de vida con desplazamientos periódicos de residencia relacionados con necesidades y estrategias de subsistencia."],
 ["paleolitico","Periodo de la prehistoria caracterizado convencionalmente por tecnologías tempranas de piedra tallada; sus fechas varían por región."],
 ["neolitico","Categoría arqueológica asociada en muchas regiones a nuevas prácticas de producción de alimentos y tecnología; su cronología varía."],
 ["edad de piedra","Clasificación arqueológica de periodos en los que herramientas de piedra son evidencia tecnológica importante."],
 ["registro escrito","Información conservada mediante un sistema de escritura."],
 ["tradicion oral","Transmisión de relatos, prácticas o conocimientos de viva voz entre personas y generaciones."],
 ["estratigrafia","Estudio de capas y relaciones entre depósitos; permite reconstruir secuencias de formación."],
 ["carbono 14","Isótopo radiactivo empleado en datación de ciertos restos orgánicos dentro de límites del método."],
 ["hipotesis","Explicación o propuesta que puede examinarse con evidencia; no equivale a certeza."],
 ["interpretacion","Explicación del sentido o significado de evidencias, basada en razonamiento y contexto."],
 ["causalidad","Relación en la que un factor contribuye a producir un resultado; no se demuestra solo por coincidencia."],
 ["evidencia","Información o indicios que permiten evaluar si una afirmación está respaldada."],
 ["etimologia","Estudio del origen, formación y evolución histórica de las palabras. El significado original puede diferir del actual."],
 ["concepto","Idea que representa una clase, relación o propiedad y permite comprenderla."],
 ["definicion","Explicación del significado de un término en un contexto determinado."],
 ["teoria","Conjunto organizado de explicaciones o principios; su sentido preciso depende de la disciplina."],
 ["variable","Símbolo o cantidad que puede tomar distintos valores según el problema."],
 ["ecuacion","Igualdad entre expresiones matemáticas; resolverla busca valores que hacen verdadera esa igualdad."],
 ["coeficiente","Factor que multiplica una variable o expresión, por ejemplo 3 en 3x."],
 ["exponente","En una potencia, indica cómo se aplica la operación de elevar la base."],
 ["polinomio","Expresión formada por suma de términos con potencias enteras no negativas de variables y sus coeficientes."],
 ["desigualdad","Comparación de expresiones mediante símbolos como menor que o mayor que."],
 ["raiz cuadrada","Raíz principal no negativa de un número no negativo, cuyo cuadrado es el número."],
 ["proporcion","Igualdad entre dos razones en matemáticas; también expresa relación cuantitativa según contexto."],
 ["fraccion","Expresión a/b con b distinto de cero; representa un cociente."],
 ["divisor","Número o expresión por la que se divide; no puede ser cero en división numérica."],
 ["numerador","Parte superior de una fracción."],
 ["denominador","Parte inferior de una fracción, distinta de cero."],
 ["incognita","Valor desconocido que se busca determinar bajo condiciones dadas."],
 ["funcion","Relación que asigna exactamente una salida a cada entrada de su dominio."],
 ["dominio","Conjunto de entradas permitidas para una función."],
 ["recorrido","Conjunto de salidas efectivamente producidas por una función."],
 ["adn","Ácido desoxirribonucleico, molécula que conserva información hereditaria."],
 ["arn","Ácido ribonucleico, molécula con funciones en expresión y regulación de información genética, entre otras."],
 ["atp","Adenosín trifosfato, molécula que participa en transferencias de energía celular."],
 ["ph","Medida logarítmica relacionada con la actividad de iones hidrógeno."],
 ["rgb","Red, Green, Blue: modelo aditivo basado en luz roja, verde y azul."],
 ["cmyk","Cyan, Magenta, Yellow, Key: modelo de impresión que combina cian, magenta, amarillo y negro."],
 ["html","HyperText Markup Language, lenguaje de marcado para estructurar documentos web."],
 ["css","Cascading Style Sheets, lenguaje que describe presentación de documentos."],
 ["cpu","Central Processing Unit, unidad central de procesamiento."],
 ["ram","Random Access Memory, memoria de acceso aleatorio usada como memoria de trabajo."],
 ["url","Uniform Resource Locator, dirección que identifica la ubicación de un recurso."],
 ["dns","Domain Name System, sistema que relaciona nombres de dominio con datos de red."],
 ["https","Protocolo HTTP protegido mediante TLS para comunicación web."],
 ["dom","Document Object Model, representación estructurada de un documento accesible mediante programación."],
 ["flujo de efectivo","Diferencia entre entradas y salidas monetarias durante un periodo."],
 ["apalancamiento","Uso de deuda u otros mecanismos para aumentar exposición; puede amplificar pérdidas y ganancias."],
 ["garantia","Activo o compromiso que respalda el cumplimiento de una obligación."],
 ["interes compuesto","Interés calculado sobre capital y, según condiciones, intereses previamente acumulados."],
 ["amortizacion","Reducción progresiva de una obligación mediante pagos según condiciones del préstamo."]
].map(([term,definition])=>({term,definition,source:"Definición pedagógica"}));
function getSubject(id){return subjects[id]}
function getCourse(id){return courses[id]}
function enrich(e){const origin=origins[normalize(e.term)];return {...e,origin:origin?.[0]||"",sourceUrl:origin?"https://dle.rae.es/"+encodeURIComponent(origin[1]):""}}
function build(lessons){
 const global=new Map();
 const local={};
 function put(map,e){let k=normalize(e.term);if(!k||!e.definition)return;if(!map.has(k))map.set(k,enrich(e))}
 for(const e of explicit)put(global,e);
 for(const x of Object.values(subjects)){put(global,{term:x.title,definition:x.definition});for(const e of x.terms)put(global,e)}
 for(const c of Object.values(courses)){
  const m=local[c.id]=new Map();
  put(m,{term:c.title,definition:c.definition});
  for(const e of c.terms)put(m,e);
  const s=subjects[c.id.split("-")[0]];
  if(s){put(m,{term:s.title,definition:s.definition});for(const e of s.terms)put(m,e)}
  if(c.id.startsWith("history-"))for(const e of explicit.slice(0,20))put(m,e);
 }
 for(const l of lessons){
  if(!local[l.course]||l.reviewBank||/test|review|workshop/.test(l.id))continue;
  const term=tr(l.title),definition=tr(l.theory);
  if(term&&definition)put(local[l.course],{term,definition,example:tr(l.example),source:"Teoría de la lección",lessonId:l.id,level:l.level});
 }
 return {
  course:id=>[...(local[id]?.values()||[])].sort((a,b)=>a.term.localeCompare(b.term,"es")),
  relevant(l,q){
   const c=courses[l.course],s=subjects[l.course.split("-")[0]], map=new Map();
   const text=normalize([tr(l.title),tr(l.theory),tr(l.example),tr(l.hint),...(l.steps??[]).map(tr),q?tr(q.question):"",...(q?.options??[]).map(tr)].join(" "));
   const exact=normalize(tr(l.title));
   const tokens=" "+text+" ";
   const found=[...(local[l.course]?.values()||[]),...global.values()].filter(e=>{const k=normalize(e.term);return k.length>2&&tokens.includes(" "+k+" ")});
   const own={term:tr(l.title),definition:tr(l.theory),example:tr(l.example)};
   if(!l.reviewBank&&!/test|review|workshop/.test(l.id))put(map,own);
   for(const e of found)if(normalize(e.term)!==exact)put(map,e);
   if(c)for(const e of c.terms)put(map,e);
   if(s)put(map,{term:s.title,definition:s.definition});
   return [...map.values()];
  },
  count:()=>Object.values(local).reduce((n,m)=>n+m.size,0)
 };
}
w.PG_FOUNDATIONS={subjects,courses,getSubject,getCourse,build,normalize,origin:term=>origins[normalize(term)]||null};
})(window);
