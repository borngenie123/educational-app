
"use strict";

(() => {

const STORAGE_KEY="genius-v04-learning";

function createState(){

 return {

  version:1,

  activeProfile:"default",

  profiles:{

   default:{

    id:"default",

    name:"Student",

    points:0,

    lessons:{},

    history:[],

    createdAt:Date.now()

   }

  }

 };

}

function load(){

 try{

  const saved=localStorage.getItem(
   STORAGE_KEY
  );

  if(saved){

   const data=JSON.parse(saved);

   if(data.profiles &&
      data.profiles[data.activeProfile]){

    return data;

   }

  }

 }catch(error){

  console.warn(
   "Unable to load learning progress",
   error
  );

 }

 return createState();

}

let state=load();

function save(){

 try{

  localStorage.setItem(
   STORAGE_KEY,
   JSON.stringify(state)
  );

  return true;

 }catch(error){

  console.warn(
   "Unable to save learning progress",
   error
  );

  return false;

 }

}

function profile(){

 return state.profiles[
  state.activeProfile
 ];

}

function createLessonRecord(id){

 return {

  lessonId:id,

  status:"not-started",

  practiceSessions:0,

  assessmentSessions:0,

  bestPractice:0,

  bestAssessment:0,

  lastPractice:0,

  lastAssessment:0,

  totalQuestions:0,

  totalCorrect:0,

  totalAttempts:0,

  totalHints:0,

  consecutiveFailures:0,

  mastered:false,

  masteredAt:null,

  lastStudied:null,

  nextReview:null,

  reviewStage:0,

  history:[]

 };

}

function record(id){

 const p=profile();

 if(!p.lessons[id]){

  p.lessons[id]=
   createLessonRecord(id);

 }

 return p.lessons[id];

}

function normalizeScore(score){

 const value=Number(score);

 if(!Number.isFinite(value)){

  return 0;

 }

 return Math.max(
  0,
  Math.min(100,Math.round(value))
 );

}

function count(value){

 const n=Number(value);

 return Number.isFinite(n)?
  Math.max(0,Math.floor(n)):0;

}

function masteryThreshold(){

 return EDU_SETTINGS.masteryThreshold||90;

}

function practiceThreshold(){

 return EDU_SETTINGS.practiceThreshold||70;

}

function addHistory(result){

 const p=profile();

 p.history.push(result);

 if(p.history.length>1000){

  p.history=p.history.slice(-1000);

 }

}

function addLessonHistory(r,result){

 r.history.push(result);

 if(r.history.length>50){

  r.history=r.history.slice(-50);

 }

}

function scheduleReview(r){

 const intervals=[1,3,7,14,30,60];

 const index=Math.min(
  r.reviewStage,
  intervals.length-1
 );

 const days=intervals[index];

 r.nextReview=
  Date.now()+days*86400000;

}

function getLessons(courseId){

 return getCourseLessons(courseId)
  .slice()
  .sort((a,b)=>a.order-b.order);

}

function findLesson(id){

 for(const course of EDU_COURSES){

  const lesson=getLessons(course.id)
   .find(item=>item.id===id);

  if(lesson)return lesson;

 }

 return null;

}

function getPreviousLesson(lesson){

 const lessons=getLessons(
  lesson.course
 );

 const index=lessons.findIndex(
  item=>item.id===lesson.id
 );

 return index>0?
  lessons[index-1]:null;

}

function getNextLesson(lesson){

 const lessons=getLessons(
  lesson.course
 );

 const index=lessons.findIndex(
  item=>item.id===lesson.id
 );

 return index>=0 &&
  index<lessons.length-1?
  lessons[index+1]:null;

}

function isUnlocked(lessonId){

 const lesson=findLesson(lessonId);

 if(!lesson)return false;

 if(record(lessonId).mastered){

  return true;

 }

 const previous=getPreviousLesson(
  lesson
 );

 if(!previous)return true;

 return record(previous.id).mastered;

}

function getRecommendation(id){

 const lesson=findLesson(id);

 if(!lesson){

  return {

   action:"unavailable",

   lessonId:id

  };

 }

 const r=record(id);

 if(r.mastered){

  const next=getNextLesson(lesson);

  return {

   action:next?
    "advance":"course-complete",

   lessonId:id,

   nextLessonId:next?.id||null,

   score:r.bestAssessment

  };

 }

 if(r.assessmentSessions>0){

  if(r.lastAssessment>=
     masteryThreshold()){

   return {

    action:"assessment",

    lessonId:id

   };

  }

  if(r.lastAssessment>=
     practiceThreshold()){

   return {

    action:"practice",

    lessonId:id,

    score:r.lastAssessment

   };

  }

  if(r.consecutiveFailures>=2){

   const previous=getPreviousLesson(
    lesson
   );

   return {

    action:previous?
     "review-prerequisite":"review",

    lessonId:id,

    reviewLessonId:
     previous?.id||id,

    score:r.lastAssessment

   };

  }

  return {

   action:"review",

   lessonId:id,

   score:r.lastAssessment

  };

 }

 if(r.practiceSessions>0){

  return {

   action:
    r.lastPractice>=practiceThreshold()?
    "assessment":"practice",

   lessonId:id,

   score:r.lastPractice

  };

 }

 return {

  action:"learn",

  lessonId:id

 };

}

function recordPractice(result){

 if(!result?.lessonId)return null;

 const lesson=findLesson(
  result.lessonId
 );

 if(!lesson)return null;

 const r=record(result.lessonId);

 const questions=count(result.questions);

 if(!questions)return null;

 const correct=Math.min(
  questions,
  count(result.firstCorrect)
 );

 const score=normalizeScore(
  correct/questions*100
 );

 r.practiceSessions++;

 r.lastPractice=score;

 r.bestPractice=Math.max(
  r.bestPractice,score
 );

 r.totalQuestions+=questions;

 r.totalCorrect+=correct;

 r.totalAttempts+=count(
  result.attempts
 );

 r.totalHints+=count(
  result.hintsUsed
 );

 r.lastStudied=Date.now();

 if(!r.mastered){

  r.status=score>=practiceThreshold()?
   "ready-for-assessment":
   "learning";

 }

 const entry={

  type:"practice",

  lessonId:result.lessonId,

  courseId:lesson.course,

  score,

  questions,

  correct,

  hintsUsed:count(result.hintsUsed),

  date:Date.now()

 };

 addHistory(entry);

 addLessonHistory(r,entry);

 save();

 return getRecommendation(
  result.lessonId
 );

}

function recordAssessment(result){

 if(!result?.lessonId)return null;

 const lesson=findLesson(
  result.lessonId
 );

 if(!lesson)return null;

 const r=record(result.lessonId);

 const questions=count(
  result.questions
 );

 if(!questions)return null;

 const correct=Math.min(
  questions,
  count(result.correct??
        result.firstCorrect)
 );

 const score=normalizeScore(
  correct/questions*100
 );

 const wasMastered=r.mastered;

 r.assessmentSessions++;

 r.lastAssessment=score;

 r.bestAssessment=Math.max(
  r.bestAssessment,score
 );

 r.totalQuestions+=questions;

 r.totalCorrect+=correct;

 r.totalAttempts+=questions;

 r.lastStudied=Date.now();

 if(score>=masteryThreshold()){

  r.mastered=true;

  r.status="mastered";

  r.consecutiveFailures=0;

  if(!wasMastered){

   r.masteredAt=Date.now();

   r.reviewStage=0;

   profile().points+=100;

  }else if(
   r.nextReview &&
   Date.now()>=r.nextReview
  ){

   r.reviewStage=Math.min(
    r.reviewStage+1,5
   );

  }

  scheduleReview(r);

 }else{

  r.consecutiveFailures++;

  if(wasMastered){

   r.status="review-needed";

   r.reviewStage=0;

   r.nextReview=Date.now();

  }else{

   r.status=score>=practiceThreshold()?
    "needs-practice":
    "needs-review";

  }

 }

 const entry={

  type:"assessment",

  lessonId:result.lessonId,

  courseId:lesson.course,

  score,

  questions,

  correct,

  passed:score>=masteryThreshold(),

  date:Date.now()

 };

 addHistory(entry);

 addLessonHistory(r,entry);

 save();

 if(wasMastered &&
    score<masteryThreshold()){

  return {

   action:"review",

   lessonId:result.lessonId,

   score

  };

 }

 return getRecommendation(
  result.lessonId
 );

}

function getCourseProgress(courseId){

 const lessons=getLessons(courseId);

 let mastered=0;

 let started=0;

 let totalScore=0;

 let assessments=0;

 for(const lesson of lessons){

  const r=record(lesson.id);

  if(r.mastered)mastered++;

  if(r.status!=="not-started"){

   started++;

  }

  if(r.assessmentSessions>0){

   totalScore+=r.bestAssessment;

   assessments++;

  }

 }

 const total=lessons.length;

 return {

  courseId,

  totalLessons:total,

  startedLessons:started,

  masteredLessons:mastered,

  percent:total?
   Math.round(mastered/total*100):0,

  averageScore:assessments?
   Math.round(totalScore/assessments):0,

  completed:total>0 &&
   mastered===total

 };

}

function getLevelProgress(
 courseId,level
){

 const lessons=getLessons(courseId)
  .filter(item=>
   item.level===Number(level)
  );

 const mastered=lessons.filter(
  item=>record(item.id).mastered
 ).length;

 return {

  level:Number(level),

  total:lessons.length,

  mastered,

  percent:lessons.length?
   Math.round(
    mastered/lessons.length*100
   ):0,

  completed:lessons.length>0 &&
   mastered===lessons.length

 };

}

function getSubjectProgress(subjectId){

 const courses=getEduCourses(subjectId);

 let total=0;

 let mastered=0;

 let started=0;

 for(const course of courses){

  const p=getCourseProgress(course.id);

  total+=p.totalLessons;

  mastered+=p.masteredLessons;

  started+=p.startedLessons;

 }

 return {

  subjectId,

  availableLessons:total,

  masteredLessons:mastered,

  startedLessons:started,

  percent:total?
   Math.round(mastered/total*100):0

 };

}

function getDueReviews(){

 const now=Date.now();

 return Object.values(
  profile().lessons
 ).filter(r=>

  r.mastered &&
  r.nextReview!==null &&
  r.nextReview<=now

 ).sort((a,b)=>

  a.nextReview-b.nextReview

 ).map(r=>({

  lesson:findLesson(r.lessonId),

  nextReview:r.nextReview,

  reviewStage:r.reviewStage

 })).filter(item=>item.lesson);

}

function getResumeLesson(courseId){

 const lessons=getLessons(courseId);

 return lessons.find(
  lesson=>!record(lesson.id).mastered
 )||null;

}

function getDashboard(){

 const p=profile();

 const records=Object.values(
  p.lessons
 );

 const mastered=records.filter(
  r=>r.mastered
 ).length;

 const questions=records.reduce(
  (sum,r)=>sum+r.totalQuestions,0
 );

 const correct=records.reduce(
  (sum,r)=>sum+r.totalCorrect,0
 );

 return {

  profileId:p.id,

  name:p.name,

  points:p.points,

  masteredLessons:mastered,

  studiedLessons:records.filter(
   r=>r.status!=="not-started"
  ).length,

  totalQuestions:questions,

  totalCorrect:correct,

  accuracy:questions?
   Math.round(correct/questions*100):0,

  dueReviews:getDueReviews().length,

  subjects:EDU_SUBJECTS.map(
   subject=>getSubjectProgress(
    subject.id
   )
  )

 };

}

function createProfile(name){

 const clean=String(name||"")
  .trim()
  .slice(0,40);

 if(!clean)return null;

 const id="student-"+
  Date.now().toString(36)+"-"+
  Math.random().toString(36).slice(2,8);

 state.profiles[id]={

  id,

  name:clean,

  points:0,

  lessons:{},

  history:[],

  createdAt:Date.now()

 };

 state.activeProfile=id;

 save();

 return id;

}

function switchProfile(id){

 if(!state.profiles[id]){

  return false;

 }

 state.activeProfile=id;

 save();

 return true;

}

function getProfiles(){

 return Object.values(
  state.profiles
 ).map(p=>({

  id:p.id,

  name:p.name,

  points:p.points,

  active:p.id===state.activeProfile

 }));

}

function renameProfile(name){

 const clean=String(name||"")
  .trim()
  .slice(0,40);

 if(!clean)return false;

 profile().name=clean;

 return save();

}

window.EduAdaptive={

 recordPractice,

 recordAssessment,

 getRecommendation,

 isUnlocked,

 getCourseProgress,

 getLevelProgress,

 getSubjectProgress,

 getDueReviews,

 getResumeLesson,

 getDashboard,

 createProfile,

 switchProfile,

 getProfiles,

 renameProfile,

 getLessonRecord:id=>
  JSON.parse(JSON.stringify(record(id))),

 getActiveProfile:()=>({

  id:profile().id,

  name:profile().name,

  points:profile().points

 }),

 save

};

})();
