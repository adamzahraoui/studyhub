const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const model=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../progress-state.js'),'utf8')+'\nStudyProgress');
const plain=value=>JSON.parse(JSON.stringify(value));
test('keeps existing well-formed progress and preferences',()=>{
  const input={done:{cells:true},bookmarks:{budget:true},attempts:{q:{total:2,wrong:1,last:0,lastAt:100}},exams:[{subject:'bio',score:3,total:6,at:100}],theme:'dark',last:'cells'};
  assert.deepEqual(plain(model.normalize(input)),input);
});
test('repairs only malformed fields and drops malformed attempt rows',()=>{
  const result=model.normalize({done:{cells:true,bad:'yes'},bookmarks:null,attempts:{bad:{total:-1},ok:{total:1,wrong:0,last:0,lastAt:100}},exams:[null,{subject:'all',score:3,total:2,at:100}],theme:'other',last:7});
  assert.deepEqual(plain(result),{done:{cells:true},bookmarks:{},attempts:{ok:{total:1,wrong:0,last:0,lastAt:100}},exams:[],theme:'light',last:null});
});
test('handles disabled storage and invalid JSON without throwing',()=>{
  assert.deepEqual(plain(model.read({getItem(){throw Error('blocked')}})),plain(model.fresh()));
  assert.deepEqual(plain(model.read({getItem(){return '{'}})),plain(model.fresh()));
  assert.equal(model.write({setItem(){throw Error('quota')}},model.fresh()),false);
});
test('round-trips the existing storage key',()=>{
  const store=new Map();
  const storage={getItem:key=>store.get(key),setItem:(key,value)=>store.set(key,value)};
  const progress=model.fresh();progress.done.cells=true;
  assert.equal(model.write(storage,progress),true);
  assert.ok(store.has('studyhub-v1'));
  assert.equal(model.read(storage).done.cells,true);
});
