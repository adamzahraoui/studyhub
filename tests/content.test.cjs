const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const data=vm.runInNewContext(source('lessons.js')+'\n'+source('practice.js')+'\n({lessons,sources,banks,questions,exercises})');
const ids=new Set(data.lessons.map(l=>l.id));
test('every chapter has unique ID, topics, source references and a flashcard bank',()=>{
  assert.equal(ids.size,data.lessons.length);
  for(const l of data.lessons){
    assert.ok(l.units.length>0 && data.banks[l.id]?.length>0,l.id);
    for(const unit of l.units) for(const ref of unit.ref.split('; ')){
      const [index,pages]=ref.split(':');
      assert.ok(data.sources[Number(index)-1] && pages,ref);
    }
  }
});
test('each question has unique ID, valid chapter and correct index',()=>{
  const seen=new Set();
  for(const q of data.questions){
    assert.ok(!seen.has(q.id),q.id);seen.add(q.id);
    assert.ok(ids.has(q.chapter),q.id);
    assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<q.options.length,q.id);
    assert.equal(new Set(q.options.map(o=>o.label)).size,q.options.length,q.id);
  }
});
test('exercises reference real chapters and include a correction',()=>{
  for(const [id,title,ref,type,prompt,hint,steps] of data.exercises){
    assert.ok(ids.has(id)&&title&&ref&&prompt&&hint&&steps.length,id);
  }
});
