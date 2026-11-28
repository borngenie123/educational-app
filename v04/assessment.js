
"use strict";

(() => {

const escape=value=>String(value??"")
 .replace(/&/g,"&amp;")
 .replace(/</g,"&lt;")
 .replace(/>/g,"&gt;")
 .replace(/"/g,"&quot;")
 .replace(/'/g,"&#39;");

const text=(value,lang)=>
 typeof value==="string"?
 value:value?.[lang]||value?.es||"";

class AssessmentEngine{

 constructor(container,options={}){

  this.container=
   typeof container==="string"?
   document.querySelector(container):
   container;

  if(!this.container){

   throw new Error(
    "Assessment container not found"
   );

  }

  this.lang=
   options.lang==="en"?"en":"es";

  this.onExit=
   options.onExit||(()=>{});

  this.onComplete=
   options.onComplete||(()=>{});

  this.onReview=
   options.onReview||this.onExit;

  this.onAdvance=
   options.onAdvance||this.onExit;

  this.count=
   options.count||
   EDU_SETTINGS.assessmentQuestions||
   10;

  this.lesson=null;
  this.questions=[];
  this.answers=[];
  this.index=0;
  this.selected=null;
  this.phase="intro";
  this.startedAt=null;
  this.result=null;
  this.recommendation=null;
  this.finished=false;

 }

 t(es,en){

  return this.lang==="es"?es:en;

 }

 start(lesson){

  if(!lesson)return;

  this.lesson=lesson;

  this.questions=getLessonQuestions(
   lesson,
   this.lang,
   this.count
  );

  this.answers=[];
  this.index=0;
  this.selected=null;
  this.phase="intro";
  this.startedAt=null;
  this.result=null;
  this.recommendation=null;
  this.finished=false;

  document.body.classList.remove(
   "lesson-mode",
   "quiz-mode",
   "art-mode"
  );

  document.body.classList.add(
   "assessment-mode"
  );

  this.render();

 }

 render(){

  const title=text(
   this.lesson.title,
   this.lang
  );

  this.container.innerHTML=`

   <section class="assessment-screen">

    <header class="lesson-header">

     <button class="secondary"
      data-action="exit">

      ← ${this.t("Salir","Exit")}

     </button>

     <span class="lesson-level">

      📝 ${this.t(
       "Evaluación",
       "Assessment"
      )}

     </span>

    </header>

    <main class="assessment-content">

     <h2>${escape(title)}</h2>

     <div id="assessmentBody"></div>

    </main>

    <footer class="lesson-footer"
     id="assessmentFooter">

    </footer>

   </section>

  `;

  switch(this.phase){

   case "intro":
    this.renderIntro();
    break;

   case "exam":
    this.renderQuestion();
    break;

   case "result":
    this.renderResult();
    break;

   case "review":
    this.renderReview();
    break;

  }

  this.bind();

 }

 body(){

  return this.container.querySelector(
   "#assessmentBody"
  );

 }

 footer(){

  return this.container.querySelector(
   "#assessmentFooter"
  );

 }

 renderIntro(){

  const total=this.questions.length;

  const threshold=
   EDU_SETTINGS.masteryThreshold||90;

  const required=Math.ceil(
   total*threshold/100
  );

  if(total<this.count){

   this.body().innerHTML=`

    <article class="theory-card">

     <p>${this.t(
      "Todavía no hay suficientes ejercicios diferentes para realizar una evaluación completa.",
      "There are not enough unique exercises for a complete assessment yet."
     )}</p>

    </article>

   `;

   this.footer().innerHTML=`

    <button class="secondary"
     data-action="exit">

     ${this.t("Regresar","Return")}

    </button>

   `;

   return;

  }

  this.body().innerHTML=`

   <div class="review-summary">

    <div class="review-icon">🎯</div>

    <h2>${this.t(
     "Demuestra lo que aprendiste",
     "Show what you have learned"
    )}</h2>

    <p>${this.t(
     "Resuelve los ejercicios de forma independiente.",
     "Solve the exercises independently."
    )}</p>

   </div>

   <div class="review-metrics">

    <div>

     <strong>${total}</strong>

     <small>
      ${this.t("Preguntas","Questions")}
     </small>

    </div>

    <div>

     <strong>${threshold}%</strong>

     <small>
      ${this.t("Meta","Goal")}
     </small>

    </div>

    <div>

     <strong>${required}/${total}</strong>

     <small>
      ${this.t("Requeridos","Required")}
     </small>

    </div>

   </div>

   <article class="theory-card">

    <h3>${this.t(
     "Instrucciones",
     "Instructions"
    )}</h3>

    <ul>

     <li>${this.t(
      "Lee cada pregunta cuidadosamente.",
      "Read each question carefully."
     )}</li>

     <li>${this.t(
      "No habrá pistas durante la evaluación.",
      "Hints are unavailable during the assessment."
     )}</li>

     <li>${this.t(
      "Una vez confirmada una respuesta, no podrás cambiarla.",
      "Once an answer is confirmed, it cannot be changed."
     )}</li>

     <li>${this.t(
      "Podrás revisar tus errores al finalizar.",
      "You can review your mistakes at the end."
     )}</li>

     <li>${this.t(
      "No tienes límite de tiempo.",
      "There is no time limit."
     )}</li>

    </ul>

   </article>

  `;

  this.footer().innerHTML=`

   <button class="primary"
    data-action="begin">

    ${this.t(
     "Comenzar evaluación",
     "Begin assessment"
    )} →

   </button>

  `;

 }

 begin(){

  if(this.questions.length<this.count){

   return;

  }

  this.startedAt=Date.now();

  this.phase="exam";

  this.render();

 }

 renderQuestion(){

  const q=this.questions[this.index];

  if(!q)return;

  const total=this.questions.length;

  this.body().innerHTML=`

   <div class="lesson-label">

    ${this.t("Pregunta","Question")}

    <span>${this.index+1}/${total}</span>

   </div>

   <div class="progress-track">

    <div class="progress-fill"
     style="width:${this.index/total*100}%">

    </div>

   </div>

   <div class="equation-card question-card">

    ${escape(q.question)}

   </div>

   <div class="lesson-answers">

    ${q.options.map((option,i)=>`

     <button class="lesson-answer
      ${this.selected===i?"selected":""}"

      data-answer="${i}"

      aria-pressed="${
       this.selected===i
      }">

      ${escape(option)}

     </button>

    `).join("")}

   </div>

   <div class="lesson-feedback">

    ${this.t(
     "Selecciona una respuesta y confírmala.",
     "Select an answer and confirm it."
    )}

   </div>

  `;

  this.footer().innerHTML=`

   <button class="primary"

    data-action="confirm-answer"

    ${this.selected===null?"disabled":""}>

    ${this.index===total-1?

     this.t(
      "Finalizar evaluación",
      "Finish assessment"
     ):

     this.t(
      "Confirmar y continuar",
      "Confirm and continue"
     )

    } →

   </button>

  `;

 }

 select(index){

  if(this.phase!=="exam")return;

  const q=this.questions[this.index];

  if(!Number.isInteger(index)||
     index<0||
     index>=q.options.length){

   return;

  }

  this.selected=index;

  this.container.querySelectorAll(
   "[data-answer]"
  ).forEach(button=>{

   const active=
    Number(button.dataset.answer)===index;

   button.classList.toggle(
    "selected",
    active
   );

   button.setAttribute(
    "aria-pressed",
    String(active)
   );

  });

  this.container.querySelector(
   '[data-action="confirm-answer"]'
  ).disabled=false;

 }

 confirmAnswer(){

  if(this.phase!=="exam"||
     this.selected===null||
     this.finished){

   return;

  }

  const q=this.questions[this.index];

  this.answers.push({

   question:q.question,

   selected:q.options[this.selected],

   correctAnswer:q.options[q.correct],

   correct:this.selected===q.correct,

   explanation:q.explanation

  });

  this.selected=null;

  this.index++;

  if(this.index>=this.questions.length){

   this.finish();

  }else{

   this.render();

  }

 }

 finish(){

  if(this.finished)return;

  if(this.answers.length!==
     this.questions.length){

   return;

  }

  this.finished=true;

  const total=this.questions.length;

  const correct=this.answers.filter(
   answer=>answer.correct
  ).length;

  const score=Math.round(
   correct/total*100
  );

  const threshold=
   EDU_SETTINGS.masteryThreshold||90;

  this.result={

   lessonId:this.lesson.id,

   courseId:this.lesson.course,

   level:this.lesson.level,

   type:"assessment",

   questions:total,

   correct,

   incorrect:total-correct,

   score,

   passed:score>=threshold,

   durationSeconds:Math.round(
    (Date.now()-this.startedAt)/1000
   ),

   completedAt:Date.now(),

   answers:[...this.answers]

  };

  this.recommendation=
   EduAdaptive.recordAssessment(
    this.result
   );

  this.phase="result";

  this.render();

  this.onComplete(
   this.result,
   this.recommendation
  );

 }

 renderResult(){

  const r=this.result;

  if(!r)return;

  const passed=r.passed;

  const practice=
   EDU_SETTINGS.practiceThreshold||70;

  let message;

  if(passed){

   message=this.t(
    "Has demostrado que comprendes esta lección.",
    "You have demonstrated understanding of this lesson."
   );

  }else if(r.score>=practice){

   message=this.t(
    "Estás cerca de dominar el concepto. Practiquemos un poco más.",
    "You are close to mastery. Let's practice a little more."
   );

  }else{

   message=this.t(
    "Vamos a repasar los conceptos que necesitan refuerzo.",
    "Let's review the concepts that need reinforcement."
   );

  }

  this.body().innerHTML=`

   <div class="review-summary">

    <div class="review-icon">

     ${passed?"🏆":"💪"}

    </div>

    <h2>${passed?

     this.t(
      "¡Lección dominada!",
      "Lesson mastered!"
     ):

     this.t(
      "Continúa aprendiendo",
      "Keep learning"
     )

    }</h2>

    <div class="review-score
     ${passed?"success":"needs-review"}">

     ${r.score}%

    </div>

    <p>${message}</p>

   </div>

   <div class="review-metrics">

    <div>

     <strong>${r.correct}</strong>

     <small>
      ${this.t("Correctas","Correct")}
     </small>

    </div>

    <div>

     <strong>${r.incorrect}</strong>

     <small>
      ${this.t("Incorrectas","Incorrect")}
     </small>

    </div>

    <div>

     <strong>${r.durationSeconds}s</strong>

     <small>
      ${this.t("Tiempo","Time")}
     </small>

    </div>

   </div>

   <div class="teacher-message">

    <span>🤖</span>

    <p>${passed?

     this.t(
      "Puedes avanzar y regresar a repasar esta lección cuando lo necesites.",
      "You can advance and return to review this lesson whenever needed."
     ):

     this.t(
      "Equivocarse es parte del aprendizaje. Revisemos las respuestas.",
      "Mistakes are part of learning. Let's review the answers."
     )

    }</p>

   </div>

   <button class="secondary"
    data-action="show-review">

    📖 ${this.t(
     "Revisar respuestas",
     "Review answers"
    )}

   </button>

  `;

  this.footer().innerHTML=`

   <button class="secondary"
    data-action="exit">

    ${this.t("Salir","Exit")}

   </button>

   <button class="primary"
    data-action="${passed?"advance":"study"}">

    ${passed?

     this.t(
      "Continuar",
      "Continue"
     ):

     this.t(
      "Reforzar lección",
      "Review lesson"
     )

    } →

   </button>

  `;

 }

 renderReview(){

  const answers=this.answers;

  this.body().innerHTML=`

   <h3>${this.t(
    "Revisión de respuestas",
    "Answer review"
   )}</h3>

   <div class="assessment-review-list">

    ${answers.map((answer,i)=>`

     <article class="theory-card
      answer-review-card
      ${answer.correct?
       "review-correct":
       "review-incorrect"}">

      <div class="lesson-label">

       ${answer.correct?"✓":"✗"}

       ${this.t("Pregunta","Question")}
       ${i+1}

      </div>

      <div class="equation-card">

       ${escape(answer.question)}

      </div>

      <p>

       <strong>${this.t(
        "Tu respuesta:",
        "Your answer:"
       )}</strong>

       ${escape(answer.selected)}

      </p>

      ${!answer.correct?`

       <p class="success">

        <strong>${this.t(
         "Respuesta correcta:",
         "Correct answer:"
        )}</strong>

        ${escape(answer.correctAnswer)}

       </p>

      `:""}

      <div class="lesson-explanation">

       ${escape(answer.explanation)}

      </div>

     </article>

    `).join("")}

   </div>

  `;

  this.footer().innerHTML=`

   <button class="secondary"
    data-action="back-result">

    ← ${this.t(
     "Ver resultado",
     "See result"
    )}

   </button>

   <button class="primary"
    data-action="${
     this.result.passed?"advance":"study"
    }">

    ${this.t(
     "Continuar",
     "Continue"
    )} →

   </button>

  `;

 }

 cleanup(){

  document.body.classList.remove(
   "assessment-mode"
  );

 }

 exit(){

  if(this.phase==="exam"&&
     !this.finished){

   const leave=confirm(this.t(
    "Si sales ahora, esta evaluación no se guardará. ¿Deseas salir?",
    "If you leave now, this assessment will not be saved. Do you want to exit?"
   ));

   if(!leave)return;

  }

  this.cleanup();

  this.onExit();

 }

 advance(){

  if(!this.result?.passed)return;

  this.cleanup();

  this.onAdvance(
   this.recommendation,
   this.result
  );

 }

 study(){

  if(!this.result)return;

  this.cleanup();

  this.onReview(
   this.lesson,
   this.recommendation
  );

 }

 action(action){

  switch(action){

   case "exit":
    this.exit();
    break;

   case "begin":
    this.begin();
    break;

   case "confirm-answer":
    this.confirmAnswer();
    break;

   case "show-review":
    this.phase="review";
    this.render();
    break;

   case "back-result":
    this.phase="result";
    this.render();
    break;

   case "advance":
    this.advance();
    break;

   case "study":
    this.study();
    break;

  }

 }

 bind(){

  this.container.querySelectorAll(
   "[data-action]"
  ).forEach(button=>{

   button.onclick=()=>this.action(
    button.dataset.action
   );

  });

  this.container.querySelectorAll(
   "[data-answer]"
  ).forEach(button=>{

   button.onclick=()=>this.select(
    Number(button.dataset.answer)
   );

  });

 }

}

window.AssessmentEngine=AssessmentEngine;

window.openAssessment=function(
 container,lesson,options={}
){

 const engine=new AssessmentEngine(
  container,options
 );

 engine.start(lesson);

 return engine;

};

})();
