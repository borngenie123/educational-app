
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

// NIVEL 2: ALGEBRA BASICA

add("variables-constants",2,
B("Variables y constantes","Variables and Constants"),
B("Una variable representa un valor desconocido o que puede cambiar. Una constante es un valor fijo.","A variable represents an unknown or changing value. A constant is a fixed value."),
"x + 5",
[
B("x es la variable.","x is the variable."),
B("5 es la constante.","5 is the constant."),
B("En y + 8, la variable es y y la constante es 8.","In y + 8, y is the variable and 8 is the constant.")
],
B("Busca el numero que aparece solo.","Find the number standing alone."),
lang=>{
const c=random(1,30);
return numeric(
lang==="en"?`Constant in x + ${c}?`:`¿Constante en x + ${c}?`,
c,String(c));
});

add("coefficients",2,
B("Coeficientes","Coefficients"),
B("Un coeficiente es el numero que multiplica una variable. Si una variable aparece sola, su coeficiente es 1.","A coefficient is the number multiplying a variable. A variable standing alone has coefficient 1."),
"3x = 3 × x",
[
B("El coeficiente de 3x es 3.","The coefficient of 3x is 3."),
B("El coeficiente de 7y es 7.","The coefficient of 7y is 7."),
B("El coeficiente de x es 1.","The coefficient of x is 1.")
],
B("Busca el numero que multiplica la letra.","Find the number multiplying the letter."),
lang=>{
const a=random(2,20);
return numeric(
lang==="en"?`Coefficient in ${a}x?`:`¿Coeficiente en ${a}x?`,
a,`${a}x = ${a} × x`);
});

add("terms",2,
B("Terminos algebraicos","Algebraic Terms"),
B("Los terminos son las partes de una expresion separadas por sumas o restas fuera de parentesis.","Terms are parts of an expression separated by addition or subtraction outside parentheses."),
"3x + 2y + 5",
[
B("Los terminos son 3x, 2y y 5.","The terms are 3x, 2y and 5."),
B("Hay tres terminos.","There are three terms."),
B("En 4x - 7 hay dos terminos: 4x y -7.","In 4x - 7 there are two terms: 4x and -7.")
],
B("Cuenta los terminos.","Count the terms."),
lang=>{
const n=random(2,5);
const letters=["x","y","z","a"];
const terms=letters.slice(0,n-1).map(v=>random(2,9)+v);
terms.push(String(random(1,9)));
return numeric(
(lang==="en"?"Count the terms: ":"Cuenta los terminos: ")+terms.join(" + "),
n,terms.join(", "));
});

add("powers",2,
B("Exponentes y potencias","Exponents and Powers"),
B("Un exponente entero positivo indica cuantas veces se utiliza la base como factor. Una potencia no es una multiplicacion de la base por el exponente.","A positive integer exponent indicates how many times the base is used as a factor."),
"5² = 25",
[
B("5 es la base y 2 es el exponente.","5 is the base and 2 is the exponent."),
B("5 × 5 = 25","5 × 5 = 25"),
B("2³ = 2 × 2 × 2 = 8","2³ = 2 × 2 × 2 = 8")
],
B("Utiliza la base como factor repetido.","Use the base as a repeated factor."),
lang=>{
const a=random(2,9),e=random(2,3);
return numeric(
`${a}${e===2?"²":"³"} = ?`,
a**e,Array(e).fill(a).join(" × ")+" = "+a**e);
});

add("expressions",2,
B("Expresiones algebraicas","Algebraic Expressions"),
B("Una expresion combina numeros, variables y operaciones sin establecer una igualdad.","An expression combines numbers, variables and operations without stating an equality."),
"2x + 7",
[
B("2x significa dos veces x.","2x means twice x."),
B("Sumamos 7: 2x + 7.","Add 7: 2x + 7."),
B("El triple de x menos 4 es 3x - 4.","Three times x minus 4 is 3x - 4.")
],
B("Traduce las palabras a operaciones.","Translate words into operations."),
lang=>{
const a=random(2,9),b=random(1,12);
const answer=`${a}x + ${b}`;
const options=shuffle([answer,`${a}x - ${b}`,`${a+1}x + ${b}`,`${a}x + ${b+1}`]);
return {
question:lang==="en"?`${a} times x plus ${b}`:`${a} veces x mas ${b}`,
options,answer,correct:options.indexOf(answer),
explanation:answer
};
});

add("like-terms",2,
B("Terminos semejantes","Like Terms"),
B("Los terminos semejantes tienen las mismas variables con los mismos exponentes. Podemos combinar sus coeficientes.","Like terms have the same variables and exponents. We can combine their coefficients."),
"3x + 2x = 5x",
[
B("Sumamos los coeficientes: 3 + 2 = 5.","Add the coefficients: 3 + 2 = 5."),
B("Conservamos x: 5x.","Keep x: 5x."),
B("8y - 3y = 5y","8y - 3y = 5y")
],
B("Combina los coeficientes.","Combine the coefficients."),
lang=>{
const a=random(2,12),b=random(2,12);
const answer=`${a+b}x`;
const options=shuffle([answer,`${a+b+1}x`,`${a+b-1}x`,`${a+b+2}x`]);
return {
question:`${a}x + ${b}x = ?`,
options,answer,correct:options.indexOf(answer),
explanation:`(${a} + ${b})x = ${answer}`
};
});

add("distributive",2,
B("Propiedad distributiva","Distributive Property"),
B("Multiplicamos el numero exterior por cada termino dentro del parentesis.","Multiply the outside number by every term inside the parentheses."),
"2(x + 3)",
[
B("2 × x = 2x","2 × x = 2x"),
B("2 × 3 = 6","2 × 3 = 6"),
B("Resultado: 2x + 6.","Result: 2x + 6."),
B("3(x - 4) = 3x - 12","3(x - 4) = 3x - 12")
],
B("Multiplica todos los terminos.","Multiply every term."),
lang=>{
const a=random(2,9),b=random(2,12);
const answer=`${a}x + ${a*b}`;
const options=shuffle([answer,`${a}x + ${b}`,`${a+1}x + ${a*b}`,`${a}x - ${a*b}`]);
return {
question:`${a}(x + ${b}) = ?`,
options,answer,correct:options.indexOf(answer),
explanation:`${a} × x + ${a} × ${b} = ${answer}`
};
});

