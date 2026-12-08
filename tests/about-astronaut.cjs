const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const css=fs.readFileSync('landing.css','utf8');
assert.match(html,/宇宙很大，<img class="about-astronaut" src="assets\/about-astronaut-right\.png"/);
assert.match(css,/\.about-astronaut\{position:absolute;left:calc\(100% \+ 18px\)/);
assert.match(css,/image-rendering:pixelated/);
assert.ok(fs.existsSync('assets/about-astronaut-right.png'));
console.log('PASS: about title includes a right-facing floating pixel astronaut');
