// Pure practice helpers shared by interactive quizzes and mock exams.
const StudyPractice = (() => {
  const validAnswer = (q, answer) => Number.isInteger(answer) && answer >= 0 && answer < q.options.length;
  function selectExam(lessons, questions, subject, random = Math.random) {
    const pick = choices => choices.length ? choices[Math.floor(random()*choices.length)] : null;
    return lessons.filter(l=>subject==='all'||l.subject===subject).flatMap(l=>{
      const candidates=questions.filter(q=>q.chapter===l.id);
      const first=pick(candidates.filter(q=>q.level==='Medium')) ?? pick(candidates);
      const remaining=candidates.filter(q=>q !== first);
      const second=pick(remaining.filter(q=>q.level==='Hard')) ?? pick(remaining);
      return [first,second].filter(Boolean);
    });
  }
  function score(questions, answers) {
    return questions.reduce((total,q,i) => total + Number(validAnswer(q, answers[i]) && answers[i]===q.answer), 0);
  }
  function answerFrom(value,q) {
    if (value===null || value===undefined || value==='') return null;
    const answer=Number(value);
    return validAnswer(q,answer) ? answer : null;
  }
  return {validAnswer,selectExam,score,answerFrom};
})();
