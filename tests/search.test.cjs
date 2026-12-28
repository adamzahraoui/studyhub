const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const search=vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../study-search.js'),'utf8')+'\nStudySearch');
const rows=search.index([
  {title:'Market overview',detail:'Equilibrium',text:'Price ceiling causes a shortage'},
  {title:'Price ceiling',detail:'Microeconomics',text:'Maximum price regulation'},
  {title:'Équilibre',detail:'Graph',text:'Supply and demand'}
]);
const titles=(query,limit)=>Array.from(search.find(rows,query,limit),r=>r.title);
test('accent and case insensitive',()=>assert.deepEqual(titles('EQUILIBRE'),['Équilibre']));
test('all search terms required; exact title ranks ahead of body',()=>assert.deepEqual(titles('  price CEILING '),['Price ceiling','Market overview']));
test('empty, repeated terms and no matches',()=>{
  assert.deepEqual(titles(' '),[]);
  assert.deepEqual(titles('price price'),titles('price'));
  assert.deepEqual(titles('nonexistent'),[]);
});
test('limit constrains rendered results',()=>assert.equal(titles('price',1).length,1));
