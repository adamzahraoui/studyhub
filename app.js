const icons = {
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 econ:'<path d="M3 3v18h18M6 15l4-5 4 3 6-7"/>',
 bio:'<path d="M4 20 20 4M6 6c8-5 15 4 9 11S0 14 6 6ZM10 8l6 6m-8-3 5 5"/>',
 book:'<path d="M12 5c-4-3-7-3-10-2v15c3-1 6-1 10 2 4-3 7-3 10-2V3c-3-1-6-1-10 2Zm0 0v15"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 quiz:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
 cards:'<rect x="2" y="6" width="16" height="14" rx="2"/><path d="M6 3h14a2 2 0 012 2v12M6 11h8m-8 4h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 sheet:'<path d="M6 2h9l4 4v16H5V2Zm8 0v5h5M8 11h8m-8 4h8m-8 4h5"/>',
 mistake:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6m0-6-6 6"/>',
 trend:'<path d="M4 18V9m5 9v-5m6 5V4m5 14V7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 moon:'<path d="M20 16A9 9 0 018 4a9 9 0 1012 12Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>'
};
const icon=name=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
const navigation = [
 ['Study',['dashboard','Dashboard','grid'],['econ','Microeconomics','econ'],['bio','Biology','bio'],['summaries','Deep Summaries','book']],
 ['Practice',['exercises','Examples & Exercises','list'],['qcm','QCM','quiz'],['flashcards','Flashcards','cards'],['exams','Mock Exams','clock'],['revision','Revision Sheets','sheet']],
 ['Personal',['mistakes','My Mistakes','mistake'],['progress','My Progress','trend']]
];
const byId=id=>document.getElementById(id);
const main=byId('main');
const subjects={econ:'Microeconomics',bio:'Biology'};
const chapters=Object.fromEntries(lessons.map(l=>[l.id,l]));
const titles=Object.fromEntries(navigation.flatMap(([, ...links])=>links.map(([id,title])=>[id,title])));
titles.sources='Source coverage';
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function loadProgress(){
  try{return StudyProgress.read(localStorage)}catch{return StudyProgress.fresh()}
}
const progress=loadProgress();
function save(){try{StudyProgress.write(localStorage,progress)}catch{}}
function applyTheme(){
  document.documentElement.dataset.theme=progress.theme;
  byId('theme').innerHTML=icon(progress.theme==='dark'?'sun':'moon');
  byId('theme').setAttribute('aria-pressed',String(progress.theme==='dark'));
}
byId('theme').onclick=()=>{progress.theme=progress.theme==='dark'?'light':'dark';applyTheme();save()};
applyTheme();
byId('menu').innerHTML=icon('menu');
byId('search').innerHTML=icon('search')+'<span>Search course content</span><kbd>/</kbd>';
byId('search').setAttribute('aria-label','Search course content');
byId('menu').onclick=()=>byId('menu').setAttribute('aria-expanded',String(byId('sidebar').classList.toggle('open')));
const link=(id,label,primary=false)=>'<a class="btn '+(primary?'primary':'')+'" href="#'+id+'">'+escapeText(label)+'</a>';
const routeLesson=id=>'lesson/'+id;
const heading=(title,subtitle='')=>'<header class="page-heading"><h1>'+escapeText(title)+'</h1>'+(subtitle?'<p>'+escapeText(subtitle)+'</p>':'')+'</header>';
const section=(title,body)=>'<section class="section"><h2>'+escapeText(title)+'</h2>'+body+'</section>';
const tag=(label,style='')=>'<span class="tag '+style+'">'+escapeText(label)+'</span>';
function reference(ref){
  return ref.split('; ').map(part=>{
    const [n,pages]=part.split(':');
    const [filename,,kind]=sources[Number(n)-1];
    return filename+' · '+kind.toLowerCase()+' '+pages;
  }).join(' / ');
}
function list(chaptersToList){
  return '<div class="stack lesson-list">'+chaptersToList.map(l=>'<a href="#'+routeLesson(l.id)+'"><span>'+l.title+'</span>'+tag(progress.done[l.id]?'Complete':l.units.length+' topics',l.subject)+'</a>').join('')+'</div>';
}
function subjectCard(id,description){
  const total=lessons.filter(l=>l.subject===id).length;
  const done=lessons.filter(l=>l.subject===id&&progress.done[l.id]).length;
  return '<article class="card subject '+id+'"><div class="row split"><span class="subject-icon">'+icon(id)+'</span>'+tag(total+' chapters',id)+'</div><h2>'+subjects[id]+'</h2><p>'+description+'</p><div class="actions">'+link(id,'Study '+subjects[id])+'<span class="muted">'+done+' / '+total+' complete</span></div></article>';
}
function dashboard(){
  const heroArt='<svg class="hero-art" viewBox="0 0 440 255" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#acc4ff" opacity=".18"/></pattern></defs><rect width="440" height="255" fill="url(#grid)"/><g fill="none" stroke-linecap="round"><path d="M24 207H228M47 223V68" stroke="#b6c9ff" opacity=".45"/><path d="M56 101Q134 161 221 184" stroke="#82a8ff" stroke-width="3"/><path d="M61 190Q155 137 215 91" stroke="#b8d0ff" stroke-width="3"/><path d="M132 207v-59H47" stroke="#b8d0ff" opacity=".6" stroke-dasharray="5 5"/><circle cx="131" cy="149" r="5" fill="#edf3ff"/><g transform="translate(284 132)" stroke="#8bdbbd" stroke-width="2"><ellipse rx="104" ry="62" transform="rotate(-25)"/><ellipse rx="77" ry="91" transform="rotate(-25)" opacity=".52"/><ellipse rx="45" ry="50" transform="rotate(-20)" opacity=".5"/><circle r="23" fill="#4daf9a" fill-opacity=".22"/><circle r="8" fill="#a0edcf"/><circle cx="86" cy="-38" r="5" fill="#b3f0d9"/><circle cx="-68" cy="55" r="4" fill="#a0edcf"/></g></g></svg>';
  const start=Object.hasOwn(chapters,progress.last)?chapters[progress.last]:lessons[0];
  return '<section class="hero">'+heroArt+'<div class="hero-content"><span class="eyebrow">Your course companion</span><h1>Microeconomics<br>&amp; Biology</h1><p>Study your course, test what you know, and revisit the topics you find difficult.</p><div class="actions">'+link(routeLesson(start.id),progress.last?'Continue studying':'Start studying')+'</div></div></section>'+
    '<div class="grid">'+subjectCard('econ','Markets, equilibrium, price controls and consumer choice.')+subjectCard('bio','The characteristics of life, cells, membranes and biomolecules.')+'</div>'+
    section('Practice and revision','<div class="grid three">'+[['qcm','quiz','Interactive QCM',questions.length+' course-aligned questions'],['exercises','list','Worked exercises','Hints and step-by-step corrections'],['exams','clock','Mock exams','Mixed practice with an optional timer']].map(([id,glyph,title,desc])=>'<article class="card"><span class="tool-icon">'+icon(glyph)+'</span><h3><a href="#'+id+'">'+title+'</a></h3><p>'+desc+'</p></article>').join('')+'</div>');
}
const comparisons={
 fundamentals:[['Scale','Example'],['Individual market','Price of used cars'],['Economy-wide','National unemployment']],
 markets:[['Market setting','Buyer and seller'],['Physical','Shopper and vendor at a fish market'],['Virtual','Rider and driver booked through a platform']],
 'supply-demand':[['Cause','Curve result'],['Own price rises','Movement along existing demand or supply'],['People prefer the product more','Demand shifts right'],['Input cost rises','Supply shifts left']],
 equilibrium:[['Price','Comparison','Result'],['Below P*','Qd > Qs','Shortage'],['At P*','Qd = Qs','Clears'],['Above P*','Qs > Qd','Surplus']],
 'price-controls':[['Rule','Binds when','Result'],['Ceiling','Maximum is below P*','Shortage'],['Floor','Minimum is above P*','Surplus']],
 budget:[['Change','Effect on intercepts'],['Income rises','Both expand proportionally'],['Horizontal price falls','Horizontal expands, vertical stays fixed'],['Both prices and income double','Both unchanged']],
 'intro-biology':[['Scale','Included'],['Population','One species'],['Community','Many species'],['Ecosystem','Community and physical setting'],['Biosphere','All ecosystems']],
 cells:[['Feature','Typical bacterium','Typical animal cell','Typical green plant cell'],['Nucleus','No','Yes','Yes'],['Wall','Peptidoglycan','No','Cellulose-rich'],['Mitochondria','No','Yes','Yes'],['Chloroplasts','No','No','Yes'],['Ribosomes','Yes','Yes','Yes']],
 biomolecules:[['Class','Building blocks or defining features','Example'],['Carbohydrates','Sugar units','Maltose'],['Lipids','Low water solubility, varied structures','Phospholipid'],['Proteins','Amino acid chains','Hemoglobin'],['Nucleic acids','Nucleotide chains','DNA or RNA']]
};
function table(rows){
  const [headers,...entries]=rows;
  return '<div class="table-wrap"><table><thead><tr>'+headers.map(x=>'<th scope="col">'+escapeText(x)+'</th>').join('')+'</tr></thead><tbody>'+entries.map(row=>'<tr>'+row.map(x=>'<td>'+escapeText(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
function lessonView(l){
  const chartKind=['supply-demand','equilibrium','price-controls','budget'].includes(l.id)?l.id:'';
  const isBio=['cells','biomolecules'].includes(l.id);
  return '<article class="lesson-body '+l.subject+'">'+tag(subjects[l.subject],l.subject)+heading(l.title,l.intro)+
    '<div class="row"><button class="btn primary" id="complete" aria-pressed="'+Boolean(progress.done[l.id])+'">'+(progress.done[l.id]?'Mark as incomplete':'Mark chapter complete')+'</button>'+
    '<button class="btn" id="bookmark" aria-pressed="'+Boolean(progress.bookmarks[l.id])+'">'+(progress.bookmarks[l.id]?'Remove bookmark':'Bookmark chapter')+'</button>'+link('qcm/'+l.id,'Practice QCM')+link('exercises/'+l.id,'Worked exercises')+'</div>'+
    section('In this chapter','<ol class="stack">'+l.units.map((u,i)=>'<li><a href="#lesson/'+l.id+'/'+i+'">'+u.title+'</a></li>').join('')+'</ol>')+
    l.units.map((u,i)=>'<section class="section lesson-unit" id="unit-'+i+'"><h2>'+u.title+'</h2><p>'+u.body+'</p>'+(u.formula?'<p class="formula">'+u.formula+'</p>':'')+'<p class="example"><strong>Worked example.</strong> '+u.example+'</p><p class="ref">'+escapeText(reference(u.ref))+'</p></section>').join('')+
    section('Compare the concepts',table(comparisons[l.id]))+
    (chartKind?section('Interactive graph',econVisual(chartKind)):isBio?section('Interactive diagram',biologyVisual()):'')+
    section('Exam revision','<div class="note"><p><strong>Common mistake.</strong> '+l.mistake+'</p><p><strong>Remember.</strong> '+l.remember+'</p></div>')+'</article>';
}
function optionsChapter(selected=''){
  return '<option value="">All chapters</option>'+Object.entries(subjects).map(([id,label])=>'<optgroup label="'+label+'">'+lessons.filter(l=>l.subject===id).map(l=>'<option value="'+l.id+'" '+(l.id===selected?'selected':'')+'>'+l.title+'</option>').join('')+'</optgroup>').join('');
}
function exerciseView(initial=''){
  return heading('Examples & Exercises','Use the hint if you get stuck. Reveal the correction to compare your reasoning.')+'<div class="controls"><label>Chapter<select id="exercise-filter">'+optionsChapter(initial)+'</select></label></div><div class="stack" id="exercise-list"></div>';
}
function mountExercises(){
  const filter=byId('exercise-filter'),host=byId('exercise-list');
  function update(){
    host.innerHTML=exercises.filter(([id])=>!filter.value||id===filter.value).map(([id,title,ref,type,prompt,hint,steps])=>'<article class="exercise '+chapters[id].subject+'">'+tag(type,chapters[id].subject)+'<h2>'+title+'</h2><p>'+prompt+'</p><details><summary>Reveal hint</summary><p>'+hint+'</p></details><details><summary>Reveal step-by-step correction</summary><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></details><p class="ref">'+escapeText(reference(ref))+'</p>'+link(routeLesson(id),'Read lesson')+'</article>').join('');
  }
  filter.onchange=update;
  update();
}
function record(q,selected){
  const item=progress.attempts[q.id]??{total:0,wrong:0,last:null};
  item.total++;
  if(selected!==q.answer)item.wrong++;
  item.last=selected;
  item.lastAt=Date.now();
  progress.attempts[q.id]=item;
  save();
}
function answerPanel(q,selected){
  const correct=selected===q.answer;
  return '<div class="feedback '+(correct?'':'error')+'" tabindex="-1"><strong>'+(correct?'Correct':selected==null?'Unanswered':'Incorrect')+'</strong><p><b>Correct answer.</b> '+q.options[q.answer].label+'</p><p>'+q.options[q.answer].why+'</p><ul>'+q.options.filter((_,i)=>i!==q.answer).map(o=>'<li><b>'+o.label+'.</b> '+o.why+'</li>').join('')+'</ul><p><b>Example.</b> '+q.example+'</p><p><a href="#'+routeLesson(q.chapter)+'">Review '+chapters[q.chapter].title+'</a></p></div>';
}
function choices(q,selected,disabled,required=true){
  return '<fieldset><legend>'+q.prompt+'</legend>'+q.options.map((o,i)=>'<label class="choice"><input type="radio" name="answer" value="'+i+'" '+(selected===i?'checked ':'')+(disabled?'disabled':required?'required':'')+'> <span>'+o.label+'</span></label>').join('')+'</fieldset>';
}
function quizView(initial){
  return heading('Interactive QCM','Choose a chapter and difficulty. Submit to reveal the explanation for each answer.')+'<div class="controls"><label>Chapter<select id="quiz-chapter">'+optionsChapter(initial)+'</select></label><label>Difficulty<select id="quiz-level"><option value="">All levels</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label><label>Question set<select id="quiz-set"><option value="">All questions</option><option value="incorrect">Unresolved mistakes</option></select></label></div><div id="quiz-card"></div>';
}
function mountQuiz(mistakes=false,firstId){
  const filter=byId('quiz-chapter'),level=byId('quiz-level'),set=byId('quiz-set'),host=byId('quiz-card');
  let position=0,queue=[],selected=null;
  if(mistakes)set.value='incorrect';
  function current(){
    const q=queue[position];
    if(!q){host.innerHTML='<p class="note">No questions match these filters.</p>';return}
    host.innerHTML='<div class="question"><div class="row split"><strong>Question '+(position+1)+' of '+queue.length+'</strong>'+tag(q.level,chapters[q.chapter].subject)+'</div><form id="answer-form">'+choices(q,selected,selected!==null)+'<div class="actions">'+(selected===null?'<button class="btn primary">Submit answer</button>':'')+(selected!==null&&selected!==q.answer?'<button type="button" class="btn" id="retry">Retry question</button>':'')+'<button class="btn" type="button" id="previous" '+(position===0?'disabled':'')+'>Previous</button><button class="btn" type="button" id="next" '+(position===queue.length-1?'disabled':'')+'>Next</button></div></form>'+(selected===null?'':answerPanel(q,selected))+'</div>';
    byId('answer-form').onsubmit=e=>{
      e.preventDefault();
      selected=StudyPractice.answerFrom(new FormData(e.currentTarget).get('answer'),q);
      if(selected===null)return;
      record(q,selected);
      current();
      host.querySelector('.feedback').focus();
    };
    if(byId('retry'))byId('retry').onclick=()=>{selected=null;current();host.querySelector('input').focus()};
    byId('next').onclick=()=>{position++;selected=null;current();host.querySelector('input').focus()};
    byId('previous').onclick=()=>{position--;selected=null;current();host.querySelector('input').focus()};
  }
  function rebuild(){
    queue=questions.filter(q=>(!filter.value||q.chapter===filter.value)&&(!level.value||q.level===level.value)&&(!set.value||progress.attempts[q.id]?.wrong&&progress.attempts[q.id]?.last!==q.answer));
    const requested=queue.findIndex(q=>q.id===firstId);
    position=Math.max(0,requested);
    firstId=null;
    selected=null;
    current();
  }
  filter.onchange=level.onchange=set.onchange=rebuild;
  rebuild();
}
function flashcardsView(){
  return heading('Flashcards','Recall each definition before revealing it.')+'<div class="controls"><label>Chapter<select id="flash-filter">'+optionsChapter()+'</select></label></div><div id="flash"></div>';
}
function mountFlashcards(){
  const filter=byId('flash-filter'),host=byId('flash');
  let index=0,show=false;
  function render(focus){
    const pool=Object.entries(banks).filter(([id])=>!filter.value||id===filter.value).flatMap(([id,rows])=>rows.map(row=>[id,...row]));
    if(!pool.length){host.innerHTML='<p class="note">No flashcards match this chapter.</p>';return}
    index=Math.min(index,pool.length-1);
    const [id,term,meaning,example]=pool[index];
    host.innerHTML='<article class="question"><div class="row split">'+tag(chapters[id].title,chapters[id].subject)+'<span class="muted">'+(index+1)+' / '+pool.length+'</span></div><h2 class="section">'+term+'</h2>'+(show?'<div class="feedback"><p>'+meaning+'</p><p><b>Example.</b> '+example+'</p></div>':'')+'<div class="actions"><button class="btn primary" id="flip" aria-expanded="'+show+'">'+(show?'Hide answer':'Reveal answer')+'</button><button class="btn" id="flash-prev">Previous</button><button class="btn" id="flash-next">Next</button>'+link(routeLesson(id),'Read lesson')+'</div></article>';
    byId('flip').onclick=()=>{show=!show;render('flip')};
    byId('flash-prev').onclick=()=>{index=(index-1+pool.length)%pool.length;show=false;render('flash-prev')};
    byId('flash-next').onclick=()=>{index=(index+1)%pool.length;show=false;render('flash-next')};
    if(focus)byId(focus).focus();
  }
  filter.onchange=()=>{index=0;show=false;render()};
  render();
}
let examInterval;
function examsView(){
  return heading('Mock Exams','Work through a mixed set across the selected subject. Corrections are available after submitting the exam.')+'<div id="exam-host"><form class="controls" id="exam-start"><label>Subject<select name="subject"><option value="all">Both subjects</option><option value="econ">Microeconomics</option><option value="bio">Biology</option></select></label><label>Timer<select name="minutes"><option value="0">Untimed</option><option value="15">15 minutes</option><option value="25">25 minutes</option></select></label><button class="btn primary">Start mock exam</button></form></div>';
}
function mountExam(){
  byId('exam-start').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget),subject=data.get('subject'),minutes=Number(data.get('minutes'));
    const selectedQuestions=StudyPractice.selectExam(lessons,questions,subject);
    const answers={},host=byId('exam-host');
    if(!selectedQuestions.length){host.insertAdjacentHTML('beforeend','<p class="note">No exam questions are available for this subject.</p>');return}
    const deadline=Date.now()+minutes*60000;
    let index=0,finished=false;
    function finish(){
      if(finished)return;
      finished=true;
      clearInterval(examInterval);
      const score=StudyPractice.score(selectedQuestions,answers);
      selectedQuestions.forEach((q,i)=>{if(answers[i]!=null)record(q,answers[i])});
      progress.exams.push({subject,score,total:selectedQuestions.length,at:Date.now()});save();
      host.innerHTML='<div class="note" tabindex="-1"><strong>Score '+score+' / '+selectedQuestions.length+'</strong><p>'+Object.keys(answers).length+' answered. Read the corrections below.</p></div><div class="actions"><button id="again" class="btn primary">Start another exam</button></div>'+section('Corrections','<div class="stack">'+selectedQuestions.map((q,i)=>'<article class="question"><h3>'+q.prompt+'</h3>'+(answers[i]!=null?'<p>Your answer: '+q.options[answers[i]].label+'</p>':'')+answerPanel(q,answers[i]??null)+'</article>').join('')+'</div>');
      byId('again').onclick=()=>{main.innerHTML=examsView();mountExam();byId('exam-start').querySelector('select').focus()};
      host.querySelector('.note').focus();
    }
    function tick(){
      if(!minutes)return;
      const time=Math.ceil((deadline-Date.now())/1000);
      if(time<=0){finish();return}
      byId('remaining').textContent=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')+' remaining';
    }
    function render(){
      const q=selectedQuestions[index];
      host.innerHTML='<article class="question"><div class="row split"><strong>Question '+(index+1)+' of '+selectedQuestions.length+'</strong><span id="remaining" role="timer">'+(minutes?'':'Untimed')+'</span></div><form id="exam-question">'+choices(q,answers[index],false,false)+'</form><p class="muted">'+Object.keys(answers).length+' answered</p><div class="actions"><button class="btn" id="exam-prev" '+(index===0?'disabled':'')+'>Previous</button><button class="btn" id="exam-next" '+(index===selectedQuestions.length-1?'disabled':'')+'>Next</button><button class="btn primary" id="exam-finish">Submit exam</button></div></article>';
      byId('exam-question').onchange=e=>{const value=StudyPractice.answerFrom(e.target.value,q);if(value===null)return;answers[index]=value;host.querySelector('.muted').textContent=Object.keys(answers).length+' answered'};
      byId('exam-question').onsubmit=e=>e.preventDefault();
      byId('exam-prev').onclick=()=>{index--;render()};
      byId('exam-next').onclick=()=>{index++;render()};
      byId('exam-finish').onclick=finish;
      host.querySelector('input').focus();
      tick();
    }
    render();
    if(minutes&&!finished)examInterval=setInterval(tick,250);
  };
}
function revisionView(){
  return heading('Revision Sheets','Review the exam essentials, formulas and glossary for both subjects.')+
    section('Quick revision','<div class="grid">'+lessons.map(l=>'<article class="card '+l.subject+'">'+tag(subjects[l.subject],l.subject)+'<h3><a href="#'+routeLesson(l.id)+'">'+l.title+'</a></h3><p>'+l.remember+'</p></article>').join('')+'</div>')+
    section('Formula sheet','<div class="stack">'+lessons.flatMap(l=>l.units.filter(u=>u.formula).map(u=>'<article class="card"><h3>'+u.title+'</h3><p class="formula">'+u.formula+'</p><p>'+u.example+'</p><a href="#'+routeLesson(l.id)+'">Read lesson</a></article>')).join('')+'</div>')+
    section('Glossary','<div class="controls"><label>Filter terms<input id="glossary-search" type="search" placeholder="Find a term"></label></div><div id="glossary" class="stack"></div>');
}
function mountGlossary(){
  const input=byId('glossary-search');
  const terms=Object.entries(banks).flatMap(([id,rows])=>rows.map(([term,meaning])=>({id,term,meaning}))).sort((a,b)=>a.term.localeCompare(b.term));
  function update(){
    const query=input.value.trim().toLowerCase();
    const rows=terms.filter(t=>(t.term+' '+t.meaning).toLowerCase().includes(query));
    byId('glossary').innerHTML=rows.map(t=>'<article class="card"><h3><a href="#'+routeLesson(t.id)+'">'+t.term+'</a></h3><p>'+t.meaning+'</p></article>').join('')||'<p class="note">No matching terms.</p>';
  }
  input.oninput=update;update();
}
function mistakesView(){
  const wrong=questions.filter(q=>progress.attempts[q.id]?.wrong).sort((a,b)=>progress.attempts[b.id].lastAt-progress.attempts[a.id].lastAt);
  const unresolved=wrong.filter(q=>progress.attempts[q.id].last!==q.answer);
  return heading('My Mistakes','Review questions answered incorrectly in this browser. A correct retry keeps the original mistake in your history.')+
    (wrong.length?(unresolved.length?link('qcm/all/incorrect','Retry unresolved mistakes',true):'')+section('Incorrect answer history','<div class="stack">'+wrong.map(q=>'<article class="card"><div class="row split">'+tag(chapters[q.chapter].title,chapters[q.chapter].subject)+tag(progress.attempts[q.id].last===q.answer?'Resolved':'Needs review')+'</div><h3>'+q.prompt+'</h3><p>'+progress.attempts[q.id].wrong+' incorrect attempt(s)</p><div class="actions">'+link('qcm/'+q.chapter+'/'+q.id,'Retry question')+link(routeLesson(q.chapter),'Read lesson')+'</div></article>').join('')+'</div>'):'<p class="note">Your incorrect answers will appear here after quiz or exam submissions.</p><div class="actions">'+link('qcm','Start QCM',true)+'</div>');
}
function progressView(){
  const completed=lessons.filter(l=>progress.done[l.id]).length;
  const outcomes=questions.filter(q=>progress.attempts[q.id]);
  const bookmarks=lessons.filter(l=>progress.bookmarks[l.id]);
  return heading('My Progress','Progress and bookmarks are saved in this browser.')+
    '<div class="grid three">'+[[completed+' / '+lessons.length,'Chapters complete'],[outcomes.length+' / '+questions.length,'Questions attempted'],[outcomes.filter(q=>progress.attempts[q.id].last===q.answer).length,'Questions last answered correctly']].map(([n,label])=>'<article class="card"><div class="stat">'+n+'</div><p>'+label+'</p></article>').join('')+'</div>'+
    section('Chapter progress','<div class="grid">'+Object.entries(subjects).map(([id,name])=>{const rows=lessons.filter(l=>l.subject===id);const value=rows.filter(l=>progress.done[l.id]).length;return '<article class="card"><h3>'+name+'</h3><p>'+value+' of '+rows.length+' complete</p><progress value="'+value+'" max="'+rows.length+'" aria-label="'+name+' chapter progress"></progress></article>'}).join('')+'</div>')+
    section('Bookmarks',bookmarks.length?list(bookmarks):'<p class="note">Bookmark a chapter to keep it here.</p>')+
    section('Mock exam history',progress.exams.length?table([['Subject','Date','Score'],...[...progress.exams].reverse().map(e=>[subjects[e.subject]??'Both subjects',new Date(e.at).toLocaleDateString(),e.score+' / '+e.total])]):'<p class="note">Completed mock exams will appear here.</p>');
}
function sourcesView(){
  const checklist=sources.map(([file,count,kind,topics],i)=>[file,kind+' 1–'+count,topics,lessons.filter(l=>l.units.some(u=>u.ref.split('; ').some(ref=>ref.startsWith((i+1)+':')))).map(l=>l.title).join(', ')]);
  return heading('Source coverage','Seven supplied files underpin the lessons. Original decks and professor contact information are omitted from the site.')+
    table([['Original file','Reviewed range','Academic scope','Where it appears'],...checklist])+
    section('Coverage and editorial notes','<div class="card stack"><p><strong>PowerPoint.</strong> Slide text, available speaker notes and embedded visual assets were inspected. Linked videos, embedded narration and live QR activities were outside the study material processed here. Slide 66 in the cell deck is an image-based comparison exercise, with labeled diagrams on 67–68. The biomolecules deck includes image-based recap slides on 35–36 and 39–40.</p><p><strong>Course boundaries.</strong> The introduction PDF outlines genetics elsewhere in the course, and the biomolecules deck outlines a dedicated nucleic acids topic. The supplied files cover only the relevant introductory material on DNA, RNA and inheritance included in the lessons.</p><p><strong>Corrections and conventions.</strong> Price-controls page 7 describes a floor despite its heading. The coffee example on page 21 shows the hypothetical imbalance at a posted price. The legal ceiling on page 20 permits trade at the lower equilibrium price. The homeostasis slide 36 refers to glucagon in its explanation of low blood glucose. The lesson uses that hormone name consistently.</p></div>');
}
const dialog=byId('search-dialog'),query=byId('query');
const searchData=lessons.flatMap(l=>[
 {target:routeLesson(l.id),title:l.title,detail:subjects[l.subject],text:l.intro},
 ...l.units.map((u,i)=>({target:routeLesson(l.id)+'/'+i,title:u.title,detail:l.title,text:u.body+' '+u.example+' '+(u.formula??'')})),
 ...banks[l.id].map(([term,meaning])=>({target:routeLesson(l.id),title:term,detail:l.title,text:meaning}))
]).concat(exercises.map(([id,title,,,prompt])=>({target:'exercises/'+id,title,detail:'Worked exercise',text:prompt})),Object.entries(titles).map(([id,title])=>({target:id,title,detail:'Page',text:''})));
const searchIndex=StudySearch.index(searchData);
function runSearch(){
  const input=query.value.trim();
  const rows=StudySearch.find(searchIndex,input);
  byId('results').innerHTML=input?(rows.map(r=>'<a href="#'+r.target+'">'+escapeText(r.title)+'<small>'+escapeText(r.detail)+'</small></a>').join('')||'<p>No matches.</p>'):'<p class="muted">Search chapters, lesson topics, glossary terms and exercises.</p>';
  byId('search-status').textContent=input?rows.length+' results shown':'';
}
query.oninput=runSearch;
byId('results').onclick=e=>{const target=e.target.closest('a');if(!target)return;dialog.close();if(target.hash===location.hash){e.preventDefault();render();main.focus({preventScroll:true})}};
byId('search').onclick=()=>{if(!dialog.open)dialog.showModal();runSearch();query.focus()};
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.isComposing&&!e.target.isContentEditable&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)&&!dialog.open){e.preventDefault();byId('search').click()}
});
function render(){
  clearInterval(examInterval);
  const [page='dashboard',arg='',part='']=location.hash.slice(1).split('/');
  const l=Object.hasOwn(chapters,arg)?chapters[arg]:null;
  let active=Object.hasOwn(titles,page)?page:'dashboard',label=titles[active];
  if(page==='lesson'&&l){active=l.subject;label=l.title}
  byId('nav').innerHTML=navigation.map(([group,...links])=>'<div class="nav-caption">'+group+'</div>'+links.map(([id,title,glyph])=>'<a class="nav-link" '+(active===id?'aria-current="page" ':'')+'href="#'+id+'">'+icon(glyph)+escapeText(title)+'</a>').join('')).join('');
  byId('crumb').textContent=label;
  document.title=(label==='Dashboard'?'StudyHub — Microeconomics & Biology':label+' | StudyHub');
  byId('sidebar').classList.remove('open');
  byId('menu').setAttribute('aria-expanded','false');
  window.scrollTo(0,0);
  if(page==='lesson'&&l){
    progress.last=l.id;save();
    main.innerHTML=lessonView(l);
    byId('complete').onclick=e=>{progress.done[l.id]=!progress.done[l.id];e.currentTarget.textContent=progress.done[l.id]?'Mark as incomplete':'Mark chapter complete';e.currentTarget.setAttribute('aria-pressed',String(progress.done[l.id]));save()};
    byId('bookmark').onclick=e=>{progress.bookmarks[l.id]=!progress.bookmarks[l.id];e.currentTarget.textContent=progress.bookmarks[l.id]?'Remove bookmark':'Bookmark chapter';e.currentTarget.setAttribute('aria-pressed',String(progress.bookmarks[l.id]));save()};
    mountEcon(l.id);
    mountBiology(l.id==='biomolecules'?'Biomolecules':'Bacterium');
    if(/^\d+$/.test(part))byId('unit-'+part)?.scrollIntoView();
    return;
  }
  switch(active){
    case 'econ':case 'bio':
      main.innerHTML=heading(subjects[active],active==='econ'?'Understand how individual choices shape markets and how constraints shape those choices.':'Connect the properties of living systems to cell structure and molecular function.')+list(lessons.filter(ch=>ch.subject===active));break;
    case 'summaries':
      main.innerHTML=heading('Deep Summaries','Read chapter explanations, worked examples and source references.')+Object.entries(subjects).map(([id,name])=>section(name,list(lessons.filter(ch=>ch.subject===id)))).join('');break;
    case 'exercises':main.innerHTML=exerciseView(l?.id);mountExercises();break;
    case 'qcm':main.innerHTML=quizView(l?.id);mountQuiz(part==='incorrect',part);break;
    case 'flashcards':main.innerHTML=flashcardsView();mountFlashcards();break;
    case 'exams':main.innerHTML=examsView();mountExam();break;
    case 'revision':main.innerHTML=revisionView();mountGlossary();break;
    case 'mistakes':main.innerHTML=mistakesView();break;
    case 'progress':main.innerHTML=progressView();break;
    case 'sources':main.innerHTML=sourcesView();break;
    default:main.innerHTML=dashboard();
  }
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus();main.scrollIntoView({block:'start'})};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&byId('sidebar').classList.contains('open')){byId('sidebar').classList.remove('open');byId('menu').setAttribute('aria-expanded','false');byId('menu').focus()}});
window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true})});
render();
