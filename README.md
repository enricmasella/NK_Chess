# NK_Chess

Plataforma de ajedrez educativo de código abierto: catálogo de cursos con estudios jugables y
ejercicios que se corrigen solos.

**Pruébalo en [nkchess-tool.vercel.app](https://nkchess-tool.vercel.app/)**, sin instalar nada.

- **73 cursos**, 391 capítulos y 757 líneas y variantes.
- Tablero interactivo, estudios paso a paso y 3.989 ejercicios que se corrigen solos.
- Diez rivales y un entrenador que revisa cada jugada con **Stockfish 19**, en tu navegador.
- Deshacer jugada, repasar la partida con las flechas ← → y copiarla en PGN. La partida a medias se
  guarda y se retoma al volver.
- Al acabar una partida contra el motor, tus errores más graves pasan al repaso como ejercicios.
- Se puede usar entera con el teclado: flechas para recorrer el tablero, Intro para coger y soltar.
- Entrenamiento con sesión diaria y repaso espaciado (1, 3, 7, 16, 35 y 90 días), práctica libre por
  curso y nivel, y líneas completas contra un rival que contesta solo. Racha, meta diaria y acierto.
- Tus partidas: se traen de Lichess o Chess.com, o en PGN, y se ve en qué jugada te sales del curso.
- Copia del progreso en un archivo, para llevarla a otro dispositivo.
- Partidas entre dos pestañas del mismo navegador. No hay juego a distancia: no hay servidor.
- Progreso y XP guardados en `localStorage`. Sin cuentas, sin backend, sin vídeos.

## Arrancar

Necesita Node 20.19 o 22.12 en adelante.

```bash
npm install
npm run dev            # http://localhost:5183
npm run build          # build de producción en dist/
npm test               # tests unitarios
npm run verify         # valida catálogo, legalidad de líneas y ejercicios
npm run engine:audit   # Stockfish sobre todas las líneas y variantes
npm run engine:report  # regenera docs/ENGINE-AUDIT.md
```

`dist/` es una web estática con rutas relativas: sirve en la raíz de un dominio o en una
subcarpeta (Vercel, Netlify, GitHub Pages…), sin configuración adicional.

`vercel.json` añade las cabeceras de seguridad. La política de contenido (CSP) solo permite archivos
propios y conexiones con `lichess.org` y `api.chess.com`: si se añade otro servicio, hay que sumarlo ahí.

## Cómo está organizado

```
src/
  data/         catálogo (white / black / skills), tipos y agregados
  lib/          ajedrez, motor, repaso espaciado, repertorio, partidas importadas y progreso
  components/   tablero y resolvedor de ejercicios
  views/        catálogo, curso, capítulo, entrenamiento, partidas, progreso
public/engine/  Stockfish 19 en WebAssembly
scripts/        verificación automatizada
docs/           auditoría, fuentes e inventario generado
```

Cada capítulo declara una línea principal en SAN (con FEN opcional) y variantes alternativas. De ahí
se derivan automáticamente los ejercicios: todas las posiciones en las que le toca mover al bando
que se entrena, también en las variantes que elige el rival. Las que elige el propio alumno se
estudian, pero no se entrenan.

## Estado del contenido

Los nombres, las explicaciones, los capítulos, las líneas y los ejercicios están hechos para este
proyecto. La lista de temas y sus niveles toman como referencia el catálogo público de Chessly. El 22 de diciembre de 2026 se
revisaron todos los cursos: las afirmaciones históricas y los nombres de variantes se contrastaron con
fuentes públicas, que cada capítulo cita con su fecha, y las líneas con Stockfish 19 de red completa.
No están contrastados con estadísticas de partidas: el Lichess Opening Explorer pide una clave (ver
[`docs/LICHESS-TOKEN.md`](docs/LICHESS-TOKEN.md)).

Detalles, fuentes y límites: [`docs/AUDIT.md`](docs/AUDIT.md),
[`docs/RESEARCH.md`](docs/RESEARCH.md) y [`docs/ENGINE-AUDIT.md`](docs/ENGINE-AUDIT.md).

Proyecto independiente: no está afiliado a Chessly ni a GothamChess, y no reproduce material
propietario.

`public/engine/` contiene [Stockfish.js](https://github.com/nmrugg/stockfish.js), con licencia
GPL-3.0 (ver `public/engine/Copying.txt`).

`public/pieces/` contiene las piezas Anarcandy, de [caderek](https://github.com/caderek), con licencia
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): no se pueden usar con fines
comerciales.
