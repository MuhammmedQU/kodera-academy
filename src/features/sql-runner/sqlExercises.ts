import type { SqlDatasetId } from './sqlDatasets.js';

export type SqlExerciseDifficulty = 'beginner' | 'intermediate';
export type SqlExerciseTopic =
  | 'SELECT'
  | 'WHERE'
  | 'ORDER BY'
  | 'GROUP BY'
  | 'JOIN'
  | 'INSERT'
  | 'UPDATE'
  | 'DELETE'
  | 'SUBQUERY';

export type SqlPrimitiveCell = string | number | null;

export interface SqlRequiredClauseCheck {
  pattern: string;
  flags?: string;
  messageAz: string;
}

export interface SqlPracticeExercise {
  id: string;
  title: string;
  difficulty: SqlExerciseDifficulty;
  topic: SqlExerciseTopic;
  datasetId: SqlDatasetId;
  prompt: string;
  starterSql: string;
  hints: string[];
  /** For SELECT exercises, checks the final result set; for DML exercises, runs verificationQuery after student SQL. */
  expectedDml?: 'INSERT' | 'UPDATE' | 'DELETE';
  verificationQuery?: string;
  expectedColumnCount: number;
  expectedColumnLabels: string[];
  expectedRows: SqlPrimitiveCell[][];
  orderMatters: boolean;
  requiredClauses?: SqlRequiredClauseCheck[];
}

/**
 * Curated beginner & intermediate Azerbaijani SQL practice exercises.
 * Complete reference solutions are intentionally NOT embedded here; validation verifies
 * normalized result sets / post-DML table states and required SQL clauses deterministically.
 */
