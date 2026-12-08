const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('planet-system.js','utf8');
assert.match(source,/for\(let row=-3;row<=3;row\+\+\)/);
assert.match(source,/fillRect\(Math\.round\(w\*\.5-cursorBlock\/2\),Math\.round\(h\*\.62\+row\*cursorStep\),cursorBlock,cursorBlock\)/);
assert.doesNotMatch(source,/for\(let y=-2;y<=2;y\+\+\)for\(let x=-2;x<=2;x\+\+\)/);
console.log('PASS: orbit center uses a vertical seven-pixel cursor, not a crosshair');
