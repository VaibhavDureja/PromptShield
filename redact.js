(function (root) {
  'use strict';
  const rules = [
    ['PRIVATE_KEY', /-----BEGIN (?:[A-Z0-9]+ )*PRIVATE KEY-----[\s\S]*?-----END (?:[A-Z0-9]+ )*PRIVATE KEY-----/g],
    ['TOKEN', /\b(?:sk-(?:proj-|ant-)?[A-Za-z0-9_-]{16,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[A-Z0-9]{16})\b/g],
    ['EMAIL', /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi],
    ['PHONE', /(?<![\w])\+\d{1,3}[ -]?(?:\d[ -]?){7,12}\d(?![\w\d])/g]
  ];
  function redact(input) {
    let prefix = 'PS_REDACTED_';
    while (input.includes(prefix)) prefix += 'X';
    const map = Object.create(null);
    const counts = Object.create(null);
    const entries = [];
    for (const [kind, regex] of rules) {
      for (const match of input.matchAll(regex)) {
        const start = match.index, end = start + match[0].length;
        if (!entries.some(e => start < e.end && end > e.start)) {
          entries.push({start, end, kind, value: match[0]});
        }
      }
    }
    entries.sort((a,b) => a.start - b.start);
    let text = '', cursor = 0;
    for (const e of entries) {
      counts[e.kind] = (counts[e.kind] || 0) + 1;
      const token = '[' + prefix + e.kind + '_' + counts[e.kind] + ']';
      text += input.slice(cursor, e.start) + token;
      map[token] = e.value;
      cursor = e.end;
    }
    return {text: text + input.slice(cursor), map, counts};
  }
  function restore(text, map) {
    return text.replace(/\[PS_REDACTED_X*[A-Z_]+_\d+\]/g, token => Object.hasOwn(map, token) ? map[token] : token);
  }
  const api = {redact, restore};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PromptShield = api;
})(globalThis);
