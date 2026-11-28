
"use strict";

window.AGE_GROUPS = [
  "3-5", "6-8", "9-11", "12-13", "14-16"
];

window.CATEGORIES = [
  {id:"math", icon:"🔢", es:"Matemáticas", en:"Mathematics"},
  {id:"reading", icon:"📚", es:"Lectura y escritura", en:"Reading and Writing"},
  {id:"logic", icon:"🧩", es:"Lógica", en:"Logic"},
  {id:"science", icon:"🔬", es:"Ciencias", en:"Science"},
  {id:"art", icon:"🎨", es:"Arte y creatividad", en:"Art and Creativity"},
  {id:"knowledge", icon:"🌎", es:"Conocimiento general", en:"General Knowledge"}
];

const bookCatalog = {

math: [
 ["Descubriendo los números","Discovering Numbers","🔢"],
 ["Contar y comparar","Counting and Comparing","🍎"],
 ["Mis primeras sumas","My First Additions","➕"],
 ["Aprendiendo a restar","Learning Subtraction","➖"],
 ["Multiplicación y división","Multiplication and Division","✖️"],
 ["Fracciones y decimales","Fractions and Decimals","📐"],
 ["Introducción al álgebra","Introduction to Algebra","🧮"],
 ["Geometría y proporciones","Geometry and Proportions","📏"],
 ["Álgebra avanzada","Advanced Algebra","📊"],
 ["Funciones y desafíos matemáticos","Functions and Math Challenges","🏆"]
],

reading: [
 ["Mis primeras letras","My First Letters","🔤"],
 ["Descubriendo palabras","Discovering Words","📖"],
 ["Construyendo oraciones","Building Sentences","✏️"],
 ["Pequeños lectores","Little Readers","📚"],
 ["Gramática y ortografía","Grammar and Spelling","📝"],
 ["Comprensión lectora","Reading Comprehension","🔍"],
 ["Escritura creativa","Creative Writing","🖋️"],
 ["Lenguaje figurado","Figurative Language","🎭"],
 ["Análisis literario","Literary Analysis","📜"],
 ["Argumentación y pensamiento crítico","Argumentation and Critical Thinking","💡"]
],

logic: [
 ["Formas y colores","Shapes and Colors","🔵"],
 ["Encuentra las diferencias","Spot the Differences","👀"],
 ["Patrones y secuencias","Patterns and Sequences","🧩"],
 ["Acertijos divertidos","Fun Riddles","💡"],
 ["Detectives de la lógica","Logic Detectives","🔎"],
 ["Desafíos espaciales","Spatial Challenges","🧊"],
 ["Razonamiento deductivo","Deductive Reasoning","🧠"],
 ["Estrategia y probabilidad","Strategy and Probability","🎯"],
 ["Lógica formal","Formal Logic","♟️"],
 ["Problemas de pensamiento avanzado","Advanced Thinking Problems","🏆"]
],

science: [
 ["Mis primeros animales","My First Animals","🐘"],
 ["Explorando la naturaleza","Exploring Nature","🌱"],
 ["El cuerpo humano","The Human Body","🫀"],
 ["Nuestro sistema solar","Our Solar System","🪐"],
 ["Ecosistemas y seres vivos","Ecosystems and Living Things","🌿"],
 ["Materia y energía","Matter and Energy","⚡"],
 ["Biología celular","Cell Biology","🧬"],
 ["Fundamentos de química","Chemistry Fundamentals","🧪"],
 ["Física y movimiento","Physics and Motion","🚀"],
 ["Genética y ciencia avanzada","Genetics and Advanced Science","🔬"]
],

art: [
 ["Mis primeros colores","My First Colors","🌈"],
 ["Animales para colorear","Animals to Color","🦋"],
 ["Castillos y aventuras","Castles and Adventures","🏰"],
 ["Vehículos y naturaleza","Vehicles and Nature","🚗"],
 ["Dinosaurios y dragones","Dinosaurs and Dragons","🐉"],
 ["Mundos fantásticos","Fantasy Worlds","🌌"],
 ["Arquitectura y perspectiva","Architecture and Perspective","🏙️"],
 ["Mandalas y simetría","Mandalas and Symmetry","🌸"],
 ["Retratos y expresiones","Portraits and Expressions","🎭"],
 ["Estudio artístico avanzado","Advanced Art Studio","🎨"]
],

knowledge: [
 ["El mundo que me rodea","The World Around Me","🌍"],
 ["Mi comunidad","My Community","🏡"],
 ["Países y culturas","Countries and Cultures","🌎"],
 ["Inventos sorprendentes","Amazing Inventions","💡"],
 ["Geografía mundial","World Geography","🗺️"],
 ["Civilizaciones antiguas","Ancient Civilizations","🏛️"],
 ["Historia y tecnología","History and Technology","⚙️"],
 ["Economía y sociedad","Economics and Society","💰"],
 ["Historia del mundo moderno","Modern World History","📜"],
 ["Finanzas y conocimiento avanzado","Finance and Advanced Knowledge","📈"]
]

};

const coverColors = [
  "#dce8ff",
  "#ffe4ed",
  "#e8ddff",
  "#d9f4e8",
  "#fff0c9",
  "#d9efff"
];

window.BOOKS = Object.entries(bookCatalog)
.flatMap(([category, titles], categoryIndex) =>
  titles.map(([es, en, icon], index) => ({
    id: category + "-" + (index + 1),
    category: category,
    number: index + 1,
    age: window.AGE_GROUPS[Math.floor(index / 2)],
    es: es,
    en: en,
    icon: icon,
    color: coverColors[categoryIndex],
    sessionSize: 10
  }))
);

window.getBooks = function(category, age) {
  return window.BOOKS.filter(book =>
    (!category || book.category === category) &&
    (!age || book.age === age)
  );
};

window.getBook = function(id) {
  return window.BOOKS.find(book => book.id === id);
};
