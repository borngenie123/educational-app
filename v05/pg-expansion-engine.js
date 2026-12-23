(function expandCurriculum(w){
 const rows=[w.PG_EXPANSION_MATH,w.PG_EXPANSION_SUBJECTS,w.PG_EXPANSION_LIFE].join("\n").trim().split("\n");
 const all=Object.fromEntries(rows.map(r=>{let [id,...cells]=r.split("|");return [id,cells.map(s=>s.split("~"))]}));
 const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 function shuffle(v){let a=[...v];for(let i=a.length-1;i>0;i--){let j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
 function Q(question,answer,wrong,explanation){answer=String(answer);const options=shuffle([...new Set([answer,...wrong.map(String)])].slice(0,4));return {question,answer,options,correct:options.indexOf(answer),explanation}}
 const N=(p,a,e)=>Q(p,a,[a+1,a-1,a+3],e);
 function calc(id,l){let a=R(2,9),b=R(2,9),c=R(2,6);
 switch(id){
 case 'practical-nutrition': {
  const cases=[
   ['¿Qué aporta el calcio de la leche?', 'Un mineral', 'Una vitamina', 'Una proteína', 'El calcio es un nutriente mineral que ayuda a formar huesos y dientes.'],
   ['¿Qué opción conserva más fibra de la manzana?', 'La fruta entera con piel', 'El jugo filtrado', 'El agua de remojo', 'Al filtrar el jugo se retira gran parte de la pulpa y su fibra.'],
   ['¿Qué vitamina ayuda a absorber el hierro de las habichuelas?', 'Vitamina C', 'Vitamina D', 'Vitamina K', 'Combinar habichuelas con una fuente de vitamina C, como el pimiento, favorece la absorción del hierro vegetal.'],
   ['¿Qué mineral necesita la hemoglobina para transportar oxígeno?', 'Hierro', 'Calcio', 'Sodio', 'El hierro forma parte de la hemoglobina de los glóbulos rojos.'],
   ['Dos porciones aportan 80 mg de sodio cada una. ¿Cuántos mg suman?', '160', '80', '40', 'Multiplica los 80 mg por las dos porciones.'],
   ['¿Qué dato ayuda a explicar que dos personas necesiten distinta cantidad de energía?', 'Su actividad física diaria', 'Su color favorito', 'La forma del plato', 'El movimiento requiere energía. La edad y el crecimiento también influyen.']
  ];
  const [prompt,answer,x,y,why]=cases[l-1];
  return Q(prompt,answer,[x,y],why);
 }
 case 'math-numbers':if(l===3)return N('Valor absoluto de −'+a,a,'La distancia al cero no es negativa.');if(l===2)return N('Valor de la cifra '+b+' en '+(a*100+b*10+c)+' en la posición de las decenas',b*10,'Está en las decenas.');return null;
 case 'math-arithmetic':if(l===2)return N(''+(a*10+2)+' − '+(b+3),a*10-b-1,'Resta unidades reagrupando.');if(l===3)return N(a+'×('+b+'+'+c+')',a*(b+c),'Distribuye: '+a*b+'+'+a*c);if(l===4)return N('Residuo de '+(a*b+1)+' ÷ '+b,1,'Dividendo = '+b+'×'+a+'+1.');if(l===5)return N(c+' elevado a '+a,c**a,'Multiplica la base por sí misma '+a+' veces.');return null;
 case 'math-fractions':if(l===3)return N(''+a*c+'/'+(a+b)*c+' = ?/'+(a+b)+' al dividir ambos términos entre '+c,a,'Divide ambos términos entre '+c+'.');if(l===4)return N(''+(a+b)+'/20 − '+b+'/20 = ?/20',a,'Resta numeradores.');if(l===5)return N(a+'/10 de '+b*10,a*b,'Multiplica cantidad por fracción.');return null;
 case 'math-decimals':if(l===1)return N('Parte entera de '+a+'.'+b+c,a,'Las cifras antes del punto son la parte entera.');if(l===2)return N('¿Cuántas milésimas hay en 0.00'+b+'?',b,'Tercera posición decimal.');if(l===5)return N((a*b/10).toFixed(1)+' ÷ '+(b/10).toFixed(1),a,'Multiplica ambos por 10 y divide.');return null;
 case 'math-percentages':if(l===2)return N('Expresa '+(a/10).toFixed(1)+' como porcentaje (solo número)',a*10,'Multiplica por 100.');if(l===3)return N(a*b+' es '+b*10+'% de ¿qué cantidad?',a*10,'Divide la parte por la tasa decimal.');if(l===4)return N('Precio $100 aumenta '+a*5+'%. ¿Nuevo precio?',100+a*5,'Multiplica por uno más la tasa.');if(l===5)return N('De '+a*5+'% a '+(a*5+b)+'% hay ¿cuántos puntos porcentuales?',b,'Resta porcentajes.');return null;
 case 'math-geometry':if(l===2)return N('Ángulos de triángulo '+a*5+'° y '+b*5+'°. ¿Tercero?',180-a*5-b*5,'Resta de 180°.');if(l===3)return N('Área triangular de base '+a*2+' y altura '+b,a*b,'Base por altura entre dos.');if(l===4)return N('Coeficiente de π en circunferencia de radio '+a,2*a,'C=2πr.');if(l===5)return N('Coeficiente de π en volumen cilíndrico con r='+a+' y h='+b,a*a*b,'V=πr²h.');return null;
 case 'math-trigonometry':if(l===1)return N('Complemento de '+a*5+'°',90-a*5,'Suman 90°.');return null;
 case 'math-statistics':if(l===2)return N('Moda de '+a+', '+a+', '+(a+1)+', '+(a+2),a,'Valor de mayor frecuencia.');if(l===5)return N('Varianza poblacional de '+a+' y '+(a+2*b),b*b,'Ambos se apartan '+b+' de la media.');return null;
 case 'math-precalculus':if(l===3)return N('f(x)=x+'+a+'; f⁻¹('+(a+b)+')',b,'Invierte la suma.');if(l===4)return N('Un valor '+a+' se duplica '+c+' veces. ¿Resultado?',a*2**c,'Multiplica por 2 elevado al número de periodos.');if(l===5)return N('log₂('+2**a+' × '+2**b+')',a+b,'Suma los logaritmos.');return null;
 case 'math-calculus':if(l===1)return N('Tasa promedio de x² entre '+a+' y '+(a+b),2*a+b,'Cociente de diferencias de cuadrados.');if(l===3)return N('Coeficiente de x^'+(c-1)+' en derivada de x^'+c,c,'Regla de potencia.');if(l===5)return N('Coeficiente de x² en antiderivada de '+2*a+'x',a,'Derivada de '+a+'x² es '+2*a+'x.');return null;
 case 'finance-money':if(l===2)return N('Saldo $'+a*10+' y gasto $'+a+'. ¿Saldo final?',a*9,'Resta gasto.');if(l===4)return N('Cobras $'+(a+b)*10+' y pagas costos $'+a*10+'. ¿Cuánto queda?',b*10,'Resta costos.');return null;
 case 'finance-saving':if(l===4)return N('Meta $'+a*b*10+' en '+b+' meses. ¿Ahorro mensual?',a*10,'Divide meta entre meses.');if(l===5)return N('Ahorras $'+a*10+' de ingresos $1000. ¿Tasa porcentual?',a,'Divide ahorro por ingresos y multiplica por cien.');return null;
 case 'finance-budget':if(l===5)return N('Gasto anual $'+a*120+'. ¿Reserva mensual?',a*10,'Divide entre 12.');if(l===6)return N('Ingresos caen a $'+a*100+'; gastos $'+(a+b)*100+'. ¿Saldo?',-b*100,'Ingreso menos gasto.');return null;
 case 'finance-interest':if(l===3)return N('Monto de $100 al '+a+'% simple por '+b+' años',100+a*b,'Principal más interés simple.');if(l===4)return N('Capital de $100 al 10% anual compuesto durante dos años',121,'100×1.1×1.1.');return null;
 case 'finance-credit':if(l===5)return N('Préstamo $'+a*10000+' sobre activo de $100000. ¿Relación porcentual?',a*10,'Préstamo entre valor.');return null;
 case 'finance-investment':if(l===3)return N('Compra $'+(a+b)*10+', venta $'+a*10+'. ¿Pérdida en dólares?',b*10,'Resta precio de venta al de compra.');if(l===5)return N('Cobros $'+(a+b+c)*100+', operación $'+a*100+', deuda $'+b*100+'. ¿Flujo?',c*100,'Resta todos los pagos.');return null;
 case 'finance-business':if(l===4)return N('Precio $'+(a+b)+' y costo variable $'+a+'. ¿Margen unitario?',b,'Precio menos costo variable.');if(l===6)return N('Equipo financiado: ingreso $'+a*100+', gastos y deuda $'+(a+b)*100+'. ¿Flujo?',-b*100,'Déficit; financiar al 100% no elimina obligación de pago.');return null;
 case 'science-physics':if(l===3)return N('Recorre '+a*b+' m en '+b+' s. ¿Rapidez m/s?',a,'Distancia entre tiempo.');if(l===4)return N('Masa '+a+' kg, aceleración '+b+' m/s². ¿Fuerza neta en N?',a*b,'F=ma.');return null;
 case 'history-geography':if(l===5)return N(''+a*b*100+' habitantes en '+b+' km². ¿Densidad?',a*100,'Habitantes por área.');return null;
 case 'practical-electricity':if(l===5)return N('Problema teórico: '+a+' V y '+b+' A. ¿Potencia en W?',a*b,'P=VI. No manipules instalaciones eléctricas.');return null;
 case 'practical-mechanics':if(l===5)return N('Energía útil '+a*10+' J de 100 J. ¿Eficiencia porcentual?',a*10,'Salida útil entre entrada por 100.');return null;
 case 'technology-python':if(l===3)return Q('En Python, ¿resultado de '+a+' < '+(a+b)+'?','True',['False','None','Error'],'La comparación es verdadera.');return null;
 default:return null;
 }}
 const extra=[];
 for(const [course,topics] of Object.entries(all)){
  for(let i=0;i<6;i++){
   const level=i+1,[title,theory,example]=topics[i];
   const generator=()=>{
    const result=R(0,2)?calc(course,level):null;if(result)return result;
    const others=shuffle(topics.filter((_,j)=>j!==i)),e=title+': '+theory+'. Ejemplo: '+example+'.';
    const variant=R(0,2);
    if(variant===0)return Q('¿Qué término corresponde a esta descripción? '+theory,title,others.map(x=>x[0]),e);
    if(variant===1&&topics.filter(x=>x[2]===example).length===1)return Q('Identifica el ejemplo presentado para '+title+'.',example,others.map(x=>x[2]),e);
    return Q('¿Qué descripción define mejor '+title+'?',theory,others.map(x=>x[1]),e);
   };
   extra.push({id:'pg2-'+course+'-'+level,course,level,order:1100+level,title,objective:'Distinguir y aplicar '+title.toLowerCase()+' en el contexto del curso.',theory:theory+'. Relaciona este concepto con los conocimientos anteriores y comprueba cuándo resulta aplicable.',example,steps:['Identifica los datos o características: '+example+'.','Aplica la idea central: '+theory+'.','Explica el resultado y prueba con otro caso propio.'],hint:theory,generator});
  }
 }
 w.PG_EXTRA_LESSONS=extra;
})(window);