add("substitution",2,
B("Sustitucion de variables","Variable Substitution"),
B("Sustituir significa reemplazar una variable por un valor conocido y realizar las operaciones.","Substitution means replacing a variable with a known value and performing the operations."),
"2x + 3, x = 4",
[
B("Reemplazamos x por 4.","Replace x with 4."),
B("2 × 4 + 3 = 11","2 × 4 + 3 = 11"),
B("Si y = 5, entonces 3y + 2 = 17.","If y = 5, then 3y + 2 = 17.")
],
B("Reemplaza la letra por su valor.","Replace the letter with its value."),
lang=>{
const a=random(2,9),b=random(1,15),x=random(1,12);
return numeric(
`${a}x + ${b}, x = ${x}`,
a*x+b,`${a} × ${x} + ${b} = ${a*x+b}`);
});

add("one-step",2,
B("Ecuaciones de un paso","One-Step Equations"),
B("Para encontrar una variable aplicamos la operacion inversa a ambos lados de la ecuacion.","To find a variable, apply the inverse operation to both sides of the equation."),
"3x = 12",
[
B("Dividimos ambos lados entre 3.","Divide both sides by 3."),
B("x = 12 ÷ 3 = 4","x = 12 ÷ 3 = 4"),
B("Comprobamos: 3 × 4 = 12.","Check: 3 × 4 = 12."),
B("Si x - 5 = 8, entonces x = 13.","If x - 5 = 8, then x = 13.")
],
B("Aplica la operacion inversa.","Apply the inverse operation."),
lang=>{
const a=random(2,12),x=random(2,20);
const t=random(0,3);
if(t===0)return numeric(`x + ${a} = ${x+a}`,x,`x = ${x+a} - ${a} = ${x}`);
if(t===1)return numeric(`x - ${a} = ${x-a}`,x,`x = (${x-a}) + ${a} = ${x}`);
if(t===2)return numeric(`${a}x = ${a*x}`,x,`x = ${a*x} ÷ ${a} = ${x}`);
return numeric(`x ÷ ${a} = ${x}`,x*a,`x = ${x} × ${a} = ${x*a}`);
});

const basicLessons=lessons.filter(l=>l.level===2);

add("basic-test",2,
B("Evaluacion de Algebra Basica","Basic Algebra Assessment"),
B("Repasa los conceptos del segundo nivel y aplica los procedimientos aprendidos.","Review the concepts from level two and apply the procedures you learned."),
"4x = 20",
[
B("Dividimos entre 4.","Divide by 4."),
B("x = 20 ÷ 4 = 5","x = 20 ÷ 4 = 5"),
B("Segundo ejemplo: 3² = 9.","Second example: 3² = 9.")
],
B("Identifica el concepto antes de resolver.","Identify the concept before solving."),
lang=>basicLessons[random(0,basicLessons.length-1)].generator(lang));

// FIN DEL NIVEL 2


// NIVEL 3: ÁLGEBRA INTERMEDIA

add("two-step",3,
B("Ecuaciones de dos pasos","Two-Step Equations"),
B("Una ecuación de dos pasos requiere dos operaciones para dejar la variable sola. Primero eliminamos la suma o la resta y después la multiplicación o división.","A two-step equation requires two operations to isolate the variable. First undo addition or subtraction, then multiplication or division."),
"3x + 5 = 20",
[
B("Restamos 5 en ambos lados.","Subtract 5 from both sides."),
B("3x = 15","3x = 15"),
B("Dividimos ambos lados entre 3.","Divide both sides by 3."),
B("x = 5","x = 5"),
B("Comprobamos: 3 × 5 + 5 = 20.","Check: 3 × 5 + 5 = 20."),
B("Segundo ejemplo: 2x + 4 = 12. Entonces x = 4.","Second example: 2x + 4 = 12. Therefore x = 4.")
],
B("Elimina primero el número que se suma o resta.","First undo addition or subtraction."),
lang=>{
const a=random(2,9),b=random(1,15),x=random(1,12);
const c=a*x+b;
return numeric(
`${a}x + ${b} = ${c}`,
x,
`${a}x = ${c} − ${b} = ${a*x}; x = ${a*x} ÷ ${a} = ${x}`);
});

add("negative-equations",3,
B("Ecuaciones con números negativos","Equations with Negative Numbers"),
B("Las ecuaciones pueden tener números negativos. Recuerda que al dividir dos números con signos diferentes obtenemos un resultado negativo. Si tienen el mismo signo, el resultado es positivo.","Equations can contain negative numbers. Dividing numbers with different signs gives a negative result. Equal signs give a positive result."),
"−3x + 2 = 14",
[
B("Restamos 2 en ambos lados.","Subtract 2 from both sides."),
B("−3x = 12","−3x = 12"),
B("Dividimos entre −3.","Divide by −3."),
B("x = −4","x = −4"),
B("Comprobamos: −3 × (−4) + 2 = 14.","Check: −3 × (−4) + 2 = 14."),
B("Segundo ejemplo: −2x = −10. Entonces x = 5.","Second example: −2x = −10. Therefore x = 5.")
],
B("Presta atención a los signos.","Pay attention to the signs."),
lang=>{
const a=random(2,9),b=random(1,10);
const x=random(1,10)*(random(0,1)?1:-1);
const c=-a*x+b;
return numeric(
`−${a}x + ${b} = ${c}`,
x,
`−${a}x = ${c} − ${b} = ${-a*x}; x = ${-a*x} ÷ (−${a}) = ${x}`);
});

