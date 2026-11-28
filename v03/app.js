
"use strict";

(() => {

const app=document.getElementById("app");

function read(key,fallback){
 try{
  const value=localStorage.getItem(key);
  return value===null?fallback:JSON.parse(value);
 }catch(e){
  return fallback;
 }
}

function store(key,value){
 try{
  localStorage.setItem(key,JSON.stringify(value));
 }catch(e){}
}

let lang=read("geniusLang","es");
if(!["es","en"].includes(lang))lang="es";

let age=read("geniusAge","6-8");
if(!AGE_GROUPS.includes(age))age="6-8";

let points=Number(read("points",0))||0;

let stats=read("genius-v03-stats",{
 correct:0,
 attempts:0,
 sessions:0,
 books:{}
});

let currentBook=null;
let questions=[];
let index=0;
let locked=false;
let sessionCorrect=0;
let sessionAttempts=0;
let sessionMistake=false;

const t=(es,en)=>lang==="es"?es:en;

const name=item=>item[lang];

const level=()=>Math.floor(points/100)+1;

const accuracy=()=>stats.attempts?
 Math.round(stats.correct/stats.attempts*100):0;

function save(){
 store("geniusLang",lang);
 store("geniusAge",age);
 store("points",points);
 store("genius-v03-stats",stats);
}

function normal(){
 document.body.classList.remove(
  "quiz-mode","art-mode"
 );
 document.documentElement.lang=lang;
 window.scrollTo(0,0);
}

function top(title,back="home"){
 return `
 <div class="topbar">
  <button class="secondary"
   onclick="Academy.${back}()">
   ←
  </button>
  <strong>${title}</strong>
  <strong>⭐ ${points}</strong>
 </div>`;
}

function nav(active){

 const items=[
 ["home","🏠",t("Inicio","Home")],
 ["library","📚",t("Biblioteca","Library")],
 ["achievements","🏆",t("Logros","Awards")],
 ["progress","📊",t("Progreso","Progress")]
 ];

 return `
 <nav class="bottom-nav">
 ${items.map(([id,icon,label])=>`
 <button class="${active===id?"active":""}"
 onclick="Academy.${id}()">
 <span style="font-size:20px">${icon}</span>
 <br>${label}
 </button>`).join("")}
 </nav>`;
}

function home(){

 normal();

 app.innerHTML=`

 <div class="topbar">
  <strong>🎓 Educational Academy</strong>
  <button class="secondary"
   onclick="Academy.language()">
   ${lang==="es"?"🇺🇸 EN":"🇵🇷 ES"}
  </button>
 </div>

 <section class="hero">

  <div style="font-size:42px">🤖</div>

  <h1>${t(
   "¡Aprende, crea y descubre!",
   "Learn, create and discover!"
  )}</h1>

  <p>${t(
   "Tu próxima aventura comienza aquí.",
   "Your next adventure starts here."
  )}</p>

  <div style="display:flex;
   justify-content:space-between">
   <strong>⭐ ${points} ${t("puntos","points")}</strong>
   <strong>${t("Nivel","Level")} ${level()}</strong>
  </div>

  <div class="progress-track"
   style="margin-top:10px">
   <div class="progress-fill"
    style="width:${points%100}%;
    background:#ffffff">
   </div>
  </div>

 </section>

 <label style="font-weight:600">
 ${t("Selecciona tu edad","Select your age")}
 </label>

 <select style="margin:8px 0 18px"
 onchange="Academy.changeAge(this.value)">
 ${AGE_GROUPS.map(a=>`
 <option value="${a}"
 ${a===age?"selected":""}>
 ${a} ${t("años","years old")}
 </option>`).join("")}
 </select>

 <h2>${t("Explora y aprende","Explore and learn")}</h2>

 <div class="category-grid">

 ${CATEGORIES.map(c=>`
 <button class="category-card ${c.id}"
 onclick="Academy.category('${c.id}')">
 <span class="category-icon">${c.icon}</span>
 <strong>${name(c)}</strong>
 <br>
 <small>${t("2 libros para tu edad",
 "2 books for your age")}</small>
 </button>`).join("")}

 </div>

 ${nav("home")}

 <p style="text-align:center;
 font-size:11px;color:var(--muted);
 margin-top:14px">
 Version 0.3 · Beta
 </p>`;
}

function language(){
 lang=lang==="es"?"en":"es";
 save();
 home();
}

function changeAge(value){
 if(!AGE_GROUPS.includes(value))return;
 age=value;
 save();
 home();
}

function bookCard(book){

 const record=stats.books[book.id]||{};
 const sessions=record.sessions||0;
 const best=record.best||0;

 return `
 <article class="book-card">

 <div class="book-cover"
 style="background:${book.color}">
 ${book.icon}
 </div>

 <div class="book-info">

 <small>${t("Libro","Book")} ${book.number}
 · ${book.age}</small>

 <h3>${name(book)}</h3>

 <div class="progress-track">
 <div class="progress-fill"
 style="width:${best}%">
 </div>
 </div>

 <p style="font-size:12px;margin:8px 0">
 ${sessions?
 `${t("Mejor resultado","Best score")}: ${best}%`:
 t("Sin comenzar","Not started")}
 </p>

 <button class="primary"
 onclick="Academy.openBook('${book.id}')">
 ${sessions?t("Continuar","Continue"):
 t("Comenzar","Start")} →
 </button>

 </div>
 </article>`;
}

function category(id){

 normal();

 const cat=CATEGORIES.find(c=>c.id===id);

 if(!cat)return home();

 const books=getBooks(id,age);

 app.innerHTML=`

 ${top(name(cat))}

 <section class="hero">
 <div style="font-size:42px">${cat.icon}</div>
 <h2>${name(cat)}</h2>
 <p>${age} ${t("años","years old")}</p>
 </section>

 <div class="book-list">
 ${books.map(bookCard).join("")}
 </div>

 ${id==="art"?`
 <button class="primary"
 style="width:100%;margin-top:15px"
 onclick="Academy.freeArt()">
 ✏️ ${t("Dibujo libre","Free drawing")}
 </button>`:""}

 ${nav("library")}`;
}

function library(){

 normal();

 app.innerHTML=`

 ${top(t("Biblioteca","Library"))}

 <section class="hero">
 <h2>📚 ${t("Tu biblioteca","Your library")}</h2>
 <p>${t(
 "12 libros correspondientes a tu edad.",
 "12 books for your age group."
 )}</p>
 </section>

 ${CATEGORIES.map(c=>`
 <h3 style="margin-top:20px">
 ${c.icon} ${name(c)}
 </h3>

 <div class="book-list">
 ${getBooks(c.id,age).map(bookCard).join("")}
 </div>`).join("")}

 ${nav("library")}`;
}

function openBook(id){

 const book=getBook(id);

 if(!book)return home();

 currentBook=book;

 if(book.category==="art"){

  const drawings=getDrawings(null,id);

  if(drawings.length){
   openArt(app,drawings[0].id,lang,
    ()=>category("art"));
  }

  return;
 }

 questions=getQuestions(id,lang,10);

 if(!questions.length){
  alert(t(
   "Contenido en preparación.",
   "Content in development."
  ));
  return;
 }

 index=0;
 locked=false;
 sessionCorrect=0;
 sessionAttempts=0;
 sessionMistake=false;

 showQuestion();
}

function freeArt(){
 openArt(app,"free",lang,
  ()=>category("art"));
}

function showQuestion(){

 if(index>=questions.length){
  return finish();
 }

 document.body.classList.remove("art-mode");
 document.body.classList.add("quiz-mode");

 locked=false;
 sessionMistake=false;

 const q=questions[index];

 app.innerHTML=`

 <div class="quiz-screen">

 <div class="topbar">

 <button class="secondary"
 onclick="Academy.exitQuiz()">
 ← ${t("Salir","Exit")}
 </button>

 <small>
 ${index+1}/${questions.length}
 </small>

 <strong id="quizPoints">⭐ ${points}</strong>

 </div>

 <div class="progress-track">
 <div class="progress-fill"
 style="width:${index/questions.length*100}%">
 </div>
 </div>

 <div class="quiz-content">

 <div style="text-align:center;
 color:var(--muted);font-size:13px">
 ${name(currentBook)}
 </div>

 <div class="question"
 style="white-space:pre-line"
 id="questionText">
 </div>

 <div class="answers" id="answerList">
 </div>

 <div class="feedback" id="feedback"
 aria-live="polite">
 ${t("Selecciona una respuesta",
 "Choose an answer")}
 </div>

 <div id="explanation"
 style="text-align:center;
 font-size:14px;color:var(--muted)">
 </div>

 </div>

 <div class="quiz-footer">

 <button class="primary"
 id="nextQuestion" disabled
 onclick="Academy.next()">
 ${t("Siguiente","Next")} →
 </button>

 </div>

 </div>`;

 document.getElementById("questionText")
 .textContent=q.question;

 const list=document.getElementById("answerList");

 q.options.forEach((option,i)=>{

  const button=document.createElement("button");

  button.className="answer";
  button.textContent=option;
  button.onclick=()=>answer(i,button);

  list.append(button);
 });

 window.scrollTo(0,0);
}

function answer(i,button){

 if(locked || button.disabled)return;

 const q=questions[index];

 stats.attempts++;
 sessionAttempts++;

 const feedback=document.getElementById("feedback");

 if(i===q.correct){

  locked=true;

  if(!sessionMistake)sessionCorrect++;

  stats.correct++;
  points+=10;

  button.classList.add("correct");

  feedback.textContent=t(
   "¡Correcto! +10 puntos",
   "Correct! +10 points"
  );

  feedback.style.color="var(--success)";

  document.getElementById("explanation")
  .textContent=q.explanation;

  document.getElementById("quizPoints")
  .textContent="⭐ "+points;

  document.querySelectorAll(".answer")
  .forEach(b=>b.disabled=true);

  document.getElementById("nextQuestion")
  .disabled=false;

 }else{

  sessionMistake=true;

  button.classList.add("incorrect");
  button.disabled=true;

  feedback.textContent=t(
   "Inténtalo nuevamente.",
   "Try again."
  );

  feedback.style.color="var(--danger)";
 }

 save();
}

function next(){

 if(!locked)return;

 index++;
 showQuestion();
}

function exitQuiz(){

 if(!confirm(t(
  "¿Salir de este ejercicio?",
  "Leave this exercise?"
  )))return;

 category(currentBook.category);
}

function finish(){

 normal();

 const score=Math.round(
  sessionCorrect/questions.length*100
 );

 const record=stats.books[currentBook.id]||{
  sessions:0,
  best:0
 };

 record.sessions++;
 record.best=Math.max(record.best,score);

 stats.books[currentBook.id]=record;
 stats.sessions++;

 save();

 app.innerHTML=`

 <section class="hero"
 style="text-align:center">

 <div style="font-size:65px">
 ${score>=90?"🏆":score>=60?"🌟":"💪"}
 </div>

 <h1>${t("¡Misión completada!",
 "Mission complete!")}</h1>

 <p>${name(currentBook)}</p>

 <div style="font-size:48px;
 font-weight:bold">${score}%</div>

 <p>${t("Aciertos al primer intento",
 "First-attempt accuracy")}</p>

 </section>

 <div class="card"
 style="text-align:center">

 <h2>${sessionCorrect}/${questions.length}</h2>

 <p>${t("Respuestas correctas al primer intento",
 "Correct answers on first attempt")}</p>

 <p>⭐ +${questions.length*10}
 ${t("puntos","points")}</p>

 <button class="primary"
 style="width:100%;margin-bottom:10px"
 onclick="Academy.openBook('${currentBook.id}')">
 ${t("Practicar nuevamente","Practice again")}
 </button>

 <button class="secondary"
 style="width:100%"
 onclick="Academy.category('${currentBook.category}')">
 ${t("Volver a los libros","Back to books")}
 </button>

 </div>

 ${nav("home")}`;
}

function achievements(){

 normal();

 const awards=[
 [50,"🌱","Explorador","Explorer"],
 [100,"⭐","Aprendiz","Learner"],
 [250,"🔎","Investigador","Investigator"],
 [500,"🧠","Genio","Genius"],
 [1000,"🏆","Maestro","Master"],
 [2500,"💎","Diamante","Diamond"],
 [5000,"👑","Leyenda","Legend"]
 ];

 app.innerHTML=`

 ${top(t("Logros","Achievements"))}

 <section class="hero">
 <h2>🏆 ${t("Tus logros","Your achievements")}</h2>
 <p>⭐ ${points} ${t("puntos","points")}</p>
 </section>

 <div class="book-list">

 ${awards.map(([goal,icon,es,en])=>`

 <div class="card"
 style="display:flex;align-items:center;
 gap:15px;opacity:${points>=goal?1:.55}">

 <span style="font-size:36px">
 ${points>=goal?icon:"🔒"}
 </span>

 <div style="flex:1">

 <strong>${t(es,en)}</strong>

 <p style="font-size:13px;margin:6px 0">
 ${Math.min(points,goal)} / ${goal}
 </p>

 <div class="progress-track">
 <div class="progress-fill"
 style="width:${Math.min(100,points/goal*100)}%">
 </div>
 </div>

 </div>
 </div>`).join("")}

 </div>

 ${nav("achievements")}`;
}

function progress(){

 normal();

 const metrics=[
 ["⭐",t("Puntos","Points"),points],
 ["🎓",t("Nivel","Level"),level()],
 ["🏆",t("Misiones","Missions"),stats.sessions],
 ["🎯",t("Precisión","Accuracy"),accuracy()+"%"],
 ["✅",t("Aciertos","Correct"),stats.correct],
 ["📝",t("Intentos","Attempts"),stats.attempts]
 ];

 app.innerHTML=`

 ${top(t("Mi progreso","My progress"))}

 <div class="category-grid">

 ${metrics.map(([icon,label,value])=>`
 <div class="card" style="text-align:center">
 <div style="font-size:28px">${icon}</div>
 <h2 style="margin:6px 0">${value}</h2>
 <small>${label}</small>
 </div>`).join("")}

 </div>

 <h2 style="margin-top:24px">
 ${t("Progreso por materia","Subject progress")}
 </h2>

 <div class="book-list">

 ${CATEGORIES.map(c=>{

  const books=getBooks(c.id,age);

  const completed=books.filter(b=>
   stats.books[b.id]?.sessions>0
  ).length;

  return `
  <div class="card">
  <strong>${c.icon} ${name(c)}</strong>

  <p style="font-size:13px;margin:8px 0">
  ${completed}/${books.length}
  ${t("libros practicados","books practiced")}
  </p>

  <div class="progress-track">
  <div class="progress-fill"
  style="width:${completed/books.length*100}%">
  </div>
  </div>

  </div>`;
 }).join("")}

 </div>

 ${nav("progress")}`;
}

window.Academy={
 home,
 language,
 changeAge,
 category,
 library,
 openBook,
 freeArt,
 next,
 exitQuiz,
 achievements,
 progress
};

home();

})();
