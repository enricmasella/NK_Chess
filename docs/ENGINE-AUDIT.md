# NK_Chess · auditoría con Stockfish

Generado automáticamente por `scripts/engine-report.mjs` el 2026-12-22.
Motor: Stockfish.js (`stockfish-19-single.js`).

## Método

1. `scripts/engine-audit.mjs` compila los datos reales con esbuild y reproduce cada línea y
   variante del catálogo.
2. Para cada posición consulta al motor con `go depth 16` y `MultiPV 3` y guarda las tres mejores
   jugadas.
3. Evalúa también la posición resultante de la jugada del repertorio (`depth 14`) para
   calcular la **pérdida en centipeones** desde el punto de vista de quien mueve.
4. Clasificación: correcta ≤ 30 cp · imprecisión ≤ 70 · error ≤ 150 · error grave > 150.
5. Cada posición tiene un límite de 30000 ms: al agotarse se envía `stop`, se espera el
   `bestmove` y, si el motor no responde, se reinicia el proceso y se reintenta una vez.

## Cobertura

| Métrica | Valor |
| --- | --- |
| Posiciones analizadas | **2937 / 2937** (100.0 %) |
| Posiciones omitidas | 0 |
| Jugadas dentro del top 3 | 2566 (87.4 %) |
| Pérdida media | 28.1 cp |
| Tiempo de motor | 3394.6 s |
| Reinicios del motor | 0 |

## Distribución

| Veredicto | Jugadas |
| --- | --- |
| Correcta | 2676 |
| Imprecisión | 178 |
| Error | 54 |
| Error grave | 29 |
| Sin evaluar | 0 |

## Jugadas con mayor pérdida (sin contar los capítulos `demo`)

| Curso | Capítulo | Jugada | Pérdida | Motor |
| --- | --- | --- | --- | --- |
| Tactics Level Two | Quitar el defensor | Qxf6 | 9700 cp | Qxd3 |
| 10 Most Common Checkmates | El mate de Legal | Bxd1 | 9558 cp | dxe5 |
| Tactics Masterclass | Sacrificios sobre el enroque: el regalo griego | Re8 | 8856 cp | Qxg5 |
| Endgame Masterclass | Rey y peón contra rey | d5 | 6677 cp | Kd5 |
| Beginner Endgames | La regla del cuadrado | Ke5 | 4468 cp | Ke3 |
| Pawn Endgame Masterclass | La oposición | Kd6 | 2669 cp | Kf6 |
| Endgame Masterclass | Rey y peón contra rey | Kc7 | 2234 cp | d6+ |
| Endgame Masterclass | Rey y peón contra rey | Ke7 | 1691 cp | Kf7 |
| The Albin Countergambit | El gambito de Lasker: 4.e3?? | Bxb4 | 774 cp | fxe3 |
| Traxler Counterattack | 5.Nxf7: el contraataque real | Kd3 | 556 cp | Kf1 |
| Traxler Counterattack | 5.Nxf7: el contraataque real | Ke2 | 392 cp | Kf1 |
| Latvian Gambit | 3.Bc4: la versión menos mala | Nf6 | 349 cp | Qg5 |
| The Albin Countergambit | El gambito de Lasker: 4.e3?? | Rxg1 | 274 cp | Ke1 |
| The Ilyin-Zhenevsky Dutch | Contra 6.g4: castigar con ...fxg4 | g4 | 251 cp | c4 |
| The Fried Liver Attack | Nxf7: el sacrificio y su defensa exacta | a3 | 250 cp | O-O |
| Tactics Level Two | Atrapar una pieza | Rb6 | 218 cp | Bxb3 |
| Tactics Masterclass | El mate de pasillo: Adams-Torre | Qb5 | 211 cp | Bd4 |
| The Ponziani | Contra 3...f5 | Nd2 | 203 cp | Qd4 |
| Endgame Masterclass | Torre y peón: el puente de Lucena | Rc1+ | 195 cp | Ke6 |
| 10 Most Common Checkmates | El mate de Legal | g6 | 193 cp | Nf6 |
| 1.e4 Part 2: Sicilian | Contra 2...g6: doble fianchetto, no b4 | Bb2 | 188 cp | bxc5 |
| Traxler Counterattack | 5.Nxf7: el contraataque real | b5 | 184 cp | Qe7 |
| The Ilyin-Zhenevsky Dutch | Contra 6.g4: castigar con ...fxg4 | d5 | 178 cp | fxg4 |
| The Dark Vienna | La defensa correcta: 5...Be7 y el error 6...Nd4 | g6 | 163 cp | Nc6 |
| 1.e4 Part 2: Sicilian | Contra 2...d5 | Qb6 | 159 cp | Qc6 |

## Cobertura por curso

| Curso | Capítulos | Posiciones | Errores | Peor pérdida |
| --- | --- | --- | --- | --- |
| Beginner Openings | 2 | 17 | 1 | 9924 cp |
| Tactics Level Two | 2 | 8 | 2 | 9700 cp |
| 10 Most Common Checkmates | 10 | 44 | 2 | 9558 cp |
| Tactics Masterclass | 3 | 31 | 2 | 8856 cp |
| Endgame Masterclass | 3 | 36 | 6 | 6677 cp |
| Beginner Endgames | 3 | 13 | 1 | 4468 cp |
| Pawn Endgame Masterclass | 2 | 12 | 1 | 2669 cp |
| The Albin Countergambit | 3 | 60 | 5 | 774 cp |
| Traxler Counterattack | 3 | 50 | 6 | 556 cp |
| Latvian Gambit | 3 | 30 | 5 | 349 cp |
| The Ilyin-Zhenevsky Dutch | 3 | 39 | 2 | 251 cp |
| The Fried Liver Attack | 3 | 67 | 3 | 250 cp |
| The Ponziani | 3 | 62 | 6 | 203 cp |
| 1.e4 Part 2: Sicilian | 3 | 75 | 5 | 188 cp |
| The b3 French | 3 | 49 | 5 | 170 cp |
| The Dark Vienna | 2 | 56 | 2 | 163 cp |
| The Beefeater Defense | 2 | 21 | 3 | 157 cp |
| The Trompowsky Attack | 3 | 50 | 2 | 153 cp |
| The Danish Gambit | 3 | 48 | 1 | 133 cp |
| Larsen's Opening: 1.b3 | 3 | 48 | 1 | 122 cp |

## Cómo leer esto

- El motor **no es teoría de aperturas**: en gambitos y líneas agresivas suele preferir la línea
  sólida. Una pérdida alta no implica que la jugada sea un error de repertorio, sino que hay que
  revisarla con teoría publicada.
- Las líneas marcadas como `demo` en los datos muestran errores a propósito (por ejemplo, la
  posición de mate en `Beginner Openings`) y no generan ejercicios.
- Este informe **no** dice que el catálogo esté validado teóricamente: mide legalidad, coherencia
  posicional y desviaciones frente al motor, y solo en las posiciones listadas.