add("parentheses-equations",3,
B("Ecuaciones con paréntesis","Equations with Parentheses"),
B("Cuando un número multiplica una expresión entre paréntesis, podemos aplicar la propiedad distributiva. Multiplicamos cada término dentro del paréntesis y luego resolvemos la ecuación.","When a number multiplies an expression in parentheses, we can distribute it to every term and then solve the equation."),
"3(x + 2) = 21",
[
B("Aplicamos la propiedad distributiva.","Apply the distributive property."),
B("3x + 6 = 21","3x + 6 = 21"),
B("Restamos 6 en ambos lados.","Subtract 6 from both sides."),
B("3x = 15","3x = 15"),
B("x = 5","x = 5"),
B("Segundo ejemplo: 2(x + 3) = 14. Entonces x = 4.","Second example: 2(x + 3) = 14. Therefore x = 4.")
],
B("Multiplica cada término dentro del paréntesis.","Multiply every term inside the parentheses."),
lang=>{
const a=random(2,8),b=random(1,9),x=random(1,12);
const c=a*(x+b);
return numeric(
`${a}(x + ${b}) = ${c}`,
x,
`${a}x + ${a*b} = ${c}; ${a}x = ${a*x}; x = ${x}`);
});

add("both-sides",3,
B("Variables en ambos lados","Variables on Both Sides"),
B("Cuando la variable aparece en ambos lados de una ecuación, podemos restar el mismo término en ambos lados para reunir las variables en un solo lado.","When a variable appears on both sides, subtract the same variable term from both sides to collect the variables on one side."),
"5x + 2 = 2x + 14",
[
B("Restamos 2x en ambos lados.","Subtract 2x from both sides."),
B("3x + 2 = 14","3x + 2 = 14"),
B("Restamos 2 en ambos lados.","Subtract 2 from both sides."),
B("3x = 12","3x = 12"),
B("x = 4","x = 4"),
B("Segundo ejemplo: 4x = x + 9. Entonces x = 3.","Second example: 4x = x + 9. Therefore x = 3.")
],
B("Reúne las variables en un solo lado.","Collect the variables on one side."),
lang=>{
const b=random(1,5),a=b+random(1,5);
const x=random(1,10),c=random(1,10);
const d=(a-b)*x+c;
return numeric(
`${a}x + ${c} = ${b}x + ${d}`,
x,
`${a-b}x + ${c} = ${d}; ${a-b}x = ${d-c}; x = ${x}`);
});

add("simplify-expressions",3,
B("Simplificación de expresiones","Simplifying Expressions"),
B("Simplificar una expresión significa escribirla de una manera equivalente y más sencilla. Combinamos los términos semejantes y las constantes por separado.","Simplifying means writing an equivalent expression in a simpler form. Combine like terms and constants separately."),
"3x + 4 + 2x + 5",
[
B("Reunimos los términos con x.","Collect the x terms."),
B("3x + 2x = 5x","3x + 2x = 5x"),
B("Sumamos las constantes: 4 + 5 = 9.","Add the constants: 4 + 5 = 9."),
B("Resultado: 5x + 9.","Result: 5x + 9."),
B("Segundo ejemplo: 7x + 2 − 3x = 4x + 2.","Second example: 7x + 2 − 3x = 4x + 2.")
],
B("Combina las variables y las constantes por separado.","Combine variables and constants separately."),
lang=>{
const a=random(2,9),b=random(2,9);
const c=random(1,10),d=random(1,10);
const answer=`${a+b}x + ${c+d}`;
const options=shuffle([
answer,
`${a+b+1}x + ${c+d}`,
`${a+b}x + ${c+d+1}`,
`${a+b}x + ${c}`
]);
return {
question:`${a}x + ${c} + ${b}x + ${d} = ?`,
options,
answer,
correct:options.indexOf(answer),
explanation:`(${a} + ${b})x + (${c} + ${d}) = ${answer}`
};
});

add("fraction-equations",3,
B("Ecuaciones con fracciones","Equations with Fractions"),
B("Podemos eliminar una división multiplicando ambos lados de la ecuación por el denominador. Si hay una suma o resta fuera de la fracción, podemos eliminarla primero.","We can undo division by multiplying both sides by the denominator. Addition or subtraction outside the fraction can be undone first."),
"x/3 + 2 = 6",
[
B("Restamos 2 en ambos lados.","Subtract 2 from both sides."),
B("x/3 = 4","x/3 = 4"),
B("Multiplicamos ambos lados por 3.","Multiply both sides by 3."),
B("x = 12","x = 12"),
B("Segundo ejemplo: x/5 = 3. Entonces x = 15.","Second example: x/5 = 3. Therefore x = 15.")
],
B("Multiplica por el denominador para eliminar la división.","Multiply by the denominator to undo division."),
lang=>{
const a=random(2,9),b=random(1,10),q=random(1,12);
return numeric(
`x/${a} + ${b} = ${q+b}`,
a*q,
`x/${a} = ${q+b} − ${b} = ${q}; x = ${q} × ${a} = ${a*q}`);
});

add("decimal-equations",3,
B("Ecuaciones con decimales","Equations with Decimals"),
B("Las ecuaciones con decimales siguen las mismas reglas que las ecuaciones con números enteros. Podemos multiplicar ambos lados por 10 para eliminar un lugar decimal.","Decimal equations follow the same rules as integer equations. Multiply both sides by 10 to remove one decimal place."),
"0.5x = 4",
[
B("Multiplicamos ambos lados por 10.","Multiply both sides by 10."),
B("5x = 40","5x = 40"),
B("Dividimos entre 5.","Divide by 5."),
B("x = 8","x = 8"),
B("Segundo ejemplo: 0.2x = 3. Entonces x = 15.","Second example: 0.2x = 3. Therefore x = 15.")
],
B("Puedes convertir los decimales en números enteros multiplicando ambos lados por 10.","Multiply both sides by 10 to convert tenths into integers."),
lang=>{
const a=random(1,9),x=random(2,15);
const coefficient=(a/10).toFixed(1);
const result=(a*x/10).toFixed(1);
return numeric(
`${coefficient}x = ${result}`,
x,
`${a}x = ${a*x}; x = ${a*x} ÷ ${a} = ${x}`);
});

