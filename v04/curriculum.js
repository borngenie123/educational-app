
"use strict";

(() => {

window.EDU_VERSION="0.4";

window.EDU_LEVELS=[
 {
  id:1,
  es:"Fundamentos",
  en:"Foundations",
  color:"#22a66f",
  mastery:90
 },
 {
  id:2,
  es:"Principiante",
  en:"Beginner",
  color:"#429bdb",
  mastery:90
 },
 {
  id:3,
  es:"Intermedio",
  en:"Intermediate",
  color:"#6355db",
  mastery:90
 },
 {
  id:4,
  es:"Avanzado",
  en:"Advanced",
  color:"#dc943b",
  mastery:90
 },
 {
  id:5,
  es:"Dominio",
  en:"Mastery",
  color:"#d65576",
  mastery:90
 }
];

window.EDU_SUBJECTS=[

 {
  id:"math",
  icon:"🔢",
  es:"Matemáticas",
  en:"Mathematics",
  color:"#dce8ff",
  courses:[
   ["numbers","Números","Numbers"],
   ["arithmetic","Aritmética","Arithmetic"],
   ["fractions","Fracciones","Fractions"],
   ["decimals","Decimales","Decimals"],
   ["percentages","Porcentajes","Percentages"],
   ["algebra","Álgebra","Algebra"],
   ["geometry","Geometría","Geometry"],
   ["trigonometry","Trigonometría","Trigonometry"],
   ["statistics","Estadística","Statistics"],
   ["precalculus","Precálculo","Precalculus"]
  ]
 },

 {
  id:"spanish",
  icon:"📚",
  es:"Español",
  en:"Spanish",
  color:"#ffe4ed",
  courses:[
   ["letters","Letras y sonidos","Letters and Sounds"],
   ["reading","Lectura","Reading"],
   ["spelling","Ortografía","Spelling"],
   ["grammar","Gramática","Grammar"],
   ["writing","Redacción","Writing"],
   ["literature","Literatura","Literature"]
  ]
 },

 {
  id:"english",
  icon:"🔤",
  es:"Inglés",
  en:"English",
  color:"#e8ddff",
  courses:[
   ["alphabet","Alfabeto","Alphabet"],
   ["vocabulary","Vocabulario","Vocabulary"],
   ["pronunciation","Pronunciación","Pronunciation"],
   ["grammar","Gramática","Grammar"],
   ["conversation","Conversación","Conversation"],
   ["writing","Redacción","Writing"]
  ]
 },

 {
  id:"science",
  icon:"🔬",
  es:"Ciencias",
  en:"Science",
  color:"#d9f4e8",
  courses:[
   ["nature","Naturaleza","Nature"],
   ["biology","Biología","Biology"],
   ["anatomy","Anatomía","Anatomy"],
   ["chemistry","Química","Chemistry"],
   ["physics","Física","Physics"],
   ["astronomy","Astronomía","Astronomy"],
   ["genetics","Genética","Genetics"]
  ]
 },

 {
  id:"history",
  icon:"🌎",
  es:"Historia y geografía",
  en:"History and Geography",
  color:"#d9efff",
  courses:[
   ["geography","Geografía","Geography"],
   ["ancient","Historia antigua","Ancient History"],
   ["civilizations","Civilizaciones","Civilizations"],
   ["medieval","Edad Media","Middle Ages"],
   ["modern","Historia moderna","Modern History"],
   ["contemporary","Historia contemporánea","Contemporary History"]
  ]
 },

 {
  id:"logic",
  icon:"🧠",
  es:"Lógica y razonamiento",
  en:"Logic and Reasoning",
  color:"#e8ddff",
  courses:[
   ["patterns","Patrones","Patterns"],
   ["memory","Memoria","Memory"],
   ["sequences","Secuencias","Sequences"],
   ["deduction","Deducción","Deduction"],
   ["strategy","Estrategia","Strategy"],
   ["critical","Pensamiento crítico","Critical Thinking"]
  ]
 },

 {
  id:"art",
  icon:"🎨",
  es:"Arte y creatividad",
  en:"Art and Creativity",
  color:"#fff0c9",
  courses:[
   ["colors","Teoría del color","Color Theory"],
   ["shapes","Formas","Shapes"],
   ["drawing","Dibujo","Drawing"],
   ["painting","Pintura","Painting"],
   ["perspective","Perspectiva","Perspective"],
   ["shading","Luces y sombras","Light and Shadow"],
   ["composition","Composición","Composition"]
  ]
 },

 {
  id:"finance",
  icon:"💰",
  es:"Educación financiera",
  en:"Financial Education",
  color:"#d9f4e8",
  courses:[
   ["money","El dinero","Money"],
   ["saving","Ahorro","Saving"],
   ["budget","Presupuesto","Budgeting"],
   ["interest","Intereses","Interest"],
   ["credit","Crédito","Credit"],
   ["investment","Inversiones","Investing"],
   ["business","Emprendimiento","Entrepreneurship"]
  ]
 },

 {
  id:"technology",
  icon:"💻",
  es:"Tecnología y programación",
  en:"Technology and Programming",
  color:"#dce8ff",
  courses:[
   ["computers","Computación","Computing"],
   ["internet","Internet","Internet"],
   ["algorithms","Algoritmos","Algorithms"],
   ["html","HTML","HTML"],
   ["css","CSS","CSS"],
   ["javascript","JavaScript","JavaScript"],
   ["python","Python","Python"],
   ["ai","Inteligencia artificial","Artificial Intelligence"]
  ]
 },

 {
  id:"practical",
  icon:"⚙️",
  es:"Conocimientos prácticos",
  en:"Practical Knowledge",
  color:"#ffe8d5",
  courses:[
   ["measurements","Mediciones","Measurements"],
   ["tools","Herramientas","Tools"],
   ["electricity","Electricidad básica","Basic Electricity"],
   ["mechanics","Mecánica básica","Basic Mechanics"],
   ["nutrition","Nutrición","Nutrition"],
   ["safety","Seguridad","Safety"]
  ]
 }

];

window.EDU_COURSES=
 window.EDU_SUBJECTS.flatMap(subject=>
  subject.courses.map(course=>({

   id:subject.id+"-"+course[0],
   subject:subject.id,
   es:course[1],
   en:course[2],
   icon:subject.icon,
   color:subject.color,

   status:
    subject.id==="math" &&
    course[0]==="algebra"
    ?"development":"planned",

   levels:[1,2,3,4,5]

  }))
 );

window.EDU_LEARNING_PHASES=[

 {
  id:"learn",
  icon:"📖",
  es:"Aprender",
  en:"Learn"
 },
 {
  id:"observe",
  icon:"👁️",
  es:"Observar",
  en:"Observe"
 },
 {
  id:"guided",
  icon:"✏️",
  es:"Práctica guiada",
  en:"Guided Practice"
 },
 {
  id:"understand",
  icon:"💡",
  es:"Comprender",
  en:"Understand"
 },
 {
  id:"assessment",
  icon:"📝",
  es:"Evaluación",
  en:"Assessment"
 },
 {
  id:"mastery",
  icon:"🏆",
  es:"Dominio",
  en:"Mastery"
 }

];

window.EDU_SETTINGS={

 languages:["es","en"],

 ageGroups:[
  "3-5",
  "6-8",
  "9-11",
  "12-13",
  "14-16",
  "17+"
 ],

 assessmentQuestions:10,

 masteryThreshold:90,

 practiceThreshold:70,

 reviewThreshold:70,

 allowPlacementTest:true,

 allowReview:true,

 allowHints:true,

 allowIndependentSubjects:true,

 ageLimitsDifficulty:false,

 saveProgress:true

};

window.getEduSubject=function(id){

 return EDU_SUBJECTS.find(
  subject=>subject.id===id
 );

};

window.getEduCourses=function(subjectId){

 return EDU_COURSES.filter(course=>
  !subjectId ||
  course.subject===subjectId
 );

};

window.getEduCourse=function(id){

 return EDU_COURSES.find(
  course=>course.id===id
 );

};

window.getEduLevel=function(id){

 return EDU_LEVELS.find(
  level=>level.id===Number(id)
 );

};

})();
