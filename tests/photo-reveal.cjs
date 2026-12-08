const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('landing.js','utf8');
const css=fs.readFileSync('landing.css','utf8');
assert.match(js,/about\.addEventListener\('pointermove'/);
assert.match(js,/photo-field-active/);
assert.match(css,/radial-gradient\(circle 250px at var\(--photo-x/);
assert.match(css,/\.about-photo-field img\{[^}]*opacity:\.34/);
console.log('PASS: pointer reveals semi-transparent photos beneath the astronaut');