export const SQL_PRACTICE_EXERCISES: SqlPracticeExercise[] = [
  {
    id: 'select-basic',
    title: '1. Əsas SELECT sorğusu',
    difficulty: 'beginner',
    topic: 'SELECT',
    datasetId: 'academy_demo',
    prompt:
      'students_demo cədvəlindən bütün tələbələrin ad (full_name), şəhər (city) və orta bal (gpa) sütunlarını seçin.',
    starterSql: '-- students_demo cədvəlindən full_name, city və gpa sütunlarını seçin\nSELECT ',
    hints: [
      'Sütun adlarını vergül ilə ayırın: SELECT full_name, city, gpa',
      'Cədvəl adını FROM students_demo şəklində göstərin.',
    ],
    expectedColumnCount: 3,
    expectedColumnLabels: ['full_name', 'city', 'gpa'],
    orderMatters: false,
    requiredClauses: [
      { pattern: '\\bSELECT\\b', flags: 'i', messageAz: 'Sorğuda SELECT açar sözündən istifadə edin.' },
      { pattern: '\\bFROM\\s+students_demo\\b', flags: 'i', messageAz: 'Məlumatı students_demo cədvəlindən oxuyun.' },
    ],
    expectedRows: [
      ['Aysel Həsənova', 'Bakı', 94.5],
      ['Elvin Quliyev', 'Gəncə', 86],
      ['Nigar Məmmədova', 'Bakı', 91],
      ['Tural Əliyev', 'Sumqayıt', 74.5],
      ['Leyla Kərimova', 'Bakı', 88.5],
      ['Rəşad Nəsirov', 'Gəncə', 79],
      ['Səbinə Rzayeva', 'Şəki', 82],
      ['Orxan Hüseynov', 'Bakı', 69.5],
    ],
  },
  {
    id: 'where-filter',
    title: '2. WHERE ilə çoxşərtli filtrləmə',
    difficulty: 'beginner',
    topic: 'WHERE',
    datasetId: 'academy_demo',
    prompt:
      "students_demo cədvəlindən şəhəri 'Bakı' olan VƏ gpa dəyəri 85 və ya daha yüksək olan tələbələrin full_name və gpa sütunlarını tapın.",
    starterSql:
      "-- Bakı şəhərində yaşayan və gpa >= 85 olan tələbələri filtrləyin\nSELECT full_name, gpa\nFROM students_demo\n",
    hints: [
      "Mətn dəyərləri tək dırnaqda yazılır: city = 'Bakı'",
      'İki şərti birləşdirmək üçün AND operatorundan istifadə edin: WHERE city = \'Bakı\' AND gpa >= 85',
    ],
    expectedColumnCount: 2,
    expectedColumnLabels: ['full_name', 'gpa'],
    orderMatters: false,
    requiredClauses: [
      { pattern: '\\bWHERE\\b', flags: 'i', messageAz: 'Filtrləmə üçün WHERE bəndindən istifadə edin.' },
      { pattern: '\\bAND\\b', flags: 'i', messageAz: 'İki şərti birləşdirmək üçün AND operatorundan istifadə edin.' },
    ],
    expectedRows: [
      ['Aysel Həsənova', 94.5],
      ['Nigar Məmmədova', 91],
      ['Leyla Kərimova', 88.5],
    ],
  },
  {
    id: 'order-by-limit',
    title: '3. ORDER BY və LIMIT ilə sıralama',
    difficulty: 'beginner',
    topic: 'ORDER BY',
    datasetId: 'ecommerce_demo',
    prompt:
      'products cədvəlindən ən bahalı 4 məhsulun adını (name) və qiymətini (price) qiymətə görə azalan sırada (DESC) göstərin.',
    starterSql:
      '-- Ən bahalı 4 məhsulu qiymətə görə azalan sırada çıxarın\nSELECT name, price\nFROM products\n',
    hints: [
      'Azalan sıra üçün ORDER BY price DESC yazın.',
      'Yalnız ilk 4 sətri götürmək üçün sorğunun sonuna LIMIT 4 əlavə edin.',
    ],
    expectedColumnCount: 2,
    expectedColumnLabels: ['name', 'price'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bORDER\\s+BY\\b', flags: 'i', messageAz: 'Sıralama üçün ORDER BY bəndindən istifadə edin.' },
      { pattern: '\\bDESC\\b', flags: 'i', messageAz: 'Azalan sıra üçün DESC açar sözünü yazın.' },
      { pattern: '\\bLIMIT\\s+4\\b', flags: 'i', messageAz: 'Nəticəni 4 sətirlə məhdudlaşdırmaq üçün LIMIT 4 istifadə edin.' },
    ],
    expectedRows: [
      ['Ultrabook 14" Noutbuk', 1850],
      ['27" IPS Monitor', 520],
      ['Səsboğucu Qulaqlıq', 290],
      ['SSD NVMe 1TB', 180],
    ],
  },
  {
    id: 'insert-student',
    title: '4. INSERT ilə yeni qeyd əlavə etmə',
    difficulty: 'beginner',
    topic: 'INSERT',
    datasetId: 'academy_demo',
    prompt:
      "students_demo cədvəlinə yeni tələbə əlavə edin: full_name = 'Mədinə Sadıqova', city = 'Bakı', age = 21, gpa = 92.5, enrolled_year = 2025, is_scholarship = 1.",
    starterSql:
      "-- students_demo cədvəlinə yeni tələbə əlavə edin\nINSERT INTO students_demo (full_name, city, age, gpa, enrolled_year, is_scholarship)\nVALUES ();",
    hints: [
      "Mətn dəyərlərini tək dırnaqda yazın: 'Mədinə Sadıqova', 'Bakı'",
      'Rəqəmsal sütunları dırnaqsız yazın: 21, 92.5, 2025, 1',
    ],
    expectedDml: 'INSERT',
    verificationQuery:
      "SELECT full_name, city, age, gpa, enrolled_year, is_scholarship FROM students_demo WHERE full_name = 'Mədinə Sadıqova';",
    expectedColumnCount: 6,
    expectedColumnLabels: ['full_name', 'city', 'age', 'gpa', 'enrolled_year', 'is_scholarship'],
    orderMatters: false,
    requiredClauses: [
      { pattern: '\\bINSERT\\s+INTO\\s+students_demo\\b', flags: 'i', messageAz: 'INSERT INTO students_demo əmrindən istifadə edin.' },
    ],
    expectedRows: [['Mədinə Sadıqova', 'Bakı', 21, 92.5, 2025, 1]],
  },
  {
    id: 'update-price',
    title: '5. UPDATE ilə şərtli yeniləmə',
    difficulty: 'beginner',
    topic: 'UPDATE',
    datasetId: 'ecommerce_demo',
    prompt:
      "products cədvəlində yalnız 'Aksesuar' kateqoriyasındakı bütün məhsulların qiymətini (price) 10 AZN artırın. Digər kateqoriyaların qiyməti dəyişməməlidir.",
    starterSql: "-- Yalnız 'Aksesuar' kateqoriyasındakı məhsulların qiymətini +10 artırın\nUPDATE products\nSET ",
    hints: [
      'Qiyməti artırmaq üçün SET price = price + 10 yazın.',
      "WHERE category = 'Aksesuar' şərtini unutmayın — əks halda bütün məhsullar yenilənəcək!",
    ],
    expectedDml: 'UPDATE',
    verificationQuery: 'SELECT name, category, price FROM products ORDER BY id ASC;',
    expectedColumnCount: 3,
    expectedColumnLabels: ['name', 'category', 'price'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bUPDATE\\s+products\\b', flags: 'i', messageAz: 'UPDATE products əmrindən istifadə edin.' },
      { pattern: '\\bWHERE\\b', flags: 'i', messageAz: 'Yalnız Aksesuar məhsullarını dəyişmək üçün WHERE şərti yazın.' },
    ],
    expectedRows: [
      ['Mexaniki Klaviatura', 'Aksesuar', 155],
      ['27" IPS Monitor', 'Monitor', 520],
      ['USB-C Hub 8-in-1', 'Aksesuar', 85],
      ['Ultrabook 14" Noutbuk', 'Kompüter', 1850],
      ['Simsiz Siçan Pro', 'Aksesuar', 70],
      ['Səsboğucu Qulaqlıq', 'Audio', 290],
      ['SSD NVMe 1TB', 'Yaddaş', 180],
    ],
  },
  {
    id: 'delete-loan',
    title: '6. DELETE ilə qaytarılmış qeydlərin silinməsi',
    difficulty: 'beginner',
    topic: 'DELETE',
    datasetId: 'library_demo',
    prompt:
      'loans cədvəlindən artıq geri qaytarılmış (returned_date sütunu NULL olmayan) bütün icarə qeydlərini silin.',
    starterSql: '-- returned_date NULL olmayan sətirləri loans cədvəlindən silin\nDELETE FROM loans\n',
    hints: [
      'SQL-də NULL olmayan dəyərlər != NULL deyil, IS NOT NULL ilə yoxlanır.',
      'WHERE returned_date IS NOT NULL şərtini əlavə edin.',
    ],
    expectedDml: 'DELETE',
    verificationQuery: 'SELECT id, book_id, member_id, returned_date FROM loans ORDER BY id ASC;',
    expectedColumnCount: 4,
    expectedColumnLabels: ['id', 'book_id', 'member_id', 'returned_date'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bDELETE\\s+FROM\\s+loans\\b', flags: 'i', messageAz: 'DELETE FROM loans əmrindən istifadə edin.' },
      { pattern: '\\bIS\\s+NOT\\s+NULL\\b', flags: 'i', messageAz: 'NULL olmayan sətirləri tapmaq üçün IS NOT NULL yazın.' },
    ],
    expectedRows: [
      [2, 2, 2, null],
      [4, 4, 4, null],
      [5, 5, 1, null],
    ],
  },
  {
    id: 'group-by-count',
    title: '7. GROUP BY, COUNT və AVG aqreqasiyası',
    difficulty: 'intermediate',
    topic: 'GROUP BY',
    datasetId: 'academy_demo',
    prompt:
      'students_demo cədvəlində hər şəhər (city) üzrə tələbə sayını və orta balı (ROUND(AVG(gpa), 2)) hesablayın. Nəticəni orta bala görə azalan sırada (DESC) göstərin.',
    starterSql:
      '-- Hər şəhər üzrə tələbə sayı və yuvarlaqlaşdırılmış orta GPA\nSELECT city, COUNT(*) AS student_count, ROUND(AVG(gpa), 2) AS avg_gpa\nFROM students_demo\n',
    hints: [
      'Şəhər üzrə qruplaşdırmaq üçün GROUP BY city yazın.',
      'Sıralama üçün ORDER BY avg_gpa DESC əlavə edin.',
    ],
    expectedColumnCount: 3,
    expectedColumnLabels: ['city', 'student_count', 'avg_gpa'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bGROUP\\s+BY\\b', flags: 'i', messageAz: 'Qruplaşdırma üçün GROUP BY istifadə edin.' },
      { pattern: '\\bAVG\\s*\\(', flags: 'i', messageAz: 'Orta bal üçün AVG() funksiyasından istifadə edin.' },
    ],
    expectedRows: [
      ['Bakı', 4, 85.88],
      ['Gəncə', 2, 82.5],
      ['Şəki', 1, 82],
      ['Sumqayıt', 1, 74.5],
    ],
  },
  {
    id: 'group-by-having',
    title: '8. JOIN + GROUP BY + HAVING analitikası',
    difficulty: 'intermediate',
    topic: 'GROUP BY',
    datasetId: 'company_demo',
    prompt:
      'departments və employees cədvəllərini birləşdirərək orta əməkhaqqısı 2000 AZN-dən böyük olan şöbələrin adını və yuvarlaqlaşdırılmış orta maaşını (ROUND(AVG(e.salary), 2)) azalan sırada göstərin.',
    starterSql:
      '-- Orta maaşı 2000 AZN-dən yüksək olan şöbələri tapın\nSELECT d.name AS department, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM departments d\n',
    hints: [
      'departments və employees cədvəllərini INNER JOIN employees e ON e.department_id = d.id ilə birləşdirin.',
      'GROUP BY d.id, d.name yazdıqdan sonra qrupları HAVING AVG(e.salary) > 2000 ilə filtrləyin.',
    ],
    expectedColumnCount: 2,
    expectedColumnLabels: ['department', 'avg_salary'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bJOIN\\b', flags: 'i', messageAz: 'departments və employees cədvəllərini JOIN ilə birləşdirin.' },
      { pattern: '\\bGROUP\\s+BY\\b', flags: 'i', messageAz: 'Şöbələr üzrə GROUP BY tətbiq edin.' },
      { pattern: '\\bHAVING\\b', flags: 'i', messageAz: 'Aqreqat şərti üçün HAVING bəndindən istifadə edin.' },
    ],
    expectedRows: [
      ['Mühəndislik', 2733.33],
      ['Data Analitika', 2450],
    ],
  },
  {
    id: 'inner-join-orders',
    title: '9. INNER JOIN ilə tamamlanmış sifarişlər',
    difficulty: 'intermediate',
    topic: 'JOIN',
    datasetId: 'ecommerce_demo',
    prompt:
      "orders və customers cədvəllərini birləşdirərək statusu 'completed' olan sifarişlər üçün müştəri adını (c.name), sifariş ID-sini (o.id) və məbləğini (o.total_amount) məbləğə görə azalan sırada göstərin.",
    starterSql:
      "-- Tamamlanmış sifarişləri müştəri adları ilə birləşdirin\nSELECT c.name, o.id, o.total_amount\nFROM orders o\n",
    hints: [
      'INNER JOIN customers c ON c.id = o.customer_id yazın.',
      "WHERE o.status = 'completed' və ORDER BY o.total_amount DESC əlavə edin.",
    ],
    expectedColumnCount: 3,
    expectedColumnLabels: ['name', 'id', 'total_amount'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bJOIN\\b', flags: 'i', messageAz: 'Cədvəlləri birləşdirmək üçün INNER JOIN istifadə edin.' },
      { pattern: '\\bWHERE\\b', flags: 'i', messageAz: "Yalnız 'completed' sifarişləri seçmək üçün WHERE yazın." },
    ],
    expectedRows: [
      ['Kamran Babayev', 103, 1850],
      ['Kamran Babayev', 101, 665],
      ['Nərgiz İbrahimova', 105, 520],
      ['Günel Əsgərova', 102, 350],
    ],
  },
  {
    id: 'left-join-unmatched',
    title: '10. LEFT JOIN ilə sifarişi olmayan müştərilər',
    difficulty: 'intermediate',
    topic: 'JOIN',
    datasetId: 'ecommerce_demo',
    prompt:
      'LEFT JOIN istifadə edərək heç bir sifariş verməmiş müştərilərin adını (name) və şəhərini (city) ada görə əlifba sırası (ASC) ilə tapın.',
    starterSql:
      '-- Heç bir sifarişi olmayan müştəriləri LEFT JOIN ilə tapın\nSELECT c.name, c.city\nFROM customers c\n',
    hints: [
      'LEFT JOIN orders o ON o.customer_id = c.id yazın.',
      'Sifarişi olmayan sətirlərdə o.id NULL olur: WHERE o.id IS NULL',
    ],
    expectedColumnCount: 2,
    expectedColumnLabels: ['name', 'city'],
    orderMatters: true,
    requiredClauses: [
      {
        pattern: '\\bLEFT\\s+(?:OUTER\\s+)?JOIN\\b',
        flags: 'i',
        messageAz: 'Uyğunluğu olmayan qeydləri tapmaq üçün LEFT JOIN istifadə edin.',
      },
      { pattern: '\\bIS\\s+NULL\\b', flags: 'i', messageAz: 'Sifarişi olmayanları ayırmaq üçün IS NULL yazın.' },
    ],
    expectedRows: [
      ['Emin Tağıyev', 'Lənkəran'],
      ['Zəhra Məlikova', 'Bakı'],
    ],
  },
  {
    id: 'multi-table-join',
    title: '11. Üç cədvəlli JOIN (Tələbə + Kurs + Nəticə)',
    difficulty: 'intermediate',
    topic: 'JOIN',
    datasetId: 'academy_demo',
    prompt:
      "enrollments_demo, students_demo və courses_demo cədvəllərini birləşdirərək status = 'completed' və score >= 90 olan qeydlər üçün tələbə adını (s.full_name), kurs kodunu (c.code) və balı (e.score) bal azalan (DESC) sırada göstərin.",
    starterSql:
      "-- 3 cədvəli JOIN edərək 90+ ballı tamamlanmış kurs qeydlərini çıxarın\nSELECT s.full_name, c.code, e.score\nFROM enrollments_demo e\n",
    hints: [
      'İki ardıcıl INNER JOIN yazın: students_demo s ON s.id = e.student_id və courses_demo c ON c.id = e.course_id',
      "WHERE e.status = 'completed' AND e.score >= 90 ORDER BY e.score DESC",
    ],
    expectedColumnCount: 3,
    expectedColumnLabels: ['full_name', 'code', 'score'],
    orderMatters: true,
    requiredClauses: [
      { pattern: '\\bJOIN\\b[\\s\\S]+\\bJOIN\\b', flags: 'i', messageAz: 'Hər iki əlaqəli cədvəli JOIN ilə birləşdirin.' },
    ],
    expectedRows: [
      ['Aysel Həsənova', 'PY101', 96],
      ['Aysel Həsənova', 'SQL201', 93],
      ['Nigar Məmmədova', 'SQL201', 92],
      ['Nigar Məmmədova', 'WEB150', 90],
    ],
  },
  {
    id: 'subquery-above-avg',
    title: '12. Alt-sorğu (Subquery) ilə orta maaşdan yuxarı işçilər',
    difficulty: 'intermediate',
    topic: 'SUBQUERY',
    datasetId: 'company_demo',
    prompt:
      'Alt-sorğu (subquery) istifadə edərək şirkətin ümumi orta əməkhaqqısından yüksək maaş alan işçilərin full_name, role və salary sütunlarını salary DESC sırası ilə tapın.',
    starterSql:
      '-- Şirkətin orta maaşından yuxarı əməkhaqqı alan işçiləri subquery ilə tapın\nSELECT full_name, role, salary\nFROM employees\nWHERE salary > (\n    \n)\nORDER BY salary DESC;',
    hints: [
      'Mötərizənin içində orta maaşı hesablayın: SELECT AVG(salary) FROM employees',
      'Xarici sorğuda WHERE salary > (SELECT AVG(salary) FROM employees) yazın.',
    ],
    expectedColumnCount: 3,
    expectedColumnLabels: ['full_name', 'role', 'salary'],
    orderMatters: true,
    requiredClauses: [
      {
        pattern: '\\(\\s*SELECT\\b',
        flags: 'i',
        messageAz: 'Bu məşqdə alt-sorğudan — (SELECT ...) — istifadə edin.',
      },
      { pattern: '\\bAVG\\s*\\(', flags: 'i', messageAz: 'Orta maaşı dinamik hesablamaq üçün AVG(salary) yazın.' },
    ],
    expectedRows: [
      ['Rüstəm Məmmədli', 'Tech Lead', 3400],
      ['Sevinc Əliyeva', 'Senior Data Analyst', 2800],
      ['Aynur Qasımova', 'Backend Developer', 2600],
      ['Cavid Həsənli', 'Frontend Developer', 2200],
    ],
  },
];

export function getSqlExerciseById(exerciseId: string): SqlPracticeExercise | undefined {
  return SQL_PRACTICE_EXERCISES.find((ex) => ex.id === exerciseId);
}
