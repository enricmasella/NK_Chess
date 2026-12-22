# NK_Chess

Plataforma de ajedrez educativo de código abierto: catálogo de cursos con estudios jugables y
ejercicios que se corrigen solos.

**Pruébalo en [nkchess-tool.vercel.app](https://nkchess-tool.vercel.app/)**, sin instalar nada.

- **73 cursos**, 197 capítulos y 302 líneas y variantes.
- Tablero interactivo, estudios paso a paso y 1.262 ejercicios que se corrigen solos.
- Diez rivales y un entrenador que revisa cada jugada con **Stockfish 19**, en tu navegador.
- Deshacer jugada, repasar la partida con las flechas ← → y copiarla en PGN.
- Repaso de los ejercicios fallados hasta resolverlos a la primera.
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

## Cómo está organizado

```
src/
  data/         catálogo (white / black / skills), tipos y agregados
  lib/          ajedrez, motor, análisis, salas entre pestañas y progreso
  components/   tablero y resolvedor de ejercicios
  views/        catálogo, curso, capítulo, entrenamiento, progreso
public/engine/  Stockfish 19 en WebAssembly
scripts/        verificación automatizada
docs/           auditoría, fuentes e inventario generado
```

Cada capítulo declara una línea principal en SAN (con FEN opcional) y variantes alternativas. De ahí
se derivan automáticamente los ejercicios: todas las posiciones en las que le toca mover al bando
que se entrena.

## Estado del contenido

El catálogo replica la cobertura pública identificable de Chessly (nombres, categorías, niveles y
estado), verificada contra la web pública. Las explicaciones, títulos de capítulo y líneas son
contenido original de este proyecto, validado en legalidad pero **no** contrastado todavía con una
base de datos de partidas. La auditoría con Stockfish 19 cubre las líneas principales y las variantes,
y clasifica las jugadas por pérdida de centipeones; el Lichess Opening Explorer no es accesible desde
este entorno (HTTP 401).

Detalles, fuentes y límites: [`docs/AUDIT.md`](docs/AUDIT.md),
[`docs/RESEARCH.md`](docs/RESEARCH.md) y [`docs/ENGINE-AUDIT.md`](docs/ENGINE-AUDIT.md).

Proyecto independiente: no está afiliado a Chessly ni a GothamChess, y no reproduce material
propietario.

`public/engine/` contiene [Stockfish.js](https://github.com/nmrugg/stockfish.js), con licencia
GPL-3.0 (ver `public/engine/Copying.txt`).

`public/pieces/` contiene las piezas Anarcandy, de [caderek](https://github.com/caderek), con licencia
[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): no se pueden usar con fines
comerciales.
