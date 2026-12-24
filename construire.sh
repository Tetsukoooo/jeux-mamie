#!/bin/sh
# Assemble src/ en jeux.js, traduit en JavaScript ancien (ES5) pour les vieux iPad.
cd "$(dirname "$0")"
mkdir -p .build
{ grep -v '^if (typeof module' src/moteur.js; cat src/images.js src/jeu.js; } > .build/jeux.js
npx --yes -p typescript@5.6.3 tsc .build/jeux.js --allowJs --target ES5 --lib ES2020,DOM --downlevelIteration --outFile jeux.js
rm -r .build
