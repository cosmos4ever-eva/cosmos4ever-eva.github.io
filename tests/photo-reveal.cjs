const fs=require('node:fs'),assert=require('node:assert/strict');
const js=fs.readFileSync('landing.js','utf8');
const css=fs.readFileSync('landing.css','utf8');
assert.match(js,/button\.addEventListener\('pointerenter'/);
assert.match(js,/large\.src=button\.dataset\.photoSrc/);
assert.match(js,/gallery\.addEventListener\('pointerleave',hide\)/);
assert.match(css,/\.about-photo-stage img\{[^}]*opacity:\.42/);
assert.match(css,/#main>\.about>\.about-photo-stage\{[^}]*z-index:0/);
console.log('PASS: thumbnail hover reveals its large translucent photo beneath the astronaut');
