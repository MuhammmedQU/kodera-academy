export type SqlDatasetId = 'academy_demo' | 'ecommerce_demo' | 'company_demo' | 'library_demo';

export interface SqlQuickSample {
  id: string;
  label: string;
  sql: string;
}

export interface SqlDatasetDefinition {
  id: SqlDatasetId;
  title: string;
  shortDescription: string;
  tablesSummary: string[];
  schemaSql: string;
  defaultQuery: string;
  quickSamples: SqlQuickSample[];
}

/**
 * 100% fictional educational SQLite datasets for browser-only practice.
 * Completely isolated from Kodera Academy's production Supabase PostgreSQL database.
 */
export const SQL_DATASETS: SqlDatasetDefinition[] = [
  {
    id: 'academy_demo',
    title: 'Akademiya Tələbələri',
    shortDescription:
      'Tələbələr, kurslar və imtahan nəticələri ilə SELECT, WHERE, GROUP BY, JOIN və DML məşqləri.',
    tablesSummary: ['students_demo', 'courses_demo', 'enrollments_demo'],
    defaultQuery: `SELECT full_name, city, gpa
FROM students_demo
WHERE gpa >= 85
ORDER BY gpa DESC;`,
    quickSamples: [
      {
        id: 'acad-select',
        label: 'Yüksək ballı tələbələr',
        sql: `SELECT full_name, city, gpa\nFROM students_demo\nWHERE gpa >= 85\nORDER BY gpa DESC;`,
      },
      {
        id: 'acad-group',
        label: 'Şəhərlər üzrə orta bal',
        sql: `SELECT city, COUNT(*) AS student_count, ROUND(AVG(gpa), 2) AS avg_gpa\nFROM students_demo\nGROUP BY city\nORDER BY avg_gpa DESC;`,
      },
      {
        id: 'acad-join',
        label: 'Tələbə və kurs nəticələri (JOIN)',
        sql: `SELECT s.full_name, c.title AS course_title, e.score, e.status\nFROM enrollments_demo e\nINNER JOIN students_demo s ON s.id = e.student_id\nINNER JOIN courses_demo c ON c.id = e.course_id\nORDER BY e.score DESC;`,
      },
    ],
    schemaSql: `
PRAGMA foreign_keys = ON;

CREATE TABLE students_demo (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  city TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 15 AND age <= 90),
  gpa REAL NOT NULL CHECK (gpa >= 0 AND gpa <= 100),
  enrolled_year INTEGER NOT NULL,
  is_scholarship INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE courses_demo (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  credits INTEGER NOT NULL,
  instructor TEXT NOT NULL
);

CREATE TABLE enrollments_demo (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
  status TEXT NOT NULL,
  FOREIGN KEY (student_id) REFERENCES students_demo(id) ON DELETE CASCADE,
  FOREIGN KEY (course_id) REFERENCES courses_demo(id) ON DELETE CASCADE
);

INSERT INTO students_demo (id, full_name, city, age, gpa, enrolled_year, is_scholarship) VALUES
  (1, 'Aysel Həsənova', 'Bakı', 20, 94.5, 2025, 1),
  (2, 'Elvin Quliyev', 'Gəncə', 22, 86.0, 2024, 1),
  (3, 'Nigar Məmmədova', 'Bakı', 19, 91.0, 2025, 1),
  (4, 'Tural Əliyev', 'Sumqayıt', 23, 74.5, 2024, 0),
  (5, 'Leyla Kərimova', 'Bakı', 21, 88.5, 2025, 1),
  (6, 'Rəşad Nəsirov', 'Gəncə', 24, 79.0, 2024, 0),
  (7, 'Səbinə Rzayeva', 'Şəki', 20, 82.0, 2025, 0),
  (8, 'Orxan Hüseynov', 'Bakı', 25, 69.5, 2023, 0);

INSERT INTO courses_demo (id, code, title, category, credits, instructor) VALUES
  (1, 'PY101', 'Python Əsasları', 'Backend', 6, 'Kənan Rəhimov'),
  (2, 'SQL201', 'SQL və Verilənlər Bazası', 'Data', 5, 'Fəridə Abbasova'),
  (3, 'WEB150', 'Frontend TypeScript', 'Frontend', 5, 'Murad İsmayılov'),
  (4, 'ALG301', 'Alqoritmlər və Məlumat Strukturları', 'CS', 6, 'Kənan Rəhimov');

INSERT INTO enrollments_demo (id, student_id, course_id, score, status) VALUES
  (1, 1, 1, 96, 'completed'),
  (2, 1, 2, 93, 'completed'),
  (3, 2, 1, 88, 'completed'),
  (4, 2, 2, 84, 'in_progress'),
  (5, 3, 2, 92, 'completed'),
  (6, 3, 3, 90, 'completed'),
  (7, 4, 1, 72, 'in_progress'),
  (8, 5, 1, 89, 'completed'),
  (9, 5, 4, 87, 'completed'),
  (10, 6, 2, 79, 'completed'),
  (11, 7, 3, 83, 'in_progress'),
  (12, 8, 1, 68, 'in_progress');
`,
  },
  {
    id: 'ecommerce_demo',
    title: 'E-Ticarət Sifarişləri',
    shortDescription:
      'Müştərilər, məhsullar və sifarişlər üzərində qiymət sıralaması, JOIN, LEFT JOIN və UPDATE.',
    tablesSummary: ['customers', 'products', 'orders', 'order_items'],
    defaultQuery: `SELECT name, category, price, stock
FROM products
ORDER BY price DESC
LIMIT 5;`,
    quickSamples: [
      {
        id: 'ecom-top-products',
        label: 'Ən bahalı 5 məhsul',
        sql: `SELECT name, category, price, stock\nFROM products\nORDER BY price DESC\nLIMIT 5;`,
      },
      {
        id: 'ecom-orders-join',
        label: 'Müştəri sifarişləri (INNER JOIN)',
        sql: `SELECT c.name AS customer_name, o.id AS order_id, o.status, o.total_amount\nFROM orders o\nINNER JOIN customers c ON c.id = o.customer_id\nWHERE o.status = 'completed'\nORDER BY o.total_amount DESC;`,
      },
      {
        id: 'ecom-no-orders',
        label: 'Sifarişi olmayan müştərilər (LEFT JOIN)',
        sql: `SELECT c.name, c.city\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.id IS NULL\nORDER BY c.name;`,
      },
    ],
    schemaSql: `
PRAGMA foreign_keys = ON;

CREATE TABLE customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  tier TEXT NOT NULL,
  joined_date TEXT NOT NULL
);

CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL CHECK (price > 0),
  stock INTEGER NOT NULL CHECK (stock >= 0)
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL,
  order_date TEXT NOT NULL,
  status TEXT NOT NULL,
  total_amount REAL NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price REAL NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

INSERT INTO customers (id, name, city, tier, joined_date) VALUES
  (1, 'Kamran Babayev', 'Bakı', 'gold', '2025-01-12'),
  (2, 'Günel Əsgərova', 'Bakı', 'silver', '2025-02-18'),
  (3, 'Vüqar Səfərov', 'Gəncə', 'bronze', '2025-03-05'),
  (4, 'Nərgiz İbrahimova', 'Sumqayıt', 'gold', '2025-04-10'),
  (5, 'Emin Tağıyev', 'Lənkəran', 'bronze', '2025-05-22'),
  (6, 'Zəhra Məlikova', 'Bakı', 'silver', '2025-06-14');

INSERT INTO products (id, name, category, price, stock) VALUES
  (1, 'Mexaniki Klaviatura', 'Aksesuar', 145.0, 18),
  (2, '27" IPS Monitor', 'Monitor', 520.0, 9),
  (3, 'USB-C Hub 8-in-1', 'Aksesuar', 75.0, 34),
  (4, 'Ultrabook 14" Noutbuk', 'Kompüter', 1850.0, 5),
  (5, 'Simsiz Siçan Pro', 'Aksesuar', 60.0, 40),
  (6, 'Səsboğucu Qulaqlıq', 'Audio', 290.0, 14),
  (7, 'SSD NVMe 1TB', 'Yaddaş', 180.0, 22);

INSERT INTO orders (id, customer_id, order_date, status, total_amount) VALUES
  (101, 1, '2025-08-01', 'completed', 665.0),
  (102, 2, '2025-08-03', 'completed', 350.0),
  (103, 1, '2025-08-09', 'completed', 1850.0),
  (104, 3, '2025-08-12', 'pending', 135.0),
  (105, 4, '2025-08-15', 'completed', 520.0),
  (106, 2, '2025-08-20', 'cancelled', 180.0);

INSERT INTO order_items (id, order_id, product_id, quantity, unit_price) VALUES
  (1, 101, 2, 1, 520.0),
  (2, 101, 1, 1, 145.0),
  (3, 102, 6, 1, 290.0),
  (4, 102, 5, 1, 60.0),
  (5, 103, 4, 1, 1850.0),
  (6, 104, 3, 1, 75.0),
  (7, 104, 5, 1, 60.0),
  (8, 105, 2, 1, 520.0),
  (9, 106, 7, 1, 180.0);
`,
  },
  {
    id: 'company_demo',
    title: 'Şirkət İşçiləri',
    shortDescription:
      'Şöbələr və işçilər üzrə GROUP BY, HAVING, alt-sorğular (Subquery) və əməkhaqqı analitikası.',
    tablesSummary: ['departments', 'employees'],
    defaultQuery: `SELECT d.name AS department, COUNT(e.id) AS staff_count, ROUND(AVG(e.salary), 2) AS avg_salary
FROM departments d
INNER JOIN employees e ON e.department_id = d.id
GROUP BY d.id, d.name
ORDER BY avg_salary DESC;`,
    quickSamples: [
      {
        id: 'comp-dept-avg',
        label: 'Şöbələr üzrə orta maaş',
        sql: `SELECT d.name AS department, ROUND(AVG(e.salary), 2) AS avg_salary\nFROM departments d\nINNER JOIN employees e ON e.department_id = d.id\nGROUP BY d.id, d.name\nORDER BY avg_salary DESC;`,
      },
      {
        id: 'comp-above-avg',
        label: 'Orta maaşdan yuxarı işçilər',
        sql: `SELECT full_name, role, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees)\nORDER BY salary DESC;`,
      },
    ],
    schemaSql: `
PRAGMA foreign_keys = ON;

CREATE TABLE departments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  location TEXT NOT NULL,
  budget INTEGER NOT NULL
);

CREATE TABLE employees (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL,
  department_id INTEGER NOT NULL,
  salary INTEGER NOT NULL CHECK (salary > 0),
  hire_date TEXT NOT NULL,
  manager_id INTEGER NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (manager_id) REFERENCES employees(id)
);

INSERT INTO departments (id, name, location, budget) VALUES
  (1, 'Mühəndislik', 'Bakı', 240000),
  (2, 'Data Analitika', 'Bakı', 160000),
  (3, 'Məhsul Dizaynı', 'Gəncə', 110000),
  (4, 'Müştəri Dəstəyi', 'Sumqayıt', 85000);

INSERT INTO employees (id, full_name, role, department_id, salary, hire_date, manager_id) VALUES
  (1, 'Rüstəm Məmmədli', 'Tech Lead', 1, 3400, '2022-03-10', NULL),
  (2, 'Aynur Qasımova', 'Backend Developer', 1, 2600, '2023-06-15', 1),
  (3, 'Cavid Həsənli', 'Frontend Developer', 1, 2200, '2024-01-20', 1),
  (4, 'Sevinc Əliyeva', 'Senior Data Analyst', 2, 2800, '2022-09-01', NULL),
  (5, 'Fərid Nəcəfov', 'BI Specialist', 2, 2100, '2024-02-11', 4),
  (6, 'Ləman Orucova', 'Product Designer', 3, 1950, '2023-11-04', NULL),
  (7, 'İlkin Cəfərov', 'UI Designer', 3, 1650, '2024-07-08', 6),
  (8, 'Nərmin Vəliyeva', 'Support Lead', 4, 1500, '2023-04-12', NULL),
  (9, 'Şahin Qəhrəmanov', 'Support Specialist', 4, 1200, '2025-01-09', 8);
`,
  },
  {
    id: 'library_demo',
    title: 'Kitabxana Sistemi',
    shortDescription:
      'Kitablar, oxucular və icarə tarixçəsi ilə NULL yoxlanışı, tarix filtrləri və DELETE/INSERT məşqləri.',
    tablesSummary: ['books', 'members', 'loans'],
    defaultQuery: `SELECT b.title, m.full_name AS reader, l.loan_date, l.returned_date
FROM loans l
INNER JOIN books b ON b.id = l.book_id
INNER JOIN members m ON m.id = l.member_id
ORDER BY l.loan_date DESC;`,
    quickSamples: [
      {
        id: 'lib-active-loans',
        label: 'Qaytarılmamış kitablar',
        sql: `SELECT b.title, m.full_name AS reader, l.loan_date\nFROM loans l\nINNER JOIN books b ON b.id = l.book_id\nINNER JOIN members m ON m.id = l.member_id\nWHERE l.returned_date IS NULL;`,
      },
      {
        id: 'lib-genres',
        label: 'Janrlar üzrə kitab sayı',
        sql: `SELECT genre, COUNT(*) AS book_count, SUM(available_copies) AS total_available\nFROM books\nGROUP BY genre\nORDER BY book_count DESC;`,
      },
    ],
    schemaSql: `
PRAGMA foreign_keys = ON;

CREATE TABLE books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  genre TEXT NOT NULL,
  published_year INTEGER NOT NULL,
  available_copies INTEGER NOT NULL CHECK (available_copies >= 0)
);

CREATE TABLE members (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  membership_type TEXT NOT NULL,
  joined_date TEXT NOT NULL
);

CREATE TABLE loans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  book_id INTEGER NOT NULL,
  member_id INTEGER NOT NULL,
  loan_date TEXT NOT NULL,
  returned_date TEXT NULL,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  FOREIGN KEY (member_id) REFERENCES members(id) ON DELETE CASCADE
);

INSERT INTO books (id, title, author, genre, published_year, available_copies) VALUES
  (1, 'Clean Code', 'Robert C. Martin', 'Proqramlaşdırma', 2008, 3),
  (2, 'Python Crash Course', 'Eric Matthes', 'Proqramlaşdırma', 2023, 5),
  (3, 'Designing Data-Intensive Applications', 'Martin Kleppmann', 'Verilənlər Bazası', 2017, 2),
  (4, 'SQL Performance Explained', 'Markus Winand', 'Verilənlər Bazası', 2012, 4),
  (5, 'Grokking Algorithms', 'Aditya Bhargava', 'Alqoritmlər', 2016, 3);

INSERT INTO members (id, full_name, membership_type, joined_date) VALUES
  (1, 'Samir Rəsulov', 'student', '2025-01-10'),
  (2, 'Aytən Xəlilova', 'standard', '2025-02-14'),
  (3, 'Kərim Sultanov', 'student', '2025-03-20'),
  (4, 'Fidan İsmayılova', 'premium', '2025-04-05');

INSERT INTO loans (id, book_id, member_id, loan_date, returned_date) VALUES
  (1, 1, 1, '2025-09-01', '2025-09-12'),
  (2, 2, 2, '2025-09-05', NULL),
  (3, 3, 3, '2025-09-08', '2025-09-19'),
  (4, 4, 4, '2025-09-10', NULL),
  (5, 5, 1, '2025-09-15', NULL);
`,
  },
];

