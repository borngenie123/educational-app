
"use strict";

(() => {

window.EDU_VERSION = "0.5";

// NIVELES DE APRENDIZAJE

window.EDU_LEVELS = [
  {
    id: 1,
    es: "Fundamentos",
    en: "Foundations",
    color: "#22a66f",
    mastery: 90
  },
  {
    id: 2,
    es: "Básico",
    en: "Beginner",
    color: "#65a30d",
    mastery: 90
  },
  {
    id: 3,
    es: "Intermedio",
    en: "Intermediate",
    color: "#ca8a04",
    mastery: 90
  },
  {
    id: 4,
    es: "Intermedio superior",
    en: "Upper Intermediate",
    color: "#ea580c",
    mastery: 90
  },
  {
    id: 5,
    es: "Avanzado",
    en: "Advanced",
    color: "#dc2626",
    mastery: 90
  },
  {
    id: 6,
    es: "Experto",
    en: "Expert",
    color: "#9333ea",
    mastery: 90
  }
];

// MATERIAS Y CURSOS

window.EDU_SUBJECTS = [
  {
    id: "math",
    icon: "🔢",
    es: "Matemáticas",
    en: "Mathematics",
    color: "#dce8ff",
    courses: [
      ["numbers","Números","Numbers"],
      ["arithmetic","Aritmética","Arithmetic"],
      ["fractions","Fracciones","Fractions"],
      ["decimals","Decimales","Decimals"],
      ["percentages","Porcentajes","Percentages"],
      ["algebra","Álgebra","Algebra"],
      ["geometry","Geometría","Geometry"],
      ["trigonometry","Trigonometría","Trigonometry"],
      ["statistics","Estadística","Statistics"],
      ["precalculus","Precálculo","Precalculus"],
      ["calculus","Cálculo","Calculus"]
    ]
  },
  {
    id: "spanish",
    icon: "📚",
    es: "Español",
    en: "Spanish",
    color: "#ffe4ed",
    courses: [
      ["letters","Letras y sonidos","Letters and Sounds"],
      ["reading","Lectura","Reading"],
      ["spelling","Ortografía","Spelling"],
      ["grammar","Gramática","Grammar"],
      ["writing","Redacción","Writing"],
      ["literature","Literatura","Literature"]
    ]
  },
  {
    id: "english",
    icon: "🔤",
    es: "Inglés",
    en: "English",
    color: "#e8ddff",
    courses: [
      ["alphabet","Alfabeto","Alphabet"],
      ["vocabulary","Vocabulario","Vocabulary"],
      ["pronunciation","Pronunciación","Pronunciation"],
      ["grammar","Gramática","Grammar"],
      ["conversation","Conversación","Conversation"],
      ["writing","Redacción","Writing"]
    ]
  },
  {
    id: "science",
    icon: "🔬",
    es: "Ciencias",
    en: "Science",
    color: "#d9f4e8",
    courses: [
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
    id: "history",
    icon: "🌎",
    es: "Historia y geografía",
    en: "History and Geography",
    color: "#d9efff",
    courses: [
      ["geography","Geografía","Geography"],
      ["ancient","Historia antigua","Ancient History"],
      ["civilizations","Civilizaciones","Civilizations"],
      ["medieval","Edad Media","Middle Ages"],
      ["modern","Historia moderna","Modern History"],
      ["contemporary","Historia contemporánea","Contemporary History"]
    ]
  },
  {
    id: "logic",
    icon: "🧠",
    es: "Lógica y razonamiento",
    en: "Logic and Reasoning",
    color: "#e8ddff",
    courses: [
      ["patterns","Patrones","Patterns"],
      ["memory","Memoria","Memory"],
      ["sequences","Secuencias","Sequences"],
      ["deduction","Deducción","Deduction"],
      ["strategy","Estrategia","Strategy"],
      ["critical","Pensamiento crítico","Critical Thinking"]
    ]
  },
  {
    id: "art",
    icon: "🎨",
    es: "Arte y creatividad",
    en: "Art and Creativity",
    color: "#fff0c9",
    courses: [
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
    id: "finance",
    icon: "💰",
    es: "Educación financiera",
    en: "Financial Education",
    color: "#d9f4e8",
    courses: [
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
    id: "technology",
    icon: "💻",
    es: "Tecnología y programación",
    en: "Technology and Programming",
    color: "#dce8ff",
    courses: [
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
    id: "practical",
    icon: "⚙️",
    es: "Conocimientos prácticos",
    en: "Practical Knowledge",
    color: "#ffe8d5",
    courses: [
      ["measurements","Mediciones","Measurements"],
      ["tools","Herramientas","Tools"],
      ["electricity","Electricidad básica","Basic Electricity"],
      ["mechanics","Mecánica básica","Basic Mechanics"],
      ["nutrition","Nutrición","Nutrition"],
      ["safety","Seguridad","Safety"]
    ]
  }
];

// ORGANIZACIÓN AUTOMÁTICA DE CURSOS

window.EDU_COURSES =
  window.EDU_SUBJECTS.flatMap(subject =>
    subject.courses.map((course, index) => ({
      id: subject.id + "-" + course[0],
      subject: subject.id,
      es: course[1],
      en: course[2],
      icon: subject.icon,
      color: subject.color,
      order: index + 1,

      status:
        subject.id === "math" &&
        course[0] === "algebra"
          ? "development"
          : "planned",

      levels: [1, 2, 3, 4, 5, 6],

      recommendedPreviousCourse:
        index > 0
          ? subject.id + "-" +
            subject.courses[index - 1][0]
          : null,

      allowIndependentStudy: true
    }))
  );

// ETAPAS DE APRENDIZAJE

window.EDU_LEARNING_PHASES = [
  {
    id: "objective",
    icon: "🎯",
    es: "Objetivo",
    en: "Objective"
  },
  {
    id: "learn",
    icon: "📖",
    es: "Teoría y explicación",
    en: "Theory and Explanation"
  },
  {
    id: "vocabulary",
    icon: "🔤",
    es: "Conceptos y definiciones",
    en: "Concepts and Definitions"
  },
  {
    id: "observe",
    icon: "👁️",
    es: "Ejemplos paso a paso",
    en: "Step-by-Step Examples"
  },
  {
    id: "guided",
    icon: "✏️",
    es: "Práctica guiada",
    en: "Guided Practice"
  },
  {
    id: "understand",
    icon: "💡",
    es: "Práctica independiente",
    en: "Independent Practice"
  },
  {
    id: "assessment",
    icon: "📝",
    es: "Evaluación",
    en: "Assessment"
  },
  {
    id: "review",
    icon: "🔄",
    es: "Repaso y refuerzo",
    en: "Review and Reinforcement"
  },
  {
    id: "mastery",
    icon: "🏆",
    es: "Dominio",
    en: "Mastery"
  }
];

// CONFIGURACIÓN ACADÉMICA

window.EDU_SETTINGS = {
  languages: ["es", "en"],

  ageGroups: [
    "3-5",
    "6-8",
    "9-11",
    "12-13",
    "14-16",
    "17+"
  ],

  totalDifficultyLevels: 6,
  masteryThreshold: 90,
  practiceThreshold: 70,
  reviewThreshold: 70,

  assessmentQuestions: 10,
  minimumWorkedExamples: 2,
  guidedPracticeQuestions: 5,
  independentPracticeQuestions: 10,

  requireTheory: true,
  requireExamples: true,
  requireConceptDefinitions: true,

  allowTheoryDuringPractice: true,
  allowExamplesDuringPractice: true,
  allowStepByStepExplanation: true,
  allowHints: true,
  allowAudioExplanation: true,
  allowUnlimitedAttempts: true,
  allowReview: true,
  allowPlacementTest: true,
  allowIndependentSubjects: true,

  progressiveUnlock: true,
  personalizedRecommendations: true,
  adaptiveLearning: true,
  explainIncorrectAnswers: true,
  validateGeneratedExercises: true,

  ageLimitsDifficulty: false,
  saveProgress: true
};

// FUNCIONES DEL CURRÍCULO

window.getEduSubject = function(id) {
  return window.EDU_SUBJECTS.find(
    subject => subject.id === id
  );
};

window.getEduCourses = function(subjectId) {
  return window.EDU_COURSES.filter(
    course => !subjectId ||
    course.subject === subjectId
  );
};

window.getEduCourse = function(id) {
  return window.EDU_COURSES.find(
    course => course.id === id
  );
};

window.getEduLevel = function(id) {
  return window.EDU_LEVELS.find(
    level => level.id === Number(id)
  );
};

window.getEduLearningPhases = function() {
  return window.EDU_LEARNING_PHASES;
};

window.getEduRecommendedCourse =
function(courseId) {
  const course = window.getEduCourse(courseId);

  if (!course ||
      !course.recommendedPreviousCourse) {
    return null;
  }

  return window.getEduCourse(
    course.recommendedPreviousCourse
  );
};

window.getEduNextLevel = function(levelId) {
  return window.getEduLevel(Number(levelId) + 1)
    || null;
};

})();
