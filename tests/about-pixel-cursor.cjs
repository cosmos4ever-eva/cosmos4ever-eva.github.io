const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('landing.css','utf8');
assert.match(html,/class="about-symbol about-pixel-cursor"/);
assert.doesNotMatch(html,/<span class="about-symbol"[^>]*>✳<\/span>/);
assert.match(css,/\.about-pixel-cursor\{display:flex;flex-direction:column/);
console.log('PASS: about page uses a vertical pixel cursor instead of the cross glyph');
