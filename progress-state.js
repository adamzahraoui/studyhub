// Normalize existing v1 progress without changing the storage key.
const StudyProgress = (() => {
  const key = 'studyhub-v1';
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const nonnegativeInt = value => Number.isSafeInteger(value) && value >= 0;
  const fresh = () => ({done:{}, bookmarks:{}, attempts:{}, exams:[], theme:'light', last:null});
  const flags = value => Object.fromEntries(Object.entries(isObject(value) ? value : {}).filter(([,flag]) => typeof flag === 'boolean'));
  function normalize(input) {
    if (!isObject(input)) return fresh();
    const attempts = Object.fromEntries(Object.entries(isObject(input.attempts) ? input.attempts : {}).filter(([,a]) =>
      isObject(a) && nonnegativeInt(a.total) && a.total > 0 && nonnegativeInt(a.wrong) && a.wrong <= a.total &&
      (a.last === null || nonnegativeInt(a.last)) && Number.isFinite(a.lastAt)
    ).map(([id,a]) => [id,{total:a.total,wrong:a.wrong,last:a.last,lastAt:a.lastAt}]));
    const exams = (Array.isArray(input.exams) ? input.exams : []).filter(e => isObject(e) &&
      ['all','econ','bio'].includes(e.subject) && nonnegativeInt(e.total) && e.total > 0 &&
      nonnegativeInt(e.score) && e.score <= e.total && Number.isFinite(e.at) &&
      !Number.isNaN(new Date(e.at).getTime())
    ).map(e => ({subject:e.subject,score:e.score,total:e.total,at:e.at}));
    return {done:flags(input.done),bookmarks:flags(input.bookmarks),attempts,exams,
      theme:input.theme === 'dark' ? 'dark' : 'light',last:typeof input.last === 'string' ? input.last : null};
  }
  function read(storage) {
    try { return normalize(JSON.parse(storage.getItem(key) || '{}')); }
    catch { return fresh(); }
  }
  function write(storage, value) {
    try { storage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }
  return {key,fresh,normalize,read,write};
})();
