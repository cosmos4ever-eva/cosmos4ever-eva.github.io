const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('landing.css','utf8');
assert.match(css,/#main>\.about>\.about-photo-field\{[^}]*z-index:0/);
assert.match(css,/#main>\.about>\.about-photo-field:has\(\.about-photo:is\(:hover,:focus-visible\)\)\{z-index:5/);
assert.match(css,/\.about-photo\{[^}]*opacity:\.16/);
assert.match(css,/\.about-photo:is\(:hover,:focus-visible\)\{[^}]*z-index:6;opacity:\.92;filter:[^}]*brightness\(1\.12\)/);
console.log('PASS: dark photo collage lifts and brightens the hovered photo like a spotlight');
