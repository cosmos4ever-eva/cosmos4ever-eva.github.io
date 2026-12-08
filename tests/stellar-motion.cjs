const fs=require('node:fs'),assert=require('node:assert/strict');
const css=fs.readFileSync('landing.css','utf8'),html=fs.readFileSync('index.html','utf8');
assert.match(css,/#main>\.explore::before\{animation:section-star-twinkle/);
assert.match(css,/#main>\.about::before\{animation:section-star-twinkle/);
assert.equal((html.match(/class="section-meteor"/g)||[]).length,0);
assert.doesNotMatch(css,/section-meteor|pixel-meteor\.svg/);
assert.match(css,/@media\(prefers-reduced-motion:reduce\)\{#main>\.explore::before/);
console.log('PASS: work and about skies twinkle without meteors');
