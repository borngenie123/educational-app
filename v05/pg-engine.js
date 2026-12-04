(function buildPG(w){
 const rows=[w.PG_MATH,w.PG_SUBJECTS,w.PG_LIFE].join("\n").trim().split("\n");
 const bank=Object.fromEntries(rows.map(line=>{const [id,...parts]=line.split("|");return [id,parts.map(s=>s.split(":"))]}));
 const rand=(n)=>Math.floor(Math.random()*n);
 const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
 const q=(question,answer,wrong,explanation)=>{answer=String(answer);const options=shuffle([...new Set([answer,...wrong.map(String)])].slice(0,4));return {question,answer,options,correct:options.indexOf(answer),explanation}};
 const num=(question,answer,explanation)=>q(question,answer,[Number(answer)+1,Number(answer)+2,Number(answer)-1],explanation);
 const numeric=(id,l)=>{
  let a=rand(10)+2,b=rand(8)+2,c=rand(5)+2;
  switch(id){
   case 'math-numbers': if(l===1)return num('Hay '+a+' lápices y '+b+' lápices más. ¿Cuántos hay?',a+b,'Cuenta ambos grupos: '+a+' + '+b+' = '+(a+b));if(l===2)return num('¿Cuánto vale el '+b+' en el número '+(100+b*10+1)+'?',b*10,'La cifra está en las decenas.');if(l===3)return num(a+' − '+(a+b)+' = ?',-b,'Restar '+(a+b)+' desde '+a+' da −'+b);return null;
   case 'math-arithmetic':{let [p,n,e]=[[''+a+' + '+b,a+b,'Suma las cantidades.'],[''+(a+b)+' − '+b,a,'Resta la segunda cantidad.'],[''+a+' × '+b,a*b,'Multiplica los grupos iguales.'],[''+a*b+' ÷ '+b,a,'Divide en grupos iguales.'],[''+a+' + '+b+' × '+c,a+b*c,'Multiplica antes de sumar.'],['√'+a*a,a,'El cuadrado de '+a+' es '+a*a+'.']][l-1];return num(p+' = ?',n,e+' Resultado: '+n);}
   case 'math-fractions': if(l===1)return num('¿Cuál es el numerador de '+a+'/'+(a+b)+'?',a,'El numerador está arriba.');if(l===2)return num('¿Cuál es el denominador de '+a+'/'+(a+b)+'?',a+b,'El denominador está abajo.');if(l===3)return num(a+'/'+(a+b)+' = ?/'+((a+b)*c),a*c,'Multiplica numerador y denominador por '+c+'.');if(l===4)return num(''+a+'/20 + '+b+'/20 = ?/20',a+b,'Suma numeradores; conserva el denominador.');if(l===5)return num(''+a+'/15 × '+b+'/17 = ?/255 (sin simplificar)',a*b,'Multiplica numeradores.');return num(''+a+'/20 ÷ 1/20 = ?',a,'Multiplica por el recíproco 20.');
   case 'math-decimals': if(l===1)return num('¿Cuántas décimas hay en 0.'+b+'?',b,'Primera cifra decimal.');if(l===2)return num('¿Cuántas centésimas hay en 0.0'+b+'?',b,'Segunda cifra decimal.');if(l===4){let n=(a+b)/10;return num((a/10).toFixed(1)+' + '+(b/10).toFixed(1)+' = ?',n,'Alinea los puntos decimales.')}return null;
   case 'math-percentages':if(l===3)return num('¿Cuánto es '+a*5+'% de 100?',a*5,'Multiplica 100 por la tasa decimal.');if(l===4)return num('Un artículo de $100 tiene '+a*5+'% de descuento. ¿Precio final?',100-a*5,'Resta el descuento.');if(l===5)return num('Un valor pasa de 100 a '+(100+a*5)+'. ¿Aumento porcentual?',a*5,'Cambio dividido por valor inicial × 100.');return null;
   case 'math-algebra':if(l===4)return num('Si x+y='+ (a+b)+' y x−y='+(a-b)+', ¿cuánto vale x?',a,'Suma las ecuaciones y divide entre 2.');if(l===5)return q('¿Cuál es un factor de x² − '+(a+b)+'x + '+a*b+'?','x − '+a,['x + '+a,'x + '+(a+1),'x − '+(a+b)],'El producto (x − '+a+')(x − '+b+') da el polinomio.');if(l===6)return num('¿Qué valor se excluye del dominio de 1/(x−'+a+')?',a,'El denominador no puede ser cero.');return null;
   case 'math-geometry':if(l===2)return num('Perímetro de cuadrado de lado '+a+' = ?',4*a,'Cuatro lados iguales.');if(l===3)return num('Área de rectángulo de '+a+' por '+b+' = ?',a*b,'Base por altura.');if(l===4)return num('Catetos '+3*c+' y '+4*c+'. ¿Hipotenusa?',5*c,'Aplica Pitágoras.');if(l===5)return num('Volumen de prisma '+a+' × '+b+' × '+c+' = ?',a*b*c,'Multiplica las tres dimensiones.');if(l===6)return num('Un lado de '+a+' se amplía por factor '+c+'. ¿Nuevo lado?',a*c,'Multiplica por la escala.');return null;
   case 'math-statistics':if(l===2||l===3)return num('¿'+(l===2?'Media':'Mediana')+' de '+a+', '+(a+b)+', '+(a+2*b)+'?',a+b,l===2?'Suma y divide entre tres.':'Ordena y toma el valor central.');if(l===5)return num('¿Rango de '+a+', '+(a+b)+', '+(a+2*b)+'?',2*b,'Máximo menos mínimo.');return null;
   case 'math-precalculus':if(l===1)return num('Si f(x)='+a+'x, ¿f('+b+')?',a*b,'Sustituye x y multiplica.');if(l===3)return num('f(x)='+a+'x y g(x)=x+'+b+'. ¿f(g('+c+'))?',a*(b+c),'Primero g y luego f.');if(l===4)return num('2 elevado a '+c+' = ?',2**c,'Multiplica 2 por sí mismo '+c+' veces.');if(l===5)return num('log₂ '+2**c+' = ?',c,'2 elevado a '+c+' produce '+2**c+'.');if(l===6)return num('Límite de x² cuando x→'+a+' = ?',a*a,'La función es continua.');return null;
   case 'math-calculus':if(l===1)return num('Pendiente de (0,0) a ('+b+','+a*b+') = ?',a,'Cambio vertical entre horizontal.');if(l===3)return num('Si f(x)=x², ¿f′('+a+')?',2*a,'f′(x)=2x.');if(l===5)return num('Integral de '+a+' desde 0 hasta '+b+' = ?',a*b,'Altura constante por ancho.');if(l===6)return num('Integral de 2x desde 0 hasta '+a+' = ?',a*a,'Evalúa x² en ambos límites.');return null;
   case 'finance-budget':if(l===4||l===5)return num('Ingresos $'+(l===4?100+a*10:100)+'; gastos $'+(l===4?100:100+a*10)+'. ¿Saldo en dólares?',l===4?a*10:-a*10,'Resta gastos de ingresos.');return null;
   case 'finance-interest':if(l===3)return num('Interés simple de $100 al '+a+'% anual durante '+b+' años. ¿Interés en dólares?',a*b,'Principal × tasa × tiempo.');return null;
   case 'finance-investment':if(l===5||l===6)return num('Cobros $'+(a+b)*100+'; pagos de operación y deuda $'+a*100+'. ¿Flujo mensual?',b*100,'Resta todas las salidas de los cobros. El flujo puede ser negativo si caen los ingresos.');return null;
   case 'finance-business':if(l===2)return num('Vendes '+a+' artículos a $'+b+'. ¿Ingreso total?',a*b,'Precio por cantidad.');if(l===4)return num('Ingresos $'+(a+b)*10+' y costos $'+a*10+'. ¿Ganancia?',b*10,'Ingresos menos costos.');if(l===5)return num('Costos fijos $'+a*b+'; margen por unidad $'+b+'. ¿Unidades para equilibrio?',a,'Divide costos fijos por margen unitario.');return null;
   case 'science-physics':if(l===3)return num('Recorres '+a*b+' m al este en '+b+' s a velocidad constante. ¿Rapidez en m/s?',a,'Distancia entre tiempo.');if(l===4)return num('Velocidad aumenta '+a*b+' m/s en '+b+' s. ¿Aceleración en m/s²?',a,'Cambio de velocidad entre tiempo.');if(l===6)return num('Masa '+a+' kg y rapidez '+b+' m/s. ¿Magnitud del momento?',a*b,'Masa por rapidez.');return null;
   case 'practical-electricity':if(l===6)return num('Problema teórico: V='+a*b+' V y R='+b+' Ω. ¿I en amperios?',a,'I=V/R. No manipules instalaciones eléctricas.');return null;
   case 'logic-sequences':if(l===3)return num(''+a+', '+(a+b)+', '+(a+2*b)+', ?',a+3*b,'Suma '+b+' cada vez.');if(l===4)return num(''+a+', '+a*c+', '+a*c*c+', ?',a*c*c*c,'Multiplica por '+c+' cada vez.');return null;
   default:return null;
  }
 };
 const existing=w.EDU_ALGEBRA_LESSONS||[];
 const lessons=[];
 for(const [id,topics] of Object.entries(bank)){
  for(let i=0;i<topics.length;i++){
   const l=i+1,[name,definition,example]=topics[i];
   if(id==='math-algebra'&&existing.some(x=>x.level===l))continue;
   if((id==='finance-money'||id==='finance-saving')&&l===1)continue;
   const generator=()=>{
    const calculated=rand(3)!==0?numeric(id,l):null;if(calculated)return calculated;
    const alternatives=shuffle(topics.filter((x,j)=>j!==i)).slice(0,3);
    const explanation=name+': '+definition+'. Ejemplo: '+example+'.';
    switch(rand(3)){
     case 0:return q('¿Qué concepto corresponde a esta descripción? '+definition,name,alternatives.map(x=>x[0]),explanation);
     case 1:return q('¿Cuál es el ejemplo de '+name+'?',example,alternatives.map(x=>x[2]),explanation);
     default:return q('¿Qué significa '+name+'?',definition,alternatives.map(x=>x[1]),explanation);
    }
   };
   lessons.push({id:'pg1-'+id+'-'+l,course:id,level:l,order:1000+l,title:name,objective:'Comprender y aplicar el concepto de '+name.toLowerCase()+'.',theory:definition+'.',example,steps:['Identifica los elementos del ejemplo.','Relaciona el ejemplo con la definición: '+definition+'.','Explica el concepto con tus propias palabras y crea otro ejemplo.'],hint:definition,generator});
  }
 }
 w.PG_LESSONS=lessons;
})(window);
