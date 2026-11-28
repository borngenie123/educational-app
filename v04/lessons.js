
"use strict";

(() => {

const B=(es,en)=>({es,en});

const lessons=[];

function add(id,level,title,theory,example,
 steps,hint,generator){

 lessons.push({
  id:"algebra-"+id,
  course:"math-algebra",
  level,
  order:lessons.length+1,
  title,
  theory,
  example,
  steps,
  hint,
  generator
 });

}

function random(min,max){
 return Math.floor(
  Math.random()*(max-min+1)
 )+min;
}

function shuffle(array){
 const a=[...array];

 for(let i=a.length-1;i>0;i--){
  const j=random(0,i);
  [a[i],a[j]]=[a[j],a[i]];
 }

 return a;
}

function question(text,answer,wrong,explanation){

 const correct=String(answer);

 const alternatives=[...new Set(
  wrong.map(String)
 )].filter(v=>v!==correct);

 const options=shuffle([
  correct,...alternatives.slice(0,3)
 ]);

 return {
  question:text,
  options,
  correct:options.indexOf(correct),
  answer:correct,
  explanation
 };

}

function numeric(text,answer,explanation){

 return question(
  text,
  answer,
  [answer+1,answer-1,answer+3],
  explanation
 );

}

// LEVEL 1: FOUNDATIONS

add(
 "unknown",1,

 B("El número desconocido",
   "The Unknown Number"),

 B(
 "Un espacio vacío puede representar un número que todavía no conocemos. Nuestro objetivo es descubrir qué número hace verdadera la igualdad.",
 "An empty space can represent a number we do not know yet. Our goal is to discover which number makes the equality true."
 ),

 "□ + 3 = 7",

 [
 B("Tenemos un número desconocido.",
   "We have an unknown number."),
 B("Restamos 3 a ambos lados.",
   "Subtract 3 from both sides."),
 B("□ = 7 − 3","□ = 7 − 3"),
 B("□ = 4","□ = 4")
 ],

 B("Utiliza la operación inversa.",
   "Use the inverse operation."),

 lang=>{
  const x=random(1,15);
  const a=random(1,10);

  return numeric(
   `□ + ${a} = ${x+a}`,
   x,
   `□ = ${x+a} − ${a} = ${x}`
  );
 }
);

add(
 "variables",1,

 B("¿Qué significa la x?",
   "What Does x Mean?"),

 B(
 "Una variable es un símbolo que representa un valor. En una ecuación, la letra x puede representar el número que necesitamos descubrir.",
 "A variable is a symbol representing a value. In an equation, x can represent the number we need to find."
 ),

 "x + 4 = 9",

 [
 B("La x representa el número desconocido.",
   "x represents the unknown number."),
 B("Restamos 4 a ambos lados.",
   "Subtract 4 from both sides."),
 B("x = 9 − 4","x = 9 − 4"),
 B("x = 5","x = 5")
 ],

 B("Deja la x sola.",
   "Isolate x."),

 lang=>{
  const x=random(2,20);
  const a=random(2,15);

  return numeric(
   `x + ${a} = ${x+a}`,
   x,
   `x = ${x+a} − ${a} = ${x}`
  );
 }
);

add(
 "coefficients",1,

 B("Coeficientes","Coefficients"),

 B(
 "Un coeficiente es un número que multiplica una variable. Por ejemplo, 3x significa 3 multiplicado por x.",
 "A coefficient is a number that multiplies a variable. For example, 3x means 3 multiplied by x."
 ),

 "3x = 12",

 [
 B("3x significa 3 × x.",
   "3x means 3 × x."),
 B("Dividimos ambos lados entre 3.",
   "Divide both sides by 3."),
 B("x = 12 ÷ 3","x = 12 ÷ 3"),
 B("x = 4","x = 4")
 ],

 B("Divide entre el coeficiente.",
   "Divide by the coefficient."),

 lang=>{
  const a=random(2,9);
  const x=random(2,12);

  return numeric(
   `${a}x = ${a*x}`,
   x,
   `x = ${a*x} ÷ ${a} = ${x}`
  );
 }
);

add(
 "powers",1,

 B("Potencias y exponentes",
   "Powers and Exponents"),

 B(
 "Una potencia expresa una multiplicación repetida. En 5², el número 5 es la base y el 2 es el exponente.",
 "A power expresses repeated multiplication. In 5², 5 is the base and 2 is the exponent."
 ),

 "5² = 5 × 5",

 [
 B("La base es 5.","The base is 5."),
 B("El exponente es 2.",
   "The exponent is 2."),
 B("5 × 5 = 25","5 × 5 = 25"),
 B("5² = 25","5² = 25")
 ],

 B("Multiplica la base por sí misma.",
   "Multiply the base by itself."),

 lang=>{
  const a=random(2,12);

  return numeric(
   `${a}² = ?`,
   a*a,
   `${a} × ${a} = ${a*a}`
  );
 }
);

add(
 "operations",1,

 B("Orden de operaciones",
   "Order of Operations"),

 B(
 "Primero resolvemos los paréntesis, después las potencias, luego multiplicaciones y divisiones de izquierda a derecha, y finalmente sumas y restas de izquierda a derecha.",
 "First evaluate parentheses, then powers, then multiplication and division from left to right, and finally addition and subtraction from left to right."
 ),

 "2 + 3 × 4",

 [
 B("Primero multiplicamos.",
   "Multiply first."),
 B("3 × 4 = 12","3 × 4 = 12"),
 B("2 + 12 = 14","2 + 12 = 14")
 ],

 B("La multiplicación va antes de la suma.",
   "Multiplication comes before addition."),

 lang=>{
  const a=random(2,10);
  const b=random(2,9);
  const c=random(2,9);

  return numeric(
   `${a} + ${b} × ${c} = ?`,
   a+b*c,
   `${a} + ${b*c} = ${a+b*c}`
  );
 }
);

// LEVEL 2: BEGINNER

add(
 "negative",2,

 B("Números negativos",
   "Negative Numbers"),

 B(
 "Los números negativos son menores que cero. Si restamos un número mayor de uno menor, obtenemos un resultado negativo.",
 "Negative numbers are less than zero. Subtracting a larger number from a smaller number produces a negative result."
 ),

 "x + 8 = 3",

 [
 B("Restamos 8 a ambos lados.",
   "Subtract 8 from both sides."),
 B("x = 3 − 8","x = 3 − 8"),
 B("x = −5","x = −5")
 ],

 B("El resultado puede ser negativo.",
   "The result can be negative."),

 lang=>{
  const a=random(5,20);
  const b=random(1,a-1);

  return numeric(
   `x + ${a} = ${b}`,
   b-a,
   `x = ${b} − ${a} = ${b-a}`
  );
 }
);

add(
 "like-terms",2,

 B("Términos semejantes",
   "Like Terms"),

 B(
 "Podemos sumar o restar términos que tengan las mismas variables con los mismos exponentes. Sumamos sus coeficientes.",
 "We can add or subtract terms with the same variables and exponents. We combine their coefficients."
 ),

 "3x + 2x = 5x",

 [
 B("Ambos términos contienen x.",
   "Both terms contain x."),
 B("Sumamos 3 + 2.","Add 3 + 2."),
 B("El resultado es 5x.",
   "The result is 5x.")
 ],

 B("Suma los coeficientes.",
   "Add the coefficients."),

 lang=>{
  const a=random(2,12);
  const b=random(2,12);
  const c=a+b;

  return question(
   `${a}x + ${b}x = ?`,
   `${c}x`,
   [`${c+1}x`,`${c-1}x`,`${c}x²`],
   `(${a} + ${b})x = ${c}x`
  );
 }
);

add(
 "linear",2,

 B("Ecuaciones de dos pasos",
   "Two-Step Equations"),

 B(
 "Para resolver una ecuación como 2x + 5 = 15, primero eliminamos la constante mediante una resta y después dividimos entre el coeficiente.",
 "To solve an equation such as 2x + 5 = 15, first remove the constant by subtraction, then divide by the coefficient."
 ),

 "2x + 5 = 15",

 [
 B("Restamos 5 a ambos lados.",
   "Subtract 5 from both sides."),
 B("2x = 10","2x = 10"),
 B("Dividimos entre 2.",
   "Divide by 2."),
 B("x = 5","x = 5")
 ],

 B("Primero resta y después divide.",
   "Subtract first, then divide."),

 lang=>{
  const a=random(2,9);
  const b=random(1,15);
  const x=random(1,12);
  const c=a*x+b;

  return numeric(
   `${a}x + ${b} = ${c}`,
   x,
   `${a}x = ${c} − ${b} = ${a*x}; x = ${x}`
  );
 }
);

add(
 "combined",2,

 B("Potencias y ecuaciones",
   "Powers and Equations"),

 B(
 "Cuando una ecuación contiene una potencia numérica, podemos calcularla primero y después despejar la variable.",
 "When an equation contains a numerical power, we can evaluate it first and then isolate the variable."
 ),

 "5² + 9x = 43",

 [
 B("Calculamos 5² = 25.",
   "Evaluate 5² = 25."),
 B("25 + 9x = 43","25 + 9x = 43"),
 B("9x = 43 − 25","9x = 43 − 25"),
 B("9x = 18","9x = 18"),
 B("x = 2","x = 2")
 ],

 B("Resuelve primero la potencia.",
   "Evaluate the power first."),

 lang=>{
  const a=random(2,9);
  const b=random(2,9);
  const x=random(1,10);
  const c=a*a+b*x;

  return numeric(
   `${a}² + ${b}x = ${c}`,
   x,
   `${a*a} + ${b}x = ${c}; ${b}x = ${b*x}; x = ${x}`
  );
 }
);

add(
 "distributive",2,

 B("Propiedad distributiva",
   "Distributive Property"),

 B(
 "Un número fuera de un paréntesis multiplica cada término que está dentro. Por ejemplo, 3(x + 2) = 3x + 6.",
 "A number outside parentheses multiplies every term inside. For example, 3(x + 2) = 3x + 6."
 ),

 "3(x + 2) = 18",

 [
 B("Distribuimos el 3.",
   "Distribute the 3."),
 B("3x + 6 = 18","3x + 6 = 18"),
 B("3x = 12","3x = 12"),
 B("x = 4","x = 4")
 ],

 B("Multiplica cada término del paréntesis.",
   "Multiply every term inside the parentheses."),

 lang=>{
  const a=random(2,8);
  const b=random(1,9);
  const x=random(1,12);
  const c=a*(x+b);

  return numeric(
   `${a}(x + ${b}) = ${c}`,
   x,
   `${a}x + ${a*b} = ${c}; x = ${x}`
  );
 }
);

// LEVEL 3: INTERMEDIATE

add(
 "fractions",3,

 B("Ecuaciones con fracciones",
   "Equations with Fractions"),

 B(
 "Para eliminar un denominador, podemos multiplicar ambos lados de la ecuación por ese denominador.",
 "To eliminate a denominator, we can multiply both sides of the equation by that denominator."
 ),

 "x/3 + 2 = 6",

 [
 B("Restamos 2 a ambos lados.",
   "Subtract 2 from both sides."),
 B("x/3 = 4","x/3 = 4"),
 B("Multiplicamos por 3.",
   "Multiply by 3."),
 B("x = 12","x = 12")
 ],

 B("Aísla la fracción antes de multiplicar.",
   "Isolate the fraction before multiplying."),

 lang=>{
  const a=random(2,8);
  const b=random(1,9);
  const k=random(2,10);
  const x=a*k;

  return numeric(
   `x/${a} + ${b} = ${k+b}`,
   x,
   `x/${a} = ${k}; x = ${k} × ${a} = ${x}`
  );
 }
);

add(
 "both-sides",3,

 B("Variables en ambos lados",
   "Variables on Both Sides"),

 B(
 "Cuando hay variables en ambos lados, podemos restar uno de los términos variables en ambos miembros para reunirlos en un solo lado.",
 "When variables appear on both sides, subtract a variable term from both sides to collect them on one side."
 ),

 "5x − 3 = 2x + 9",

 [
 B("Restamos 2x a ambos lados.",
   "Subtract 2x from both sides."),
 B("3x − 3 = 9","3x − 3 = 9"),
 B("3x = 12","3x = 12"),
 B("x = 4","x = 4")
 ],

 B("Reúne las variables en un lado.",
   "Collect the variables on one side."),

 lang=>{
  const a=random(4,12);
  const b=random(1,a-1);
  const c=random(1,9);
  const x=random(2,10);
  const d=(a-b)*x+c;

  return numeric(
   `${a}x + ${c} = ${b}x + ${d}`,
   x,
   `${a-b}x = ${d-c}; x = ${x}`
  );
 }
);

add(
 "inequalities",3,

 B("Desigualdades","Inequalities"),

 B(
 "Una desigualdad compara cantidades. Si multiplicamos o dividimos ambos lados por un número negativo, debemos invertir el símbolo de desigualdad.",
 "An inequality compares quantities. Multiplying or dividing both sides by a negative number reverses the inequality sign."
 ),

 "2x + 3 > 9",

 [
 B("Restamos 3 a ambos lados.",
   "Subtract 3 from both sides."),
 B("2x > 6","2x > 6"),
 B("Dividimos entre 2.",
   "Divide by 2."),
 B("x > 3","x > 3")
 ],

 B("Comprueba el signo del divisor.",
   "Check the sign of the divisor."),

 lang=>{
  const a=random(2,9);
  const x=random(2,10);
  const b=random(1,8);

  return question(
   `${a}x + ${b} > ${a*x+b}`,
   `x > ${x}`,
   [`x < ${x}`,`x ≥ ${x}`,`x > ${x+1}`],
   `${a}x > ${a*x}; x > ${x}`
  );
 }
);

add(
 "systems",3,

 B("Sistemas de ecuaciones",
   "Systems of Equations"),

 B(
 "Un sistema contiene dos o más ecuaciones. Buscamos valores que satisfagan todas las ecuaciones simultáneamente.",
 "A system contains two or more equations. We seek values that satisfy all equations simultaneously."
 ),

 "x + y = 10; x − y = 2",

 [
 B("Sumamos ambas ecuaciones.",
   "Add both equations."),
 B("2x = 12","2x = 12"),
 B("x = 6","x = 6"),
 B("y = 10 − 6 = 4","y = 10 − 6 = 4")
 ],

 B("Suma las ecuaciones para eliminar y.",
   "Add the equations to eliminate y."),

 lang=>{
  const x=random(2,12);
  const y=random(1,10);

  return question(
   `x + y = ${x+y}\nx − y = ${x-y}`,
   `x=${x}, y=${y}`,
   [
    `x=${x+1}, y=${y}`,
    `x=${x}, y=${y+1}`,
    `x=${x+1}, y=${y-1}`
   ],
   `2x = ${2*x}; x = ${x}; y = ${y}`
  );
 }
);

// LEVEL 4: ADVANCED

add(
 "polynomials",4,

 B("Polinomios","Polynomials"),

 B(
 "Un polinomio es una expresión formada por términos con variables elevadas a exponentes enteros no negativos. Solo combinamos términos semejantes.",
 "A polynomial is an expression made of terms with variables raised to nonnegative integer powers. Only like terms can be combined."
 ),

 "3x² + 2x² + x",

 [
 B("Identificamos los términos semejantes.",
   "Identify like terms."),
 B("3x² + 2x² = 5x²",
   "3x² + 2x² = 5x²"),
 B("Resultado: 5x² + x",
   "Result: 5x² + x")
 ],

 B("No combines x con x².",
   "Do not combine x with x²."),

 lang=>{
  const a=random(2,9);
  const b=random(2,9);
  const c=random(2,9);
  const d=a+b;

  return question(
   `${a}x² + ${b}x² + ${c}x`,
   `${d}x² + ${c}x`,
   [
    `${d+c}x²`,
    `${d}x + ${c}x²`,
    `${d+1}x² + ${c}x`
   ],
   `(${a}+${b})x² + ${c}x = ${d}x² + ${c}x`
  );
 }
);

add(
 "factoring",4,

 B("Factorización","Factoring"),

 B(
 "Factorizar significa expresar una expresión como un producto. Para x² + bx + c buscamos dos números cuya suma sea b y cuyo producto sea c.",
 "Factoring means expressing an expression as a product. For x² + bx + c, find two numbers whose sum is b and product is c."
 ),

 "x² + 5x + 6",

 [
 B("Buscamos dos números que sumen 5.",
   "Find two numbers whose sum is 5."),
 B("También deben multiplicarse para dar 6.",
   "Their product must also equal 6."),
 B("Los números son 2 y 3.",
   "The numbers are 2 and 3."),
 B("(x + 2)(x + 3)",
   "(x + 2)(x + 3)")
 ],

 B("Busca la suma y el producto correctos.",
   "Find the correct sum and product."),

 lang=>{
  const a=random(1,5);
  const b=random(a+1,9);

  return question(
   `x² + ${a+b}x + ${a*b}`,
   `(x + ${a})(x + ${b})`,
   [
    `(x + ${a+1})(x + ${b})`,
    `(x − ${a})(x − ${b})`,
    `(x + ${a})(x + ${b+1})`
   ],
   `${a}+${b}=${a+b}; ${a}×${b}=${a*b}`
  );
 }
);

add(
 "quadratics",4,

 B("Ecuaciones cuadráticas",
   "Quadratic Equations"),

 B(
 "Una ecuación cuadrática tiene como mayor exponente de la variable el número 2. Podemos resolver algunas ecuaciones cuadráticas mediante factorización.",
 "A quadratic equation has 2 as the highest exponent of its variable. Some quadratic equations can be solved by factoring."
 ),

 "x² − 5x + 6 = 0",

 [
 B("Factorizamos la expresión.",
   "Factor the expression."),
 B("(x − 2)(x − 3) = 0",
   "(x − 2)(x − 3) = 0"),
 B("Uno de los factores debe ser cero.",
   "At least one factor must equal zero."),
 B("x = 2 o x = 3",
   "x = 2 or x = 3")
 ],

 B("Iguala cada factor a cero.",
   "Set each factor equal to zero."),

 lang=>{
  const a=random(1,5);
  const b=random(a+1,10);

  return question(
   `x² − ${a+b}x + ${a*b} = 0`,
   `${a}, ${b}`,
   [
    `${-a}, ${-b}`,
    `${a}, ${b+1}`,
    `${a+1}, ${b+1}`
   ],
   `(x − ${a})(x − ${b}) = 0; x = ${a}, ${b}`
  );
 }
);

add(
 "formula",4,

 B("Fórmula cuadrática",
   "Quadratic Formula"),

 B(
 "Para resolver ax² + bx + c = 0, con a distinto de cero, podemos utilizar la fórmula cuadrática. El discriminante b² − 4ac determina la naturaleza de las soluciones.",
 "To solve ax² + bx + c = 0, with nonzero a, we can use the quadratic formula. The discriminant b² − 4ac determines the nature of the solutions."
 ),

 "x = (−b ± √(b² − 4ac))/(2a)",

 [
 B("Ejemplo: x² − 5x + 6 = 0",
   "Example: x² − 5x + 6 = 0"),
 B("a = 1, b = −5, c = 6",
   "a = 1, b = −5, c = 6"),
 B("b² − 4ac = 25 − 24 = 1",
   "b² − 4ac = 25 − 24 = 1"),
 B("x = (5 ± 1)/2",
   "x = (5 ± 1)/2"),
 B("x = 2 o x = 3",
   "x = 2 or x = 3")
 ],

 B("Identifica a, b y c.",
   "Identify a, b and c."),

 lang=>{
  const a=random(1,4);
  const r=random(1,5);
  const s=random(r+1,9);
  const b=-a*(r+s);
  const c=a*r*s;
  const d=b*b-4*a*c;

  return question(
   `${a}x² − ${-b}x + ${c} = 0`,
   `${r}, ${s}`,
   [
    `${-r}, ${-s}`,
    `${r}, ${s+1}`,
    `${r+1}, ${s+1}`
   ],
   `D = ${d}; x = (${ -b} ± ${Math.sqrt(d)})/${2*a}; x = ${r}, ${s}`
  );
 }
);

// LEVEL 5: MASTERY

add(
 "functions",5,

 B("Introducción a las funciones",
   "Introduction to Functions"),

 B(
 "Una función asigna exactamente una salida a cada entrada de su dominio. Para evaluar f(x), sustituimos x por el valor indicado.",
 "A function assigns exactly one output to each input in its domain. To evaluate f(x), substitute the given value for x."
 ),

 "f(x) = 2x² + 3",

 [
 B("Evaluamos cuando x = 4.",
   "Evaluate when x = 4."),
 B("f(4) = 2(4²) + 3",
   "f(4) = 2(4²) + 3"),
 B("f(4) = 32 + 3",
   "f(4) = 32 + 3"),
 B("f(4) = 35","f(4) = 35")
 ],

 B("Sustituye x y aplica el orden de operaciones.",
   "Substitute x and apply the order of operations."),

 lang=>{
  const a=random(2,5);
  const b=random(1,9);
  const x=random(2,8);
  const y=a*x*x+b;

  return numeric(
   `f(x) = ${a}x² + ${b}\nf(${x}) = ?`,
   y,
   `${a}(${x}²) + ${b} = ${y}`
  );
 }
);

add(
 "slope",5,

 B("Pendiente de una recta",
   "Slope of a Line"),

 B(
 "La pendiente mide cuánto cambia y por cada unidad de cambio en x. Se calcula mediante (y₂ − y₁)/(x₂ − x₁), siempre que x₂ sea distinto de x₁.",
 "Slope measures the change in y per unit change in x. It is calculated as (y₂ − y₁)/(x₂ − x₁), provided x₂ differs from x₁."
 ),

 "(1, 3), (4, 9)",

 [
 B("Cambio en y: 9 − 3 = 6",
   "Change in y: 9 − 3 = 6"),
 B("Cambio en x: 4 − 1 = 3",
   "Change in x: 4 − 1 = 3"),
 B("m = 6/3 = 2","m = 6/3 = 2")
 ],

 B("Divide el cambio vertical entre el horizontal.",
   "Divide vertical change by horizontal change."),

 lang=>{
  const m=random(-5,8);
  const b=random(1,9);
  const x1=random(0,5);
  const x2=x1+random(1,5);
  const y1=m*x1+b;
  const y2=m*x2+b;

  return numeric(
   lang==="es"?
   `Pendiente entre (${x1}, ${y1}) y (${x2}, ${y2})`:
   `Slope between (${x1}, ${y1}) and (${x2}, ${y2})`,
   m,
   `(${y2} − (${y1}))/(${x2} − ${x1}) = ${m}`
  );
 }
);

add(
 "applications",5,

 B("Álgebra en la vida real",
   "Real-Life Algebra"),

 B(
 "El álgebra permite representar situaciones reales mediante ecuaciones. Primero identificamos la cantidad desconocida y después construimos una ecuación.",
 "Algebra represents real-life situations through equations. First identify the unknown quantity, then construct an equation."
 ),

 "3x + 5 = 35",

 [
 B("Tres artículos cuestan lo mismo.",
   "Three items have the same price."),
 B("El envío cuesta $5.",
   "Shipping costs $5."),
 B("El total es $35.",
   "The total is $35."),
 B("3x = 30; x = 10",
   "3x = 30; x = 10")
 ],

 B("Resta el costo fijo y divide entre la cantidad.",
   "Subtract the fixed cost and divide by the quantity."),

 lang=>{
  const n=random(2,8);
  const price=random(5,30);
  const fee=random(2,12);
  const total=n*price+fee;

  return numeric(
   lang==="es"?
   `Compras ${n} artículos iguales. El envío cuesta $${fee} y pagas $${total} en total. ¿Cuánto cuesta cada artículo en dólares?`:
   `You buy ${n} identical items. Shipping costs $${fee} and the total is $${total}. What is the price of each item in dollars?`,
   price,
   `${n}x + ${fee} = ${total}; x = ${price}`
  );
 }
);

// PUBLIC INTERFACE

window.EDU_ALGEBRA=lessons;

window.getAlgebraLessons=function(level){

 return lessons.filter(lesson=>
  !level || lesson.level===Number(level)
 );

};

window.getAlgebraLesson=function(id){

 return lessons.find(
  lesson=>lesson.id===id
 );

};

window.generateAlgebraQuestions=function(
 lessonId,lang="es",count=10
){

 const lesson=getAlgebraLesson(lessonId);

 if(!lesson)return [];

 const result=[];
 const used=new Set();

 for(let i=0;i<1000 && result.length<count;i++){

  const q=lesson.generator(lang);

  if(!q || used.has(q.question))continue;

  if(q.correct<0)continue;

  if(q.options[q.correct]!==q.answer)continue;

  if(new Set(q.options).size!==q.options.length){
   continue;
  }

  used.add(q.question);
  result.push(q);

 }

 return result;

};

window.getCourseLessons=function(courseId,level){

 if(courseId==="math-algebra"){
  return getAlgebraLessons(level);
 }

 return [];

};

})();