add("inequalities",3,
B("Introducción a las desigualdades","Introduction to Inequalities"),
B("Una desigualdad compara cantidades. El símbolo > significa mayor que y el símbolo < significa menor que. Podemos sumar o restar la misma cantidad en ambos lados sin cambiar el sentido de la desigualdad. Si multiplicamos o dividimos por un número negativo, invertimos el símbolo.","An inequality compares quantities. The > symbol means greater than and < means less than. Adding or subtracting the same amount preserves the inequality. Multiplying or dividing by a negative number reverses its direction."),
"x + 3 > 8",
[
B("Restamos 3 en ambos lados.","Subtract 3 from both sides."),
B("x > 5","x > 5"),
B("Cualquier número mayor que 5 es una solución.","Any number greater than 5 is a solution."),
B("Segundo ejemplo: −2x > 6.","Second example: −2x > 6."),
B("Dividimos entre −2 e invertimos el símbolo: x < −3.","Divide by −2 and reverse the symbol: x < −3.")
],
B("Recuerda invertir el símbolo al dividir por un número negativo.","Reverse the inequality when dividing by a negative number."),
lang=>{
const a=random(1,9),b=random(1,12);
const negative=random(0,1)===1;
const sign=random(0,1)?">":"<";
const reverse=sign===">"?"<":">";
const answer=negative?`x ${reverse} ${-b}`:`x ${sign} ${b}`;
const options=shuffle(negative?[
answer,
`x ${sign} ${-b}`,
`x ${reverse} ${b}`,
`x ${sign} ${b}`
]:[
answer,
`x ${reverse} ${b}`,
`x ${sign} ${b+1}`,
`x ${sign} ${b-1}`
]);
return {
question:negative?`−${a}x ${sign} ${a*b}`:`x + ${a} ${sign} ${a+b}`,
options,
answer,
correct:options.indexOf(answer),
explanation:negative
?(lang==="en"?"Divide by a negative number and reverse the symbol: ":"Divide entre un número negativo e invierte el símbolo: ")+answer
:(lang==="en"?`Subtract ${a}: `:`Resta ${a}: `)+answer
};
});

add("word-problems",3,
B("Problemas de la vida cotidiana","Real-Life Word Problems"),
B("El álgebra nos ayuda a resolver problemas cotidianos. Representamos la cantidad desconocida con una variable, construimos una ecuación y encontramos su valor.","Algebra helps solve everyday problems. Represent the unknown amount with a variable, build an equation and solve it."),
"3x + 5 = 20",
[
B("Compramos 3 artículos del mismo precio y pagamos $5 de envío.","We buy 3 equally priced items and pay $5 for shipping."),
B("El total es $20.","The total is $20."),
B("3x + 5 = 20","3x + 5 = 20"),
B("3x = 15","3x = 15"),
B("Cada artículo cuesta $5.","Each item costs $5."),
B("Segundo ejemplo: 4 artículos cuestan $24. Cada uno cuesta $6.","Second example: 4 items cost $24. Each costs $6.")
],
B("Representa el precio desconocido con x.","Represent the unknown price with x."),
lang=>{
const a=random(2,6),b=random(2,10),x=random(3,20);
const total=a*x+b;
return numeric(
lang==="en"
?`${a} equally priced items plus $${b} shipping cost $${total}. What is the price of each item in dollars?`
:`${a} artículos del mismo precio más $${b} de envío cuestan $${total}. ¿Cuánto cuesta cada artículo en dólares?`,
x,
`${a}x + ${b} = ${total}; ${a}x = ${a*x}; x = $${x}`);
});

const intermediateLessons=lessons.filter(l=>l.level===3);

add("intermediate-test",3,
B("Evaluación de álgebra intermedia","Intermediate Algebra Assessment"),
B("Esta evaluación repasa las nueve lecciones del tercer nivel. Identifica el tipo de problema y utiliza el procedimiento correspondiente. Comprueba tus resultados cuando sea posible.","This assessment reviews the nine lessons in level three. Identify the type of problem and apply the appropriate procedure. Check your results whenever possible."),
"4x + 3 = 2x + 15",
[
B("Restamos 2x en ambos lados.","Subtract 2x from both sides."),
B("2x + 3 = 15","2x + 3 = 15"),
B("Restamos 3 en ambos lados.","Subtract 3 from both sides."),
B("2x = 12","2x = 12"),
B("x = 6","x = 6"),
B("Comprobamos: 27 = 27.","Check: 27 = 27."),
B("Segundo ejemplo: 2(x + 4) = 18. Entonces x = 5.","Second example: 2(x + 4) = 18. Therefore x = 5.")
],
B("Identifica el procedimiento antes de comenzar.","Identify the procedure before starting."),
lang=>intermediateLessons[
random(0,intermediateLessons.length-1)
].generator(lang));

// FIN DEL NIVEL 3


window.EDU_ALGEBRA_LESSONS=lessons;

})();



