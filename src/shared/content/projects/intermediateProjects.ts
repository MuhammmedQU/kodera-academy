import type { ProjectDefinition } from './types.js';

export const INTERMEDIATE_PROJECTS: ProjectDefinition[] = [
  {
    id: 'proj-09-bank-account',
    slug: 'bank-account-management',
    order: 9,
    title: 'Bank Hesabı İdarəetmə Sistemi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['OOP', 'İnkapsulyasiya', 'Əməliyyat tarixçəsi'],
    estimatedHours: 4,
    shortDescription:
      'Mədaxil, məxaric, hesablararası köçürmə və tam əməliyyat jurnalı (audit ledger) aparan obyekt-yönümlü BankHesabi sinfi hazırlayın.',
    learningObjectives: [
      'Siniflərdə (class) vəziyyəti qorumaq və biznes qaydalarını tətbiq etmək',
      'İki obyekt arasında atomar köçürmə (transfer) əməliyyatı yazmaq',
      'Bütün maliyyə əməliyyatlarını strukturlaşdırılmış tarixçədə saxlamaq',
    ],
    requiredConcepts: ['class', '__init__', 'Metodlar', 'ValueError', 'list[dict]'],
    functionalRequirements: [
      'BankAccount(owner, initial_balance=0.0) mənfi başlanğıc balansda ValueError qaldırmalıdır.',
      'deposit(amount) yalnız müsbət məbləğ qəbul etməli, balansı artırmalı və tarixçəyə "deposit" qeydi yazmalıdır.',
      'withdraw(amount) müsbət məbləğ tələb etməli; balans kifayət etmədikdə ValueError qaldırmalı və balansı dəyişməməlidir.',
      'transfer_to(target_account, amount) cari hesabdan çıxıb target_account hesabına əlavə etməlidir (eyni hesaba və ya qeyri-kafi balansa icazə verilmir).',
      'get_statement() bütün əməliyyatların nüsxəsini qaytarmalıdır.',
    ],
    steps: [
      'BankAccount konstruktorunu (owner, balance, history) və mənfi balans yoxlamasını yazın.',
      'deposit və withdraw metodlarını əlavə edib hər əməliyyatı {"type", "amount", "balance_after"} kimi tarixçəyə yazın.',
      'transfer_to metodunda özünə köçürmə və balans yoxlamasını həll edin.',
      'get_statement metodunu əlavə edib avtomatik testlərlə doğrulayın.',
    ],
    expectedBehavior:
      'Uğursuz köçürmə zamanı nə göndərənin, nə də qəbul edənin balansı dəyişməməlidir (atomarlıq).',
    acceptanceCriteria: [
      'Mənfi və sıfır məbləğlər bütün metodlarda ValueError qaldırır.',
      'Balansdan artıq məxaric/köçürmə rədd edilir və balans sabit qalır.',
      'Əməliyyat tarixçəsi hər uğurlu əməliyyatdan sonra dəqiq yenilənir.',
    ],
    bonusChallenges: [
      'Gündəlik məxaric limiti (daily_limit) və faiz hesablayan SavingsAccount alt-sinfi (inheritance) əlavə edin.',
    ],
    hints: [
      'transfer_to içində: if target_account is self: raise ValueError("Öz hesabınıza köçürmə edilə bilməz")',
      'Əvvəl self.withdraw(amount), sonra target_account.deposit(amount) çağırmaq atomar davranışı təmin edir.',
      'get_statement() -> list(self._history) qaytararaq xarici kodun tarixçəni təsadüfən dəyişməsinin qarşısını alın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 9: Bank Hesabı İdarəetmə Sistemi

class BankAccount:
    def __init__(self, owner: str, initial_balance: float = 0.0):
        # TODO: owner, balance və əməliyyat tarixçəsini təyin edin
        raise NotImplementedError

    def deposit(self, amount: float) -> float:
        """Hesaba vəsait əlavə edir və yeni balansı qaytarır."""
        raise NotImplementedError

    def withdraw(self, amount: float) -> float:
        """Hesabdan vəsait çıxarır və yeni balansı qaytarır."""
        raise NotImplementedError

    def transfer_to(self, target_account: "BankAccount", amount: float) -> None:
        """Başqa BankAccount obyektinə təhlükəsiz köçürmə edir."""
        raise NotImplementedError

    def get_statement(self) -> list[dict]:
        """Əməliyyat tarixçəsini qaytarır."""
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'bank-deposit-withdraw',
        label: 'Mədaxil, məxaric və tarixçə qeydləri',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `acc = BankAccount("Aysel", 100)
assert acc.deposit(50) == 150
assert acc.withdraw(40) == 110
assert acc.balance == 110
assert len(acc.get_statement()) >= 2`,
      },
      {
        id: 'bank-transfer-atomic',
        label: 'Hesablararası köçürmə və kafi olmayan balansda atomarlıq',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `a = BankAccount("Elvin", 200)
b = BankAccount("Nigar", 50)
a.transfer_to(b, 75)
assert a.balance == 125 and b.balance == 125
failed = False
try:
    a.transfer_to(b, 500)
except ValueError:
    failed = True
assert failed and a.balance == 125 and b.balance == 125`,
      },
      {
        id: 'bank-invalid-amounts',
        label: 'Mənfi/sıfır məbləğ və özünə köçürmə qadağası',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `acc = BankAccount("Tural", 100)
for fn in [lambda: acc.deposit(0), lambda: acc.withdraw(-10), lambda: acc.transfer_to(acc, 10)]:
    raised = False
    try:
        fn()
    except ValueError:
        raised = True
    assert raised`,
      },
    ],
  },
  {
    id: 'proj-10-student-management',
    slug: 'student-management-system',
    order: 10,
    title: 'Tələbə İdarəetmə Sistemi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['OOP', 'Məlumat modelləşdirmə', 'Reytinq'],
    estimatedHours: 4,
    shortDescription:
      'Tələbə qeydiyyatı, fənn üzrə qiymət yazma, orta bal (GPA) hesablama və yüksək nəticəli tələbələri sıralayan StudentRegistry sistemi qurun.',
    learningObjectives: [
      'Obyekt kolleksiyalarını unikal ID ilə idarə etmək',
      'Fənn balları əsasında dinamik GPA hesablamaq',
      'Reytinq cədvəli və axtarış metodları yazmaq',
    ],
    requiredConcepts: ['class', 'dict', 'sorted()', 'ValueError'],
    functionalRequirements: [
      'StudentRegistry.add_student(student_id, full_name, group) təkrar student_id olduqda ValueError qaldırmalıdır.',
      'record_grade(student_id, subject, score) 0–100 aralığını yoxlamalı və tələbə tapılmadıqda KeyError/ValueError qaldırmalıdır.',
      'get_student_average(student_id) fənn qiymətlərinin ortasını (round(..., 2), qiymət yoxdursa 0.0) qaytarmalıdır.',
      'get_top_students(limit=3) tələbələri orta bala görə azalan sırada qaytarmalıdır.',
    ],
    steps: [
      'StudentRegistry sinfində tələbələri ID əsasında saxlayan lüğət yaradın.',
      'add_student və record_grade metodlarında unikal ID və 0-100 bal validasiyası yazın.',
      'get_student_average və get_top_students metodlarını tamamlayın.',
    ],
    expectedBehavior:
      'Eyni fənnə yeni qiymət yazıldıqda köhnə qiymət yenilənir və orta bal avtomatik yenidən hesablanır.',
    acceptanceCriteria: [
      'Təkrar student_id qəbul edilmir.',
      'Orta bal dəqiq hesablanır və qiymətsiz tələbə üçün 0.0 qaytarır.',
      'get_top_students yüksək orta baldan aşağıya doğru düzgün sıralayır.',
    ],
    bonusChallenges: [
      'Qrup (group) üzrə orta bal hesabatı çıxaran get_group_report() metodu əlavə edin.',
    ],
    hints: [
      'Hər tələbə üçün {"id": student_id, "full_name": full_name, "group": group, "grades": {}} saxlayın.',
      'sorted(..., key=lambda s: self.get_student_average(s["id"]), reverse=True)[:limit]',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 10: Tələbə İdarəetmə Sistemi

class StudentRegistry:
    def __init__(self):
        # TODO: Tələbə qeydlərini saxlayan struktur yaradın
        raise NotImplementedError

    def add_student(self, student_id: str, full_name: str, group: str) -> dict:
        raise NotImplementedError

    def record_grade(self, student_id: str, subject: str, score: float) -> None:
        raise NotImplementedError

    def get_student_average(self, student_id: str) -> float:
        raise NotImplementedError

    def get_top_students(self, limit: int = 3) -> list[dict]:
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'stu-reg-core',
        label: 'Tələbə əlavəsi, qiymət yazma və orta bal',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `reg = StudentRegistry()
reg.add_student("S1", "Aysel", "PY-1")
reg.add_student("S2", "Elvin", "PY-1")
assert reg.get_student_average("S1") == 0.0
reg.record_grade("S1", "Python", 95)
reg.record_grade("S1", "SQL", 89)
reg.record_grade("S2", "Python", 78)
assert reg.get_student_average("S1") == 92.0
top = reg.get_top_students(1)
assert len(top) == 1 and top[0]["id"] == "S1"`,
      },
      {
        id: 'stu-reg-errors',
        label: 'Dublikat ID və 0-100 kənarı bal rədd edilir',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `reg = StudentRegistry()
reg.add_student("S1", "Nigar", "PY-2")
dup = False
try:
    reg.add_student("S1", "Digər", "PY-2")
except ValueError:
    dup = True
assert dup
bad_score = False
try:
    reg.record_grade("S1", "Math", 105)
except ValueError:
    bad_score = True
assert bad_score`,
      },
    ],
  },
  {
    id: 'proj-11-inventory-management',
    slug: 'inventory-management-system',
    order: 11,
    title: 'Anbar (İnventar) İdarəetmə Sistemi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['OOP', 'Stok nəzarəti', 'Biznes məntiqi'],
    estimatedHours: 4,
    shortDescription:
      'SKU kodları ilə məhsul qəbulu, satış çıxışı, minimal stok xəbərdarlığı (low-stock alerts) və ümumi anbar dəyərini hesablayan inventar sistemi qurun.',
    learningObjectives: [
      'Anbar qalığını mənfiyə düşməkdən qoruyan stok qaydaları yazmaq',
      'Azalan məhsullar üçün xəbərdarlıq (reorder threshold) mexanizmi qurmaq',
      'Ümumi inventar dəyərini hesablamaq',
    ],
    requiredConcepts: ['class', 'dict', 'sum()', 'ValueError'],
    functionalRequirements: [
      'add_product(sku, name, price, quantity, min_stock=5) mənfi qiymət/say və ya təkrar SKU olduqda ValueError qaldırmalıdır.',
      'restock(sku, amount) stoku artırmalı; sell(sku, amount) kifayət qədər stok olmadıqda ValueError qaldırmalıdır.',
      'get_low_stock_products() quantity <= min_stock olan məhsulların siyahısını qaytarmalıdır.',
      'total_inventory_value() bütün məhsulların (price * quantity) cəmini round(..., 2) qaytarmalıdır.',
    ],
    steps: [
      'Inventory sinfində məhsulları SKU açarı ilə saxlayın.',
      'add_product, restock və sell metodlarında müsbət say və stok yetərliliyi yoxlamasını yazın.',
      'get_low_stock_products və total_inventory_value metodlarını tamamlayın.',
    ],
    expectedBehavior:
      'Stokda 4 ədəd məhsul varkən 5 ədəd satış tələbi ValueError verir; satışdan sonra qalıq <= min_stock olarsa məhsul low_stock siyahısına düşür.',
    acceptanceCriteria: [
      'Stok heç vaxt mənfi olmur.',
      'Low-stock xəbərdarlığı dəqiq işləyir.',
      'Ümumi anbar dəyəri satış və restock sonrası dərhal yenilənir.',
    ],
    bonusChallenges: [
      'Hər stok hərəkətini (in/out) tarixçə jurnalına yazın.',
    ],
    hints: [
      'SKU kodlarını .strip().upper() ilə normallaşdırmaq səhvləri azaldır.',
      'total_inventory_value: round(sum(p["price"] * p["quantity"] for p in self._products.values()), 2)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 11: Anbar (İnventar) İdarəetmə Sistemi

class Inventory:
    def __init__(self):
        # TODO
        raise NotImplementedError

    def add_product(self, sku: str, name: str, price: float, quantity: int, min_stock: int = 5) -> dict:
        raise NotImplementedError

    def restock(self, sku: str, amount: int) -> int:
        raise NotImplementedError

    def sell(self, sku: str, amount: int) -> int:
        raise NotImplementedError

    def get_low_stock_products(self) -> list[dict]:
        raise NotImplementedError

    def total_inventory_value(self) -> float:
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'inv-ops',
        label: 'Məhsul əlavəsi, satış, restock, low-stock və ümumi dəyər',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `inv = Inventory()
inv.add_product("KB-01", "Klaviatura", 120.0, 10, min_stock=4)
inv.add_product("MS-02", "Siçan", 50.0, 3, min_stock=5)
assert inv.total_inventory_value() == 1350.0
assert inv.sell("KB-01", 6) == 4
low = {p["sku"] for p in inv.get_low_stock_products()}
assert low == {"KB-01", "MS-02"}
assert inv.restock("KB-01", 10) == 14`,
      },
      {
        id: 'inv-oversell',
        label: 'Stokdan artıq satış ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `inv = Inventory()
inv.add_product("HD-01", "SSD", 180.0, 2, min_stock=2)
raised = False
try:
    inv.sell("HD-01", 3)
except ValueError:
    raised = True
assert raised`,
      },
    ],
  },
  {
    id: 'proj-12-expense-tracker',
    slug: 'expense-tracker',
    order: 12,
    title: 'Xərc İzləyicisi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['Maliyyə analizi', 'Tarix emalı', 'Qruplaşdırma'],
    estimatedHours: 3.5,
    shortDescription:
      'Gündəlik xərcləri kateqoriya və ay ("YYYY-MM") üzrə qeydə alan, kateqoriya büdcə limitlərini izləyən və aylıq xülasə çıxaran ExpenseTracker hazırlayın.',
    learningObjectives: [
      'Tarix mətnlərini (YYYY-MM-DD) aylıq qruplara ayırmaq',
      'Kateqoriya üzrə cəm və büdcə aşımı yoxlamaları yazmaq',
      'Xərc hesabatını təmiz strukturda qaytarmaq',
    ],
    requiredConcepts: ['class', 'dict', 'datetime/str', 'round()'],
    functionalRequirements: [
      'add_expense(amount, category, date_str, note="") müsbət məbləğ və "YYYY-MM-DD" formatı tələb etməlidir (əks halda ValueError).',
      'set_budget(category, limit_amount) kateqoriya üçün aylıq büdcə limiti təyin etməlidir.',
      'monthly_summary(year_month) verilmiş "YYYY-MM" ayı üzrə {"total", "by_category", "over_budget"} qaytarmalıdır.',
      'over_budget siyahısı həmin ayda büdcə limitini aşmış kateqoriyaların adlarını əhatə etməlidir.',
    ],
    steps: [
      'datetime.strptime(date_str, "%Y-%m-%d") ilə tarix formatını doğrulayın.',
      'add_expense və set_budget metodlarını yazın.',
      'monthly_summary içində tarixi year_month ilə başlayan xərcləri toplayıb kateqoriya cəmlərini və büdcə aşımlarını hesablayın.',
    ],
    expectedBehavior:
      'Qida büdcəsi 300 AZN olduqda "2026-03" ayında 350 AZN xərclənibsə, over_budget siyahısında "Qida" görünməlidir.',
    acceptanceCriteria: [
      'Yanlış tarix formatı və ya <= 0 məbləğ ValueError qaldırır.',
      'Yalnız sorğulanan ayın xərcləri hesabata daxil edilir.',
      'Büdcəni aşan kateqoriyalar dəqiq müəyyən edilir.',
    ],
    bonusChallenges: [
      'Xərcləri CSV formatına ixrac edən export_csv() metodu yazın.',
    ],
    hints: [
      'Tarix yoxlaması üçün: from datetime import datetime; datetime.strptime(date_str, "%Y-%m-%d")',
      'Ay yoxlaması: expense["date"].startswith(year_month)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 12: Xərc İzləyicisi
from datetime import datetime


class ExpenseTracker:
    def __init__(self):
        # TODO
        raise NotImplementedError

    def add_expense(self, amount: float, category: str, date_str: str, note: str = "") -> dict:
        raise NotImplementedError

    def set_budget(self, category: str, limit_amount: float) -> None:
        raise NotImplementedError

    def monthly_summary(self, year_month: str) -> dict:
        """Qaytarır: {'total': float, 'by_category': dict, 'over_budget': list[str]}"""
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'exp-summary',
        label: 'Aylıq xülasə, kateqoriya cəmləri və büdcə aşımı',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `tr = ExpenseTracker()
tr.set_budget("Qida", 100)
tr.set_budget("Nəqliyyat", 50)
tr.add_expense(65, "Qida", "2026-03-04")
tr.add_expense(55, "Qida", "2026-03-10")
tr.add_expense(20, "Nəqliyyat", "2026-03-12")
tr.add_expense(500, "Qida", "2026-02-20")  # başqa ay
rep = tr.monthly_summary("2026-03")
assert rep["total"] == 140
assert rep["by_category"]["Qida"] == 120
assert rep["over_budget"] == ["Qida"]`,
      },
      {
        id: 'exp-validation',
        label: 'Yanlış tarix və mənfi məbləğ rədd edilir',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `tr = ExpenseTracker()
for bad in [(-5, "Qida", "2026-03-01"), (10, "Qida", "01-03-2026")]:
    raised = False
    try:
        tr.add_expense(*bad)
    except ValueError:
        raised = True
    assert raised`,
      },
    ],
  },
  {
    id: 'proj-13-library-management',
    slug: 'library-management-system',
    order: 13,
    title: 'Kitabxana İdarəetmə Sistemi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['OOP', 'İcarə axını', 'Dövlət idarəetməsi'],
    estimatedHours: 4,
    shortDescription:
      'Kitab nüsxələrini, oxucu icarələrini, təkrar götürmə məhdudiyyətini və kitab qaytarma prosesini idarə edən LibrarySystem qurun.',
    learningObjectives: [
      'Çoxsaylı əlaqəli obyektləri (Kitab + Oxucu + İcarə) idarə etmək',
      'Mövcud nüsxə sayını (available_copies) etibarlı izləmək',
      'Aktiv icarələr və axtarış funksionallığı qurmaq',
    ],
    requiredConcepts: ['class', 'dict', 'set/list', 'ValueError'],
    functionalRequirements: [
      'add_book(isbn, title, author, copies=1) kitab əlavə etməlidir (eyni ISBN varsa nüsxə sayını artırmalıdır).',
      'borrow_book(member_id, isbn) mövcud nüsxə 0-dırsa və ya oxucu artıq həmin kitabı götürübsə ValueError qaldırmalıdır.',
      'return_book(member_id, isbn) aktiv icarəni bağlayıb nüsxə sayını 1 artırmalıdır (aktiv icarə yoxdursa ValueError).',
      'get_member_loans(member_id) oxucunun hazırda əlində olan ISBN siyahısını qaytarmalıdır.',
    ],
    steps: [
      'Kitabları ISBN üzrə, aktiv icarələri isə (member_id -> set of isbn) şəklində saxlayın.',
      'add_book, borrow_book və return_book metodlarını yazın.',
      'get_member_loans və available_copies yoxlamalarını test edin.',
    ],
    expectedBehavior:
      '2 nüsxəli kitab 2 fərqli oxucuya verildikdən sonra 3-cü oxucu cəhdi ValueError verir; 1 kitab qaytarıldıqda yenidən əlçatan olur.',
    acceptanceCriteria: [
      'Eyni oxucu eyni kitabı eyni vaxtda 2 dəfə götürə bilmir.',
      'Mövcud nüsxə sayı heç vaxt 0-dan aşağı düşmür və ilkin saydan yuxarı çıxmır.',
      'Kitab qaytarıldıqda oxucunun aktiv icarə siyahısından silinir.',
    ],
    bonusChallenges: [
      'Gecikmə cəriməsi (günlük 0.50 AZN) hesablayan calculate_late_fee metodu əlavə edin.',
    ],
    hints: [
      'İcarələri self._loans: dict[str, set[str]] şəklində saxlamaq təkrar götürməni O(1) vaxtda yoxlamağa imkan verir.',
      'borrow_book zamanı əvvəlcə kitabın mövcudluğunu, available > 0 olmasını və isbn not in member_set şərtini yoxlayın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 13: Kitabxana İdarəetmə Sistemi

class LibrarySystem:
    def __init__(self):
        # TODO
        raise NotImplementedError

    def add_book(self, isbn: str, title: str, author: str, copies: int = 1) -> None:
        raise NotImplementedError

    def borrow_book(self, member_id: str, isbn: str) -> None:
        raise NotImplementedError

    def return_book(self, member_id: str, isbn: str) -> None:
        raise NotImplementedError

    def get_available_copies(self, isbn: str) -> int:
        raise NotImplementedError

    def get_member_loans(self, member_id: str) -> list[str]:
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'lib-borrow-return',
        label: 'Kitab əlavəsi, icarə, limit və qaytarma dövrü',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `lib = LibrarySystem()
lib.add_book("ISBN-1", "Clean Code", "Robert Martin", copies=1)
lib.borrow_book("M1", "ISBN-1")
assert lib.get_available_copies("ISBN-1") == 0
assert lib.get_member_loans("M1") == ["ISBN-1"]
out_of_stock = False
try:
    lib.borrow_book("M2", "ISBN-1")
except ValueError:
    out_of_stock = True
assert out_of_stock
lib.return_book("M1", "ISBN-1")
assert lib.get_available_copies("ISBN-1") == 1
assert lib.get_member_loans("M1") == []`,
      },
      {
        id: 'lib-duplicate-borrow',
        label: 'Eyni oxucu eyni kitabı iki dəfə götürə bilməz',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `lib = LibrarySystem()
lib.add_book("ISBN-2", "Python", "Eric", copies=3)
lib.borrow_book("M1", "ISBN-2")
dup = False
try:
    lib.borrow_book("M1", "ISBN-2")
except ValueError:
    dup = True
assert dup`,
      },
    ],
  },
  {
    id: 'proj-14-file-organizer',
    slug: 'file-organizer',
    order: 14,
    title: 'Fayl Təşkilatçısı',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['pathlib', 'Fayl sistemi', 'Avtomatlaşdırma'],
    estimatedHours: 3.5,
    shortDescription:
      'Qovluqdakı faylları uzantılarına (.py, .pdf, .png, .csv və s.) görə avtomatik kateqoriya qovluqlarına ayıran və təhlükəsiz dry-run rejimi olan alət yazın.',
    learningObjectives: [
      'Müasir pathlib.Path API ilə qovluq və faylları idarə etmək',
      'Fayl uzantılarına görə kateqoriya xəritələşdirməsi qurmaq',
      'dry_run=True rejimi ilə real dəyişiklik etmədən plan hesabatı çıxarmaq',
    ],
    requiredConcepts: ['pathlib.Path', 'shutil', 'dict', 'Virtual Fayl Sistemi (MEMFS)'],
    functionalRequirements: [
      'classify_extension(filename) funksiyası: .jpg/.png/.gif -> "Images", .pdf/.docx/.txt -> "Documents", .py/.js/.ts/.sql -> "Code", .csv/.json/.xlsx -> "Data", digərləri -> "Other".',
      'organize_directory(base_dir, dry_run=False) yalnız base_dir içindəki birbaşa faylları (alt-qovluqları yox) kateqoriyalarına uyğun alt-qovluqlara köçürməlidir.',
      'dry_run=True olduqda fayllar yerindən tərpənməməli, yalnız {"Images": [...], ...} plan lüğəti qaytarılmalıdır.',
      'Bu layihə Pyodide virtual fayl sistemində (MEMFS) birbaşa test olunur — cihazınızdakı real fayllara toxunmur.',
    ],
    steps: [
      'EXTENSION_MAP lüğəti yaradaraq uzantıları (.lower()) kateqoriyalara bağlayın.',
      'classify_extension(filename) funksiyasını Path(filename).suffix.lower() ilə yazın.',
      'organize_directory içində Path(base_dir).iterdir() ilə yalnız item.is_file() olan faylları emal edin.',
      'dry_run=False olduqda target_dir.mkdir(exist_ok=True) edib faylı köçürün.',
    ],
    expectedBehavior:
      'notes.txt -> Documents/notes.txt, app.py -> Code/app.py, chart.png -> Images/chart.png; dry_run=True faylları toxunulmaz saxlayır.',
    acceptanceCriteria: [
      'Böyük/kiçik uzantılar (.PNG, .Py) düzgün kateqoriyalaşdırılır.',
      'dry_run=True rejimində heç bir qovluq yaradılmır və fayl köçürülmür.',
      'dry_run=False rejimində bütün fayllar müvafiq alt-qovluqlara təhlükəsiz köçürülür.',
    ],
    bonusChallenges: [
      'Hədəf qovluqda eyni adlı fayl artıq varsa üzərinə yazmaq yerinə report_1.pdf kimi adlandırma əlavə edin.',
    ],
    hints: [
      'Uzantını almaq üçün: Path(filename).suffix.lower()',
      'Faylı köçürmək üçün: item.rename(target_dir / item.name)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 14: Fayl Təşkilatçısı (Pyodide Virtual Fayl Sistemində Test Olunur)
from pathlib import Path


def classify_extension(filename: str) -> str:
    """Fayl uzantısına görə kateqoriya qaytarır: Images, Documents, Code, Data, Other."""
    # TODO
    raise NotImplementedError


def organize_directory(base_dir: str | Path, dry_run: bool = False) -> dict[str, list[str]]:
    """base_dir daxilindəki faylları kateqoriya alt-qovluqlarına ayırır."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'file-classify',
        label: 'Uzantı kateqoriyaları (böyük/kiçik hərf fərqsiz)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert classify_extension("photo.PNG") == "Images"
assert classify_extension("report.pdf") == "Documents"
assert classify_extension("main.py") == "Code"
assert classify_extension("sales.csv") == "Data"
assert classify_extension("archive.zip") == "Other"`,
      },
      {
        id: 'file-organize-real-and-dry',
        label: 'Virtual qovluqda dry_run və real fayl köçürməsi',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    for fname in ["logo.png", "notes.txt", "app.py", "data.json", "misc.bin"]:
        (root / fname).write_text("demo", encoding="utf-8")

    plan = organize_directory(root, dry_run=True)
    assert "logo.png" in plan.get("Images", [])
    assert (root / "logo.png").exists(), "dry_run faylları köçürməməlidir"

    result = organize_directory(root, dry_run=False)
    assert (root / "Images" / "logo.png").exists()
    assert (root / "Documents" / "notes.txt").exists()
    assert (root / "Code" / "app.py").exists()
    assert (root / "Data" / "data.json").exists()
    assert (root / "Other" / "misc.bin").exists()
    assert len(result["Code"]) == 1`,
      },
    ],
  },
  {
    id: 'proj-15-quiz-management',
    slug: 'quiz-management-app',
    order: 15,
    title: 'Quiz İdarəetmə Tətbiqi',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['OOP', 'Sual bankı', 'Analitika'],
    estimatedHours: 4.5,
    shortDescription:
      'Sual bankı yaratmaq, çətinlik və mövzuya görə sual seçmək, tələbə cəhdlərini yadda saxlamaq və çətin sualları aşkarlayan QuizManager tətbiqi qurun.',
    learningObjectives: [
      'Sual bankı və cəhd tarixçəsi arasındakı əlaqəni OOP ilə qurmaq',
      'Sual filtrləmə (mövzu + çətinlik) mexanizmi yazmaq',
      'Tələbə cəhdlərindən orta bal və keçid statistikası çıxarmaq',
    ],
    requiredConcepts: ['class', 'list/dict', 'Statistika', 'Validasiya'],
    functionalRequirements: [
      'add_question(q_id, topic, difficulty, correct_answer, points=10) sual əlavə etməlidir (təkrar q_id və ya yanlış difficulty -> ValueError).',
      'get_questions(topic=None, difficulty=None) filtrə uyğun sualları qaytarmalıdır.',
      'submit_attempt(student_name, answers) cəhdi qiymətləndirib tarixçəyə əlavə etməli və nəticə lüğəti qaytarmalıdır.',
      'get_analytics() ümumi cəhd sayı ("total_attempts"), orta faiz ("average_score") və ən yüksək bal yığan tələbəni ("best_student") qaytarmalıdır.',
    ],
    steps: [
      'QuizManager sinfində sualları və cəhd siyahısını saxlayın.',
      'add_question və get_questions metodlarını yazın.',
      'submit_attempt metodunda bal və faizi hesablayıb cəhd tarixçəsinə yazın.',
      'get_analytics metodunu tamamlayın.',
    ],
    expectedBehavior:
      'Sual əlavə edildikdən sonra bir neçə tələbənin cəhdləri yadda saxlanır və get_analytics dəqiq orta bal çıxarır.',
    acceptanceCriteria: [
      'Difficulty yalnız "easy", "medium", "hard" dəyərlərini qəbul edir.',
      'Filtrləmə həm ayrı-ayrı, həm də birlikdə işləyir.',
      'Analitika boş cəhdlərdə çökmədən average_score=0.0 qaytarır.',
    ],
    bonusChallenges: [
      'Ən çox səhv cavablanan sual ID-sini qaytaran hardest_question() metodu əlavə edin.',
    ],
    hints: [
      'VALID_DIFFICULTIES = {"easy", "medium", "hard"} sabitini istifadə edin.',
      'submit_attempt içində yalnız qeydiyyatda olan suallar üzrə total_points hesablayın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 15: Quiz İdarəetmə Tətbiqi

class QuizManager:
    def __init__(self):
        # TODO
        raise NotImplementedError

    def add_question(self, q_id: str, topic: str, difficulty: str, correct_answer: str, points: int = 10) -> None:
        raise NotImplementedError

    def get_questions(self, topic: str | None = None, difficulty: str | None = None) -> list[dict]:
        raise NotImplementedError

    def submit_attempt(self, student_name: str, answers: dict[str, str]) -> dict:
        raise NotImplementedError

    def get_analytics(self) -> dict:
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'qm-bank-and-attempts',
        label: 'Sual bankı filtrləmə, cəhd qiymətləndirmə və analitika',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `qm = QuizManager()
qm.add_question("q1", "Python", "easy", "A", 10)
qm.add_question("q2", "Python", "hard", "C", 20)
qm.add_question("q3", "SQL", "medium", "B", 10)
assert len(qm.get_questions(topic="Python")) == 2
assert len(qm.get_questions(topic="Python", difficulty="hard")) == 1
r1 = qm.submit_attempt("Aysel", {"q1": "a", "q2": "C", "q3": "B"})
r2 = qm.submit_attempt("Tural", {"q1": "A", "q2": "X", "q3": "X"})
assert r1["score_percent"] == 100.0
assert r2["score_percent"] == 25.0
stats = qm.get_analytics()
assert stats["total_attempts"] == 2
assert stats["best_student"] == "Aysel"
assert abs(stats["average_score"] - 62.5) < 0.1`,
      },
      {
        id: 'qm-invalid-difficulty',
        label: 'Yanlış difficulty dəyəri ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `qm = QuizManager()
raised = False
try:
    qm.add_question("q1", "Python", "impossible", "A")
except ValueError:
    raised = True
assert raised`,
      },
    ],
  },
  {
    id: 'proj-16-fastapi-rest-api',
    slug: 'fastapi-rest-api',
    order: 16,
    title: 'FastAPI ilə REST API',
    difficulty: 'intermediate',
    language: 'python',
    topics: ['REST API', 'FastAPI', 'HTTP Status Kodları', 'Validasiya'],
    estimatedHours: 6,
    shortDescription:
      'Kitab/tapşırıq resursu üçün təmiz servis qatı (service layer) + HTTP status kodları (200, 201, 400, 404) qaytaran REST API dizaynı qurun; biznes məntiqini brauzerdə test edin, tam FastAPI layihəsini müəllim yoxlamasına göndərin.',
    learningObjectives: [
      'HTTP metodlarını (GET, POST, PATCH, DELETE) və status kodlarını (200, 201, 400, 404) düzgün tətbiq etmək',
      'FastAPI route-ları ilə biznes məntiqini (service layer) bir-birindən ayırmaq',
      'Sorğu gövdəsini (payload) deterministik validasiya etmək',
    ],
    requiredConcepts: ['REST prinsipləri', 'HTTP status kodları', 'Service Layer', 'JSON', 'FastAPI'],
    functionalRequirements: [
      'Brauzerdə test olunan ItemApiService sinfi: handle_request(method, path, body=None) metodu {"status": int, "data": ...} və ya {"status": int, "error": str} qaytarmalıdır.',
      'POST /items -> 201 (boş title olduqda 400), GET /items -> 200, GET /items/{id} -> 200 (tapılmazsa 404), DELETE /items/{id} -> 200 (tapılmazsa 404).',
      'Tam FastAPI tətbiqini (main.py + Pydantic modelləri + uvicorn) lokal kompüterinizdə qurub GitHub keçidi və izahla müəllim yoxlamasına göndərin.',
    ],
    steps: [
      'Əvvəlcə brauzerdə ItemApiService sinfini yazaraq bütün REST marşrutlarını və HTTP status kodlarını avtomatik testlərdən keçirin.',
      'Lokal mühitdə FastAPI + Pydantic v2 istifadə edərək eyni ItemApiService qatını FastAPI endpoint-lərinə bağlayın.',
      'Swagger UI (/docs) üzərindən bütün CRUD əməliyyatlarını yoxlayın.',
      'Kodunuzu, izahınızı və (varsa) https:// GitHub repozitoriya keçidinizi müəllim yoxlamasına göndərin.',
    ],
    expectedBehavior:
      'Brauzer testləri REST servis məntiqini və status kodlarını (201, 200, 400, 404) doğrulayır; müəllim FastAPI layihə strukturunu və Pydantic sxemlərini qiymətləndirir.',
    acceptanceCriteria: [
      'Brauzerdəki bütün ItemApiService avtomatik testləri keçir.',
      'POST uğurlu olduqda 201, validasiya xətasında 400, tapılmayan ID-də 404 qaytarır.',
      'Göndərilən qeydlərdə lokal FastAPI endpoint strukturu aydın izah olunur.',
    ],
    bonusChallenges: [
      'GET /items?limit=10&offset=0 səhifələmə (pagination) və axtarış parametri əlavə edin.',
    ],
    hints: [
      'Path parçalama: parts = [p for p in path.strip("/").split("/") if p]',
      'POST /items gövdəsində title sahəsinin boş olmadığını yoxlayın; boşdursa {"status": 400, "error": "Başlıq tələb olunur"} qaytarın.',
      'FastAPI canlı serveri brauzer sandbox-da işləmədiyi üçün servis qatını burada test edib tam FastAPI kodunu müəllimə göndərin.',
    ],
    validationMode: 'hybrid',
    editorLanguage: 'python',
    runtimeNote:
      'FastAPI/Uvicorn şəbəkə serveri brauzer sandbox-da işləmir. Burada təmiz Python REST Service qatınız avtomatik test olunur; yekun FastAPI tətbiqiniz isə müəllim tərəfindən yoxlanılaraq tamamlanır.',
    starterCode: `# Layihə 16: FastAPI ilə REST API — Təmiz Servis Qatı (Brauzerdə Test Olunur)

class ItemApiService:
    """FastAPI endpoint-lərinin çağırdığı təmiz REST biznes qatı."""

    def __init__(self):
        # TODO: Məlumat anbarı və ID sayğacı yaradın
        raise NotImplementedError

    def handle_request(self, method: str, path: str, body: dict | None = None) -> dict:
        """
        Dəstəklənən marşrutlar:
        - POST /items        -> 201 (boş title -> 400)
        - GET /items         -> 200
        - GET /items/{id}    -> 200 (yoxdursa -> 404)
        - DELETE /items/{id} -> 200 (yoxdursa -> 404)
        """
        # TODO
        raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'api-post-get',
        label: 'POST /items (201/400) və GET /items (200)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `svc = ItemApiService()
bad = svc.handle_request("POST", "/items", {"title": "   "})
assert bad["status"] == 400
created = svc.handle_request("POST", "/items", {"title": "FastAPI öyrən"})
assert created["status"] == 201
item_id = created["data"]["id"]
listed = svc.handle_request("GET", "/items")
assert listed["status"] == 200 and len(listed["data"]) == 1
single = svc.handle_request("GET", f"/items/{item_id}")
assert single["status"] == 200 and single["data"]["title"] == "FastAPI öyrən"`,
      },
      {
        id: 'api-delete-404',
        label: 'DELETE /items/{id} və 404 cavabı',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `svc = ItemApiService()
created = svc.handle_request("POST", "/items", {"title": "Silinəcək"})
item_id = created["data"]["id"]
deleted = svc.handle_request("DELETE", f"/items/{item_id}")
assert deleted["status"] == 200
missing = svc.handle_request("GET", f"/items/{item_id}")
assert missing["status"] == 404`,
      },
    ],
  },
];
