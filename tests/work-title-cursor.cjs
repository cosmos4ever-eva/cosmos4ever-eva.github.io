const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('landing.css','utf8');
assert.match(html,/把想法，做成能被使用的东西<span class="work-title-cursor"/);
assert.doesNotMatch(html,/把想法，做成能被使用的东西。/);
assert.match(css,/\.work-title-cursor\{display:inline-block;width:\.12em;height:\.92em/);
assert.match(html,/<span class="about-symbol" aria-hidden="true">✳<\/span>/);
console.log('PASS: work title period is a vertical cursor and the about symbol is restored');
