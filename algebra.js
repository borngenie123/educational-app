
"use strict";

(() => {

const B = (es,en) => ({es,en});
const lessons = [];

const random = (min,max) =>
  Math.floor(Math.random()*(max-min+1))+min;

function shuffle(items){
  const a = [...items];
  for(let i=a.length-1;i>0;i--){
    const j=random(0,i);
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function numeric(question,answer,explanation){
  const correct=String(answer);

  const options=shuffle([
    answer,
    answer+1,
    answer-1,
    answer+3
  ].map(String));

  return {
    question,
    options,
    correct:options.indexOf(correct),
    answer:correct,
    explanation
  };
}

function add(id,level,title,theory,
example,steps,hint,generator){

  lessons.push({
    id:"algebra-"+id,
    course:"math-algebra",
    level,
    order:lessons.length+1,
    title,
    objective:title,
    theory,
    example,
    steps,
    hint,
    generator
  });
}

// NIVEL 1: FUNDAMENTOS

add(
  "numbers",1,
  B("Números y operaciones",
    "Numbers and Operations"),

  B(
    "Los números representan cantidades. Sumar significa reunir cantidades. Restar significa quitar o calcular una diferencia. Multiplicar significa sumar grupos iguales. Dividir significa repartir en partes iguales.",
    "Numbers represent quantities. Addition combines quantities. Subtraction removes amounts or finds differences. Multiplication combines equal groups. Division separates quantities into equal groups."
  ),

  "3 + 4 = 7",

  [
    B("Tenemos 3 objetos.","We have 3 objects."),
    B("Añadimos 4 objetos.","We add 4 objects."),
    B("3 + 4 = 7","3 + 4 = 7"),
    B("Segundo ejemplo: 8 − 3 = 5.",
      "Second example: 8 − 3 = 5."),
    B("Quitamos 3 de los 8 objetos.",
      "Remove 3 from the 8 objects.")
  ],

  B("Cuenta las cantidades.",
    "Count the quantities."),

  lang=>{
    const a=random(2,20);
    const b=random(1,10);
    const op=random(0,3);

    if(op===0)
      return numeric(
        `${a} + ${b} = ?`,
        a+b,
        `${a} + ${b} = ${a+b}`
      );

    if(op===1)
      return numeric(
        `${a+b} − ${b} = ?`,
        a,
        `${a+b} − ${b} = ${a}`
      );

    if(op===2)
      return numeric(
        `${a} × ${b} = ?`,
        a*b,
        `${a} × ${b} = ${a*b}`
      );

    return numeric(
      `${a*b} ÷ ${b} = ?`,
      a,
      `${a*b} ÷ ${b} = ${a}`
    );
  }
);

add(
  "negative",1,

  B("Números positivos y negativos",
    "Positive and Negative Numbers"),

  B(
    "Los números positivos son mayores que cero. Los negativos son menores que cero. El cero no es positivo ni negativo. Una recta numérica nos ayuda a representar estas cantidades.",
    "Positive numbers are greater than zero. Negative numbers are less than zero. Zero is neither positive nor negative. A number line helps represent these quantities."
  ),

  "3 − 7 = −4",

  [
    B("Comenzamos en 3.",
      "Start at 3."),
    B("Movemos 7 posiciones a la izquierda.",
      "Move 7 positions to the left."),
    B("Llegamos a −4.","We reach −4."),
    B("Segundo ejemplo: −3 + 5 = 2.",
      "Second example: −3 + 5 = 2."),
    B("Desde −3 avanzamos 5 posiciones.",
      "Move 5 positions right from −3.")
  ],

  B("Utiliza una recta numérica.",
    "Use a number line."),

  lang=>{
    const a=random(1,12);
    const b=random(1,20);

    return numeric(
      `${a} − ${b} = ?`,
      a-b,
      `${a} − ${b} = ${a-b}`
    );
  }
);

add(
  "operations",1,

  B("Orden de operaciones",
    "Order of Operations"),

  B(
    "Primero resolvemos los paréntesis. Después las potencias, que estudiaremos más adelante. Luego multiplicamos y dividimos de izquierda a derecha. Finalmente sumamos y restamos de izquierda a derecha.",
    "First evaluate parentheses. Then powers, which we will study later. Next multiply and divide from left to right. Finally add and subtract from left to right."
  ),

  "2 + 3 × 4",

  [
    B("Primero multiplicamos.",
      "Multiply first."),
    B("3 × 4 = 12","3 × 4 = 12"),
    B("2 + 12 = 14","2 + 12 = 14"),
    B("Segundo ejemplo: (2 + 3) × 4.",
      "Second example: (2 + 3) × 4."),
    B("5 × 4 = 20","5 × 4 = 20")
  ],

  B("Respeta el orden de las operaciones.",
    "Follow the order of operations."),

  lang=>{
    const a=random(2,9);
    const b=random(2,9);
    const c=random(2,9);

    if(random(0,1)===0){
      return numeric(
        `${a} + ${b} × ${c} = ?`,
        a+b*c,
        `${a} + ${b*c} = ${a+b*c}`
      );
    }

    return numeric(
      `(${a} + ${b}) × ${c} = ?`,
      (a+b)*c,
      `${a+b} × ${c} = ${(a+b)*c}`
    );
  }
);

add(
  "equality",1,

  B("El significado de la igualdad",
    "Understanding Equality"),

  B(
    "El símbolo = indica que ambos lados tienen el mismo valor. Podemos imaginar una balanza equilibrada. Las cantidades pueden escribirse de maneras diferentes y seguir siendo iguales.",
    "The = symbol means both sides have the same value. Imagine a balanced scale. Quantities can be written differently and still be equal."
  ),

  "3 + 2 = 4 + 1",

  [
    B("Calculamos el lado izquierdo.",
      "Evaluate the left side."),
    B("3 + 2 = 5","3 + 2 = 5"),
    B("Calculamos el lado derecho.",
      "Evaluate the right side."),
    B("4 + 1 = 5","4 + 1 = 5"),
    B("Segundo ejemplo: 8 − 2 = 3 + 3.",
      "Second example: 8 − 2 = 3 + 3."),
    B("6 = 6","6 = 6")
  ],

  B("Ambos lados deben valer lo mismo.",
    "Both sides must have the same value."),

  lang=>{
    const a=random(3,15);
    const b=random(1,10);
    const c=random(1,a+b-1);
    const answer=a+b-c;

    return numeric(
      `${a} + ${b} = ${c} + □`,
      answer,
      `${a+b} − ${c} = ${answer}`
    );
  }
);

add(
  "inverse",1,

  B("Operaciones inversas",
    "Inverse Operations"),

  B(
    "Una operación inversa deshace otra operación. La suma y la resta son inversas. La multiplicación y la división también son inversas cuando el divisor no es cero.",
    "An inverse operation undoes another operation. Addition and subtraction are inverses. Multiplication and division are also inverses when the divisor is nonzero."
  ),

  "5 + 3 = 8",

  [
    B("Sumamos 3 a 5.","Add 3 to 5."),
    B("8 − 3 = 5","8 − 3 = 5"),
    B("La resta deshace la suma.",
      "Subtraction undoes addition."),
    B("Segundo ejemplo: 4 × 3 = 12.",
      "Second example: 4 × 3 = 12."),
    B("12 ÷ 3 = 4","12 ÷ 3 = 4")
  ],

  B("Utiliza la operación contraria.",
    "Use the opposite operation."),

  lang=>{
    const a=random(2,12);
    const b=random(2,10);

    if(random(0,1)===0)
      return numeric(
        `${a+b} − ${b} = ?`,
        a,
        `${a} + ${b} = ${a+b}`
      );

    return numeric(
      `${a*b} ÷ ${b} = ?`,
      a,
      `${a} × ${b} = ${a*b}`
    );
  }
);

add(
  "basic-fractions",1,

  B("Introducción a las fracciones",
    "Introduction to Fractions"),

  B(
    "Una fracción representa partes iguales de una unidad. El numerador indica cuántas partes tomamos. El denominador indica en cuántas partes iguales dividimos la unidad. Nunca puede ser cero.",
    "A fraction represents equal parts of a whole. The numerator indicates how many parts we take. The denominator indicates how many equal parts make the whole. It can never be zero."
  ),

  "1/2 de 8 = 4",

  [
    B("Dividimos 8 en dos partes iguales.",
      "Divide 8 into two equal parts."),
    B("8 ÷ 2 = 4","8 ÷ 2 = 4"),
    B("Segundo ejemplo: 2/3 de 12.",
      "Second example: 2/3 of 12."),
    B("12 ÷ 3 = 4","12 ÷ 3 = 4"),
    B("4 × 2 = 8","4 × 2 = 8")
  ],

  B("Divide entre el denominador y multiplica por el numerador.",
    "Divide by the denominator and multiply by the numerator."),

  lang=>{
    const denominator=random(2,6);
    const numerator=random(1,denominator-1);
    const unit=random(2,10);
    const total=denominator*unit;

    return numeric(
      lang==="en"
      ?`${numerator}/${denominator} of ${total}`
      :`${numerator}/${denominator} de ${total}`,
      numerator*unit,
      `${total} ÷ ${denominator} × ${numerator} = ${numerator*unit}`
    );
  }
);

add(
  "decimals",1,

  B("Números decimales",
    "Decimal Numbers"),

  B(
    "Los decimales representan cantidades enteras y partes de una unidad. El primer lugar después del punto decimal representa décimas; el segundo lugar representa centésimas.",
    "Decimals represent whole quantities and parts of a unit. The first place after the decimal point represents tenths; the second represents hundredths."
  ),

  "0.5 = 5/10",

  [
    B("0.5 representa cinco décimas.",
      "0.5 represents five tenths."),
    B("5/10 = 1/2","5/10 = 1/2"),
    B("Segundo ejemplo: 0.25 = 25/100.",
      "Second example: 0.25 = 25/100."),
    B("25/100 = 1/4","25/100 = 1/4")
  ],

  B("Una décima equivale a 0.1.",
    "One tenth equals 0.1."),

  lang=>{
    const a=random(1,9);

    return numeric(
      lang==="en"
      ?`${a}/10 as a decimal = ?`
      :`${a}/10 en decimal = ?`,
      a/10,
      `${a} ÷ 10 = ${a/10}`
    );
  }
);

add(
  "unknown",1,

  B("El número desconocido",
    "The Unknown Number"),

  B(
    "Una casilla vacía puede representar un número desconocido. Para encontrarlo buscamos el valor que hace que los dos lados de una igualdad sean iguales.",
    "An empty box can represent an unknown number. To find it, we look for the value that makes both sides of an equation equal."
  ),

  "□ + 3 = 7",

  [
    B("Buscamos el número que falta.",
      "Find the missing number."),
    B("7 − 3 = 4","7 − 3 = 4"),
    B("□ = 4","□ = 4"),
    B("Segundo ejemplo: □ + 5 = 12.",
      "Second example: □ + 5 = 12."),
    B("12 − 5 = 7","12 − 5 = 7")
  ],

  B("Resta la cantidad conocida del total.",
    "Subtract the known amount from the total."),

  lang=>{
    const x=random(1,20);
    const a=random(1,15);

    return numeric(
      `□ + ${a} = ${x+a}`,
      x,
      `□ = ${x+a} − ${a} = ${x}`
    );
  }
);

add(
  "variables",1,

  B("Introducción a las variables",
    "Introduction to Variables"),

  B(
    "Una variable es un símbolo que representa un valor. Podemos utilizar letras como x, y o n. En una ecuación, una variable puede representar el número desconocido que deseamos encontrar.",
    "A variable is a symbol representing a value. We can use letters such as x, y or n. In an equation, a variable can represent the unknown number we want to find."
  ),

  "x + 4 = 9",

  [
    B("La x representa un valor desconocido.",
      "x represents an unknown value."),
    B("Restamos 4 en ambos lados.",
      "Subtract 4 from both sides."),
    B("x = 9 − 4 = 5","x = 9 − 4 = 5"),
    B("Segundo ejemplo: y + 3 = 11.",
      "Second example: y + 3 = 11."),
    B("y = 11 − 3 = 8","y = 11 − 3 = 8")
  ],

  B("Deja la variable sola.",
    "Isolate the variable."),

  lang=>{
    const x=random(1,20);
    const a=random(1,15);
    const letters=["x","y","n"];
    const v=letters[random(0,2)];

    return numeric(
      `${v} + ${a} = ${x+a}`,
      x,
      `${v} = ${x+a} − ${a} = ${x}`
    );
  }
);

// EVALUACIÓN DEL NIVEL 1

const foundations=[...lessons];

add(
  "foundations-test",1,

  B("Evaluación de fundamentos",
    "Foundations Assessment"),

  B(
    "Esta evaluación repasa todos los conceptos estudiados en el primer nivel. Utiliza las operaciones y procedimientos que has aprendido.",
    "This assessment reviews all concepts studied in the first level. Use the operations and procedures you have learned."
  ),

  "x + 6 = 15",

  [
    B("Identifica el número desconocido.",
      "Identify the unknown number."),
    B("x = 15 − 6 = 9","x = 15 − 6 = 9"),
    B("Segundo ejemplo: 2 + 3 × 5.",
      "Second example: 2 + 3 × 5."),
    B("2 + 15 = 17","2 + 15 = 17")
  ],

  B("Recuerda los conceptos anteriores.",
    "Remember the previous concepts."),

  lang=>{
    const lesson=foundations[
      random(0,foundations.length-1)
    ];

    return lesson.generator(lang);
  }
);

window.EDU_ALGEBRA_LESSONS=lessons;

})();