(function extendAlgebra(w){
 const L=w.EDU_ALGEBRA_LESSONS;
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 function Q(question,answer,wrong,explanation){answer=String(answer);let options=[...new Set([answer,...wrong.map(String)])];for(let i=options.length-1;i>0;i--){let j=R(0,i);[options[i],options[j]]=[options[j],options[i]]}return{question,answer,options,correct:options.indexOf(answer),explanation}}
 const N=(p,a,e)=>Q(p,a,[a+1,a-1,a+3],e);
 function A(level,id,title,theory,example,steps,hint,generator){L.push({id:'algebra-'+id,course:'math-algebra',level,order:L.length+1,title,objective:'Aplicar '+title.toLowerCase()+' y verificar el resultado.',theory,example,steps:steps.split('|'),hint,generator})}
 function test(level){let bank=L.filter(x=>x.level===level);A(level,'test-'+level,'Evaluación del nivel '+level,'Repasa los nueve temas del nivel. Selecciona el procedimiento según la expresión y verifica las restricciones.','Resuelve un ejercicio de cada tema sin consultar las soluciones.','Identifica la técnica|Aplica la regla|Comprueba la respuesta','Repasa las nueve lecciones anteriores.',()=>bank[R(0,bank.length-1)].generator('es'))}
 A(4,'cartesian','Plano cartesiano','Un punto (x,y) indica desplazamiento horizontal y vertical. Los cuadrantes I, II, III y IV tienen signos (+,+), (−,+), (−,−), (+,−). Los ejes no pertenecen a cuadrantes.','(−3,4) está en II.','x negativo: izquierda|y positivo: arriba|Otro ejemplo: (2,−1) está en IV.','Observa los signos.',()=>{let i=R(0,3),a=R(1,9),b=R(1,9),s=[[1,1],[-1,1],[-1,-1],[1,-1]],v=['I','II','III','IV'];return Q('Cuadrante de ('+a*s[i][0]+','+b*s[i][1]+')',v[i],v.filter((_,j)=>j!==i),'Los signos corresponden a '+v[i])});
 A(4,'slope','Pendiente','La pendiente es el cambio vertical dividido entre el horizontal. Una recta vertical no tiene pendiente definida.','De (1,3) a (3,9), m=6/2=3.','Resta las y|Resta las x en igual orden|Divide. De (0,4) a (2,0), m=−2.','m=Δy/Δx',()=>{let m=R(-6,6),b=R(1,8);return N('Pendiente de (0,0) a ('+b+','+m*b+')',m,'Divide '+m*b+' entre '+b)});
 A(4,'linear','Ecuación de la recta','En y=mx+b, m es la pendiente y b es la intersección con el eje y.','y=2x+3; si x=4, y=11.','Multiplica 2×4|Suma 3|Otro: y=−x+5, x=2 da 3.','Sustituye x.',()=>{let m=R(-5,5),b=R(-8,8),x=R(1,9);return N('y='+m+'x+('+b+'); ¿y cuando x='+x+'?',m*x+b,'Multiplica y suma: '+(m*x+b))});
 A(4,'systems-sub','Sistemas por sustitución','Aísla una incógnita y sustituye su expresión en la otra ecuación. La solución satisface ambas.','y=x+1; x+y=7 da (3,4).','Sustituye y|2x+1=7; x=3|y=4. Otro: y=x+2, x+y=10 da (4,6).','Sustituye toda la expresión.',()=>{let x=R(1,9),d=R(1,6);return N('y=x+'+d+'; x+y='+(2*x+d)+'. ¿x?',x,'2x='+(2*x)+'; x='+x)});
 A(4,'systems-elim','Sistemas por eliminación','Suma o resta ecuaciones para cancelar una incógnita. Puedes multiplicar una ecuación por una constante no nula.','x+y=9; x−y=3 da (6,3).','Suma: 2x=12|x=6|y=3. Otro: x+y=7; x−y=1 da (4,3).','Busca coeficientes opuestos.',()=>{let x=R(1,12),y=R(1,12);return N('x+y='+(x+y)+'; x−y='+(x-y)+'. ¿y?',y,'Resta las ecuaciones: 2y='+2*y)});
 A(4,'functions','Funciones','Una función asigna exactamente una salida a cada entrada. f(x) designa el valor de salida.','f(x)=x²−2; f(3)=7.','Sustituye x|Eleva al cuadrado y resta 2|Otro: f(−2)=2.','Usa paréntesis al sustituir.',()=>{let a=R(-9,9),b=R(-8,8);return N('f(x)=x²+('+b+'); ¿f('+a+')?',a*a+b,'Eleva '+a+' al cuadrado y suma '+b)});
 A(4,'domain','Dominio y recorrido','El dominio contiene las entradas permitidas y el recorrido las salidas posibles. Un denominador no puede ser cero; una raíz cuadrada real requiere radicando no negativo.','1/(x−4) excluye x=4.','Iguala denominador a cero|x−4=0|Otro: √(x−2) requiere x≥2.','Identifica entradas prohibidas.',()=>{let a=R(1,12);return N('¿Qué x se excluye en 1/(x−'+a+')?',a,'El denominador vale cero en '+a)});
 A(4,'poly-sum','Suma y resta de polinomios','Agrupa términos con las mismas variables y exponentes. Al restar una expresión, cambia los signos de todos sus términos.','(3x²+2x)+(4x²−x)=7x²+x.','Agrupa x²: 3+4|Agrupa x: 2−1|Otro: (5x+2)−(2x+1)=3x+1.','Combina términos semejantes.',()=>{let a=R(1,12),b=R(1,12);return N('Coeficiente de x² en ('+a+'x²+2x)+('+b+'x²−x)',a+b,'Suma '+a+' y '+b)});
 A(4,'exp-laws','Leyes de exponentes','Al multiplicar potencias de igual base se suman exponentes. Al dividir se restan si la base es no nula. En potencia de potencia se multiplican.','x³·x⁴=x⁷; (x²)³=x⁶.','Identifica la base|Suma para productos|Multiplica para potencia de potencia.','No multipliques exponentes en un producto de potencias.',()=>{let a=R(2,8),b=R(2,8),k=R(0,1);return N(k?'Exponente de (x^'+a+')^'+b:'Exponente de x^'+a+' · x^'+b,k?a*b:a+b,k?'Multiplica exponentes.':'Suma exponentes.')});
 test(4);
 A(5,'poly-product','Multiplicación de polinomios','Distribuye cada término de un factor entre todos los términos del otro. Combina semejantes.','(x+2)(x+3)=x²+5x+6.','x·x=x²|3x+2x=5x|2·3=6. Otro: (x+1)(x+4)=x²+5x+4.','Distribuye todos los términos.',()=>{let a=R(1,9),b=R(1,9);return N('Coeficiente de x en (x+'+a+')(x+'+b+')',a+b,'Suma '+a+' y '+b)});
 A(5,'factor-common','Factor común','Extrae un factor compartido por todos los términos. La distributiva permite verificar la factorización.','6x²+9x=3x(2x+3).','MCD de 6 y 9 es 3|Ambos contienen x|Otro: 8x+12=4(2x+3).','Busca el MCD.',()=>{let a=R(2,9);return N('Máximo factor numérico de '+2*a+'x²+'+3*a+'x',a,'MCD de '+2*a+' y '+3*a+' es '+a)});
 A(5,'diff-squares','Diferencia de cuadrados','a²−b²=(a−b)(a+b). Los términos cruzados se cancelan.','x²−25=(x−5)(x+5).','Reconoce 25=5²|Escribe signos opuestos|Otro: x²−49=(x−7)(x+7).','Busca la raíz cuadrada.',()=>{let a=R(2,12);return N('x²−'+a*a+'=(x−k)(x+k). ¿k positivo?',a,'√'+a*a+'='+a)});
 A(5,'trinomial','Factorización de trinomios','En x²+bx+c, busca dos números con suma b y producto c.','x²−5x+6=(x−2)(x−3).','Producto de −2 y −3 es 6|Suma −5|Otro: x²+7x+12=(x+3)(x+4).','Usa suma y producto.',()=>{let a=R(1,9),b=R(1,9);return N('x²+'+(a+b)+'x+'+a*b+'=(x+'+a+')(x+k). ¿k?',b,'La suma es '+(a+b)+' y producto '+a*b)});
 A(5,'zero-product','Ecuaciones cuadráticas por factorización','Un producto de números reales es cero solo si al menos uno de sus factores es cero.','(x−2)(x+3)=0; x=2 o x=−3.','Iguala el primer factor a cero|Iguala el segundo|Verifica ambas raíces. Otro: (x−1)x=0 da 0 y 1.','Iguala cada factor a cero.',()=>{let a=R(1,9),b=R(1,9);return N('Raíz positiva de (x−'+a+')(x+'+b+')=0',a,'El factor x−'+a+' se anula en '+a)});
 A(5,'complete-square','Completar el cuadrado','x²+2ax+a²=(x+a)². Para completar un cuadrado, toma la mitad del coeficiente lineal y elévala al cuadrado.','x²+6x+9=(x+3)².','Mitad de 6 es 3|Cuadrado de 3 es 9|Otro: x²−8x+16=(x−4)².','Mitad del coeficiente, al cuadrado.',()=>{let a=R(2,10);return N('x²+'+2*a+'x+k es cuadrado perfecto. ¿k?',a*a,'('+2*a+'/2)²='+a*a)});
 A(5,'discriminant','Discriminante y fórmula cuadrática','Para ax²+bx+c=0, a≠0, el discriminante D=b²−4ac determina las raíces reales: dos si D>0, una si D=0 y ninguna si D<0. La fórmula es x=(−b±√D)/(2a).','x²−5x+6=0: D=25−24=1; raíces 2 y 3.','Calcula D|Calcula √D|Divide −b±√D entre 2a. Otro: x²+1=0 no tiene raíces reales.','D=b²−4ac.',()=>{let a=R(1,6),b=R(1,9),c=R(1,8);return N('Discriminante de '+a+'x²+'+b+'x+'+c+'=0',b*b-4*a*c,b+'²−4·'+a+'·'+c+'='+ (b*b-4*a*c))});
 A(5,'rational','Expresiones racionales','Simplifica factores comunes sin olvidar restricciones originales. No se cancelan sumandos.','(x²−4)/(x−2)=x+2, x≠2.','Factoriza numerador|Cancela factor x−2|Conserva la restricción. Otro: 3x/x=3 si x≠0.','Anota el dominio original.',()=>{let a=R(2,10);return N('Para (x²−'+a*a+')/(x−'+a+'), ¿qué x queda excluido?',a,'El denominador original es cero en '+a)});
 A(5,'radicals','Radicales y ecuaciones radicales','En reales, √a es la raíz no negativa de a≥0. Al elevar una ecuación al cuadrado pueden aparecer soluciones extrañas; verifica en la original.','√(x+5)=4; x=11.','Eleva al cuadrado: x+5=16|Resta 5|Verifica √16=4. Otro: √x=3 da 9.','Comprueba el resultado original.',()=>{let a=R(2,12),b=R(1,10);return N('√(x+'+b+')='+a+'. ¿x?',a*a-b,'x='+a+'²−'+b)});
 test(5);
 A(6,'composition','Composición de funciones','La composición f∘g aplica primero g y luego f. La salida de g debe pertenecer al dominio de f.','f(x)=2x; g(x)=x+1; f(g(3))=8.','Calcula g(3)=4|Aplica f(4)|Otro: g(f(3))=7.','Empieza por la función interior.',()=>{let a=R(2,8),b=R(1,8),c=R(1,8);return N('f(x)='+a+'x; g(x)=x+'+b+'; f(g('+c+'))',a*(b+c),'Primero '+(b+c)+', luego multiplica por '+a)});
 A(6,'inverse-function','Funciones inversas','Una función uno a uno tiene inversa en su recorrido. Intercambia entrada y salida y despeja.','f(x)=2x+4; f⁻¹(x)=(x−4)/2.','Escribe y=2x+4|Despeja x|Verifica f⁻¹(10)=3; f(3)=10.','Invierte las operaciones en orden inverso.',()=>{let a=R(2,9),b=R(1,9),x=R(1,9);return N('f(x)='+a+'x+'+b+'; f⁻¹('+ (a*x+b)+')',x,'Resta '+b+' y divide entre '+a)});
 A(6,'exponential','Ecuaciones exponenciales','Para bases positivas distintas de 1, potencias de igual base son iguales si sus exponentes son iguales.','2ˣ=32=2⁵; x=5.','Reescribe 32 como potencia de 2|Iguala exponentes|Otro: 3ˣ=81 da x=4.','Busca potencias de la misma base.',()=>{let a=R(2,4),b=R(2,6);return N(a+'^x='+a**b+'. ¿x?',b,a+' elevado a '+b+' produce '+a**b)});
 A(6,'logarithms','Logaritmos','log_b(a)=x equivale a bˣ=a, con a>0, b>0 y b≠1.','log₂ 16=4.',['Reescribe 2⁴=16','Identifica exponente 4','Otro: log₃ 27=3.'].join('|'),'¿A qué exponente se eleva la base?',()=>{let a=R(2,5),b=R(1,5);return N('log base '+a+' de '+a**b,b,a+'^'+b+'='+a**b)});
 A(6,'absolute','Ecuaciones de valor absoluto','|u|=c, para c>0, equivale a u=c o u=−c. Si c=0 solo u=0; si c<0 no hay solución.','|x−3|=5 da x=8 o x=−2.','Separa los dos casos|Despeja x|Otro: |x|=4 da ±4.','Considera ambos signos.',()=>{let a=R(1,9),b=R(1,9);return N('Mayor raíz de |x−'+a+'|='+b,a+b,'x−'+a+'='+b+' o −'+b)});
 A(6,'complex','Números complejos','i se define por i²=−1. Los números complejos tienen forma a+bi. Suma las partes reales e imaginarias por separado.','(2+3i)+(4−i)=6+2i.','Suma reales: 2+4|Suma imaginarias: 3−1|Otro: i·i=−1.','Separa parte real e imaginaria.',()=>{let a=R(1,9),b=R(1,9);return N('Coeficiente de i en (2+'+a+'i)+(3+'+b+'i)',a+b,'Suma los coeficientes imaginarios.')});
 A(6,'sequences','Sucesiones aritméticas y geométricas','Una sucesión aritmética tiene diferencia constante d: aₙ=a₁+(n−1)d. La geométrica tiene razón constante r: aₙ=a₁r^(n−1).','3,7,11,15: a₄=3+3·4=15.','Identifica a₁=3|Encuentra d=4|Otro: 2,6,18,54 es geométrica con r=3.','Distingue diferencia de razón.',()=>{let a=R(1,9),d=R(2,9),n=R(3,10);return N('Sucesión aritmética a₁='+a+', d='+d+'. ¿a'+n+'?',a+(n-1)*d,'aₙ=a₁+(n−1)d')});
 A(6,'matrices','Matrices y determinantes','Una matriz organiza números en filas y columnas. El determinante de [[a,b],[c,d]] es ad−bc. Si no es cero, la matriz cuadrada es invertible.','[[2,1],[3,4]] tiene determinante 8−3=5.','Multiplica diagonal principal|Multiplica diagonal secundaria|Resta. Otro: identidad 2×2 tiene determinante 1.','ad−bc.',()=>{let a=R(1,8),b=R(1,8),c=R(1,8),d=R(1,8);return N('Determinante de [['+a+','+b+'],['+c+','+d+']]',a*d-b*c,a+'×'+d+'−'+b+'×'+c)});
 A(6,'nonlinear-systems','Sistemas no lineales','Un sistema puede combinar ecuaciones lineales y cuadráticas. Sustituye una expresión en otra; resuelve y verifica cada par.','y=x²; y=4: (−2,4) y (2,4).','Iguala x²=4|Resuelve x=±2|Otro: y=x²; y=9 da x=±3.','Considera todas las raíces reales.',()=>{let a=R(2,12);return N('y=x²; y='+a*a+'. ¿x positivo?',a,'x²='+a*a+' implica x=±'+a)});
 test(6);
})(window);

