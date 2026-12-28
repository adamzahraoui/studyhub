const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const practice=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../study-practice.js'),'utf8')+'\nStudyPractice');
const lessons=[{id:'a',subject:'econ'},{id:'b',subject:'bio'},{id:'empty',subject:'bio'}];
const q=(id,chapter,level)=>({id,chapter,level,answer:0,options:['yes','no']});
const questions=[q('1','a','Medium'),q('2','a','Hard'),q('3','b','Easy')];
test('selects medium and hard per chapter, with unique fallback',()=>{
  const exam=practice.selectExam(lessons,questions,'all',()=>0);
  assert.deepEqual(Array.from(exam,item=>item.id),['1','2','3']);
  assert.deepEqual(Array.from(practice.selectExam(lessons,questions,'bio',()=>0),item=>item.id),['3']);
});
test('does not turn unanswered or invalid input into answer zero',()=>{
  for(const value of [null,undefined,'','2','-1','abc','0.5']) assert.equal(practice.answerFrom(value,questions[0]),null);
  assert.equal(practice.answerFrom('0',questions[0]),0);
});
test('scores only valid correct answers',()=>{
  assert.equal(practice.score(questions,{0:0,1:null,2:1}),1);
  assert.equal(practice.score(questions,{0:0,1:0,2:0}),3);
  assert.equal(practice.score(questions,{}),0);
});
