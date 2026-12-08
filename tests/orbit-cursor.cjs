const fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('planet-system.js','utf8');
assert.match(source,/for\(let row=-3;row<=3;row\+\+\)/);
assert.match(source,/for\(let column=0;column<2;column\+\+\)ctx\.fillRect/);
assert.doesNotMatch(source,/for\(let y=-2;y<=2;y\+\+\)for\(let x=-2;x<=2;x\+\+\)/);
console.log('PASS: orbit center uses a vertical seven-pixel cursor, not a crosshair');
