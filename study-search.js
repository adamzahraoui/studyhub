// Accent-insensitive course search with stable, title-first results.
const StudySearch = (() => {
  const normalize = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
  function index(rows) {
    return rows.map(row => ({row,title:normalize(row.title),detail:normalize(row.detail),text:normalize(row.text)}));
  }
  function find(rows, input, limit=24) {
    const terms = [...new Set(normalize(input).trim().split(/\s+/).filter(Boolean))];
    if (!terms.length) return [];
    return rows.filter(({title,detail,text}) => terms.every(term => (title+' '+detail+' '+text).includes(term)))
      .map(item => ({...item,rank:terms.reduce((score,term) => score+(item.title.includes(term)?3:item.detail.includes(term)?1:0),0)}))
      .sort((a,b) => b.rank-a.rank).slice(0,limit).map(item => item.row);
  }
  return {index,find};
})();
