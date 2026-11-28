
"use strict";

(() => {

const app=document.getElementById("app");

function read(key,fallback){

 try{

  return JSON.parse(
   localStorage.getItem(key)
  )??fallback;

 }catch{

  return fallback;

 }

}

function store(key,value){

 try{

  localStorage.setItem(
   key,JSON.stringify(value)
  );

 }catch(error){

  console.warn(error);

 }

}

let lang=read("geniusLang","es");

if(!["es","en"].includes(lang)){
 lang="es";
}

let currentPage="home";

const t=(es,en)=>lang==="es"?es:en;

const name=item=>
 item?.[lang]||item?.es||"";

const escape=value=>String(value??"")
 .replace(/&/g,"&amp;")
 .replace(/</g,"&lt;")
 .replace(/>/g,"&gt;")
 .replace(/"/g,"&quot;")
 .replace(/'/g,"&#39;");

function normal(page){

 currentPage=page;

 document.body.classList.remove(
  "lesson-mode",
  "assessment-mode",
  "quiz-mode",
  "art-mode"
 );

 document.documentElement.lang=lang;

 window.scrollTo(0,0);

}

function findLesson(id){

 for(const course of EDU_COURSES){

  const lesson=getCourseLessons(course.id)
   .find(item=>item.id===id);

  if(lesson)return lesson;

 }

 return null;

}

function progressBar(percent){

 const value=Math.max(
  0,Math.min(100,Number(percent)||0)
 );

 return `

  <div class="progress-track">

   <div class="progress-fill"
    style="width:${value}%">

   </div>

  </div>

 `;

}

function header(title,back="home"){

 const profile=EduAdaptive.getActiveProfile();

 return `

  <header class="topbar">

   <button class="secondary"
    onclick="Academy.back('${back}')">

    ←

   </button>

   <strong>${escape(title)}</strong>

   <span class="points-badge">

    ⭐ ${profile.points}

   </span>

  </header>

 `;

}

function nav(active){

 const items=[

  ["home","🏠",t("Inicio","Home")],

  ["courses","📚",t("Cursos","Courses")],

  ["progress","📊",t("Progreso","Progress")],

  ["profiles","👤",t("Perfil","Profile")]

 ];

 return `

  <nav class="bottom-nav">

   ${items.map(item=>`

    <button
     class="${active===item[0]?"active":""}"
     onclick="Academy.${item[0]}()">

     <span>${item[1]}</span>

     ${item[2]}

    </button>

   `).join("")}

  </nav>

 `;

}

function home(){

 normal("home");

 const dashboard=EduAdaptive.getDashboard();

 const resume=EduAdaptive.getResumeLesson(
  "math-algebra"
 );

 app.innerHTML=`

  <header class="topbar">

   <div class="brand">

    <span class="brand-icon">🎓</span>

    Educational Academy

   </div>

   <button class="secondary"
    onclick="Academy.language()">

    ${lang==="es"?"EN":"ES"}

   </button>

  </header>

  <section class="hero">

   <div class="hero-mascot">🤖</div>

   <h1>${t(
    "¡Aprende sin límites!",
    "Learn without limits!"
   )}</h1>

   <p>${t("Bienvenido","Welcome")},
    ${escape(dashboard.name)}.
   </p>

   <div class="hero-stats">

    <div class="hero-stat">

     <strong>⭐ ${dashboard.points}</strong>

     <small>${t("Puntos","Points")}</small>

    </div>

    <div class="hero-stat">

     <strong>${dashboard.masteredLessons}</strong>

     <small>${t(
      "Lecciones dominadas",
      "Mastered lessons"
     )}</small>

    </div>

   </div>

  </section>

  ${resume?`

   <article class="card">

    <h3>🚀 ${t(
     "Continúa aprendiendo",
     "Continue learning"
    )}</h3>

    <p>${escape(name(resume.title))}</p>

    <button class="primary full-width"
     onclick="Academy.lesson('${resume.id}')">

     ${t("Continuar","Continue")} →

    </button>

   </article>

  `:""}

  ${dashboard.dueReviews?`

   <div class="review-card">

    <span>🧠</span>

    <div class="course-info">

     <strong>${t(
      "Repasos pendientes",
      "Reviews due"
     )}</strong>

     <p>${dashboard.dueReviews}
      ${t("lecciones","lessons")}</p>

    </div>

    <button class="secondary"
     onclick="Academy.reviews()">

     ${t("Ver","View")}

    </button>

   </div>

  `:""}

  <h2 class="section-title">

   ${t("Explora las materias","Explore subjects")}

  </h2>

  <div class="subject-grid">

   ${EDU_SUBJECTS.map(subject=>{

    const p=EduAdaptive.getSubjectProgress(
     subject.id
    );

    return `

     <button
      class="subject-card ${subject.id}"
      onclick="Academy.subject('${subject.id}')">

      <span class="subject-icon">

       ${subject.icon}

      </span>

      <h3>${escape(name(subject))}</h3>

      <small>

       ${getEduCourses(subject.id).length}

       ${t("cursos planificados","planned courses")}

      </small>

      ${p.availableLessons?

       progressBar(p.percent):""

      }

     </button>

    `;

   }).join("")}

  </div>

  ${nav("home")}

  <p style="text-align:center;color:#737991;
   font-size:12px;">

   Educational Academy · Version 0.4 Beta

  </p>

 `;

}

function language(){

 lang=lang==="es"?"en":"es";

 store("geniusLang",lang);

 home();

}

function courses(){

 normal("courses");

 app.innerHTML=`

  ${header(t("Academia","Academy"))}

  <h2 class="section-title">

   ${t("Materias disponibles","Subjects")}

  </h2>

  <div class="course-list">

   ${EDU_SUBJECTS.map(subject=>`

    <article class="course-card">

     <div class="course-icon">

      ${subject.icon}

     </div>

     <div class="course-info">

      <h3>${escape(name(subject))}</h3>

      <p>${getEduCourses(subject.id).length}
       ${t("cursos planificados","planned courses")}</p>

     </div>

     <button class="secondary"
      onclick="Academy.subject('${subject.id}')">

      →

     </button>

    </article>

   `).join("")}

  </div>

  ${nav("courses")}

 `;

}

function subject(id){

 const subject=getEduSubject(id);

 if(!subject)return courses();

 normal("subject");

 const list=getEduCourses(id);

 app.innerHTML=`

  ${header(name(subject),"courses")}

  <section class="hero">

   <div class="hero-mascot">

    ${subject.icon}

   </div>

   <h1>${escape(name(subject))}</h1>

   <p>${t(
    "Aprende progresivamente.",
    "Learn progressively."
   )}</p>

  </section>

  ${id==="art"?`

   <article class="card">

    <h3>🎨 ${t(
     "Estudio creativo",
     "Creative studio"
    )}</h3>

    <p>${t(
     "Dibuja y colorea libremente.",
     "Draw and color freely."
    )}</p>

    <button class="primary full-width"
     onclick="Academy.artGallery()">

     ${t("Abrir estudio","Open studio")}

    </button>

   </article>

  `:""}

  <h2 class="section-title">

   ${t("Programa académico","Curriculum")}

  </h2>

  <div class="course-list">

   ${list.map(course=>{

    const p=EduAdaptive.getCourseProgress(
     course.id
    );

    const available=p.totalLessons>0;

    return `

     <article class="course-card
      ${available?"":"planned"}">

      <div class="course-icon">

       ${course.icon}

      </div>

      <div class="course-info">

       <h3>${escape(name(course))}</h3>

       <p>${available?

        p.masteredLessons+"/"+p.totalLessons+
        " "+t("dominadas","mastered"):

        t("En preparación","In development")

       }</p>

       ${available?
        progressBar(p.percent):""}

      </div>

      <button class="secondary"

       ${available?"":"disabled"}

       onclick="Academy.course('${course.id}')">

       ${available?"→":"🔒"}

      </button>

     </article>

    `;

   }).join("")}

  </div>

  ${nav("courses")}

 `;

}

function course(id){

 const course=getEduCourse(id);

 if(!course)return courses();

 normal("course");

 const p=EduAdaptive.getCourseProgress(id);

 app.innerHTML=`

  ${header(
   name(course),
   "subject:"+course.subject
  )}

  <section class="hero">

   <h1>${escape(name(course))}</h1>

   <p>

    ${p.masteredLessons}/${p.totalLessons}

    ${t("lecciones dominadas","mastered lessons")}

   </p>

   ${progressBar(p.percent)}

  </section>

  ${EDU_LEVELS.map(level=>{

   const lessons=getCourseLessons(
    id,level.id
   );

   if(!lessons.length)return "";

   const lp=EduAdaptive.getLevelProgress(
    id,level.id
   );

   return `

    <section class="level-card">

     <div class="level-header">

      <div class="level-number"
       style="background:${level.color}">

       ${level.id}

      </div>

      <div class="course-info">

       <h3>${escape(name(level))}</h3>

       <small>

        ${lp.mastered}/${lp.total}

        ${t("dominadas","mastered")}

       </small>

       ${progressBar(lp.percent)}

      </div>

     </div>

     <div class="lesson-list">

      ${lessons.map(item=>{

       const r=EduAdaptive.getLessonRecord(
        item.id
       );

       const unlocked=EduAdaptive.isUnlocked(
        item.id
       );

       const status=r.mastered?
        "mastered":
        unlocked?"available":"locked";

       return `

        <article class="lesson-card ${status}">

         <div class="lesson-icon">

          ${r.mastered?"🏆":
            unlocked?"📖":"🔒"}

         </div>

         <div class="lesson-info">

          <h3>

           ${item.order}.

           ${escape(name(item.title))}

          </h3>

          <span class="status-label ${status}">

           ${r.status==="review-needed"?

            t("Repaso necesario","Review needed"):

            r.mastered?

            t("Dominada","Mastered"):

            unlocked?

            t("Disponible","Available"):

            t("Bloqueada","Locked")

           }

          </span>

         </div>

         <button class="secondary"

          ${unlocked?"":"disabled"}

          onclick="Academy.lesson('${item.id}')">

          →

         </button>

        </article>

       `;

      }).join("")}

     </div>

    </section>

   `;

  }).join("")}

  ${nav("courses")}

 `;

}

function lesson(id){

 const item=findLesson(id);

 if(!item)return;

 if(!EduAdaptive.isUnlocked(id)){

  alert(t(
   "Primero debes dominar la lección anterior.",
   "Master the previous lesson first."
  ));

  return;

 }

 normal("lesson");

 openLesson(app,item,{

  lang,

  practiceCount:5,

  onExit:()=>course(item.course),

  onComplete:result=>{

   EduAdaptive.recordPractice(result);

  },

  onAssessment:()=>assessment(item.id)

 });

}

function assessment(id){

 const item=findLesson(id);

 if(!item)return;

 if(!EduAdaptive.isUnlocked(id))return;

 normal("assessment");

 openAssessment(app,item,{

  lang,

  count:EDU_SETTINGS.assessmentQuestions,

  onExit:()=>course(item.course),

  onReview:(lessonItem,recommendation)=>{

   const reviewId=
    recommendation?.reviewLessonId||
    lessonItem.id;

   lesson(reviewId);

  },

  onAdvance:recommendation=>{

   if(recommendation?.nextLessonId){

    lesson(recommendation.nextLessonId);

   }else{

    course(item.course);

   }

  }

 });

}

function progress(){

 normal("progress");

 const d=EduAdaptive.getDashboard();

 app.innerHTML=`

  ${header(t("Mi progreso","My progress"))}

  <section class="hero">

   <h1>📊 ${escape(d.name)}</h1>

   <p>${t(
    "Tu crecimiento académico",
    "Your academic growth"
   )}</p>

  </section>

  <div class="stats-grid">

   ${[

    [d.points,t("Puntos","Points")],

    [d.masteredLessons,t("Dominadas","Mastered")],

    [d.accuracy+"%",t("Precisión","Accuracy")],

    [d.studiedLessons,t("Estudiadas","Studied")],

    [d.totalQuestions,t("Preguntas","Questions")],

    [d.dueReviews,t("Repasos","Reviews")]

   ].map(item=>`

    <div class="stat-card">

     <strong>${item[0]}</strong>

     <small>${item[1]}</small>

    </div>

   `).join("")}

  </div>

  <h2 class="section-title">

   ${t("Progreso por materia","Subject progress")}

  </h2>

  ${EDU_SUBJECTS.map(subject=>{

   const p=EduAdaptive.getSubjectProgress(
    subject.id
   );

   return `

    <article class="dashboard-card">

     <div class="dashboard-row">

      <strong>

       ${subject.icon}

       ${escape(name(subject))}

      </strong>

      <strong>

       ${p.availableLessons?
        p.percent+"%":"—"}

      </strong>

     </div>

     ${p.availableLessons?

      progressBar(p.percent)+`

       <small>

        ${p.masteredLessons}/${p.availableLessons}

        ${t("lecciones dominadas","mastered lessons")}

       </small>

      `:

      `<small>${t(
       "Contenido en preparación",
       "Content in development"
      )}</small>`

     }

    </article>

   `;

  }).join("")}

  <button class="primary full-width"
   onclick="Academy.reviews()">

   🧠 ${t("Mis repasos","My reviews")}

  </button>

  ${nav("progress")}

 `;

}

function reviews(){

 normal("reviews");

 const list=EduAdaptive.getDueReviews();

 app.innerHTML=`

  ${header(
   t("Repasos pendientes","Due reviews"),
   "progress"
  )}

  ${list.length?`

   <div class="lesson-list">

    ${list.map(item=>`

     <article class="lesson-card">

      <div class="lesson-icon">🧠</div>

      <div class="lesson-info">

       <h3>

        ${escape(name(item.lesson.title))}

       </h3>

       <p>${t(
        "Refuerza tus conocimientos",
        "Strengthen your knowledge"
       )}</p>

      </div>

      <button class="primary"

       onclick="Academy.assessment('${item.lesson.id}')">

       ${t("Repasar","Review")}

      </button>

     </article>

    `).join("")}

   </div>

  `:`

   <div class="empty-state">

    <span>🌟</span>

    <h3>${t(
     "Estás al día",
     "You're up to date"
    )}</h3>

    <p>${t(
     "No tienes repasos pendientes.",
     "You have no reviews due."
    )}</p>

   </div>

  `}

  ${nav("progress")}

 `;

}

function profiles(){

 normal("profiles");

 const list=EduAdaptive.getProfiles();

 app.innerHTML=`

  ${header(t("Perfiles","Profiles"))}

  <section class="hero">

   <h1>👥 ${t(
    "Mi familia",
    "My family"
   )}</h1>

   <p>${t(
    "Cada estudiante aprende a su ritmo.",
    "Every student learns at their own pace."
   )}</p>

  </section>

  <div class="profile-list">

   ${list.map(p=>`

    <article class="profile-card
     ${p.active?"active":""}">

     <div class="profile-avatar">

      ${p.active?"😃":"👤"}

     </div>

     <div class="profile-info">

      <strong>${escape(p.name)}</strong>

      <p>⭐ ${p.points}
       ${t("puntos","points")}</p>

     </div>

     ${p.active?`

      <span class="status-label mastered">

       ${t("Activo","Active")}

      </span>

     `:`

      <button class="secondary"
       onclick="Academy.switchProfile('${p.id}')">

       ${t("Elegir","Select")}

      </button>

     `}

    </article>

   `).join("")}

  </div>

  <h2 class="section-title">

   ${t("Crear estudiante","Create student")}

  </h2>

  <article class="card">

   <form id="profileForm">

    <div class="form-group">

     <label for="studentName">

      ${t("Nombre o apodo","Name or nickname")}

     </label>

     <input id="studentName"

      maxlength="40"

      required

      autocomplete="off"

      placeholder="${t(
       "Nombre del estudiante",
       "Student name"
      )}">

    </div>

    <button class="primary full-width"
     type="submit">

     + ${t("Crear perfil","Create profile")}

    </button>

   </form>

  </article>

  <h2 class="section-title">

   ${t("Configuración","Settings")}

  </h2>

  <article class="card">

   <button class="secondary full-width"
    onclick="Academy.renameProfile()">

    ${t("Cambiar nombre","Change name")}

   </button>

   <br><br>

   <button class="secondary full-width"
    onclick="Academy.language()">

    🌐 ${t(
     "Cambiar a inglés",
     "Switch to Spanish"
    )}

   </button>

   <p><small>${t(
    "Los perfiles se guardan en este navegador.",
    "Profiles are stored in this browser."
   )}</small></p>

  </article>

  ${nav("profiles")}

 `;

 document.getElementById(
  "profileForm"
 ).onsubmit=event=>{

  event.preventDefault();

  const input=document.getElementById(
   "studentName"
  );

  if(EduAdaptive.createProfile(input.value)){

   home();

  }

 };

}

function switchProfile(id){

 if(EduAdaptive.switchProfile(id)){

  home();

 }

}

function renameProfile(){

 const value=prompt(

  t("Nuevo nombre","New name"),

  EduAdaptive.getActiveProfile().name

 );

 if(value&&value.trim()){

  EduAdaptive.renameProfile(value);

  profiles();

 }

}

function artGallery(){

 normal("artGallery");

 const drawings=window.DRAWINGS||[];

 app.innerHTML=`

  ${header(
   t("Estudio creativo","Creative studio"),
   "subject:art"
  )}

  <section class="hero">

   <div class="hero-mascot">🎨</div>

   <h1>${t(
    "Imagina y crea",
    "Imagine and create"
   )}</h1>

   <p>${t(
    "Explora tu creatividad.",
    "Explore your creativity."
   )}</p>

  </section>

  <button class="primary full-width"
   onclick="Academy.art('free')">

   ✏️ ${t("Dibujo libre","Free drawing")}

  </button>

  <h2 class="section-title">

   ${t("Dibujos para colorear","Coloring pages")}

  </h2>

  <div class="subject-grid">

   ${drawings.map(d=>`

    <button class="subject-card"

     onclick="Academy.art('${d.id}')">

     <div style="
      width:100%;
      height:120px;
      overflow:hidden;
     ">

      ${d.svg}

     </div>

     <h3>${escape(name(d))}</h3>

    </button>

   `).join("")}

  </div>

  ${nav("courses")}

 `;

 app.querySelectorAll(
  ".subject-card svg"
 ).forEach(svg=>{

  svg.style.width="100%";
  svg.style.height="100%";

 });

}

function art(id){

 if(typeof window.openArt!=="function"){

  alert(t(
   "El estudio artístico no está disponible.",
   "The art studio is unavailable."
  ));

  return;

 }

 normal("art");

 window.openArt(
  app,id,lang,()=>artGallery()
 );

}

function back(destination){

 if(destination.startsWith("subject:")){

  subject(destination.split(":")[1]);

  return;

 }

 switch(destination){

  case "courses":
   courses();
   break;

  case "progress":
   progress();
   break;

  case "profiles":
   profiles();
   break;

  default:
   home();

 }

}

window.Academy={

 home,

 language,

 courses,

 subject,

 course,

 lesson,

 assessment,

 progress,

 reviews,

 profiles,

 switchProfile,

 renameProfile,

 artGallery,

 art,

 back

};

try{

 home();

}catch(error){

 console.error(error);

 app.textContent=t(
  "No se pudo iniciar la academia: ",
  "Unable to start the academy: "
 )+error.message;

}

})();
