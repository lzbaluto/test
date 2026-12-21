// Run with node mapEngine.test.cjs
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const {collision,parsePlan,exportPlan} = vm.runInNewContext(
    fs.readFileSync(__dirname+'/mapEngine.js','utf8')+'\n;({collision,parsePlan,exportPlan})'
);
const players = [[-24,0,'Nova',0],[25,-1,'Atlas',8]];
assert.equal(collision(89,0,players,-1,0),'');
assert.ok(collision(90,0,players,-1,0));
assert.ok(collision(0,18,players,-1,0));
assert.ok(collision(19,0,players,-1,0));
assert.ok(collision(-21,0,players,-1,1));
assert.equal(collision(-21,0,players,-1,0),'');
assert.equal(collision(-24,0,players,0,1),'');
const json = exportPlan(players,1);
assert.equal(JSON.parse(json).hqs.length,5);
assert.equal(exportPlan(parsePlan(json).players,1),json);
for(const bad of ['{}','null','{',json.replace('cyan','invalid'),
    json.replace('"q":-24','"q":-25'),json.replace('"spacing":1','"spacing":20'),
    exportPlan([...players,players[0]],0)]) assert.throws(()=>parsePlan(bad));
