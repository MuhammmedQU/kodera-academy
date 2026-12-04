export interface SqlErrorExplanation {
  errorType: string;
  title: string;
  hint: string;
}

/**
 * Deterministic Azerbaijani SQL error explainer for SQLite (sql.js) errors.
 * Uses zero external APIs or AI tokens.
 */
export function explainSqlError(errorMessage?: string | null): SqlErrorExplanation | null {
  const raw = (errorMessage ?? '').trim();
  if (!raw) return null;

  const noTableMatch = raw.match(/no such table:\s*([^\s;]+)/i);
  if (noTableMatch) {
    return {
      errorType: 'NoSuchTable',
      title: `"${noTableMatch[1]}" adlı cədvəl tapılmadı`,
      hint: 'Sol/yuxarıdakı "Verilənlər Bazası Sxemi" bölməsindən aktiv verilənlər bazasındakı cədvəl adlarını dəqiq yoxlayın (məs., students_demo, products, employees).',
    };
  }

  const noColMatch = raw.match(/no such column:\s*([^\s;]+)/i);
  if (noColMatch) {
    return {
      errorType: 'NoSuchColumn',
      title: `"${noColMatch[1]}" adlı sütun tapılmadı`,
      hint: 'Sütun adının yazılışını sxemdə yoxlayın. Əgər mətn dəyəri yazmaq istəyirdinizsə, tək dırnaq (\'Bakı\') istifadə edin — qoşa dırnaq sütun adı kimi oxuna bilər.',
    };
  }

  const ambiguousMatch = raw.match(/ambiguous column name:\s*([^\s;]+)/i);
  if (ambiguousMatch) {
    return {
      errorType: 'AmbiguousColumn',
      title: `"${ambiguousMatch[1]}" sütunu birdən çox cədvəldə mövcuddur`,
      hint: 'JOIN zamanı eyni adlı sütunu (məs., id və ya name) cədvəl aliası ilə birlikdə yazın: s.id, c.id kimi.',
    };
  }

  const syntaxNearMatch = raw.match(/near\s+"([^"]+)":\s*syntax error/i);
  if (syntaxNearMatch || /syntax error/i.test(raw)) {
    const token = syntaxNearMatch?.[1];
    return {
      errorType: 'SyntaxError',
      title: token ? `"${token}" hissəsində SQL sintaksis xətası` : 'SQL sintaksis xətası',
      hint: 'SELECT ... FROM ... WHERE ... GROUP BY ... ORDER BY ... ardıcıllığını, vergülləri, mötərizələri və dırnaq işarələrini yoxlayın.',
    };
  }

  if (/UNIQUE constraint failed/i.test(raw)) {
    return {
      errorType: 'UniqueConstraint',
      title: 'Təkrarlanan unikal dəyər xətası (UNIQUE)',
      hint: 'Unikal (UNIQUE və ya PRIMARY KEY) sütuna artıq mövcud olan dəyər əlavə etməyə çalışırsınız. Fərqli dəyər seçin və ya bazanı sıfırlayın.',
    };
  }

  if (/NOT NULL constraint failed/i.test(raw)) {
    return {
      errorType: 'NotNullConstraint',
      title: 'Boş buraxıla bilməyən sütun (NOT NULL)',
      hint: 'INSERT və ya UPDATE zamanı məcburi (NOT NULL) sütunlardan biri boş qalıb. Cədvəl sxemində bütün məcburi sütunlara dəyər verin.',
    };
  }

  if (/FOREIGN KEY constraint failed/i.test(raw)) {
    return {
      errorType: 'ForeignKeyConstraint',
      title: 'Xarici açar (FOREIGN KEY) uyğunsuzluğu',
      hint: 'Əlaqəli (parent) cədvəldə mövcud olmayan ID-yə istinad edirsiniz və ya başqa cədvəldə istifadə olunan sətri silməyə çalışırsınız.',
    };
  }

  if (/CHECK constraint failed/i.test(raw)) {
    return {
      errorType: 'CheckConstraint',
      title: 'CHECK qaydası pozuldu',
      hint: 'Daxil edilən dəyər sütunun icazə verilən aralığından kənardadır (məs., mənfi qiymət, 0–100 aralığından kənar GPA/bal).',
    };
  }

  if (/misuse of aggregate/i.test(raw)) {
    return {
      errorType: 'AggregateError',
      title: 'Aqreqat funksiyası (COUNT/AVG/SUM) yanlış yerdə işlədilib',
      hint: 'Aqreqat funksiyalarını WHERE daxilində istifadə etmək olmaz — qruplaşdırılmış nəticəni filtrləmək üçün HAVING yazın.',
    };
  }

  const noFuncMatch = raw.match(/no such function:\s*([^\s(;]+)/i);
  if (noFuncMatch) {
    return {
      errorType: 'NoSuchFunction',
      title: `"${noFuncMatch[1]}" funksiyası SQLite mühitində mövcud deyil`,
      hint: 'Bu funksiya PostgreSQL-ə məxsus ola bilər (məs., DATE_TRUNC və ya ILIKE). Aşağıdakı "SQLite vs PostgreSQL Fərqləri" bələdçisinə baxın.',
    };
  }

  if (/has \d+ columns? but \d+ values? were supplied/i.test(raw)) {
    return {
      errorType: 'ColumnCountMismatch',
      title: 'INSERT sütun və dəyər sayı uyğun gəlmir',
      hint: 'INSERT INTO cedvel (sutun1, sutun2, ...) VALUES (deyer1, deyer2, ...) yazılışında sütunların sayı ilə dəyərlərin sayı bərabər olmalıdır.',
    };
  }

  if (/vaxt.*limit|timeout|sonsuz/i.test(raw)) {
    return {
      errorType: 'Timeout',
      title: 'SQL sorğusu icra vaxtı limitini (3.0 san) aşdı',
      hint: 'Sorğuda sonsuz rekursiv CTE (WITH RECURSIVE) və ya filtrsiz böyük CROSS JOIN ola bilər. LIMIT əlavə edin və JOIN şərtlərini (ON ...) yoxlayın.',
    };
  }

  if (/sandbox|qadağan|icazə verilmir|maksimum|limit/i.test(raw)) {
    return {
      errorType: 'SandboxLimit',
      title: 'Sandbox təhlükəsizlik və ya ölçü limiti tətbiq olundu',
      hint: raw,
    };
  }

  return {
    errorType: 'SqlError',
    title: 'SQL icra xətası',
    hint: 'Sorğunuzdakı cədvəl adlarını, sütun adlarını və SQL sintaksisini yoxlayıb yenidən cəhd edin.',
  };
}
