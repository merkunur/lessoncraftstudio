'use strict';
/**
 * Mexican substitute lessons, matemáticas, primer grado: the texts by worksheet type (es-units-trial, 2026-12-30). Every text is true of ALL pages of its type (easier, basic, harder):
 * no answer and no picture of one page. The substitute is spoken to as «tú»; “…” is what is said to the group. A type stands in one text file of the language only.
 */
const T = {}, add = (point, type, say, first, stuck) => { ((T[point] = T[point] || { byType: {} }).byType)[type] = { say, first, stuck }; };

// --- otoño
add('K:matrix-logic', 'K-068',
  '“En cada fila se repite el mismo dibujo. A una fila le falta uno. ¿Cuál es? Búsquenlo en los círculos de al lado y enciérrenlo.”',
  'Pide a tres alumnos que levanten los brazos y a otros tres que se crucen de brazos: son dos filas. Saca a uno de la segunda fila. ¿Qué tendría que hacer quien tome su lugar?',
  'Tapa las otras filas con una hoja y digan juntos lo que se ve en la que tiene el cuadro vacío.');
add('K:count-forward-missing', 'K-019',
  '“En cada tira los números van en orden, pero algunos se borraron. Cuenten con el dedo desde el principio y escriban los que faltan.”',
  'Escribe en el pizarrón los números del 1 al 10 y borra uno mientras todos tienen los ojos cerrados. ¿Cuál se fue? Un alumno lo escribe otra vez. Repítanlo dos veces.',
  'Que empiece a contar en voz alta desde el 1, tocando cada cuadro, aunque esté vacío. El número que diga ahí es el que va.');
add('K:compare-groups', 'K-641',
  '“Unan cada dibujo de arriba con uno de abajo. ¿Alguno se quedó sin pareja? Entonces encierren la fila que tiene más. Si nadie se quedó solo, coloreen la estrella.”',
  'Pon cuatro lápices en una fila y cinco gomas en otra. Dos alumnos los van juntando de uno en uno. ¿Qué sobró? “Hay más gomas.” Luego hagan juntos el primer ejercicio de la hoja.',
  'Un dedo arriba y otro abajo, y después la línea. Al terminar pregunta: “¿Quién se quedó sin pareja?”');
add('1:mazes', 'G1-423',
  '“Cada animal tiene un hilo. Síganlo con el dedo desde abajo, sin levantarlo. Cuando lleguen arriba, escriban en el cuadro el número de ese animal.”',
  'Dibuja en el pizarrón dos líneas que se cruzan, con un 1 y un 2 abajo. Un alumno sigue la del 1. En el cruce se va derecho: nadie se cambia de hilo.',
  'Que repase un solo hilo con un color, siempre desde el animal. Para el siguiente usa otro color.');
// --- invierno
add('1:picture-sudoku', 'G1-158',
  '“En cada fila, en cada columna y en cada cuadro grande van los cuatro dibujos, sin repetir. Dibujen los que faltan; un dibujo sencillo está bien.”',
  'Busquen juntos una fila, una columna o un cuadro grande donde falte poco. ¿Qué dibujos ya están ahí? ¿Cuál no se puede repetir? Llenen esa primera casilla entre todos.',
  'Señala una casilla vacía y lean los cuatro dibujos de abajo. Tapen con el dedo los que ya están en esa fila, en esa columna o en ese cuadro. ¿Cuál queda?');
add('1:fluency-within-20', 'G1-214',
  '“Miren bien el signo antes de calcular: ¿se junta o se quita? Piensen el resultado y escríbanlo en el recuadro.”',
  'Escribe 6 + 1 y 6 − 1 en el pizarrón. Los números son los mismos; ¿por qué no sale igual? Dos alumnos lo explican con los dedos o con un dibujo.',
  'Presta fichas o deja que dibuje bolitas y tache las que se quitan. Si hay tres números, primero se resuelven los dos primeros y se apunta ese resultado.');
add('K:count-forward-missing', 'K-020',
  '“Estas tiras no siempre empiezan en el 1. Miren qué números ya están, cuenten hacia adelante y escriban los que faltan.”',
  'Di un número, por ejemplo el 13, y que el grupo siga contando hasta el 20. Repítelo desde otro número, ahora en voz bajita.',
  'Que diga en voz alta el número que está antes del hueco y luego el que sigue. Si es el primero de la tira, que cuente hacia atrás desde el siguiente.');
add('K:dot-to-dot-sequence', 'K-285',
  '“Busquen el punto naranja: ahí está el 1. Unan los puntos en orden y no se salten ninguno. ¿Qué dibujo aparece?”',
  'Cuenten juntos hasta el 20. Después encuentren en la hoja el 1 y el 2, y tracen todos esa primera línea.',
  'Que diga en voz alta el número al que llegó y el que sigue, y que ponga el dedo en ese punto antes de trazar.');
// --- primavera
add('1:picture-analogies', 'G1-157',
  '“Miren la primera pareja: ¿qué le pasó al dibujo? A la segunda pareja le tiene que pasar lo mismo. Encierren el dibujo que falta.”',
  'Dibuja en el pizarrón una flor grande y una flor chica. Al lado dibuja un sol grande y un signo de pregunta. ¿Qué va ahí? ¿Por qué no va otra flor?',
  'Tapa las tres opciones con la mano. “¿Cómo era antes? ¿Y después?” Cuando diga qué cambió, destápalas.');
add('1:true-false-equations', 'G1-443',
  '“Calculen y comparen. Si a los dos lados del igual hay lo mismo, es verdadero: encierren la palomita. Si no, es falso: encierren el tache.”',
  'Escribe 4 + 9 = 13 y 14 = 6 + 7. Quien crea que es verdadero levanta la mano; quien crea que es falso cruza los brazos. El resultado también puede ir antes del signo igual.',
  'Que escriba el resultado chiquito debajo de la operación. Luego compara los dos números: ¿son el mismo?');
add('1:bar-graphs', 'G1-144',
  '“Cada barra dice cuántos hay. ¿Cuál tiene más? Encierren su dibujo aquí abajo. Después platíquenle a su compañero qué dicen las otras barras.”',
  'Pregunta quién prefiere correr, quién saltar y quién bailar. Dibuja en el pizarrón un cuadro por cada mano levantada, uno encima de otro. ¿Qué se nota sin contar?',
  'Que ponga una regla acostada arriba de las barras y la baje despacio. La primera barra que toque es la que tiene más.');
add('1:mazes', 'G1-421',
  '“Busquen el camino por los túneles, primero con el dedo y luego con el lápiz. No se vale atravesar la tierra.”',
  'Que todos encuentren la salida, donde está la flecha, y la meta, donde está la bandera. Quien quiera puede estudiar el camino al revés.',
  'Si el túnel se acaba, se regresa a la última vuelta y prueba por otro lado. Tapa con una hoja la parte que ya revisó.');
module.exports = { loc: 'es', points: T };
