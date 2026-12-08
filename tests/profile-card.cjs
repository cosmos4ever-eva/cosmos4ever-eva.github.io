const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
for(const label of ['学校','专业','研究方向','感兴趣的方向','意向岗位'])assert.match(html,new RegExp(`<dt>${label}</dt>`));
assert.match(html,/class="about-copy profile-card"/);
assert.match(html,/class="profile-name" data-text="王若祎">王若祎<\/strong>/);
assert.equal((html.match(/assets\/profile\/wang-ruoyi-\d\d\.jpg/g)||[]).length,5);
assert.doesNotMatch(html,/我想在这里，把脑海里的想法一点点做出来/);
console.log('PASS: about copy is a structured five-field profile card');
