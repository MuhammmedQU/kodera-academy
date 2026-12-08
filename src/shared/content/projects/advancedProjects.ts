import type { ProjectDefinition } from './types.js';

export const ADVANCED_PROJECTS: ProjectDefinition[] = [
  {
    id: 'proj-17-auth-rest-api',
    slug: 'auth-rest-api',
    order: 17,
    title: 'Autentifikasiyalı REST API',
    difficulty: 'advanced',
    language: 'python',
    topics: ['Autentifikasiya', 'PBKDF2', 'Token təhlükəsizliyi', 'Backend'],
    estimatedHours: 8,
    shortDescription:
      'Şifrələri duzlanmış (salted) PBKDF2-HMAC-SHA256 ilə heşləyən, zaman-müqayisə təhlükəsiz (constant-time) giriş yoxlaması və ləğv edilə bilən sessiya tokenləri təqdim edən AuthService qurun.',
    learningObjectives: [
      'Şifrələri heç vaxt açıq mətnlə saxlamamaq — duzlanmış hashlib.pbkdf2_hmac tətbiq etmək',
      'Timing hücumlarına qarşı hmac.compare_digest() istifadə etmək',
      'Sessiya tokeni yaratmaq, doğrulamaq və çıxış (logout) zamanı ləğv etmək',
    ],
    requiredConcepts: ['hashlib.pbkdf2_hmac', 'secrets', 'hmac.compare_digest', 'Token lifecycle'],
    functionalRequirements: [
      'register(email, password) email-i kiçik hərflə normallaşdırmalı, 8 simvoldan qısa şifrəni və ya təkrar email-i ValueError ilə rədd etməlidir.',
      'Saxlanılan şifrə heç vaxt açıq mətn şifrəni ehtiva etməməlidir (fərqli duzla PBKDF2 heş).',
      'login(email, password) doğru məlumatlarda unikal token qaytarmalı, yanlışda ValueError qaldırmalıdır.',
      'verify_token(token) aktiv token üçün istifadəçi email-ini qaytarmalı, yanlış və ya logout edilmiş token üçün None qaytarmalıdır.',
      'logout(token) tokeni ləğv etməlidir.',
    ],
    steps: [
      'hash_password və verify_password köməkçi funksiyalarını hashlib.pbkdf2_hmac("sha256", ...) + secrets.token_hex(16) + hmac.compare_digest ilə yazın.',
      'AuthService sinfində register, login, verify_token və logout metodlarını tamamlayın.',
      'Brauzer avtomatik testlərini keçdikdən sonra tam FastAPI/Flask JWT layihənizi müəllim yoxlamasına göndərin.',
    ],
    expectedBehavior:
      'Eyni şifrə ilə qeydiyyatdan keçən iki fərqli istifadəçinin saxlanılan heş dəyərləri fərqli duz (salt) səbəbindən bir-birindən fərqlənməlidir.',
    acceptanceCriteria: [
      'Açıq mətn şifrə yaddaşda saxlanılmır və eyni şifrə iki dəfə fərqli heş verir.',
      'Yanlış şifrə girişi rədd edir, doğru şifrə işlək token qaytarır.',
      'logout(token) sonrası verify_token(token) None qaytarır.',
    ],
    bonusChallenges: [
      'Token bitmə müddəti (TTL) və ardıcıl 5 uğursuz cəhddən sonra rate-limit kilidlənməsi əlavə edin.',
    ],
    hints: [
      'Heş formatı: f"{salt}:{digest_hex}" şəklində saxlayın; yoxlayarkən salt, expected = stored.split(":", 1).',
      'hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 100_000).hex()',
      'Müqayisədə == yerinə hmac.compare_digest(actual, expected) istifadə edin.',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    runtimeNote:
      'Şifrə heşləmə, duzlama və sessiya token təhlükəsizliyi burada avtomatik test olunur. Tam HTTP autentifikasiya layihəniz müəllim yoxlamasından sonra tamamlanır.',
    starterCode: `# Layihə 17: Autentifikasiyalı REST API — Təhlükəsiz AuthService
import hashlib
import hmac
import secrets


class AuthService:
    def __init__(self):
        self._users: dict[str, str] = {}   # email -> salted_hash
        self._tokens: dict[str, str] = {}  # token -> email

    def register(self, email: str, password: str) -> str:
        """İstifadəçini qeydiyyata alır (min 8 simvol şifrə, unikal email)."""
        # TODO: PBKDF2 + random salt istifadə edin
        raise NotImplementedError

    def login(self, email: str, password: str) -> str:
        """Giriş məlumatlarını yoxlayır və aktiv token qaytarır."""
        raise NotImplementedError

    def verify_token(self, token: str) -> str | None:
        """Aktiv token üçün email, əks halda None qaytarır."""
        raise NotImplementedError

    def logout(self, token: str) -> None:
        """Tokeni etibarsız edir."""
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'auth-hash-salt',
        label: 'Şifrələr açıq saxlanılmır və hər istifadəçi unikal salt alır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `auth = AuthService()
auth.register("Aysel@Kodera.az", "SuperSecret123!")
auth.register("elvin@kodera.az", "SuperSecret123!")
h1 = auth._users["aysel@kodera.az"]
h2 = auth._users["elvin@kodera.az"]
assert "SuperSecret123!" not in h1
assert h1 != h2, "Hər şifrə üçün fərqli təsadüfi salt istifadə olunmalıdır"`,
      },
      {
        id: 'auth-login-logout',
        label: 'Login, token doğrulama və logout ləğvi',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `auth = AuthService()
auth.register("user@example.com", "Kodera2026!")
bad = False
try:
    auth.login("user@example.com", "WrongPass123!")
except ValueError:
    bad = True
assert bad
tok = auth.login("USER@example.com", "Kodera2026!")
assert auth.verify_token(tok) == "user@example.com"
auth.logout(tok)
assert auth.verify_token(tok) is None`,
      },
    ],
  },
  {
    id: 'proj-18-ecommerce-backend',
    slug: 'ecommerce-backend',
    order: 18,
    title: 'E-Ticarət Backend Sistemi',
    difficulty: 'advanced',
    language: 'python_sql',
    topics: ['E-Ticarət', 'Tranzaksiya', 'SQL + Python', 'Arxitektura'],
    estimatedHours: 10,
    shortDescription:
      'Məhsul kataloqu, alış səbəti, endirim kuponu və stok yetərsizliyində tam geri qaytarma (rollback) edən atomar sifariş mühərriki + SQL sifariş hesabatı qurun.',
    learningObjectives: [
      'Çoxməhsullu checkout prosesində atomar stok azaltma (ya hamısı, ya heç biri) tətbiq etmək',
      'Endirim faizlərini və sifariş məbləğini təhlükəsiz hesablamaq',
      'SQL Playground-dakı ecommerce_demo bazası ilə sifariş/məhsul JOIN hesabatlarını paralel tətbiq etmək',
    ],
    requiredConcepts: ['Atomarlıq / Rollback', 'OOP Domain Model', 'SQL JOIN', 'Biznes validasiyası'],
    functionalRequirements: [
      'EcommerceEngine.add_product(product_id, name, price, stock) məhsulu qeydə almalıdır.',
      'checkout(customer_id, cart_items, discount_percent=0) cart_items = [{"product_id", "qty"}, ...] qəbul etməlidir.',
      'Əgər səbətdəki HƏR HANSI məhsulun stoku çatmırsa, ValueError qaldırmalı və ƏVVƏLKİ məhsulların stoku dəyişməməlidir (atomar rollback!).',
      'Uğurlu sifarişdə bütün məhsulların stoku azalmalı və {"order_id", "customer_id", "subtotal", "total", "status": "confirmed"} qaytarmalıdır.',
      'SQL Playground-da "E-Ticarət Sifarişləri" bazasında müştəri gəlir hesabatlarını da sınaqdan keçirin.',
    ],
    steps: [
      'Əvvəlcə bütün səbət elementlərinin mövcudluğunu və stok yetərliliyini (təkrar eyni product_id daxil olmaqla!) yoxlayın.',
      'Yalnız bütün yoxlamalar keçdikdən sonra stokları azaldın və sifarişi qeydə alın.',
      'Endirim faizini (0–50 arası) tətbiq edərək subtotal və total hesablayın.',
      'SQL Playground-da ecommerce_demo bazasını açıb orders/order_items/products JOIN sorğularını praktik edin.',
    ],
    expectedBehavior:
      'Səbətdə [Məhsul A (stok 5, tələb 2), Məhsul B (stok 1, tələb 3)] olduqda checkout ValueError verir və Məhsul A-nın stoku 5 olaraq qalır.',
    acceptanceCriteria: [
      'Qismən stok çatışmazlığında heç bir məhsulun stoku dəyişmir.',
      'Eyni məhsul səbətdə iki sətirdə verilərsə ümumi tələb toplanaraq yoxlanır.',
      'Subtotal və endirimli total 2 onluq dəqiqliklə hesablanır.',
    ],
    bonusChallenges: [
      'cancel_order(order_id) metodu ilə ləğv edilmiş sifarişin stokunu anbara geri qaytarın.',
    ],
    hints: [
      'Əvvəlcə lazım olan ümumi sayları needed: dict[str, int] lüğətində toplayın, sonra bütün məhsullar üçün stock >= needed[pid] yoxlayın!',
      'Yalnız yoxlama dövrü xətasız bitdikdən sonra ikinci dövrdə stokları azaldın.',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    recommendedSqlDataset: 'ecommerce_demo',
    runtimeNote:
      'Atomar checkout və stok qoruma məntiqi brauzer Python Worker-də avtomatik test olunur; SQL hissəsini "SQL Playground-da aç" düyməsi ilə sınaqdan keçirib tam arxitekturanı müəllim yoxlamasına göndərin.',
    starterCode: `# Layihə 18: E-Ticarət Backend Sistemi — Atomar Checkout Mühərriki

class EcommerceEngine:
    def __init__(self):
        self._products: dict[str, dict] = {}
        self._orders: list[dict] = []

    def add_product(self, product_id: str, name: str, price: float, stock: int) -> None:
        raise NotImplementedError

    def get_stock(self, product_id: str) -> int:
        raise NotImplementedError

    def checkout(self, customer_id: str, cart_items: list[dict], discount_percent: float = 0.0) -> dict:
        """
        cart_items: [{"product_id": "P1", "qty": 2}, ...]
        Qaytarır: {"order_id", "customer_id", "subtotal", "total", "status": "confirmed"}
        """
        # TODO: Atomar stok yoxlaması (əvvəl yoxla, sonra çıx!)
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'ecom-checkout-ok',
        label: 'Uğurlu sifariş, endirim hesablama və stok azaltma',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `eng = EcommerceEngine()
eng.add_product("P1", "Monitor", 500.0, 5)
eng.add_product("P2", "Siçan", 50.0, 10)
order = eng.checkout("C1", [{"product_id": "P1", "qty": 1}, {"product_id": "P2", "qty": 2}], discount_percent=10)
assert order["subtotal"] == 600.0
assert order["total"] == 540.0
assert order["status"] == "confirmed"
assert eng.get_stock("P1") == 4 and eng.get_stock("P2") == 8`,
      },
      {
        id: 'ecom-atomic-rollback',
        label: 'Stok çatışmazlığında atomar rollback (digər stoklar toxunulmaz qalır)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `eng = EcommerceEngine()
eng.add_product("P1", "Klaviatura", 100.0, 5)
eng.add_product("P2", "Noutbuk", 1800.0, 1)
failed = False
try:
    eng.checkout("C1", [{"product_id": "P1", "qty": 2}, {"product_id": "P2", "qty": 2}])
except ValueError:
    failed = True
assert failed
assert eng.get_stock("P1") == 5, "Uğursuz sifariş zamanı P1 stoku azalmamalıdır!"
assert eng.get_stock("P2") == 1`,
      },
    ],
  },
  {
    id: 'proj-19-database-lms',
    slug: 'database-driven-lms',
    order: 19,
    title: 'Verilənlər Bazası Əsaslı LMS',
    difficulty: 'advanced',
    language: 'sql',
    topics: ['SQL DDL', 'Relasiya Sxemi', 'Foreign Keys', 'Analitik Sorğular'],
    estimatedHours: 8,
    shortDescription:
      'Kurslar, modullar, tələbələr və qeydiyyatlar üçün tam normallaşdırılmış SQLite/PostgreSQL relasiya sxemi (PRIMARY KEY, FOREIGN KEY, CHECK), toxum məlumatları və irəliləyiş hesabatı dizayn edin.',
    learningObjectives: [
      'Çoxcədvəlli relasiya verilənlər bazası sxemi (3NF) layihələndirmək',
      'FOREIGN KEY, UNIQUE və CHECK məhdudiyyətləri ilə məlumat bütövlüyü təmin etmək',
      'JOIN və GROUP BY ilə LMS irəliləyiş analitikası çıxarmaq',
    ],
    requiredConcepts: ['CREATE TABLE', 'FOREIGN KEY', 'UNIQUE / CHECK', 'INSERT', 'JOIN + GROUP BY'],
    functionalRequirements: [
      'Ən azı 3 əlaqəli cədvəl yaradın: lms_students, lms_courses, lms_enrollments (FOREIGN KEY ilə bağlı).',
      'lms_students cədvəlində email unikal (UNIQUE) olmalı, lms_enrollments-də progress_percent 0–100 aralığında (CHECK) olmalıdır.',
      'Ən azı 3 tələbə, 2 kurs və 4 qeydiyyat sətri əlavə edin.',
      'Sonda tələbə adını, kurs adını və progress_percent dəyərini göstərən JOIN + SELECT hesabat sorğusu yazın.',
    ],
    steps: [
      'PRAGMA foreign_keys = ON aktivləşdirin və lms_students, lms_courses, lms_enrollments cədvəllərini yaradın.',
      'Hər cədvəl üçün PRIMARY KEY, NOT NULL, UNIQUE və FOREIGN KEY qaydalarını təyin edin.',
      'Hər cədvələ realistik nümunə məlumatlar (INSERT INTO) daxil edin.',
      'Tələbə və kurs irəliləyişini birləşdirən SELECT ... JOIN sorğusu yazıb avtomatik SQL yoxlamasından keçirin.',
    ],
    expectedBehavior:
      'Bütün SQL skripti təmiz izolyasiya olunmuş SQLite Web Worker-də xətasız icra olunur, 3 cədvəl yaranır və JOIN hesabatı ən azı 4 sətir qaytarır.',
    acceptanceCriteria: [
      'lms_students, lms_courses və lms_enrollments cədvəlləri xarici açarlarla yaradılır.',
      'Məlumatlar 3 cədvəldə mövcuddur (>=3 tələbə, >=2 kurs, >=4 qeydiyyat).',
      'Yekun JOIN hesabatı tələbə + kurs + irəliləyiş məlumatlarını birləşdirir.',
    ],
    bonusChallenges: [
      'lms_lessons və lms_lesson_progress cədvəlləri əlavə edərək irəliləyiş faizini dinamik hesablayın.',
      'PostgreSQL versiyasında RLS (Row Level Security) siyasətlərini şərhlərdə dizayn edin.',
    ],
    hints: [
      'lms_enrollments cədvəlində: FOREIGN KEY (student_id) REFERENCES lms_students(id)',
      'Sətirləri daxil edərkən əvvəl parent cədvəlləri (lms_students, lms_courses), sonra child cədvəli (lms_enrollments) doldurun.',
      'Eyni tələbənin eyni kursa iki dəfə yazılmaması üçün UNIQUE(student_id, course_id) əlavə edin.',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'sql',
    recommendedSqlDataset: 'academy_demo',
    runtimeNote:
      'SQL skriptiniz tam təmiz, izolyasiya olunmuş brauzer SQLite WASM verilənlər bazasında avtomatik yoxlanılır (istehsalat Supabase bazasına toxunulmur). Yekun sxem dizaynı müəllim yoxlamasından keçir.',
    starterCode: `-- Layihə 19: Verilənlər Bazası Əsaslı LMS (İzolyasiya olunmuş SQLite WASM)
PRAGMA foreign_keys = ON;

-- 1. lms_students cədvəlini yaradın (id, full_name, email UNIQUE)
-- 2. lms_courses cədvəlini yaradın (id, slug UNIQUE, title)
-- 3. lms_enrollments cədvəlini yaradın (id, student_id FK, course_id FK, progress_percent CHECK 0..100)
-- 4. Nümunə məlumatları əlavə edin (>=3 tələbə, >=2 kurs, >=4 qeydiyyat)
-- 5. Tələbə, kurs və irəliləyişi göstərən JOIN sorğusu yazın
`,
    sqlChecks: [
      {
        id: 'lms-tables',
        label: 'lms_students, lms_courses və lms_enrollments cədvəlləri yaradılıb',
        verificationQuery:
          "SELECT COUNT(*) FROM sqlite_master WHERE type = 'table' AND name IN ('lms_students', 'lms_courses', 'lms_enrollments');",
        expectedExactValue: 3,
        requiredPatterns: [
          { pattern: '\\bFOREIGN\\s+KEY\\b', messageAz: 'Cədvəllər arasında FOREIGN KEY əlaqəsi təyin edin.' },
          { pattern: '\\bUNIQUE\\b', messageAz: 'Unikal email və ya slug üçün UNIQUE məhdudiyyəti əlavə edin.' },
        ],
      },
      {
        id: 'lms-students-count',
        label: 'lms_students cədvəlində ən azı 3 tələbə qeydi var',
        verificationQuery: 'SELECT id, full_name, email FROM lms_students;',
        minRows: 3,
      },
      {
        id: 'lms-courses-count',
        label: 'lms_courses cədvəlində ən azı 2 kurs qeydi var',
        verificationQuery: 'SELECT id, title FROM lms_courses;',
        minRows: 2,
      },
      {
        id: 'lms-enrollments-join',
        label: 'lms_enrollments cədvəli JOIN ilə ən azı 4 qeydiyyat qaytarır',
        verificationQuery:
          'SELECT s.full_name, c.title, e.progress_percent FROM lms_enrollments e INNER JOIN lms_students s ON s.id = e.student_id INNER JOIN lms_courses c ON c.id = e.course_id;',
        minRows: 4,
      },
    ],
  },
  {
    id: 'proj-20-advanced-task-mgmt',
    slug: 'advanced-task-management',
    order: 20,
    title: 'İrəli Səviyyəli Tapşırıq İdarəetmə Tətbiqi',
    difficulty: 'advanced',
    language: 'python_sql',
    topics: ['İş axını (Workflow)', 'Asılılıqlar (DAG)', 'Prioritetlər', 'Arxitektura'],
    estimatedHours: 8,
    shortDescription:
      'Kanban status keçidləri (todo -> in_progress -> done), tapşırıq asılılıqları (dependencies), bloklama qaydaları və dövrü asılılıq (cycle) aşkarlaması olan TaskWorkflowEngine qurun.',
    learningObjectives: [
      'Vəziyyət maşını (State Machine) ilə icazəli status keçidlərini məhdudlaşdırmaq',
      'Asılı tapşırıqlar tamamlanmadan əsas tapşırığın "done" olmasına mane olmaq',
      'Qraf axtarışı (DFS/BFS) ilə dövrü asılılığı (A -> B -> A) aşkarlamaq',
    ],
    requiredConcepts: ['State Machine', 'Graph / Cycle Detection', 'OOP', 'Exceptions'],
    functionalRequirements: [
      'create_task(task_id, title, priority="medium", depends_on=None) mövcud olmayan asılılığı və ya dövrü asılılığı ValueError ilə rədd etməlidir.',
      'transition(task_id, new_status): icazəli keçidlər todo -> in_progress, in_progress -> done, in_progress -> todo.',
      'Bir tapşırığın bütün depends_on tapşırıqları "done" olmadan həmin tapşırıq "done" statusuna keçə bilməz (ValueError).',
      'get_ready_tasks() statusu "todo" olan və bütün asılılıqları "done" olmuş tapşırıqların ID siyahısını qaytarmalıdır.',
    ],
    steps: [
      'İcazəli status keçidləri xəritəsini (ALLOWED_TRANSITIONS) təyin edin.',
      'create_task metodunda asılılıq mövcudluğunu yoxlayın.',
      'transition metodunda status keçid qaydasını və "done" üçün asılılıqların tamamlanmasını yoxlayın.',
      'get_ready_tasks() metodunu tamamlayıb avtomatik testlərdən keçirin.',
    ],
    expectedBehavior:
      'T2 tapşırığı T1-dən asılıdırsa, T1 "done" olmadan T2 "done" ola bilməz və get_ready_tasks() siyahısında görünməz.',
    acceptanceCriteria: [
      'İcazəsiz status keçidi (məs., todo -> done birbaşa) ValueError verir.',
      'Tamamlanmamış asılılığı olan tapşırıq "done" edilə bilmir.',
      'get_ready_tasks yalnız dərhal başlana bilən tapşırıqları qaytarır.',
    ],
    bonusChallenges: [
      'Mövcud tapşırığa sonradan asılılıq əlavə edərkən DFS ilə A -> B -> C -> A dövrünü bloklayan add_dependency metodu yazın.',
    ],
    hints: [
      'ALLOWED_TRANSITIONS = {"todo": {"in_progress"}, "in_progress": {"done", "todo"}, "done": set()}',
      'Bütün asılılıqların bitdiyini yoxlamaq: all(self._tasks[dep]["status"] == "done" for dep in task["depends_on"])',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    recommendedSqlDataset: 'company_demo',
    runtimeNote:
      'Workflow və asılılıq mühərriki brauzer Python Worker-də test olunur; yekun çoxistifadəçili layihə müəllim yoxlamasına göndərilir.',
    starterCode: `# Layihə 20: İrəli Səviyyəli Tapşırıq İdarəetmə Tətbiqi

class TaskWorkflowEngine:
    def __init__(self):
        self._tasks: dict[str, dict] = {}

    def create_task(
        self,
        task_id: str,
        title: str,
        priority: str = "medium",
        depends_on: list[str] | None = None,
    ) -> dict:
        raise NotImplementedError

    def transition(self, task_id: str, new_status: str) -> str:
        """İcazəli keçidlər: todo -> in_progress -> done (və ya in_progress -> todo)."""
        raise NotImplementedError

    def get_ready_tasks(self) -> list[str]:
        """Statusu 'todo' olan və bütün asılılıqları 'done' olmuş tapşırıq ID-ləri."""
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'wf-deps-and-ready',
        label: 'Asılılıq bloklaması və ready tapşırıqların seçilməsi',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `wf = TaskWorkflowEngine()
wf.create_task("T1", "Sxem dizaynı", "high")
wf.create_task("T2", "API yazılması", "high", depends_on=["T1"])
assert wf.get_ready_tasks() == ["T1"]

# T1 bitmədən T2 done ola bilməz
wf.transition("T2", "in_progress")
blocked = False
try:
    wf.transition("T2", "done")
except ValueError:
    blocked = True
assert blocked

# T1 tamamlandıqdan sonra T2 done ola bilər
wf.transition("T1", "in_progress")
wf.transition("T1", "done")
assert wf.transition("T2", "done") == "done"`,
      },
      {
        id: 'wf-invalid-transition',
        label: 'todo -> done birbaşa keçidi qadağandır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `wf = TaskWorkflowEngine()
wf.create_task("T1", "Test")
bad = False
try:
    wf.transition("T1", "done")
except ValueError:
    bad = True
assert bad`,
      },
    ],
  },
  {
    id: 'proj-21-data-analysis-dashboard',
    slug: 'data-analysis-dashboard',
    order: 21,
    title: 'Data Analitika İdarəetmə Paneli',
    difficulty: 'advanced',
    language: 'python_sql',
    topics: ['Data Analitika', 'KPI', 'Aqreqasiya', 'Python + SQL'],
    estimatedHours: 7,
    shortDescription:
      'Satış qeydlərindən ümumi gəlir, orta sifariş dəyəri (AOV), kateqoriya payları, aylıq artım faizi (MoM growth) və ən yaxşı müştəriləri hesablayan analitik mühərrik qurun.',
    learningObjectives: [
      'Xam əməliyyat məlumatlarından biznes KPI göstəriciləri (Revenue, AOV, Top Category) hesablamaq',
      'Ləğv edilmiş (cancelled) sifarişləri gəlir hesablamasından düzgün ayırmaq',
      'Aylıq gəlir dinamikasını (MoM %) və kateqoriya paylarını çıxarmaq',
    ],
    requiredConcepts: ['Aqreqasiya', 'collections / dict', 'Statistika', 'SQL GROUP BY'],
    functionalRequirements: [
      'compute_kpi_report(orders) yalnız status == "completed" olan sifarişləri gəlirə daxil etməlidir.',
      'Qaytarılan lüğət: {"total_revenue", "completed_orders", "average_order_value", "revenue_by_category", "top_category", "monthly_revenue"}.',
      'calculate_mom_growth(monthly_revenue) ardıcıl aylar üzrə faiz dəyişimini (round(((curr - prev) / prev) * 100, 2)) qaytarmalıdır (prev == 0 olduqda None).',
      'Bütün riyazi göstəricilər 2 onluq dəqiqliklə yuvarlaqlaşdırılmalıdır.',
    ],
    steps: [
      'orders siyahısından yalnız status == "completed" olanları filtrləyin.',
      'Ümumi gəlir, orta sifariş dəyəri (AOV), kateqoriya üzrə gəlir və "YYYY-MM" aylıq gəlir lüğətlərini hesablayın.',
      'Ən yüksək gəlirli kateqoriyanı (top_category) müəyyən edin (sifariş yoxdursa None).',
      'calculate_mom_growth funksiyasında ayları xronoloji sıralayıb əvvəlki aya nisbətən faiz artımını hesablayın.',
    ],
    expectedBehavior:
      'Yanvar 1000 AZN, Fevral 1250 AZN olduqda calculate_mom_growth -> {"2026-02": 25.0}; cancelled sifarişlər ümumi gəlirə qatılmır.',
    acceptanceCriteria: [
      'Cancelled və pending sifarişlər gəlir və AOV hesablamasına qarışmır.',
      'Boş və ya yalnız ləğv edilmiş sifarişlərdə ZeroDivisionError baş vermir.',
      'MoM artım faizi xronoloji ardıcıllıqla dəqiq hesablanır.',
    ],
    bonusChallenges: [
      'SQL Playground-da ecommerce_demo bazasında eyni KPI hesabatını tək SQL sorğusu ilə yazın.',
    ],
    hints: [
      'Aylıq açar: order["date"][:7] (məs., "2026-01")',
      'AOV: round(total_revenue / completed_count, 2) if completed_count > 0 else 0.0',
      'Ayları sorted(monthly_revenue.keys()) ilə xronoloji ardıcıllığa salın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    recommendedSqlDataset: 'ecommerce_demo',
    starterCode: `# Layihə 21: Data Analitika İdarəetmə Paneli

def compute_kpi_report(orders: list[dict]) -> dict:
    """
    Hər order: {"id", "date": "YYYY-MM-DD", "category", "amount", "status"}
    Qaytarır:
      {
        "total_revenue": float,
        "completed_orders": int,
        "average_order_value": float,
        "revenue_by_category": dict[str, float],
        "top_category": str | None,
        "monthly_revenue": dict[str, float],
      }
    """
    # TODO
    raise NotImplementedError


def calculate_mom_growth(monthly_revenue: dict[str, float]) -> dict[str, float | None]:
    """Ardıcıl aylar üzrə faiz artımını hesablayır (məs., {'2026-02': 25.0})."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'kpi-core',
        label: 'KPI hesabatı (yalnız completed sifarişlər) və top_category',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `data = [
    {"id": 1, "date": "2026-01-10", "category": "Laptop", "amount": 1000.0, "status": "completed"},
    {"id": 2, "date": "2026-01-15", "category": "Audio", "amount": 200.0, "status": "completed"},
    {"id": 3, "date": "2026-02-05", "category": "Laptop", "amount": 1500.0, "status": "completed"},
    {"id": 4, "date": "2026-02-09", "category": "Audio", "amount": 900.0, "status": "cancelled"},
]
rep = compute_kpi_report(data)
assert rep["total_revenue"] == 2700.0
assert rep["completed_orders"] == 3
assert rep["average_order_value"] == 900.0
assert rep["top_category"] == "Laptop"
assert rep["monthly_revenue"] == {"2026-01": 1200.0, "2026-02": 1500.0}`,
      },
      {
        id: 'kpi-mom',
        label: 'Aylıq artım faizi (MoM growth) və boş siyahı qoruması',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `growth = calculate_mom_growth({"2026-01": 1200.0, "2026-02": 1500.0, "2026-03": 1200.0})
assert growth == {"2026-02": 25.0, "2026-03": -20.0}
empty = compute_kpi_report([{"id": 9, "date": "2026-01-01", "category": "X", "amount": 50, "status": "cancelled"}])
assert empty["total_revenue"] == 0.0 and empty["average_order_value"] == 0.0 and empty["top_category"] is None`,
      },
    ],
  },
  {
    id: 'proj-22-web-scraping',
    slug: 'web-scraping-public-data',
    order: 22,
    title: 'Açıq Məlumatlar üzrə Web Scraping Tətbiqi',
    difficulty: 'advanced',
    language: 'python',
    topics: ['HTML Parsing', 'Məlumat təmizləmə', 'Etik Scraping'],
    estimatedHours: 6,
    shortDescription:
      'Python standart kitabxanası (html.parser) ilə HTML məhsul/elan kartlarından strukturlaşdırılmış məlumat çıxaran, qiymətləri rəqəmə çevirən və dublikatları təmizləyən parser qurun.',
    learningObjectives: [
      'HTML strukturundan deterministik məlumat çıxarmaq (html.parser)',
      'Çirkli mətn və qiymət formatlarını ("  149.90 AZN ") təmiz float dəyərə çevirmək',
      'robots.txt və etik scraping prinsiplərini (rate limiting, User-Agent) mənimsəmək',
    ],
    requiredConcepts: ['html.parser.HTMLParser', 're (Regex)', 'Məlumat normallaşdırma', 'Etik Scraping'],
    functionalRequirements: [
      'parse_product_cards(html_text) <article class="product-card"> bloklarından başlıq (<h2 class="title">), qiymət (<span class="price">) və keçidi (<a href="...">) çıxarmalıdır.',
      'Qiymət mətnindən ("145.50 AZN", "1,200 AZN") ədədi hissə çıxarılıb float olmalıdır.',
      'Eyni başlıqlı (case-insensitive) təkrar kartlar çıxarılmalı (ilk rast gəlinən saxlanılmalıdır).',
      'Brauzer sandbox-da canlı internet sorğuları məhdud olduğundan oflayn HTML fixture test edilir; lokal canlı scraping skriptinizi müəllimə göndərin.',
    ],
    steps: [
      'HTMLParser alt-sinfi yaradaraq product-card, title, price və link elementlərini tutun.',
      'Qiymət mətnini təmizləyən köməkçi funksiya yazın (vergülləri silib ədədi hissəni float-a çevirin).',
      'Dublikat başlıqları set ilə filtrdən keçirib təmiz siyahı qaytarın.',
      'Lokal mühitdə açıq demo səhifə (məs., books.toscrape.com) üçün robots.txt yoxlamalı scraping skriptini hazırlayıb müəllimə göndərin.',
    ],
    expectedBehavior:
      'Hər kart {"title": str, "price": float, "url": str} formatında qaytarılır; boşluqlar təmizlənir və təkrar məhsullar silinir.',
    acceptanceCriteria: [
      'HTMLParser ilə başlıq, qiymət və URL düzgün çıxarılır.',
      'Qiymət formatları ("145.50 AZN", "1,250 AZN") dəqiq float dəyərinə çevrilir.',
      'Dublikat başlıqlı kartlar təkrarlanmır.',
    ],
    bonusChallenges: [
      'Çıxarılan məlumatı CSV faylına yazan və dəyişiklik müqayisəsi edən diff funksiyası əlavə edin.',
    ],
    hints: [
      'HTMLParser sinfində handle_starttag, handle_endtag və handle_data metodlarını override edin.',
      'Qiymət çıxarma: m = re.search(r"[\\d,.]+", raw_price); float(m.group(0).replace(",", ""))',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    runtimeNote:
      'Brauzer təhlükəsizliyinə görə canlı xarici sayt sorğuları burada bloklanır — oflayn HTML parser məntiqiniz avtomatik test olunur, canlı lokal scraping skriptiniz isə müəllim tərəfindən qiymətləndirilir.',
    starterCode: `# Layihə 22: Açıq Məlumatlar üzrə Web Scraping Tətbiqi
from html.parser import HTMLParser
import re


def parse_product_cards(html_text: str) -> list[dict]:
    """
    <article class="product-card"> bloklarından
    {"title": str, "price": float, "url": str} siyahısı çıxarır (dublikatsız).
    """
    # TODO: HTMLParser istifadə edərək məhsul kartlarını oxuyun
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'scrape-parse-clean',
        label: 'HTML kartlarından başlıq, qiymət, URL çıxarma və dublikat təmizləmə',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `sample_html = """
<section>
  <article class="product-card">
    <h2 class="title">  Mexaniki Klaviatura  </h2>
    <span class="price">145.50 AZN</span>
    <a href="https://demo.kodera.az/p/1">Bax</a>
  </article>
  <article class="product-card">
    <h2 class="title">Ultrabook 14</h2>
    <span class="price">1,850 AZN</span>
    <a href="https://demo.kodera.az/p/2">Bax</a>
  </article>
  <article class="product-card">
    <h2 class="title">mexaniki klaviatura</h2>
    <span class="price">145.50 AZN</span>
    <a href="https://demo.kodera.az/p/1-dup">Bax</a>
  </article>
</section>
"""
items = parse_product_cards(sample_html)
assert len(items) == 2
assert items[0]["title"] == "Mexaniki Klaviatura"
assert items[0]["price"] == 145.5
assert items[0]["url"] == "https://demo.kodera.az/p/1"
assert items[1]["title"] == "Ultrabook 14"
assert items[1]["price"] == 1850.0`,
      },
    ],
  },
  {
    id: 'proj-23-multi-user-rbac',
    slug: 'multi-user-rbac-app',
    order: 23,
    title: 'Rol Əsaslı Giriş Nəzarətli (RBAC) Çoxistifadəçili Tətbiq',
    difficulty: 'advanced',
    language: 'python',
    topics: ['RBAC', 'Təhlükəsizlik', 'Audit Jurnalı', 'İcazə Matrisi'],
    estimatedHours: 8,
    shortDescription:
      'Admin, Müəllim və Tələbə rolları üçün dəqiq icazə matrisi, resurs sahibliyi (ownership) yoxlaması və dəyişməz audit jurnalı tətbiq edən RBACGuard sistemi qurun.',
    learningObjectives: [
      'Default-deny (susmaya görə qadağa) prinsipini RBAC sistemində tətbiq etmək',
      'Rol icazələri ilə resurs sahibliyi (IDOR qoruması) qaydalarını birləşdirmək',
      'Hər icazəli və rədd edilmiş cəhdi audit jurnalına yazmaq',
    ],
    requiredConcepts: ['RBAC', 'IDOR qoruması', 'Default-deny', 'Audit Logging'],
    functionalRequirements: [
      'Rollar: "admin" (bütün əməliyyatlar), "teacher" (course:read, course:write, submission:review), "student" (course:read, submission:create, yalnız öz submission:read).',
      'authorize(user, action, resource_owner_id=None) -> bool: icazə verilirsə True, əks halda False qaytarmalı və hər yoxlamanı audit_logs siyahısına yazmalıdır.',
      'student rolu başqasının resursunu (resource_owner_id != user["id"]) submission:read edə bilməz (IDOR qoruması!).',
      'Naməlum rol və ya naməlum əməliyyat həmişə False (default-deny) qaytarmalıdır.',
    ],
    steps: [
      'ROLE_PERMISSIONS lüğətində hər rolun icazə verdiyi əməliyyatları set şəklində təyin edin.',
      'authorize metodunda əvvəl admin yoxlamasını, sonra rol+sahiblik qaydasını tətbiq edin.',
      'Hər qərarı {"user_id", "role", "action", "allowed"} formatında audit jurnalına əlavə edin.',
    ],
    expectedBehavior:
      'Tələbə öz təslimini oxuya bilir (True), başqa tələbənin təslimini oxuya bilmir (False); bütün cəhdlər audit jurnalında qeyd olunur.',
    acceptanceCriteria: [
      'Naməlum rollar və icazəsiz əməliyyatlar susmaya görə rədd edilir.',
      'Tələbələr arasında IDOR (cross-student access) bloklanır.',
      'Audit jurnalı həm icazəli, həm də rədd edilmiş cəhdləri saxlayır.',
    ],
    bonusChallenges: [
      'İstifadəçiyə çoxlu rol (roles: list[str]) və resurs-səviyyəli istisnalar əlavə edin.',
    ],
    hints: [
      'Susmaya görə rədd etmək üçün allowed = False ilə başlayın və yalnız açıq qayda uyğun gəldikdə True edin.',
      'student üçün submission:read: allowed = (resource_owner_id is not None and resource_owner_id == user.get("id"))',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    runtimeNote:
      'RBAC matrisi, IDOR qoruması və audit jurnalı burada avtomatik test olunur; yekun çoxistifadəçili tətbiq arxitekturası müəllim yoxlamasına göndərilir.',
    starterCode: `# Layihə 23: Rol Əsaslı Giriş Nəzarətli (RBAC) Çoxistifadəçili Tətbiq

class RBACGuard:
    def __init__(self):
        self.audit_logs: list[dict] = []

    def authorize(
        self,
        user: dict,
        action: str,
        resource_owner_id: str | None = None,
    ) -> bool:
        """
        user: {"id": "u1", "role": "student" | "teacher" | "admin"}
        Default-deny prinsipi ilə icazəni yoxlayır və audit_logs-a yazır.
        """
        # TODO
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'rbac-matrix-idor',
        label: 'Admin/Teacher/Student icazə matrisi və IDOR qoruması',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `guard = RBACGuard()
admin = {"id": "a1", "role": "admin"}
teacher = {"id": "t1", "role": "teacher"}
s1 = {"id": "s1", "role": "student"}
guest = {"id": "g1", "role": "unknown"}

assert guard.authorize(admin, "users:delete") is True
assert guard.authorize(teacher, "submission:review") is True
assert guard.authorize(teacher, "users:delete") is False
assert guard.authorize(s1, "submission:read", resource_owner_id="s1") is True
assert guard.authorize(s1, "submission:read", resource_owner_id="s2") is False
assert guard.authorize(s1, "course:write") is False
assert guard.authorize(guest, "course:read") is False
assert len(guard.audit_logs) == 7
assert any(log["allowed"] is False and log["user_id"] == "s1" for log in guard.audit_logs)`,
      },
    ],
  },
  {
    id: 'proj-24-production-tested-app',
    slug: 'production-style-tested-app',
    order: 24,
    title: 'Testlər və Sənədləşmə ilə İstehsalat Səviyyəli Tətbiq',
    difficulty: 'advanced',
    language: 'python',
    topics: ['Clean Architecture', 'unittest / pytest', 'Sənədləşmə', 'Capstone'],
    estimatedHours: 12,
    shortDescription:
      'Bütün kursu yekunlaşdıran final Capstone layihəsi: təmiz qatlı arxitektura (domain, service, repository), avtomatlaşdırılmış unit/integration testlər, xəta idarəetməsi, tip annotasiyaları və peşəkar README sənədləşməsi ilə portfel layihəsi qurun.',
    learningObjectives: [
      'Real iş mühitinə uyğun qovluq strukturu və qatlı arxitektura (Repository + Service + CLI/API) qurmaq',
      'unittest/pytest ilə kənar halları əhatə edən avtomatik test paketi yazmaq',
      'Peşəkar README.md, arxitektura diaqramı, quraşdırma təlimatı və təhlükəsizlik qeydləri hazırlamaq',
    ],
    requiredConcepts: ['Clean Architecture', 'unittest / pytest', 'Type Hints', 'Logging', 'README Docs'],
    functionalRequirements: [
      'Öz seçdiyiniz real domen üzrə (məs., Klinika Randevu, Kurs Ödəniş İzləyicisi, Logistika İdarəetməsi və ya Mini CRM) tam funksional Python tətbiqi hazırlayın.',
      'Kod bazası minimum 3 məntiqi qata bölünməlidir: models/domain, repository/storage, services.',
      'Ən azı 10 mənalı unit/integration test yazın (brauzerdə unittest nümunəsini sınaqdan keçirib tam layihəni GitHub-da yerləşdirin).',
      'README.md faylında layihənin məqsədi, quraşdırılması, işə salınması, testlərin icrası və məhdudiyyətləri sənədləşdirilməlidir.',
    ],
    steps: [
      'Layihə domenini seçin və əsas 3–5 istifadəçi ssenarisini (use cases) yazın.',
      'Brauzer redaktorunda əsas domain + service prototipini və unittest testlərini sınaqdan keçirin.',
      'Lokal mühitdə qovluq strukturunu (src/, tests/, README.md, pyproject.toml) qurub git repozitoriyasına yükləyin.',
      'Test nəticələrini, izahınızı və https:// GitHub keçidinizi müəllim yoxlamasına göndərin.',
    ],
    expectedBehavior:
      'Tətbiq müəllim tərəfindən kod keyfiyyəti, test əhatə dairəsi, xəta idarəetməsi və sənədləşmə üzrə fərdi rəylə qiymətləndirilir.',
    acceptanceCriteria: [
      'Aydın qatlı arxitektura və oxunaqlı tip annotasiyaları mövcuddur.',
      'Heç bir gizli açar, şifrə və ya həssas məlumat koda yazılmayıb.',
      'Ən azı 10 avtomatik test uğurla keçir.',
      'README.md başqa bir proqramçının layihəni 5 dəqiqədə işə salmasına imkan verir.',
    ],
    bonusChallenges: [
      'GitHub Actions CI workflow (lint + typecheck + pytest) əlavə edin.',
      'SQLite və ya PostgreSQL verilənlər bazası inteqrasiyası əlavə edin.',
    ],
    hints: [
      'Brauzer redaktorunda Python-un daxili unittest modulunu birbaşa işə salıb nəticəni konsolda görə bilərsiniz.',
      'Repository interfeysi yazmaq (InMemoryRepository vs SqliteRepository) biznes məntiqini verilənlər bazasından asılı olmadan test etməyə imkan verir.',
      'README.md-də "Quraşdırma", "İstifadə nümunələri", "Testlərin icrası" və "Arxitektura qərarları" bölmələrini mütləq daxil edin.',
    ],
    validationMode: 'teacher_review',
    editorLanguage: 'python',
    runtimeNote:
      'Bu Capstone layihəsi müəllim tərəfindən fərdi qiymətləndirilir (teacher_review). Aşağıdakı redaktorda öz unittest prototipinizi sınaqdan keçirib tam layihə linkinizi və izahınızı müəllimə göndərə bilərsiniz.',
    starterCode: `# Layihə 24: İstehsalat Səviyyəli Tətbiq — Prototip və unittest Sınağı
import sys
import unittest
from dataclasses import dataclass


@dataclass(frozen=True)
class Appointment:
    id: str
    patient_name: str
    slot: str


class AppointmentService:
    """Nümunə domen servisi — öz Capstone domeninizi burada qurun."""

    def __init__(self):
        self._items: dict[str, Appointment] = {}

    def book(self, app_id: str, patient_name: str, slot: str) -> Appointment:
        # TODO: Öz domen qaydalarınızı (dublikat slot qoruması, validasiya) əlavə edin
        if not patient_name.strip():
            raise ValueError("Ad boş ola bilməz")
        item = Appointment(id=app_id, patient_name=patient_name.strip(), slot=slot)
        self._items[app_id] = item
        return item


class TestAppointmentService(unittest.TestCase):
    def test_booking_creates_record(self):
        svc = AppointmentService()
        res = svc.book("A1", "Aysel", "2026-05-01 10:00")
        self.assertEqual(res.patient_name, "Aysel")


if __name__ == "__main__":
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestAppointmentService)
    unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)
`,
  },
];
