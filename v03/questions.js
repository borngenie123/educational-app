
"use strict";

(() => {

const random = (min,max) =>
 Math.floor(Math.random()*(max-min+1))+min;

const shuffle = arr => {
 const a = [...arr];
 for(let i=a.length-1;i>0;i--){
  const j=random(0,i);
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
};

function question(text,correct,wrong,explanation){
 const answer=String(correct);
 const options=shuffle([
  answer,...new Set(wrong.map(String)
  .filter(v=>v!==answer))
 ]);
 return {
  question:text,
  options:options,
  correct:options.indexOf(answer),
  answer:answer,
  explanation:explanation
 };
}

function numeric(text,result,explanation){
 return question(text,result,[
  result+1,result+3,result-2
 ],explanation);
}

function mathQuestion(book,lang){

 const es=lang!=="en";
 const n=book.number;
 let a,b,c,x,y;

 switch(n){

 case 1:
  a=random(1,9);
  return numeric(
   es?"¿Cuántas estrellas hay?\n"+"⭐".repeat(a):
   "How many stars are there?\n"+"⭐".repeat(a),
   a,es?"Cuenta cada estrella.":"Count each star."
  );

 case 2:
  a=random(1,8);
  b=a+random(1,4);
  return question(
   es?"¿Cuál número es mayor?":"Which number is greater?",
   b,[a,b-1,a-1],
   es?`${b} es mayor que ${a}.`:
   `${b} is greater than ${a}.`
  );

 case 3:
  a=random(5,40);
  b=random(2,30);
  return numeric(`${a} + ${b} = ?`,a+b,
   `${a} + ${b} = ${a+b}`);

 case 4:
  a=random(20,80);
  b=random(5,a-1);
  return numeric(`${a} − ${b} = ?`,a-b,
   `${a} − ${b} = ${a-b}`);

 case 5:
  a=random(3,12);
  b=random(3,12);
  if(random(0,1)){
   return numeric(`${a} × ${b} = ?`,a*b,
    `${a} × ${b} = ${a*b}`);
  }
  return numeric(`${a*b} ÷ ${b} = ?`,a,
   `${a*b} ÷ ${b} = ${a}`);

 case 6:
  a=random(1,4);
  b=random(1,4);
  return numeric(
   `${a}/10 + ${b}/10 = ?/10`,
   a+b,
   es?"Suma los numeradores y conserva el denominador.":
   "Add the numerators and keep the denominator."
  );

 case 7:
  a=random(2,9);
  x=random(2,15);
  b=random(3,20);
  c=a*x+b;
  return numeric(`${a}x + ${b} = ${c}. x = ?`,x,
   `x = (${c} − ${b}) ÷ ${a} = ${x}`);

 case 8:
  a=random(5,20);
  b=random(3,12);
  return numeric(
   es?`Área de un rectángulo de ${a} cm × ${b} cm (cm²)`:
   `Area of a ${a} cm × ${b} cm rectangle (cm²)`,
   a*b,`A = ${a} × ${b} = ${a*b}`
  );

 case 9:
  x=random(2,9);
  y=x+random(1,5);
  return question(
   `x² − ${x+y}x + ${x*y} = 0`,
   `${x}, ${y}`,
   [`${x+1}, ${y+1}`,
    `${-x}, ${-y}`,
    `${x}, ${-y}`],
   `(x − ${x})(x − ${y}) = 0`
  );

 case 10:
  a=random(2,6);
  b=random(1,9);
  x=random(2,8);
  return numeric(
   `f(x) = ${a}x² + ${b}. f(${x}) = ?`,
   a*x*x+b,
   `f(${x}) = ${a} × ${x*x} + ${b} = ${a*x*x+b}`
  );

 }
}

const bank={

reading:[

[
"¿Cuál es una vocal?",
"A","B|D|T",
"A es una vocal.",
"Which is a vowel?",
"A","B|D|T",
"A is a vowel."
],

[
"¿Cuál palabra representa un animal?",
"Gato","Mesa|Casa|Libro",
"El gato es un animal.",
"Which word names an animal?",
"Cat","Table|House|Book",
"A cat is an animal."
],

[
"Identifica el verbo: Ana corre.",
"corre","Ana|el|una",
"El verbo expresa la acción.",
"Identify the verb: Anna runs.",
"runs","Anna|the|a",
"The verb expresses the action."
],

[
"Luis abrió un paraguas porque llovía. ¿Por qué lo abrió?",
"Para protegerse de la lluvia",
"Para dormir|Para cocinar|Para leer",
"El paraguas protege de la lluvia.",
"Luis opened an umbrella because it was raining. Why?",
"To stay dry",
"To sleep|To cook|To read",
"An umbrella protects against rain."
],

[
"¿Cuál palabra está escrita correctamente?",
"También","Tanbién|Tambien|Tanvien",
"También lleva m antes de b y tilde.",
"Which word is spelled correctly?",
"Necessary","Neccessary|Necesary|Necessery",
"Necessary has one c and two s letters."
],

[
"¿Qué es la idea principal de un texto?",
"Su mensaje central",
"Su última palabra|Su título siempre|Su longitud",
"Es el concepto central del texto.",
"What is the main idea of a text?",
"Its central message",
"Its last word|Always its title|Its length",
"It is the central concept."
],

[
"¿Qué narrador utiliza la primera persona?",
"Yo observé el paisaje.",
"Ella observó.|Ellos caminaron.|Pedro salió.",
"La primera persona utiliza yo o nosotros.",
"Which sentence uses first-person narration?",
"I watched the landscape.",
"She watched.|They walked.|Peter left.",
"First person uses I or we."
],

[
"¿Qué recurso literario aparece en: Tus ojos son estrellas?",
"Metáfora","Hipérbole|Onomatopeya|Aliteración",
"Identifica una cosa con otra figuradamente.",
"What device is used in: Your eyes are stars?",
"Metaphor","Hyperbole|Onomatopoeia|Alliteration",
"A metaphor identifies one thing with another figuratively."
],

[
"Un personaje conoce un secreto que el lector desconoce. ¿Qué puede generar?",
"Suspenso","Rima|Aliteración|Métrica",
"Ocultar información puede generar suspenso.",
"A character knows a secret the reader does not. What can this create?",
"Suspense","Rhyme|Alliteration|Meter",
"Withholding information can create suspense."
],

[
"Rechazar un argumento atacando a quien lo presenta es:",
"Ad hominem",
"Modus ponens|Analogía válida|Deducción necesaria",
"Ataca a la persona en lugar del argumento.",
"Rejecting an argument by attacking its speaker is:",
"Ad hominem",
"Modus ponens|Valid analogy|Necessary deduction",
"It attacks the person rather than the argument."
]

],

logic:[

[
"¿Cuál figura es redonda?",
"⚪","🔺|⬜|🔶",
"El círculo no tiene esquinas.",
"Which shape is round?",
"⚪","🔺|⬜|🔶",
"A circle has no corners."
],

[
"¿Cuál es diferente?",
"🍌","🍎|🍎|🍎",
"El plátano es diferente.",
"Which is different?",
"🍌","🍎|🍎|🍎",
"The banana is different."
],

[
"Completa: 2, 4, 6, 8, ?",
"10","9|12|14",
"Cada término aumenta en dos.",
"Complete: 2, 4, 6, 8, ?",
"10","9|12|14",
"Each term increases by two."
],

[
"Si hoy es lunes, ¿qué día será pasado mañana?",
"Miércoles","Martes|Jueves|Domingo",
"Dos días después del lunes es miércoles.",
"If today is Monday, what day is it in two days?",
"Wednesday","Tuesday|Thursday|Sunday",
"Two days after Monday is Wednesday."
],

[
"Completa: 3, 9, 27, ?",
"81","54|72|90",
"Cada término se multiplica por tres.",
"Complete: 3, 9, 27, ?",
"81","54|72|90",
"Multiply each term by three."
],

[
"¿Cuántas aristas tiene un cubo?",
"12","6|8|10",
"Un cubo tiene 12 aristas.",
"How many edges does a cube have?",
"12","6|8|10",
"A cube has 12 edges."
],

[
"Todos los A son B. Ningún B es C. ¿Puede algún A ser C?",
"No","Sí|Siempre|No se puede determinar",
"A está incluido en B y B excluye a C.",
"All A are B. No B are C. Can any A be C?",
"No","Yes|Always|Cannot determine",
"A is contained in B, which excludes C."
],

[
"Probabilidad de obtener dos caras al lanzar dos monedas justas:",
"1/4","1/2|3/4|1/8",
"Hay cuatro resultados equiprobables.",
"Probability of two heads with two fair coins:",
"1/4","1/2|3/4|1/8",
"There are four equally likely outcomes."
],

[
"Si P implica Q y Q es falso, ¿qué se deduce?",
"P es falso",
"P es verdadero|Q es verdadero|Nada",
"Es la regla modus tollens.",
"If P implies Q and Q is false, what follows?",
"P is false",
"P is true|Q is true|Nothing",
"This is modus tollens."
],

[
"Completa: 2, 6, 12, 20, 30, ?",
"42","36|40|48",
"Las diferencias son 4, 6, 8, 10 y 12.",
"Complete: 2, 6, 12, 20, 30, ?",
"42","36|40|48",
"The differences are 4, 6, 8, 10 and 12."
]

],

science:[

[
"¿Qué animal ladra?",
"Perro","Gato|Pez|Vaca",
"El perro ladra.",
"Which animal barks?",
"Dog","Cat|Fish|Cow",
"A dog barks."
],

[
"¿Qué necesitan las plantas para la fotosíntesis?",
"Luz","Plástico|Piedras|Metal",
"La luz proporciona energía.",
"What do plants need for photosynthesis?",
"Light","Plastic|Rocks|Metal",
"Light provides energy."
],

[
"¿Qué órgano bombea la sangre?",
"Corazón","Pulmón|Estómago|Cerebro",
"El corazón impulsa la sangre.",
"Which organ pumps blood?",
"Heart","Lung|Stomach|Brain",
"The heart pumps blood."
],

[
"¿Cuál planeta está más cerca del Sol?",
"Mercurio","Marte|Venus|Tierra",
"Mercurio es el primer planeta.",
"Which planet is closest to the Sun?",
"Mercury","Mars|Venus|Earth",
"Mercury is the first planet."
],

[
"¿Cuál es un productor en un ecosistema?",
"Hierba","León|Lobo|Águila",
"La hierba produce materia orgánica mediante fotosíntesis.",
"Which is a producer in an ecosystem?",
"Grass","Lion|Wolf|Eagle",
"Grass produces organic matter through photosynthesis."
],

[
"¿Qué cambio convierte un líquido en gas?",
"Vaporización",
"Fusión|Solidificación|Condensación",
"La vaporización transforma líquido en gas.",
"What change converts liquid into gas?",
"Vaporization",
"Melting|Freezing|Condensation",
"Vaporization changes liquid into gas."
],

[
"¿Qué orgánulo produce gran parte del ATP celular?",
"Mitocondria",
"Ribosoma|Núcleo|Lisosoma",
"La mitocondria realiza la respiración aeróbica.",
"Which organelle produces much of a cell's ATP?",
"Mitochondrion",
"Ribosome|Nucleus|Lysosome",
"Mitochondria perform aerobic respiration."
],

[
"¿Qué indica el número atómico?",
"Número de protones",
"Número de neutrones|Masa molecular|Número de enlaces",
"Los protones determinan el elemento.",
"What does atomic number indicate?",
"Number of protons",
"Number of neutrons|Molecular mass|Number of bonds",
"Protons determine the element."
],

[
"Una fuerza neta de 20 N actúa sobre 5 kg. ¿Cuál es la aceleración?",
"4 m/s²","100 m/s²|25 m/s²|15 m/s²",
"a = F/m = 20/5 = 4 m/s².",
"A net force of 20 N acts on 5 kg. What is the acceleration?",
"4 m/s²","100 m/s²|25 m/s²|15 m/s²",
"a = F/m = 20/5 = 4 m/s²."
],

[
"En un cruce Aa × Aa, ¿cuál es la probabilidad de obtener aa?",
"25%","50%|75%|100%",
"Los genotipos posibles son AA, Aa, Aa y aa.",
"In an Aa × Aa cross, what is the probability of aa?",
"25%","50%|75%|100%",
"Possible genotypes are AA, Aa, Aa and aa."
]

],

knowledge:[

[
"¿Qué usamos para ver?",
"Ojos","Manos|Pies|Rodillas",
"Los ojos permiten la visión.",
"What do we use to see?",
"Eyes","Hands|Feet|Knees",
"Eyes allow us to see."
],

[
"¿Quién ayuda a apagar incendios?",
"Bombero","Panadero|Pintor|Músico",
"Los bomberos combaten incendios.",
"Who helps put out fires?",
"Firefighter","Baker|Painter|Musician",
"Firefighters fight fires."
],

[
"¿En qué país está París?",
"Francia","Italia|Canadá|Japón",
"París es la capital de Francia.",
"In which country is Paris?",
"France","Italy|Canada|Japan",
"Paris is the capital of France."
],

[
"¿Qué instrumento permite observar objetos muy pequeños?",
"Microscopio",
"Brújula|Termómetro|Reloj",
"El microscopio amplía objetos pequeños.",
"Which instrument helps observe very small objects?",
"Microscope",
"Compass|Thermometer|Clock",
"A microscope magnifies small objects."
],

[
"¿Cuál es el océano más extenso?",
"Pacífico","Atlántico|Índico|Ártico",
"El Pacífico tiene la mayor superficie.",
"Which is the largest ocean?",
"Pacific","Atlantic|Indian|Arctic",
"The Pacific has the largest area."
],

[
"¿Qué civilización desarrolló la escritura cuneiforme?",
"Sumeria","Inca|Azteca|Vikinga",
"La escritura cuneiforme surgió en Mesopotamia.",
"Which civilization developed cuneiform writing?",
"Sumerian","Inca|Aztec|Viking",
"Cuneiform originated in Mesopotamia."
],

[
"¿Qué tecnología impulsó la primera Revolución Industrial?",
"Máquina de vapor",
"Internet|Teléfono móvil|Satélite",
"La energía de vapor impulsó la mecanización.",
"What technology drove the first Industrial Revolution?",
"Steam engine",
"Internet|Mobile phone|Satellite",
"Steam power drove mechanization."
],

[
"Si los precios aumentan y el ingreso permanece igual, ¿qué sucede?",
"Disminuye el poder adquisitivo",
"Aumenta el poder adquisitivo|Nada|Desaparecen los impuestos",
"Con el mismo ingreso se pueden comprar menos bienes.",
"If prices rise and income stays constant, what happens?",
"Purchasing power falls",
"Purchasing power rises|Nothing|Taxes disappear",
"The same income buys fewer goods."
],

[
"¿En qué año se fundó la Organización de las Naciones Unidas?",
"1945","1918|1939|1960",
"La ONU fue fundada en 1945.",
"In which year was the United Nations founded?",
"1945","1918|1939|1960",
"The UN was founded in 1945."
],

[
"Una inversión de $1000 crece 10% anual compuesto durante dos años. ¿Cuál es su valor?",
"$1210","$1200|$1100|$1220",
"1000 × 1.10² = 1210.",
"A $1000 investment grows at 10% annually, compounded for two years. What is its value?",
"$1210","$1200|$1100|$1220",
"1000 × 1.10² = 1210."
]

]

};

window.getQuestions=function(bookId,lang="es",count=10){

 const book=window.getBook(bookId);

 if(!book || book.category==="art"){
  return [];
 }

 if(book.category==="math"){
  const result=[];
  const used=new Set();

  for(let i=0;i<500 && result.length<count;i++){
   const q=mathQuestion(book,lang);

   if(q && !used.has(q.question)){
    used.add(q.question);
    result.push(q);
   }
  }

  return result;
 }

 const row=bank[book.category]?.[book.number-1];

 if(!row)return [];

 const offset=lang==="en"?4:0;

 return [
  question(
   row[offset],
   row[offset+1],
   row[offset+2].split("|"),
   row[offset+3]
  )
 ];

};

})();