export function getSqlDatasetById(datasetId: SqlDatasetId): SqlDatasetDefinition {
  return SQL_DATASETS.find((d) => d.id === datasetId) ?? SQL_DATASETS[0]!;
}

export interface SqlDialectDifference {
  topic: string;
  sqliteExample: string;
  postgresqlExample: string;
  note: string;
}

export const SQLITE_VS_POSTGRESQL_GUIDE: SqlDialectDifference[] = [
  {
    topic: 'Avtomatik artan açar (Auto-Increment)',
    sqliteExample: 'id INTEGER PRIMARY KEY AUTOINCREMENT',
    postgresqlExample: 'id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY',
    note: 'SQLite-da INTEGER PRIMARY KEY avtomatik rowid yaradır; PostgreSQL-də IDENTITY və ya SERIAL istifadə olunur.',
  },
  {
    topic: 'Böyük/kiçik hərfə həssas axtarış',
    sqliteExample: "WHERE city LIKE 'bak%' -- ASCII üçün case-insensitive",
    postgresqlExample: "WHERE city ILIKE 'bak%' -- LIKE həssasdır, ILIKE deyil",
    note: 'PostgreSQL-də LIKE böyük/kiçik hərfi fərqləndirir; hərf-həssassız axtarış üçün ILIKE yazılır.',
  },
  {
    topic: 'Boolean (Doğru / Yanlış) dəyərlər',
    sqliteExample: 'is_scholarship INTEGER DEFAULT 0 -- 0 və 1 saxlanır',
    postgresqlExample: 'is_scholarship BOOLEAN DEFAULT FALSE -- TRUE / FALSE',
    note: 'SQLite-da ayrıca BOOLEAN növü yoxdur (0/1 istifadə edilir); PostgreSQL-də ciddi boolean növü mövcuddur.',
  },
  {
    topic: 'Tarix və saat funksiyaları',
    sqliteExample: "strftime('%Y-%m', order_date), date('now')",
    postgresqlExample: "DATE_TRUNC('month', order_date), NOW() AT TIME ZONE 'UTC'",
    note: 'SQLite tarixləri əsasən ISO-8601 mətn kimi saxlayır; PostgreSQL-də native DATE və TIMESTAMPTZ növləri var.',
  },
  {
    topic: 'Məlumat növlərinin sərtliyi',
    sqliteExample: 'Dinamik type affinity (TEXT, INTEGER, REAL, BLOB)',
    postgresqlExample: 'Sərt tipləmə (VARCHAR(n), NUMERIC(10,2), UUID, JSONB, ENUM, ARRAY)',
    note: 'PostgreSQL istehsalat layihələrində sərt tip yoxlaması, JSONB indeksləri və massivi dəstəkləyir.',
  },
  {
    topic: 'Mətn birləşdirmə və NULL dəyişdirmə',
    sqliteExample: "first_name || ' ' || last_name  |  COALESCE(x, 0)",
    postgresqlExample: "CONCAT_WS(' ', first_name, last_name)  |  COALESCE(x, 0)",
    note: '|| operatoru və standart COALESCE() hər iki sistemdə eyni işləyir.',
  },
];
