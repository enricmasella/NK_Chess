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
5. Cada posición tiene un límite de 8000 ms: al agotarse se envía `stop`, se espera el
   `bestmove` y, si el motor no responde, se reinicia el proceso y se reintenta una vez.

## Cobertura

| Métrica | Valor |
| --- | --- |
| Posiciones analizadas | **4132 / 4132** (100.0 %) |
| Posiciones omitidas | 0 |
| Jugadas dentro del top 3 | 3641 (88.1 %) |
| Pérdida media | 22.7 cp |
| Tiempo de motor | 5733.2 s |
| Reinicios del motor | 0 |

## Distribución

| Veredicto | Jugadas |
| --- | --- |
| Correcta | 3818 |
| Imprecisión | 218 |
| Error | 68 |
| Error grave | 28 |
| Sin evaluar | 0 |

## Jugadas con mayor pérdida (sin contar los capítulos `demo`)

| Curso | Capítulo | Jugada | Pérdida | Motor |
| --- | --- | --- | --- | --- |
| Táctica II: defensores y encierros | Quitar el defensor | Qxf6 | 9704 cp | Qxd3 |
| Diez patrones de mate | El mate de Legal | Bxd1 | 9544 cp | dxe5 |
| Finales esenciales | Rey y peón contra rey | d5 | 9165 cp | Kd5 |
| Combinaciones y descubiertas | Sacrificios sobre el enroque: el regalo griego | Re8 | 8826 cp | Qxg5 |
| Finales esenciales | Rey y peón contra rey | Ke7 | 7564 cp | Kf7 |
| Finales desde cero | La regla del cuadrado | Ke5 | 4438 cp | Kf3 |
| Albin: la cuña en d4 | La celada de Lasker: 4.e3? | Bxb4 | 687 cp | fxe3 |
| Traxler: contraataque sobre f2 | 5.Nxf7: el contraataque real | Kd3 | 550 cp | Kf1 |
| Gambito Letón: 2...f5 | 3.Bc4: el ataque Mayet | Nf6 | 379 cp | Qg5 |
| Traxler: contraataque sobre f2 | 5.Nxf7: el contraataque real | Ke2 | 284 cp | Kf1 |
| Albin: la cuña en d4 | La celada de Lasker: 4.e3? | Rxg1 | 267 cp | Ke1 |
| Ponziani: centro con c3 y d4 | Contra 3...f5 | Nd2 | 259 cp | Bf4 |
| Holandesa clásica | Contra 6.g4: aceptar con ...fxg4 | g4 | 244 cp | Bf4 |
| Diez patrones de mate | El mate de Legal | g6 | 220 cp | Nf6 |
| Táctica II: defensores y encierros | Atrapar una pieza | Rb6 | 215 cp | Bxb3 |
| Fegatello: sacrificio en f7 | Nxf7: el sacrificio y su defensa exacta | a3 | 208 cp | O-O |
| Traxler: contraataque sobre f2 | 5.Nxf7: el contraataque real | b5 | 205 cp | Qe7 |
| Finales esenciales | Torre y peón: el puente de Lucena | Rc1+ | 185 cp | Rxb7 |
| Siciliana: el gambito de flanco 2.a3 | Contra 2...d5 | Nf6 | 180 cp | Qxd4 |
| Gambito Letón: 2...f5 | 3.Bc4: el ataque Mayet | Bc4 | 165 cp | Nxe5 |
| Italiana: del Giuoco Piano al Evans | 7.Bd2: el centro con menos riesgo | Bb6 | 157 cp | Bb4+ |
| Combinaciones y descubiertas | El mate de pasillo: la combinación Adams–Torre | Qb5 | 155 cp | Bd4 |
| Siciliana: el gambito de flanco 2.a3 | Contra 2...g6: doble fianchetto, no b4 | Bb2 | 151 cp | bxc5 |
| Española: presión y centro | El empuje d4 contra 3...a6 | Nxd4 | 149 cp | Bd5 |
| Trompowsky: el alfil sale primero | Contra 2...e6 | Bh4 | 149 cp | Bxf6 |

## Cobertura por curso

| Curso | Capítulos | Posiciones | Errores | Peor pérdida |
| --- | --- | --- | --- | --- |
| Abrir bien sin memorizar | 2 | 17 | 1 | 9924 cp |
| Táctica II: defensores y encierros | 2 | 8 | 2 | 9704 cp |
| Diez patrones de mate | 10 | 44 | 2 | 9544 cp |
| Finales esenciales | 3 | 36 | 3 | 9165 cp |
| Combinaciones y descubiertas | 3 | 31 | 2 | 8826 cp |
| Finales desde cero | 3 | 13 | 2 | 4438 cp |
| Albin: la cuña en d4 | 3 | 60 | 3 | 687 cp |
| Traxler: contraataque sobre f2 | 3 | 56 | 8 | 550 cp |
| Gambito Letón: 2...f5 | 3 | 30 | 5 | 379 cp |
| Ponziani: centro con c3 y d4 | 3 | 65 | 4 | 259 cp |
| Holandesa clásica | 3 | 41 | 4 | 244 cp |
| Candidatos 2026: dos partidas | 3 | 142 | 15 | 238 cp |
| Fegatello: sacrificio en f7 | 3 | 67 | 2 | 208 cp |
| Siciliana: el gambito de flanco 2.a3 | 3 | 75 | 5 | 180 cp |
| Italiana: del Giuoco Piano al Evans | 6 | 160 | 3 | 157 cp |
| Española: presión y centro | 6 | 222 | 3 | 149 cp |
| Trompowsky: el alfil sale primero | 3 | 50 | 1 | 149 cp |
| Francesa con b3 | 3 | 45 | 2 | 141 cp |
| Horquillas y clavadas | 2 | 22 | 1 | 126 cp |
| Atacar al rey | 2 | 29 | 1 | 126 cp |

## Cómo leer esto

- El motor **no es teoría de aperturas**: en gambitos y líneas agresivas suele preferir la línea
  sólida. Una pérdida alta no implica que la jugada sea un error de repertorio, sino que hay que
  revisarla con teoría publicada.
- Las líneas marcadas como `demo` en los datos muestran errores a propósito (por ejemplo, la
  posición de mate en `Beginner Openings`) y no generan ejercicios.
- Este informe **no** dice que el catálogo esté validado teóricamente: mide legalidad, coherencia
  posicional y desviaciones frente al motor, y solo en las posiciones listadas.
