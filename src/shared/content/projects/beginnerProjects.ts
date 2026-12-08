import type { ProjectDefinition } from './types.js';

export const BEGINNER_PROJECTS: ProjectDefinition[] = [
  {
    id: 'proj-01-calculator',
    slug: 'calculator',
    order: 1,
    title: 'Kalkulyator',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Funksiyalar', 'Şərtlər', 'Xəta idarəetməsi'],
    estimatedHours: 2,
    shortDescription:
      'Əsas riyazi əməliyyatları (+, -, *, /, **) təhlükəsiz şəkildə icra edən, sıfıra bölmə və yanlış operator xətalarını tutan modulyar Python kalkulyatoru qurun.',
    learningObjectives: [
      'Parametrli funksiyalar yazmaq və nəticə qaytarmaq (return)',
      'if / elif / else şərtləri ilə əməliyyat marşrutlaşdırması qurmaq',
      'ZeroDivisionError və ValueError xətalarını şüurlu şəkildə idarə etmək',
      'Hesablama tarixçəsini siyahı (list) daxilində saxlamaq',
    ],
    requiredConcepts: ['Dəyişənlər', 'float/int tipləri', 'if/elif/else', 'def funksiyaları', 'raise'],
    functionalRequirements: [
      'calculate(a, b, operator) funksiyası "+", "-", "*", "/", "**" əməliyyatlarını dəstəkləməlidir.',
      'Bölən (b) sıfır olduqda "/" əməliyyatı ZeroDivisionError qaldırmalıdır.',
      'Tanınmayan operator ötürüldükdə ValueError qaldırmalıdır.',
      'format_calculation(a, b, operator) funksiyası "10 + 5 = 15" formatında oxunaqlı nəticə qaytarmalıdır (tam ədədlər üçün .0 göstərmədən və ya 2 rəqəm dəqiqliklə).',
    ],
    steps: [
      'calculate(a, b, operator) funksiyasının əsas strukturunu qurun və "+", "-", "*" əməliyyatlarını yazın.',
      '"/" əməliyyatı üçün b == 0 yoxlaması əlavə edib ZeroDivisionError qaldırın.',
      '"**" qüvvətə yüksəltmə əməliyyatını əlavə edin və naməlum operator üçün ValueError qaldırın.',
      'format_calculation(a, b, operator) funksiyasını tamamlayaraq nəticəni oxunaqlı mətnə çevirin.',
      'Testləri işə salın və kənar halları (mənfi ədədlər, onluq kəsrlər, sıfıra bölmə) yoxlayın.',
    ],
    expectedBehavior:
      'calculate(12, 4, "/") -> 3.0, calculate(2, 5, "**") -> 32, calculate(10, 0, "/") -> ZeroDivisionError, calculate(5, 2, "%") -> ValueError.',
    acceptanceCriteria: [
      'Bütün 5 operator (+, -, *, /, **) dəqiq riyazi nəticə qaytarır.',
      'Sıfıra bölmə zamanı proqram çökmədən ZeroDivisionError qaldırır.',
      'Yanlış operator zamanı ValueError qaldırır.',
      'format_calculation düzgün formatlı mətn qaytarır.',
    ],
    bonusChallenges: [
      'Tam bölmə ("//") və qalıq ("%") operatorlarını dəstəkləyin.',
      'Əvvəlki hesablamaları yadda saxlayan CalculatorHistory sinfi əlavə edin.',
    ],
    hints: [
      'operator dəyişənini yoxlamazdan əvvəl .strip() metodu ilə ətraf boşluqları təmizləmək faydalıdır.',
      'Sıfıra bölmə üçün: if b == 0: raise ZeroDivisionError("Sıfıra bölmək olmaz")',
      'format_calculation içində calculate(a, b, operator) funksiyasını çağırıb f-string ilə nəticəni birləşdirin.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 1: Kalkulyator

def calculate(a: float, b: float, operator: str) -> float:
    """a və b ədədləri üzərində '+', '-', '*', '/', '**' əməliyyatını icra edir."""
    # TODO: Şərtləri və xəta yoxlamalarını yazın
    raise NotImplementedError("calculate funksiyasını tamamlayın")


def format_calculation(a: float, b: float, operator: str) -> str:
    """Hesablamanı 'a op b = nəticə' şəklində mətnə çevirir."""
    # TODO: calculate funksiyasından istifadə edərək mətn qaytarın
    raise NotImplementedError("format_calculation funksiyasını tamamlayın")
`,
    pythonTestCases: [
      {
        id: 'calc-basic',
        label: 'Əsas 5 əməliyyat (+, -, *, /, **)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert calculate(10, 5, "+") == 15
assert calculate(10, 4, "-") == 6
assert calculate(3, 7, "*") == 21
assert abs(calculate(9, 2, "/") - 4.5) < 1e-9
assert calculate(2, 5, "**") == 32`,
      },
      {
        id: 'calc-zero-div',
        label: 'Sıfıra bölmə ZeroDivisionError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `raised = False
try:
    calculate(10, 0, "/")
except ZeroDivisionError:
    raised = True
assert raised, "b == 0 olduqda ZeroDivisionError qaldırılmalıdır"`,
      },
      {
        id: 'calc-invalid-op',
        label: 'Naməlum operator ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `raised = False
try:
    calculate(10, 2, "?")
except ValueError:
    raised = True
assert raised, "Naməlum operator üçün ValueError qaldırılmalıdır"`,
      },
      {
        id: 'calc-format',
        label: 'format_calculation oxunaqlı mətn qaytarır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `out = format_calculation(8, 2, "+")
assert "8" in out and "+" in out and "2" in out and "10" in out`,
      },
    ],
  },
  {
    id: 'proj-02-number-guessing',
    slug: 'number-guessing-game',
    order: 2,
    title: 'Ədəd Təxmin Etmə Oyunu',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Şərtlər', 'Dövrlər', 'Alqoritm məntiqi'],
    estimatedHours: 2,
    shortDescription:
      'Gizli ədədi məhdud sayda cəhdlə tapmağa yönəlmiş, "Daha böyük", "Daha kiçik" və "Təbriklər" istiqamətləndirmələri verən oyun mühərriki yaradın.',
    learningObjectives: [
      'Oyun vəziyyətini (cəhd sayı, qalibiyyət, uduzma) düzgün modelləşdirmək',
      'Müqayisə operatorları ilə istifadəçiyə istiqamət vermək',
      'Siyahı üzərində dövr quraraq oyun sessiyasını simulyasiya etmək',
    ],
    requiredConcepts: ['if/elif/else', 'for dövrü', 'Lüğətlər (dict)', 'Funksiyalar'],
    functionalRequirements: [
      'check_guess(secret, guess) funksiyası guess < secret olduqda "higher", guess > secret olduqda "lower", bərabər olduqda "correct" qaytarmalıdır.',
      'play_game(secret, guesses, max_attempts=5) funksiyası cəhdləri ardıcıl yoxlamalı və {"won": bool, "attempts": int, "hints": list[str]} qaytarmalıdır.',
      'Doğru təxmin tapıldıqdan və ya max_attempts bitdikdən sonra əlavə təxminlər nəzərə alınmamalıdır.',
    ],
    steps: [
      'check_guess(secret, guess) funksiyasını 3 şərt üzrə ("higher", "lower", "correct") yazın.',
      'play_game daxilində cəhd sayğacı və ipucları siyahısı yaradın.',
      'guesses siyahısını dövrlə gəzərək max_attempts limitini aşmadan hər cəhdi yoxlayın.',
      'Doğru təxmin tapılanda dövrü break ilə dayandırın və nəticə lüğətini qaytarın.',
    ],
    expectedBehavior:
      'play_game(42, [20, 50, 42, 99], max_attempts=5) -> {"won": True, "attempts": 3, "hints": ["higher", "lower", "correct"]}.',
    acceptanceCriteria: [
      'check_guess bütün 3 vəziyyəti ("higher", "lower", "correct") dəqiq qaytarır.',
      'Qalibiyyətdən sonra qalan təxminlər oxunmur.',
      'max_attempts bitdikdə won=False və attempts == max_attempts olur.',
    ],
    bonusChallenges: [
      'Gizli ədədi tapmaq üçün optimal ikili axtarış (binary search) bot funksiyası yazın.',
      'Çətinlik səviyyələri (Asan: 1-50, Orta: 1-100, Çətin: 1-500) əlavə edin.',
    ],
    hints: [
      'check_guess funksiyasında: if guess < secret: return "higher"',
      'play_game içində guesses[:max_attempts] dilimləməsindən istifadə etmək dövr limitini sadələşdirir.',
      'Doğru cavab tapıldıqda won = True təyin edib dərhal break edin.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 2: Ədəd Təxmin Etmə Oyunu

def check_guess(secret: int, guess: int) -> str:
    """'higher', 'lower' və ya 'correct' qaytarır."""
    # TODO: Müqayisə məntiqini yazın
    raise NotImplementedError


def play_game(secret: int, guesses: list[int], max_attempts: int = 5) -> dict:
    """Oyun sessiyasını simulyasiya edir və {'won', 'attempts', 'hints'} qaytarır."""
    # TODO: Dövrlə cəhdləri emal edin
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'guess-check',
        label: 'check_guess istiqamətləri dəqiq qaytarır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert check_guess(50, 30) == "higher"
assert check_guess(50, 75) == "lower"
assert check_guess(50, 50) == "correct"`,
      },
      {
        id: 'guess-win',
        label: 'Doğru təxmində oyun dərhal dayanır və qalibiyyət qaytarır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `res = play_game(42, [10, 60, 42, 100], max_attempts=5)
assert res["won"] is True
assert res["attempts"] == 3
assert res["hints"] == ["higher", "lower", "correct"]`,
      },
      {
        id: 'guess-lose',
        label: 'Cəhd limiti bitdikdə uduzma qaytarır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `res = play_game(42, [1, 2, 3, 4, 5, 42], max_attempts=3)
assert res["won"] is False
assert res["attempts"] == 3
assert len(res["hints"]) == 3`,
      },
    ],
  },
  {
    id: 'proj-03-simple-quiz',
    slug: 'simple-quiz-app',
    order: 3,
    title: 'Sadə Quiz Tətbiqi',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Siyahılar', 'Lüğətlər', 'Faiz hesablaması'],
    estimatedHours: 2,
    shortDescription:
      'Çoxseçimli sualları qiymətləndirən, boşluq və böyük/kiçik hərf fərqlərini normallaşdıran və keçid statusunu hesablayan quiz sistemi qurun.',
    learningObjectives: [
      'Sualları lüğət siyahısı (list[dict]) şəklində modelləşdirmək',
      'İstifadəçi cavablarını normallaşdıraraq (.strip().lower()) etibarlı müqayisə etmək',
      'Ümumi bal, faiz və keçid (passed) hesabatı çıxarmaq',
    ],
    requiredConcepts: ['list[dict]', 'str metodları', 'round()', 'Dövrlər'],
    functionalRequirements: [
      'grade_quiz(questions, user_answers, pass_percent=70) funksiyası hər sualın {"id", "answer", "points"} strukturunu qəbul edir.',
      'Cavablar böyük/kiçik hərf və ətraf boşluqlardan asılı olmadan müqayisə edilməlidir.',
      'Nəticə olaraq {"earned_points", "total_points", "score_percent", "passed", "wrong_ids"} lüğəti qaytarılmalıdır.',
      'Suallar siyahısı boş olduqda ValueError qaldırmalıdır.',
    ],
    steps: [
      'Suallar siyahısının boş olub-olmadığını yoxlayın və boşdursa ValueError qaldırın.',
      'Hər sual üçün user_answers lüğətindən tələbənin cavabını .get() ilə oxuyun.',
      'Hər iki tərəfi str(...).strip().lower() ilə normallaşdırıb müqayisə edin.',
      'Qazanılmış bal, ümumi bal, faiz (round(..., 1)), keçid statusu və səhv sual ID-lərini hesablayın.',
    ],
    expectedBehavior:
      '3 sualdan 2-si doğru (hər biri 10 bal) olduqda: earned_points=20, total_points=30, score_percent=66.7, passed=False.',
    acceptanceCriteria: [
      'Hərf registri və boşluqlar cavabı yanlış saymır ("  B " == "b").',
      'Cavab verilməmiş suallar səhv kimi qeyd olunur və proqram çökmür.',
      'Boş sual siyahısı üçün ValueError qaldırılır.',
    ],
    bonusChallenges: [
      'Mənfi bal (yanlış cavaba görə cərimə) seçimi əlavə edin.',
      'Hər mövzu (category) üzrə ayrı-ayrı müvəffəqiyyət faizi hesablayın.',
    ],
    hints: [
      'user_answers.get(q["id"], "") istifadə etməklə cavabsız suallarda KeyError-un qarşısını alın.',
      'Səhv sualların ID-lərini wrong_ids siyahısına əlavə edin.',
      'Faiz hesablama: round((earned / total) * 100, 1)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 3: Sadə Quiz Tətbiqi

def grade_quiz(questions: list[dict], user_answers: dict, pass_percent: float = 70.0) -> dict:
    """
    questions elementi: {"id": "q1", "answer": "B", "points": 10}
    user_answers: {"q1": "b"}
    Qaytarır: {"earned_points", "total_points", "score_percent", "passed", "wrong_ids"}
    """
    # TODO: Quiz qiymətləndirmə məntiqini yazın
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'quiz-pass',
        label: 'Hərf/boşluq normallaşdırması və keçid balı',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `qs = [
    {"id": "q1", "answer": "Python", "points": 10},
    {"id": "q2", "answer": "B", "points": 10},
    {"id": "q3", "answer": "42", "points": 20},
]
res = grade_quiz(qs, {"q1": "  python ", "q2": "b", "q3": "42"})
assert res["earned_points"] == 40
assert res["total_points"] == 40
assert res["score_percent"] == 100.0
assert res["passed"] is True
assert res["wrong_ids"] == []`,
      },
      {
        id: 'quiz-partial',
        label: 'Qismən doğru cavablar və cavabsız sual',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `qs = [
    {"id": "q1", "answer": "A", "points": 10},
    {"id": "q2", "answer": "B", "points": 10},
    {"id": "q3", "answer": "C", "points": 10},
]
res = grade_quiz(qs, {"q1": "A", "q2": "X"}, pass_percent=70)
assert res["earned_points"] == 10
assert res["passed"] is False
assert set(res["wrong_ids"]) == {"q2", "q3"}`,
      },
      {
        id: 'quiz-empty',
        label: 'Boş sual siyahısı ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `raised = False
try:
    grade_quiz([], {})
except ValueError:
    raised = True
assert raised`,
      },
    ],
  },
  {
    id: 'proj-04-todo-list',
    slug: 'todo-list',
    order: 4,
    title: 'Tapşırıq Siyahısı (To-Do List)',
    difficulty: 'beginner',
    language: 'python',
    topics: ['CRUD', 'Siyahılar', 'Lüğətlər'],
    estimatedHours: 2.5,
    shortDescription:
      'Tapşırıq əlavə etmək, tamamlamaq, silmək və statusa görə filtrləmək imkanları olan praktik To-Do idarəetmə modulu hazırlayın.',
    learningObjectives: [
      'Yaddaşdaxili CRUD (Create, Read, Update, Delete) əməliyyatlarını tətbiq etmək',
      'Avtomatik artan unikal ID generatoru yazmaq',
      'List comprehension ilə tapşırıqları filtrləmək',
    ],
    requiredConcepts: ['list', 'dict', 'bool', 'List comprehension', 'Xəta yoxlaması'],
    functionalRequirements: [
      'add_task(tasks, title, priority="medium") boş başlıq olduqda ValueError qaldırmalı, əks halda unikal artan "id", "title", "priority", "completed": False ilə tapşırıq əlavə edib qaytarmalıdır.',
      'complete_task(tasks, task_id) tapşırığı tapıb completed=True etməli və True qaytarmalıdır (tapılmazsa False).',
      'delete_task(tasks, task_id) tapşırığı silməli və True qaytarmalıdır (tapılmazsa False).',
      'filter_tasks(tasks, completed=None) completed=None olduqda hamısını, True/False olduqda yalnız uyğun tapşırıqları qaytarmalıdır.',
    ],
    steps: [
      'add_task funksiyasında başlığı .strip() ilə təmizləyin və boşdursa ValueError qaldırın.',
      'Unikal ID üçün mövcud tapşırıqlardakı maksimum id + 1 hesablayın (siyahı boşdursa 1).',
      'complete_task və delete_task funksiyalarını ID əsasında yazın.',
      'filter_tasks funksiyası ilə bütün, tamamlanmış və ya gözləyən tapşırıqları filtrləyin.',
    ],
    expectedBehavior:
      'Tapşırıq silindikdən sonra yeni tapşırıq əlavə edildikdə əvvəlki ID təkrarlanmamalıdır (max(id)+1).',
    acceptanceCriteria: [
      'CRUD əməliyyatlarının dördü də (əlavə, oxuma/filtr, tamamlama, silmə) etibarlı işləyir.',
      'Boş və ya yalnız boşluqdan ibarət tapşırıq qəbul edilmir.',
      'Mövcud olmayan ID-də proqram çökmür, False qaytarır.',
    ],
    bonusChallenges: [
      'Prioritetə görə sıralama (high -> medium -> low) funksiyası əlavə edin.',
      'Tapşırıqları JSON mətninə ixrac və idxal funksiyaları yazın.',
    ],
    hints: [
      'Yeni ID: next_id = max((t["id"] for t in tasks), default=0) + 1',
      'delete_task içində enumerate(tasks) ilə indeksi tapıb tasks.pop(idx) edə bilərsiniz.',
      'filter_tasks: if completed is None: return list(tasks)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 4: Tapşırıq Siyahısı (To-Do List)

def add_task(tasks: list[dict], title: str, priority: str = "medium") -> dict:
    """Yeni tapşırıq əlavə edir və yaradılan tapşırığı qaytarır."""
    # TODO: Başlıq yoxlaması və unikal ID ilə əlavə etmə
    raise NotImplementedError


def complete_task(tasks: list[dict], task_id: int) -> bool:
    """Verilmiş ID-li tapşırığı tamamlandı kimi işarələyir."""
    # TODO
    raise NotImplementedError


def delete_task(tasks: list[dict], task_id: int) -> bool:
    """Verilmiş ID-li tapşırığı siyahıdan silir."""
    # TODO
    raise NotImplementedError


def filter_tasks(tasks: list[dict], completed: bool | None = None) -> list[dict]:
    """Tapşırıqları statusa görə filtrləyir."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'todo-crud',
        label: 'Əlavə etmə, tamamlama və filtrləmə',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `items = []
t1 = add_task(items, "Python dərsi oxu", "high")
t2 = add_task(items, "SQL məşqi həll et")
assert t1["id"] == 1 and t2["id"] == 2
assert t1["completed"] is False
assert complete_task(items, t1["id"]) is True
assert complete_task(items, 999) is False
assert len(filter_tasks(items, completed=True)) == 1
assert len(filter_tasks(items, completed=False)) == 1`,
      },
      {
        id: 'todo-delete-unique-id',
        label: 'Silmədən sonra unikal ID qorunur',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `items = []
t1 = add_task(items, "A")
t2 = add_task(items, "B")
assert delete_task(items, t1["id"]) is True
assert delete_task(items, 999) is False
t3 = add_task(items, "C")
assert t3["id"] > t2["id"]`,
      },
      {
        id: 'todo-empty-title',
        label: 'Boş başlıq ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `raised = False
try:
    add_task([], "   ")
except ValueError:
    raised = True
assert raised`,
      },
    ],
  },
  {
    id: 'proj-05-temp-converter',
    slug: 'temperature-converter',
    order: 5,
    title: 'Temperatur Çevirici',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Riyazi düsturlar', 'Validasiya', 'Funksiyalar'],
    estimatedHours: 1.5,
    shortDescription:
      'Selsi (C), Farenheyt (F) və Kelvin (K) şkalaları arasında dəqiq çevirmə edən, mütləq sıfırdan aşağı fiziki imkansız dəyərləri rədd edən tətbiq yazın.',
    learningObjectives: [
      'Fiziki düsturları təmiz funksiyalar şəklində bölmək (məs., əvvəlcə Selsiyə çevirib sonra hədəf vahidə keçmək)',
      'Mütləq sıfır (-273.15°C / 0 K) sərhədini yoxlamaq',
      'Batch (siyahı üzərində toplu) çevirmə funksiyası yazmaq',
    ],
    requiredConcepts: ['float', 'round()', 'if/elif', 'ValueError', 'Funksiyaların kompozisiyası'],
    functionalRequirements: [
      'convert_temperature(value, from_unit, to_unit) funksiyası "C", "F", "K" vahidlərini (böyük/kiçik hərf fərqsiz) dəstəkləməli və nəticəni 2 onluq dəqiqliklə qaytarmalıdır.',
      'Naməlum vahid ötürüldükdə ValueError qaldırmalıdır.',
      'Mütləq sıfırdan aşağı temperatur (< -273.15°C, < 0 K, < -459.67°F) üçün ValueError qaldırmalıdır.',
      'convert_batch(values, from_unit, to_unit) siyahıdakı bütün dəyərləri çevirib siyahı qaytarmalıdır.',
    ],
    steps: [
      'Vahid adlarını .strip().upper() ilə normallaşdırın və {"C", "F", "K"} içində olduğunu yoxlayın.',
      'Daxil edilən dəyəri aralıq olaraq Selsiyə (C) çevirin.',
      'Selsi dəyərinin -273.15-dən kiçik olmadığını yoxlayın (kiçikdirsə ValueError).',
      'Selsidən hədəf vahidə (C, F və ya K) çevirib round(..., 2) qaytarın.',
      'convert_batch funksiyasını convert_temperature əsasında yazın.',
    ],
    expectedBehavior:
      'convert_temperature(0, "C", "F") == 32.0, convert_temperature(100, "C", "K") == 373.15, convert_temperature(-5, "K", "C") -> ValueError.',
    acceptanceCriteria: [
      'Bütün 9 vahid cütlüyü (C/F/K -> C/F/K) dəqiq işləyir.',
      'Mütləq sıfırdan aşağı dəyərlər və yanlış vahidlər ValueError qaldırır.',
      'Toplu çevirmə (convert_batch) ardıcıllığı qoruyaraq nəticə qaytarır.',
    ],
    bonusChallenges: [
      'Temperatur aralığına görə hava təsviri ("Şaxtalı", "Sərin", "Mülayim", "İsti") qaytaran köməkçi funksiya yazın.',
    ],
    hints: [
      'Hər cütlük üçün 6 ayrı düstur yazmaq yerinə: əvvəl C-yə çevirin (F->C: (v - 32) * 5 / 9, K->C: v - 273.15), sonra C-dən hədəf vahidə keçin!',
      'Mütləq sıfır yoxlaması Selsi mərhələsində bir sətirdə həll olunur: if celsius < -273.15 - 1e-9: raise ValueError(...)',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 5: Temperatur Çevirici

def convert_temperature(value: float, from_unit: str, to_unit: str) -> float:
    """'C', 'F', 'K' şkalaları arasında temperaturu 2 onluq dəqiqliklə çevirir."""
    # TODO: Normallaşdırma, mütləq sıfır yoxlaması və çevirmə
    raise NotImplementedError


def convert_batch(values: list[float], from_unit: str, to_unit: str) -> list[float]:
    """Temperatur siyahısını toplu şəkildə çevirir."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'temp-core',
        label: 'C, F və K arasında dəqiq çevirmələr',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert convert_temperature(0, "C", "F") == 32.0
assert convert_temperature(100, "c", "k") == 373.15
assert convert_temperature(212, "F", "C") == 100.0
assert convert_temperature(300, "K", "C") == 26.85
assert convert_temperature(25, "C", "C") == 25.0`,
      },
      {
        id: 'temp-validation',
        label: 'Mütləq sıfırdan aşağı dəyər və yanlış vahid rədd edilir',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `for bad in [(-1, "K", "C"), (-300, "C", "F"), (20, "X", "C")]:
    raised = False
    try:
        convert_temperature(*bad)
    except ValueError:
        raised = True
    assert raised, f"{bad} üçün ValueError gözlənilirdi"`,
      },
      {
        id: 'temp-batch',
        label: 'convert_batch siyahını düzgün çevirir',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert convert_batch([0, 20, 100], "C", "F") == [32.0, 68.0, 212.0]`,
      },
    ],
  },
  {
    id: 'proj-06-password-generator',
    slug: 'password-generator',
    order: 6,
    title: 'Şifrə Generatoru',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Təhlükəsizlik', 'secrets modulu', 'Mətn emalı'],
    estimatedHours: 2,
    shortDescription:
      'Kriptoqrafik cəhətdən təhlükəsiz (secrets modulu ilə) güclü şifrələr yaradan və şifrə gücünü qiymətləndirən alət qurun.',
    learningObjectives: [
      'Şifrə yaradarkən random yerinə secrets modulundan istifadə etməyin əhəmiyyətini öyrənmək',
      'Məcburi simvol qruplarının (böyük/kiçik hərf, rəqəm, simvol) hər birinin şifrədə yer almasını təmin etmək',
      'Şifrə gücünü deterministik meyarlarla ("weak", "medium", "strong") ölçmək',
    ],
    requiredConcepts: ['secrets', 'string modulu', 'any()', 'ValueError'],
    functionalRequirements: [
      'generate_password(length=12, use_upper=True, use_digits=True, use_symbols=True) uzunluq < 6 olduqda ValueError qaldırmalıdır.',
      'Seçilmiş hər aktiv simvol kateqoriyasından (kiçik hərf həmişə aktivdir) şifrədə ən azı 1 simvol olmalıdır.',
      'evaluate_strength(password) funksiyası şifrənin uzunluğu və simvol müxtəlifliyinə görə "weak", "medium" və ya "strong" qaytarmalıdır.',
    ],
    steps: [
      'secrets və string modullarını import edin.',
      'length < 6 olduqda ValueError qaldırın; əks halda hər aktiv kateqoriyadan ən azı 1 təsadüfi simvol seçin.',
      'Qalan uzunluğu bütün aktiv simvol hovuzundan tamamlayın və nəticəni qarışdırın.',
      'evaluate_strength(password) funksiyasında uzunluq (<8 -> weak, >=12 və ən azı 3 simvol növü -> strong, digər -> medium) qaydasını tətbiq edin.',
    ],
    expectedBehavior:
      'generate_password(14) 14 simvolluq şifrə yaradır, daxilində böyük hərf, kiçik hərf, rəqəm və xüsusi simvol olur; evaluate_strength("Abc123!@#Xyz9") == "strong".',
    acceptanceCriteria: [
      'Yaradılan şifrə dəqiq tələb olunan uzunluqdadır və aktiv kateqoriyaların hamısını əhatə edir.',
      'Ardıcıl iki çağırış fərqli şifrələr istehsal edir.',
      'evaluate_strength zəif, orta və güclü şifrələri düzgün ayırır.',
    ],
    bonusChallenges: [
      'Oxşar görünən simvolları (O, 0, l, 1, I) çıxaran exclude_ambiguous=True parametri əlavə edin.',
    ],
    hints: [
      'secrets.choice(pool) təhlükəsiz təsadüfi simvol seçir.',
      'Qarışdırmaq üçün: secrets.SystemRandom().shuffle(chars)',
      'Simvol növlərini yoxlamaq üçün any(c.isupper() for c in password), any(c.isdigit() for c in password) yazın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 6: Şifrə Generatoru
import secrets
import string


def generate_password(
    length: int = 12,
    use_upper: bool = True,
    use_digits: bool = True,
    use_symbols: bool = True,
) -> str:
    """Təhlükəsiz təsadüfi şifrə yaradır (minimum uzunluq: 6)."""
    # TODO: secrets.choice istifadə edərək şifrə yaradın
    raise NotImplementedError


def evaluate_strength(password: str) -> str:
    """Şifrə gücünü qiymətləndirir: 'weak', 'medium' və ya 'strong'."""
    # TODO: Uzunluq və simvol müxtəlifliyini yoxlayın
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'pwd-gen',
        label: 'Şifrə uzunluğu və məcburi simvol kateqoriyaları',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `p1 = generate_password(14, True, True, True)
p2 = generate_password(14, True, True, True)
assert len(p1) == 14 and len(p2) == 14
assert p1 != p2
assert any(c.islower() for c in p1)
assert any(c.isupper() for c in p1)
assert any(c.isdigit() for c in p1)
assert any(not c.isalnum() for c in p1)`,
      },
      {
        id: 'pwd-min-length',
        label: '6-dan qısa şifrə tələbi ValueError qaldırır',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `raised = False
try:
    generate_password(4)
except ValueError:
    raised = True
assert raised`,
      },
      {
        id: 'pwd-strength',
        label: 'Şifrə gücü qiymətləndirməsi (weak / medium / strong)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert evaluate_strength("12345") == "weak"
assert evaluate_strength("salam1234") == "medium"
assert evaluate_strength("Kodera2026!Strong") == "strong"`,
      },
    ],
  },
  {
    id: 'proj-07-contact-book',
    slug: 'basic-contact-book',
    order: 7,
    title: 'Sadə Kontakt Kitabçası',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Lüğətlər', 'Axtarış', 'Məlumat təmizləmə'],
    estimatedHours: 2.5,
    shortDescription:
      'Ad, telefon və email əsasında kontaktları saxlayan, qismən adla böyük/kiçik hərf fərqsiz axtarış edən və təkrar qeydlərin qarşısını alan kitabça yaradın.',
    learningObjectives: [
      'Lüğət (dict) açarlarını normallaşdıraraq sürətli axtarış qurmaq',
      'Qismən mətn axtarışı (substring search) tətbiq etmək',
      'Məlumat validasiyası (boş ad/telefon, dublikat kontakt) yazmaq',
    ],
    requiredConcepts: ['dict', 'str.lower()', 'in operatoru', 'sorted()'],
    functionalRequirements: [
      'add_contact(book, name, phone, email="") ad və ya telefon boşdursa ValueError qaldırmalı; eyni ad (case-insensitive) artıq varsa yeniləməli deyil, ValueError qaldırmalıdır.',
      'search_contacts(book, query) adında və ya telefonunda query keçən (case-insensitive) bütün kontaktları ada görə əlifba sırasında siyahı kimi qaytarmalıdır.',
      'update_phone(book, name, new_phone) mövcud kontaktın telefonunu yeniləyib True, tapılmazsa False qaytarmalıdır.',
      'remove_contact(book, name) kontaktı silib True, tapılmazsa False qaytarmalıdır.',
    ],
    steps: [
      'Açar kimi name.strip().lower() istifadə edərək kontakt lüğətini strukturlandırın.',
      'add_contact funksiyasında ad/telefon boşluq yoxlamasını və dublikat yoxlamasını yazın.',
      'search_contacts funksiyasında query-ni kiçik hərflərə çevirərək ad və nömrə üzrə uyğunluq axtarın.',
      'update_phone və remove_contact funksiyalarını tamamlayın.',
    ],
    expectedBehavior:
      'add_contact(book, "Aysel", "+994501112233") əlavə edilir; search_contacts(book, "ays") həmin kontaktı qaytarır; təkrar "aysel" əlavəsi ValueError verir.',
    acceptanceCriteria: [
      'Dublikat kontaktlar (hərf fərqi ilə belə) bloklanır.',
      'Axtarış həm ad, həm də telefon nömrəsi hissəsi ilə işləyir.',
      'Yeniləmə və silmə əməliyyatları mövcud olmayan adda False qaytarır.',
    ],
    bonusChallenges: [
      'Kontaktları qruplara ("Ailə", "İş", "Dostlar") bölmək imkanı əlavə edin.',
    ],
    hints: [
      'book[key] = {"name": clean_name, "phone": clean_phone, "email": email.strip()} formatından istifadə edin.',
      'Əlifba sırası üçün: sorted(matches, key=lambda c: c["name"].lower())',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 7: Sadə Kontakt Kitabçası

def add_contact(book: dict, name: str, phone: str, email: str = "") -> dict:
    """Yeni kontakt əlavə edir (təkrar ad və ya boş sahə olduqda ValueError)."""
    # TODO
    raise NotImplementedError


def search_contacts(book: dict, query: str) -> list[dict]:
    """Ad və ya telefon üzrə qismən, case-insensitive axtarış aparır."""
    # TODO
    raise NotImplementedError


def update_phone(book: dict, name: str, new_phone: str) -> bool:
    """Mövcud kontaktın nömrəsini yeniləyir."""
    # TODO
    raise NotImplementedError


def remove_contact(book: dict, name: str) -> bool:
    """Kontaktı kitabçadan silir."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'contact-add-search',
        label: 'Əlavə etmə, dublikat qoruması və qismən axtarış',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `book = {}
add_contact(book, "Aysel Məmmədova", "+994501112233", "aysel@example.com")
add_contact(book, "Elvin Quliyev", "+994702045610")
found = search_contacts(book, "aysel")
assert len(found) == 1 and found[0]["phone"] == "+994501112233"
by_phone = search_contacts(book, "2045610")
assert len(by_phone) == 1 and by_phone[0]["name"] == "Elvin Quliyev"
dup_raised = False
try:
    add_contact(book, "AYSEL MƏMMƏDOVA", "+994550000000")
except ValueError:
    dup_raised = True
assert dup_raised`,
      },
      {
        id: 'contact-update-remove',
        label: 'Nömrə yeniləmə və kontakt silmə',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `book = {}
add_contact(book, "Nigar", "0501234567")
assert update_phone(book, "nigar", "0707654321") is True
assert update_phone(book, "olmayan", "0500000000") is False
assert search_contacts(book, "nigar")[0]["phone"] == "0707654321"
assert remove_contact(book, "NIGAR") is True
assert remove_contact(book, "NIGAR") is False`,
      },
    ],
  },
  {
    id: 'proj-08-grade-calculator',
    slug: 'student-grade-calculator',
    order: 8,
    title: 'Tələbə Qiymət Kalkulyatoru',
    difficulty: 'beginner',
    language: 'python',
    topics: ['Statistika', 'Çəkili orta', 'Siyahı analizi'],
    estimatedHours: 2.5,
    shortDescription:
      'İmtahan, tapşırıq və layihə ballarının çəkili ortasını hesablayan, hərf qiyməti (A–F) təyin edən və sinif hesabatı çıxaran sistem qurun.',
    learningObjectives: [
      'Çəkili orta bal (weighted average) hesablamaq',
      'Bal aralıqlarını hərf qiymətlərinə (A, B, C, D, F) çevirmək',
      'Sinif üzrə orta, maksimum, minimum və keçid faizi statistikası çıxarmaq',
    ],
    requiredConcepts: ['Funksiyalar', 'list/dict', 'sum/max/min', 'round()'],
    functionalRequirements: [
      'calculate_weighted_score(homework, midterm, final) çəkiləri: homework 20%, midterm 30%, final 50% (hər bal 0–100 arası olmalıdır, əks halda ValueError).',
      'score_to_letter(score): 91–100 -> "A", 81–90.99 -> "B", 71–80.99 -> "C", 51–70.99 -> "D", <51 -> "F".',
      'summarize_class(students) hər tələbə {"name", "homework", "midterm", "final"} üçün orta bal, ən yüksək tələbə adı ("top_student"), keçənlərin sayı ("passed_count") və orta sinif balı ("class_average") qaytarmalıdır.',
    ],
    steps: [
      'calculate_weighted_score funksiyasında 0 <= bal <= 100 yoxlamasını yazın və çəkili cəmi round(..., 2) qaytarın.',
      'score_to_letter funksiyasında A, B, C, D, F hədd şərtlərini dəqiq ardıcıllıqla yazın.',
      'summarize_class içində hər tələbənin yekun balını hesablayıb sinif ortasını, top_student və passed_count dəyərlərini tapın.',
    ],
    expectedBehavior:
      'calculate_weighted_score(80, 90, 95) == 90.5 -> "B"; summarize_class boş siyahı olduqda ValueError qaldırır.',
    acceptanceCriteria: [
      'Çəkili bal düsturu (0.20, 0.30, 0.50) tam dəqiq işləyir.',
      '0–100 aralığından kənar ballar ValueError qaldırır.',
      'Sinif hesabatı düzgün orta bal, top_student və passed_count qaytarır.',
    ],
    bonusChallenges: [
      'Hər hərf qiyməti üzrə tələbə paylanmasını ({"A": 2, "B": 1, ...}) hesabata əlavə edin.',
    ],
    hints: [
      'Çəkili bal: round(homework * 0.2 + midterm * 0.3 + final * 0.5, 2)',
      'Keçid balı 51 və yuxarı (letter != "F") hesab olunur.',
      'max(evaluated, key=lambda s: s["score"])["name"] ilə ən yüksək bal yığan tələbəni tapın.',
    ],
    validationMode: 'auto_tests',
    editorLanguage: 'python',
    starterCode: `# Layihə 8: Tələbə Qiymət Kalkulyatoru

def calculate_weighted_score(homework: float, midterm: float, final: float) -> float:
    """20% ev tapşırığı + 30% aralıq + 50% final çəkili balını hesablayır."""
    # TODO: 0-100 diapazonunu yoxlayın və çəkili balı qaytarın
    raise NotImplementedError


def score_to_letter(score: float) -> str:
    """91+ -> A, 81+ -> B, 71+ -> C, 51+ -> D, <51 -> F."""
    # TODO
    raise NotImplementedError


def summarize_class(students: list[dict]) -> dict:
    """Qaytarır: {'class_average', 'top_student', 'passed_count', 'total_students'}."""
    # TODO
    raise NotImplementedError
`,
    pythonTestCases: [
      {
        id: 'grade-weighted',
        label: 'Çəkili bal və 0-100 aralığı yoxlaması',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert calculate_weighted_score(100, 90, 92) == 93.0
assert calculate_weighted_score(80, 90, 95) == 90.5
raised = False
try:
    calculate_weighted_score(120, 80, 80)
except ValueError:
    raised = True
assert raised`,
      },
      {
        id: 'grade-letter',
        label: 'Hərf qiymətləri A–F',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `assert score_to_letter(95) == "A"
assert score_to_letter(85) == "B"
assert score_to_letter(75) == "C"
assert score_to_letter(55) == "D"
assert score_to_letter(49.9) == "F"`,
      },
      {
        id: 'grade-summary',
        label: 'Sinif hesabatı (class_average, top_student, passed_count)',
        stdin_input: '',
        expected_stdout: null,
        assertion_code: `summary = summarize_class([
    {"name": "Aysel", "homework": 95, "midterm": 92, "final": 96},
    {"name": "Tural", "homework": 70, "midterm": 65, "final": 72},
    {"name": "Orxan", "homework": 40, "midterm": 45, "final": 48},
])
assert summary["top_student"] == "Aysel"
assert summary["passed_count"] == 2
assert summary["total_students"] == 3
assert abs(summary["class_average"] - 69.87) < 0.05`,
      },
    ],
  },
];
