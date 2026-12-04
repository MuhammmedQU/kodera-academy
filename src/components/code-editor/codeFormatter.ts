/**
 * Deterministic client-side code formatters for Python and SQL (zero external/AI services).
 */

export function formatPythonCode(raw: string): string {
  const normalized = raw.replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n').map((line) => {
    // Convert leading indentation tabs to 4 spaces without mutating string contents
    const match = line.match(/^([ \t]*)(.*)$/);
    const indent = (match?.[1] ?? '').replace(/\t/g, '    ');
    const body = (match?.[2] ?? '').replace(/[ \t]+$/g, '');
    return `${indent}${body}`;
  });

  // Collapse 3+ consecutive empty lines into at most 2 (PEP 8 style)
  const compacted: string[] = [];
  let consecutiveEmpty = 0;
  for (const line of lines) {
    if (line.length === 0) {
      consecutiveEmpty += 1;
      if (consecutiveEmpty <= 2) compacted.push('');
    } else {
      consecutiveEmpty = 0;
      compacted.push(line);
    }
  }

  // Trim leading and trailing blank lines
  while (compacted.length > 0 && compacted[0] === '') compacted.shift();
  while (compacted.length > 0 && compacted[compacted.length - 1] === '') compacted.pop();

  return compacted.join('\n');
}

const SQL_KEYWORDS_RE =
  /\b(select|distinct|from|where|and|or|not|in|is|null|like|between|order\s+by|group\s+by|having|limit|offset|inner\s+join|left\s+join|right\s+join|full\s+join|cross\s+join|join|on|as|asc|desc|insert\s+into|values|update|set|delete\s+from|create\s+table|drop\s+table|alter\s+table|case|when|then|else|end|union\s+all|union|with|recursive|count|sum|avg|min|max|coalesce)\b/gi;

const SQL_CLAUSE_BREAK_RE =
  /\s+(FROM|WHERE|INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|CROSS JOIN|JOIN|GROUP BY|HAVING|ORDER BY|LIMIT|OFFSET|VALUES|SET)\b/g;

export function formatSqlCode(raw: string): string {
  const normalized = raw.replace(/\r\n?/g, '\n').trim();
  if (!normalized) return '';

  // Tokenize so string literals ('...', "...") and line comments (-- ...) are preserved verbatim
  const tokenRe = /('(?:''|[^'])*'|"(?:""|[^"])*"|--[^\n]*)/g;
  const parts = normalized.split(tokenRe);

  const shouldBreakClauses = !normalized.includes('\n') && normalized.length > 72;

  const transformed = parts
    .map((part, idx) => {
      // Odd indices are quoted strings or comments — preserve verbatim
      if (idx % 2 === 1) return part;
      const uppercased = part.replace(SQL_KEYWORDS_RE, (kw) =>
        kw.replace(/\s+/g, ' ').toUpperCase(),
      );
      if (shouldBreakClauses) {
        return uppercased.replace(SQL_CLAUSE_BREAK_RE, '\n$1');
      }
      return uppercased;
    })
    .join('');

  return transformed
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n');
}

export function formatCodeByLanguage(code: string, language: string): string {
  const cleanLang = language.trim().toLowerCase();
  if (cleanLang === 'sql') return formatSqlCode(code);
  return formatPythonCode(code);
}