/* Six additional lessons; preserve all existing progress keys. */
(function(w){
 const L=w.EDU_ALGEBRA_LESSONS;
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const Q=(prompt,answer,explanation,wrong=[answer+1,answer-1,answer+3])=>{
  const options=[...new Set([answer,...wrong].map(String))];
  for(let i=options.length-1;i>0;i--){let j=R(0,i);[options[i],options[j]]=[options[j],options[i]]}
  return {question:prompt,answer:String(answer),options,correct:options.indexOf(String(answer)),explanation};
 };
 const add=(level,id,title,theory,example,steps,hint,generator)=>{
  const assessment=L.find(x=>x.level===level&&x.id.includes("test"));
  L.push({id:"algebra-"+id,course:"math-algebra",level,order:assessment.order-0.5,title,objective:"Comprender y aplicar: "+title+".",theory,example,steps,hint,generator});
 };
 add(1,"number-line","La recta numérica y la distancia",
 "La recta numérica coloca los números en orden: los valores aumentan hacia la derecha y disminuyen hacia la izquierda. La distancia entre dos números es la diferencia entre el mayor y el menor; siempre es no negativa.",
 "De −3 a 2 hay 5 unidades: 2−(−3)=5. De 4 a 7 hay 3 unidades: 7−4=3.",
 ["Ubica −3 y 2 en la recta.","Cuenta tres pasos de −3 a 0 y dos de 0 a 2.","Suma 3+2=5.","Comprueba restando el menor del mayor: 2−(−3)=5."],
 "Si cruzas el cero, suma las distancias de ambos números al cero.",
 ()=>{let a=R(1,15),b=R(1,15);return Q("¿Cuántas unidades hay entre −"+a+" y "+b+"?",a+b,b+"−(−"+a+")="+(a+b)+".")});
 add(2,"translate-expressions","Del lenguaje cotidiano al álgebra",
 "Una expresión algebraica representa cantidades mediante números, variables y operaciones. El doble de x se escribe 2x; tres más que x se escribe x+3; la mitad de x se escribe x/2. Observa el orden y usa paréntesis cuando una operación afecta a un grupo.",
 "El doble de un número aumentado en 3, si primero duplicamos y luego sumamos, es 2x+3. Si x=5, 2(5)+3=13. El doble de la suma de x y 3 es 2(x+3); si x=5, vale 16.",
 ["Representa el número desconocido con x.","Identifica qué operación se realiza primero.","Escribe la expresión con paréntesis cuando sea necesario.","Sustituye x por 5 para comprobar ambos ejemplos."],
 "Lee el enunciado en orden; no confundas 2x+3 con 2(x+3).",
 ()=>{let x=R(2,12),a=R(2,8),b=R(2,9);let grouped=R(0,1);let ans=grouped?a*(x+b):a*x+b;return Q("Si x="+x+", calcula "+(grouped?"el producto de "+a+" por la suma de x y "+b:"el producto de "+a+" por x, y luego suma "+b)+".",ans,(grouped?a+"("+x+"+"+b+")":a+"×"+x+"+"+b)+"="+ans+".")});
 add(3,"negative-inequality","Desigualdades con multiplicación y división negativas",
 "Al multiplicar o dividir ambos lados de una desigualdad por un número negativo, se invierte el signo. Por ejemplo, si −2x > 6, dividir entre −2 produce x < −3. Esto conserva el conjunto de soluciones.",
 "−3x ≤ 12: divide ambos lados entre −3 e invierte ≤ a ≥. Solución x ≥ −4. Otro: −2x > 10 implica x < −5.",
 ["Identifica el coeficiente negativo de x: −3.","Divide ambos lados entre −3.","Invierte el símbolo ≤ a ≥.","Comprueba con x=0, que satisface −3(0)≤12, y con x=−5, que no satisface."],
 "Al dividir por un número negativo, cambia la dirección de la desigualdad.",
 ()=>{let a=R(2,10),b=R(2,15);let signs=[["<",">"],[">","<"],["≤","≥"],["≥","≤"]],s=signs[R(0,3)],ans="x "+s[1]+" −"+b;return Q("Resuelve −"+a+"x "+s[0]+" "+(a*b)+".",ans,"Divide entre −"+a+" e invierte "+s[0]+" a "+s[1]+". Resultado: "+ans+".",["x "+s[0]+" −"+b,"x "+s[1]+" "+b,"x "+s[0]+" "+b])});
 add(4,"parallel-perpendicular","Rectas paralelas y perpendiculares",
 "Dos rectas no verticales distintas son paralelas si tienen la misma pendiente. Son perpendiculares si el producto de sus pendientes es −1. Una recta vertical es perpendicular a una horizontal.",
 "y=2x+1 y y=2x−4 son paralelas. y=2x+1 y y=−x/2+3 son perpendiculares porque 2(−1/2)=−1.",
 ["Identifica la pendiente m en y=mx+b.","Compara ambas pendientes.","Si son iguales y las rectas son distintas, son paralelas.","Si su producto es −1, son perpendiculares."],
 "Para una pendiente m distinta de cero, la perpendicular tiene pendiente −1/m.",
 ()=>{let a=R(2,12),ans="−1/"+a;return Q("¿Cuál es la pendiente de una recta perpendicular a y="+a+"x+3?",ans,a+"×(−1/"+a+")=−1.",["1/"+a,String(a),"−"+a])});
 add(5,"quadratic-vertex","Vértice y eje de simetría de una parábola",
 "La gráfica de y=ax²+bx+c, con a distinto de cero, tiene eje de simetría x=−b/(2a). Sustituye esa x en la función para obtener la altura del vértice. Si a>0, el vértice es un mínimo; si a<0, es un máximo.",
 "y=x²−6x+5: x=−(−6)/(2·1)=3. y=9−18+5=−4. Vértice (3,−4), mínimo. Otro: y=−x²+4x tiene vértice (2,4), máximo.",
 ["Identifica a=1, b=−6 y c=5.","Calcula x=−b/(2a)=6/2=3.","Sustituye x=3: 3²−6(3)+5=−4.","Escribe el vértice (3,−4) y clasifícalo según el signo de a."],
 "Primero calcula −b/(2a); después evalúa la función.",
 ()=>{let a=R(1,5),h=R(1,10),k=R(-10,10),b=-2*a*h,c=a*h*h+k;let f=a+"x²−"+(-b)+"x"+(c>=0?"+":"−")+Math.abs(c);return R(0,1)?Q("¿Coordenada x del vértice de y="+f+"?",h,"−("+b+")/(2×"+a+")="+h+"."):Q("¿Coordenada y del vértice de y="+f+"?",k,"La x del vértice es "+h+". Sustituyendo, y="+k+".")});
 add(6,"polynomial-remainder","Teorema del residuo y teorema del factor",
 "Al dividir un polinomio P(x) entre x−r, el residuo es P(r). Si P(r)=0, x−r es factor del polinomio. Esta regla permite comprobar raíces sin hacer toda la división.",
 "P(x)=x²−5x+6. P(2)=4−10+6=0, por lo tanto x−2 es factor. P(1)=1−5+6=2, así que al dividir entre x−1 el residuo es 2.",
 ["Identifica r en el divisor x−r.","Sustituye r en cada término de P(x).","Calcula el valor respetando el orden de operaciones.","Si el resultado es cero, el divisor es factor; si no, el resultado es el residuo."],
 "Para un divisor x−r, evalúa P(r), no P(−r).",
 ()=>{let a=R(1,5),b=R(1,9),c=R(-9,9),r=R(1,9),ans=a*r*r+b*r+c;return Q("¿Residuo al dividir P(x)="+a+"x²+"+b+"x"+(c>=0?"+":"−")+Math.abs(c)+" entre x−"+r+"?",ans,"P("+r+")="+a+"×"+r+"²+"+b+"×"+r+(c>=0?"+":"−")+Math.abs(c)+"="+ans+".")});
 for(let n=1;n<=6;n++){
  const exam=L.find(x=>x.level===n&&x.id.includes("test"));
  const bank=L.filter(x=>x.level===n&&x!==exam);
  exam.reviewBank=bank;
  exam.theory="Repasa las diez lecciones del nivel: "+bank.map(x=>typeof x.title==="object"?x.title.es:x.title).join("; ")+".";
  exam.example="Resuelve un ejercicio de cada tema sin consultar la solución. Comprueba tus respuestas al terminar.";
  exam.steps=["Identifica el concepto que evalúa cada pregunta.","Aplica la regla correspondiente.","Comprueba el resultado y repasa los errores."];
  exam.hint="Repasa las diez lecciones anteriores.";
  exam.generator=()=>bank[R(0,bank.length-1)].generator("es");
 }
 L.sort((a,b)=>a.level-b.level||a.order-b.order);
})(window);
