import {
  compilePedagogicalModule,
  deterministicUuid,
  type ModuleContentBundle,
  type PedagogicalLessonSpec,
} from './pedagogicalBuilder.js';
import { code, mc, q4, tf } from './pythonModuleHelpers.js';

export const PY_M12_MODULE_ID = deterministicUuid('module:python-12');

const SPECS: PedagogicalLessonSpec[] = [
  // ===========================================================================
  // LESSON 12.1 — SQLite, Parameterized SQL & SQL Injection Prevention
  // ===========================================================================
  {
    moduleId: PY_M12_MODULE_ID,
    sortOrder: 1,
    slug: 'sqlite3-parametrlestirilmis-sorgular-sql-injection',
    title: '12.1 SQLite (sqlite3), Parametrləşdirilmiş Sorğular və SQL Injection Müdafiəsi',
    summary:
      'Python-da sqlite3 ilə verilənlər bazasına qoşulmaq, parametrləşdirilmiş sorğularla SQL Injection hücumlarının qarşısını almaq və Python məntiqini Kodera SQL Playground ilə əlaqələndirmək.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Real tətbiqlər məlumatları adi `.txt` fayllarında deyil, relasiyalı verilənlər bazalarında (SQLite, PostgreSQL) saxlayır. Python-un standart `sqlite3` modulu lokal kompüterdə sıfır quraşdırma ilə işləyir, amma yanlış yazılış (`f-string` ilə SQL qurmaq) proqramı ən təhlükəli kibertəhlükəsizlik boşluğuna — **SQL Injection** hücumuna açıq qoyur!',
    learningObjectives: [
      'Lokal Python-da `sqlite3.connect()`, `with conn:` və `cursor.execute()` axınını anlamaq',
      '`f-string` ilə SQL qurmağın niyə **SQL Injection** yaratdığını real nümunə ilə izah etmək',
      'Parametrləşdirilmiş sorğuların (`WHERE email = ?`, `(email,)`) məlumatı koddan necə ayırdığını bilmək',
      'Python məlumat modellərini Kodera **SQL Playground** (`/dashboard/lab`) təcrübəsi ilə əlaqələndirmək',
    ],
    prerequisites: [
      'Kontekst menecerləri (`with`) (Dərs 11.3)',
      'SQL `SELECT` / `WHERE` təməl anlayışı (və ya Kodera SQL Playground)',
    ],
    simpleExplanationHeading: 'Sadə izah: Baza sorğusunu təhlükəsiz blank kimi doldurmaq',
    simpleExplanation:
      'Təsəvvür edin ki, bir istifadəçi ad yerinə `Aysel` deyil, `\' OR \'1\'=\'1` yazır. Əgər siz SQL sorğusunu `f"SELECT * FROM users WHERE name = \'{ad}\'"` kimi birləşdirsəniz, verilənlər bazası bunu yeni SQL əmri kimi oxuyub BÜTÜN istifadəçilərin məlumatını sızdırar!\n\n**Parametrləşdirilmiş sorğu (`?` yer tutucusu)** isə SQL əmrini və istifadəçinin dəyərini ayrı göndərir. Verilənlər bazası `\' OR \'1\'=\'1` yazısını SQL əmri kimi deyil, sadəcə qəribə bir mətn kimi axtarır və hücum tamamilə zərərsizləşir.',
    analogy: {
      title: 'İmzalanmış rəsmi blank vs ağ kağız',
      scenario:
        'Rəsmi blankda qaydalar əvvəlcədən çap olunub, siz yalnız boş xanaya (`?`) adınızı yazırsınız — ora yeni qanun əlavə edə bilməzsiniz. Parametrləşdirilmiş SQL sorğusu da bazaya əvvəlcə struktur planını, sonra isə xanaların dəyərlərini ayrıca göndərir.',
      code: code(
        'ad = "\' OR \'1\'=\'1"',
        'tehlukeli_sql = f"SELECT * FROM students_demo WHERE full_name = \'{ad}\'"',
        'print("Təhlükəli:", tehlukeli_sql)',
        'print("Təhlükəsiz şablon: SELECT * FROM students_demo WHERE full_name = ? | params:", (ad,))',
      ),
      expectedOutput:
        "Təhlükəli: SELECT * FROM students_demo WHERE full_name = '' OR '1'='1'\nTəhlükəsiz şablon: SELECT * FROM students_demo WHERE full_name = ? | params: (\"' OR '1'='1\",)",
      technicalNote:
        'Birinci sətirdə `OR \'1\'=\'1\'` həmişə doğrudur! İkinci yanaşmada isə SQL strukturuna heç bir kənar komanda qarışmır.',
    },
    technicalHeading: 'Texniki izah: Lokal `sqlite3` + Kodera SQL Playground və Pyodide qeydi',
    technicalExplanation:
      '- **Lokal Python-da `sqlite3`:** `conn = sqlite3.connect("kodera.db")`, `with conn:` uğurlu olanda avtomatik `COMMIT`, xəta olanda `ROLLBACK` edir.\n- **Tək parametrli kortej qaydası:** `cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))` — `(user_id,)` içindəki **vergül** mütləqdir, çünki `execute` ikinci arqument kimi kortej/ardıcıllıq gözləyir!\n- **Brauzer Pyodide 0.27.5 uyğunluq qeydi:** Kodera-nın sürətli izolyasiya olunmuş Pyodide 0.27.5 əsas mühitinə C-əsaslı `sqlite3` genişlənməsi daxil deyil. Buna görə:\n  1. Həqiqi interaktiv SQL sorğularını (SELECT, JOIN, GROUP BY, `students_demo` cədvəli) birbaşa **Kodera SQL Playground** (`/dashboard/lab`) bölməsində real brauzer SQLite (`sql.js`) üzərində icra edə bilərsiniz!\n  2. Aşağıdakı Python məşqlərində isə Pyodide-də 100% işləyən təhlükəsiz parametrləşdirilmiş sorğu bağlayıcısı və SQL Injection-a davamlı mini-cədvəl mühərriki yazacağıq.',
    syntaxExample: {
      title: 'Lokal Python-da real `sqlite3` istifadəsi (kompüterdə icra üçün nümunə)',
      filename: 'sqlite_local_example.py',
      code: code(
        'import sqlite3',
        '',
        'with sqlite3.connect("kodera_local.db") as conn:',
        '    cur = conn.cursor()',
        '    cur.execute("""',
        '        CREATE TABLE IF NOT EXISTS students_demo (',
        '            id INTEGER PRIMARY KEY,',
        '            full_name TEXT NOT NULL,',
        '            gpa REAL NOT NULL',
        '        )',
        '    """)',
        '    # TƏHLÜKƏSİZ: parametrləşdirilmiş INSERT və SELECT',
        '    cur.execute(',
        '        "INSERT INTO students_demo (full_name, gpa) VALUES (?, ?)",',
        '        ("Aysel Məmmədova", 94.5),',
        '    )',
        '    rows = cur.execute(',
        '        "SELECT full_name, gpa FROM students_demo WHERE gpa >= ?",',
        '        (85.0,),',
        '    ).fetchall()',
        '    print(rows)',
      ),
    },
    examples: [
      {
        title: 'Pyodide-də işləyən təhlükəsiz SQL parametr bağlayıcısı modeli',
        filename: 'safe_sql_binder.py',
        code: code(
          'def sql_deyer_formatla(val: int | float | str | None) -> str:',
          '    if val is None:',
          '        return "NULL"',
          '    if isinstance(val, bool) or not isinstance(val, (int, float, str)):',
          '        raise TypeError("Dəstəklənməyən SQL parametr tipi")',
          '    if isinstance(val, (int, float)):',
          '        return str(val)',
          '    return "\'" + val.replace("\'", "\'\'") + "\'"',
          '',
          'print(sql_deyer_formatla(90))',
          'print(sql_deyer_formatla("O\'Reilly"))',
          'print(sql_deyer_formatla(None))',
        ),
        expectedOutput: "90\n'O''Reilly'\nNULL",
        walkthroughIntro: 'SQL standartında mətn içindəki tək dırnaq ikiqat tək dırnaqla (`\'\'`) qaçırılır (escape olunur):',
        steps: [
          { line: 2, note: 'Python `None` → SQL `NULL`.' },
          { line: 8, note: '`"O\'Reilly"` → `\'O\'\'Reilly\'` — dırnaq mətnin xaricinə çıxa bilmir!' },
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Kodera SQL Playground ilə əlaqə',
        text: 'Python backend proqramlarında yazdığınız `SELECT`, `WHERE`, `GROUP BY` və `JOIN` sorğularını canlı SQLite verilənlər bazasında sınaqdan keçirmək üçün menyudan **Laboratoriya → SQL Playground** (`/dashboard/lab`) bölməsinə keçid edə bilərsiniz.',
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Tək SQL parametrini vergülsüz `(user_id)` kimi ötürmək',
        description:
          '`(42)` kortej deyil, sadəcə tam ədəddir! `sqlite3` `execute()` ikinci arqument kimi ardıcıllıq (`tuple`/`list`) gözlədiyi üçün `(42,)` yazılmalıdır.',
        wrongCode: code(
          'def execute_mock(sql: str, params: tuple):',
          '    if not isinstance(params, tuple):',
          '        raise TypeError("Parametrlər tuple olmalıdır")',
          '    return sql, params',
          '',
          'execute_mock("SELECT * FROM users WHERE id = ?", (42))',
        ),
        whyItHappens:
          'Vergülsüz `(42)` sadəcə mötərizəli `int`-dir; tək elementli kortej mütləq `(42,)` yazılır.',
        correctedCode: code(
          'def execute_mock(sql: str, params: tuple):',
          '    if not isinstance(params, tuple):',
          '        raise TypeError("Parametrlər tuple olmalıdır")',
          '    return sql, params',
          '',
          'print(execute_mock("SELECT * FROM users WHERE id = ?", (42,)))',
        ),
        expectedError: 'TypeError',
      },
    ],
    exercises: [
      {
        title: 'Təhlükəsiz parametrləşdirilmiş SQL bağlayıcısı (`bind_sql`)',
        instructions:
          '`bind_sql(template: str, params: tuple) -> str` funksiyasını yazın. Funksiya `template` daxilindəki `?` sayının `len(params)` ilə bərabər olduğunu yoxlamalıdır (fərqlidirsə `ValueError("Parametr sayı uyğun gəlmir")` qaldırsın). Hər `?` işarəsini növbə ilə uyğun parametrlə təhlükəsiz əvəzləsin: `None` → `"NULL"`, `int`/`float` (amma `bool` deyil) → `str(p)`, `str` → tək dırnaqları `\'` → `\'\'` edərək `\'...\'` şəklində. Girişdə 1-ci sətirdə SQL şablonu, 2-ci sətirdə 1 ədəd `str` parametr verilir; nəticəni çap edin.',
        starterCode:
          'def bind_sql(template: str, params: tuple) -> str:\n    pass\n\nif __name__ == "__main__":\n    sql = input()\n    param = input()\n    print(bind_sql(sql, (param,)))\n',
        solutionCode: code(
          'def bind_sql(template: str, params: tuple) -> str:',
          '    if template.count("?") != len(params):',
          '        raise ValueError("Parametr sayı uyğun gəlmir")',
          '    hisseler = template.split("?")',
          '    netice = [hisseler[0]]',
          '    for p, sonraki in zip(params, hisseler[1:]):',
          '        if p is None:',
          '            deyer = "NULL"',
          '        elif isinstance(p, bool):',
          '            raise TypeError("bool dəstəklənmir")',
          '        elif isinstance(p, (int, float)):',
          '            deyer = str(p)',
          '        elif isinstance(p, str):',
          '            deyer = "\'" + p.replace("\'", "\'\'") + "\'"',
          '        else:',
          '            raise TypeError("Dəstəklənməyən tip")',
          '        netice.append(deyer)',
          '        netice.append(sonraki)',
          '    return "".join(netice)',
          '',
          'if __name__ == "__main__":',
          '    sql = input()',
          '    param = input()',
          '    print(bind_sql(sql, (param,)))',
        ),
        solutionExplanation:
          '`template.split("?")` ilə şablonu bir dəfə parçalayıb hissələri yığmaq hətta parametrin özünün içində `?` simvolu olsa belə (məsələn `"Salam?"`) ikinci əvəzləmə xətasının qarşısını alır!',
        hints: [
          '`template.replace("?", ..., 1)` əvəzinə `template.split("?")` istifadə edin ki, parametrin içində `?` varsa təkrar əvəzlənməsin!',
          'Mətn parametrlərində `.replace("\'", "\'\'")` edin.',
        ],
        testCases: [
          {
            label: 'Normal ad: Aysel',
            stdinInput: 'SELECT * FROM students_demo WHERE full_name = ?\nAysel',
            expectedStdout: "SELECT * FROM students_demo WHERE full_name = 'Aysel'",
            assertionCode:
              'assert bind_sql("SELECT * FROM t WHERE a = ? AND b = ?", ("x?", 10)) == "SELECT * FROM t WHERE a = \'x?\' AND b = 10" and bind_sql("INSERT VALUES (?)", (None,)) == "INSERT VALUES (NULL)"',
          },
          {
            label: "SQL Injection cəhdi: ' OR '1'='1 təhlükəsiz qaçırılır",
            stdinInput: "SELECT * FROM users WHERE name = ?\n' OR '1'='1",
            expectedStdout: "SELECT * FROM users WHERE name = ''' OR ''1''=''1'",
          },
          {
            label: 'Gizli test: parametr sayı uyğunsuzluğu ValueError qaldırmalıdır',
            stdinInput: 'SELECT * FROM t WHERE k = ?\nO\'Brien',
            expectedStdout: "SELECT * FROM t WHERE k = 'O''Brien'",
            assertionCode:
              'try:\n    bind_sql("SELECT ? ?", (1,))\n    raise AssertionError("ValueError qaldırılmadı")\nexcept ValueError:\n    pass',
            isHidden: true,
          },
        ],
      },
      {
        title: 'SQL Injection-a davamlı yaddaş cədvəli (`MiniCedvel`)',
        instructions:
          '`MiniCedvel` sinfi yazın: `__init__(self)` boş `self.setirler: list[dict]` yaradır; `elave_et(self, **sutunlar)` sətir əlavə edir; `sec(self, sutun: str, deyer) -> list[dict]` yalnız `s.get(sutun) == deyer` olan sətirləri qaytarır (dəqiq parametr müqayisəsi — SQL Injection mümkün deyil!). Girişdə `n`, növbəti `n` sətirdə `ad seher bal`, son sətirdə axtarılan `seher` verilir. Uyğun tələbələrin adlarını vergül+boşluqla (yoxdursa `"Tapılmadı"`) çap edin.',
        starterCode:
          'class MiniCedvel:\n    def __init__(self) -> None:\n        self.setirler: list[dict] = []\n\n    def elave_et(self, **sutunlar) -> None:\n        pass\n\n    def sec(self, sutun: str, deyer) -> list[dict]:\n        pass\n\nif __name__ == "__main__":\n    cedvel = MiniCedvel()\n    n = int(input())\n    for _ in range(n):\n        ad, seher, bal = input().split()\n        cedvel.elave_et(ad=ad, seher=seher, bal=int(bal))\n    hedef = input().strip()\n    tapilan = cedvel.sec("seher", hedef)\n    print(", ".join(r["ad"] for r in tapilan) if tapilan else "Tapılmadı")\n',
        solutionCode: code(
          'class MiniCedvel:',
          '    def __init__(self) -> None:',
          '        self.setirler: list[dict] = []',
          '',
          '    def elave_et(self, **sutunlar) -> None:',
          '        self.setirler.append(dict(sutunlar))',
          '',
          '    def sec(self, sutun: str, deyer) -> list[dict]:',
          '        return [s for s in self.setirler if s.get(sutun) == deyer]',
          '',
          'if __name__ == "__main__":',
          '    cedvel = MiniCedvel()',
          '    n = int(input())',
          '    for _ in range(n):',
          '        ad, seher, bal = input().split()',
          '        cedvel.elave_et(ad=ad, seher=seher, bal=int(bal))',
          '    hedef = input().strip()',
          '    tapilan = cedvel.sec("seher", hedef)',
          '    print(", ".join(r["ad"] for r in tapilan) if tapilan else "Tapılmadı")',
        ),
        solutionExplanation:
          'Dəqiq bərabərlik yoxlaması (`s.get(sutun) == deyer`) parametrli SQL `WHERE seher = ?` davranışını əks etdirir: `"\' OR \'1\'=\'1"` göndərildikdə heç bir məlumat sızmır.',
        hints: [
          '`elave_et` içində `self.setirler.append(dict(sutunlar))` yazın.',
          '`sec` içində list comprehension ilə `s.get(sutun) == deyer` süzün.',
        ],
        testCases: [
          {
            label: 'Bakı tələbələri → Aysel, Nigar',
            stdinInput: '3\nAysel Bakı 95\nMurad Gəncə 80\nNigar Bakı 88\nBakı',
            expectedStdout: 'Aysel, Nigar',
          },
          {
            label: "SQL Injection girişi → Tapılmadı (məlumat sızmır!)",
            stdinInput: "2\nAysel Bakı 95\nMurad Gəncə 80\n' OR '1'='1",
            expectedStdout: 'Tapılmadı',
            assertionCode:
              't = MiniCedvel(); t.elave_et(ad="X", seher="Sumqayıt"); assert t.sec("seher", "\' OR 1=1 --") == [] and len(t.sec("seher", "Sumqayıt")) == 1',
          },
          {
            label: 'Gizli test: olmayan sütun axtarışı xəta verməməlidir',
            stdinInput: '1\nOrxan Şəki 77\nŞəki',
            expectedStdout: 'Orxan',
            assertionCode: 't = MiniCedvel(); t.elave_et(ad="A"); assert t.sec("olmayan", "A") == []',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: SQL Injection risk skaneri',
      problem:
        '`tehlukeli_sorgudurmu(kod_setri: str) -> bool` funksiyası yazın: sətirdə həm `"SELECT"` (böyük-kiçik fərqi olmadan), həm də `f"` (və ya `.format(`) varsa `True` qaytarsın.',
      solutionCode: code(
        'def tehlukeli_sorgudurmu(kod_setri: str) -> bool:',
        '    k = kod_setri.lower()',
        '    return "select" in k and (\'f"\' in k or "f\'" in k or ".format(" in k)',
        '',
        'print(tehlukeli_sorgudurmu(\'cur.execute(f"SELECT * FROM u WHERE id={x}")\'))',
        'print(tehlukeli_sorgudurmu(\'cur.execute("SELECT * FROM u WHERE id=?", (x,))\'))',
      ),
      solutionExplanation:
        'Statik təhlükəsizlik skanerləri (`bandit`, `semgrep`) məhz bu məntiqlə SQL string birləşdirmələrini tutur.',
    },
    quiz: {
      title: '12.1 Quiz: sqlite3 və SQL Injection Müdafiəsi',
      description: 'Parametrləşdirilmiş sorğular, SQL Injection və sqlite3 qaydalarını yoxlayın.',
      questions: [
        q4(
          'Python-da `sqlite3` ilə istifadəçi girişini `SELECT` sorğusuna əlavə etməyin TƏHLÜKƏSİZ yolu hansıdır?',
          '`cur.execute("SELECT * FROM users WHERE email = ?", (email,))`',
          [
            '`cur.execute(f"SELECT * FROM users WHERE email = \'{email}\'")`',
            '`cur.execute("SELECT * FROM users WHERE email = \'" + email + "\'")`',
            '`cur.execute("SELECT * FROM users WHERE email = %s" % email)`',
          ],
          'Yalnız `?` yer tutucusu və parametr korteji məlumatı SQL sintaksisindən ayıraraq SQL Injection-ın qarşısını alır.',
          0,
        ),
        q4(
          '`cur.execute("SELECT * FROM users WHERE id = ?", (uid,))` ifadəsində `(uid,)` içindəki vergül nə üçün mütləqdir?',
          'Python-da tək elementli kortej (`tuple`) yaratmaq üçün; vergülsüz `(uid)` sadəcə dəyişənin özüdür',
          [
            'SQL-də sətir sonunu bildirmək üçün',
            'İkinci sütunu gizlətmək üçün',
            'Vergül yalnız `INSERT` sorğularında lazımdır',
          ],
          '`execute()` ikinci arqument kimi ardıcıllıq gözləyir; vergülsüz `(42)` `int` olduğu üçün `ValueError`/`TypeError` verir.',
          1,
        ),
        tf(
          '`with sqlite3.connect("app.db") as conn:` blokunda xətasız tamamlanan əməliyyatlar avtomatik `COMMIT`, istisna baş verəndə isə avtomatik `ROLLBACK` olunur.',
          true,
          'Doğrudur: `sqlite3.Connection` kontekst meneceri tranzaksiya atomikliyini avtomatik idarə edir.',
        ),
        mc(
          'SQL Injection hücumu və müdafiəsi haqqında aşağıdakılardan hansıları doğrudur?',
          [
            ['İstifadəçi girişini `f-string` və ya `+` ilə SQL mətninə yapışdırmaq kritik təhlükəsizlik boşluğudur', true],
            ['Parametrləşdirilmiş sorğular (`?` / `$1`) istifadəçi məlumatını SQL komandasından ayırır', true],
            ['Cədvəl/sütun adını dinamik seçmək lazım olduqda yalnız əvvəlcədən təsdiqlənmiş icazə siyahısından (allowlist) istifadə edilməlidir', true],
            ['Yalnız `SELECT` sorğularında SQL Injection ola bilər, `DELETE`/`UPDATE`-də olmur', false],
          ],
          'SQL Injection `SELECT`, `INSERT`, `UPDATE`, `DELETE` — bütün sorğu növlərində baş verə bilər.',
        ),
        q4(
          'Kodera platformasında canlı SQLite bazası üzərində `SELECT`, `JOIN` və `GROUP BY` sorğularını brauzerdə sınamaq üçün hansı bölmə mövcuddur?',
          'Kodera **SQL Playground** (`/dashboard/lab`) — brauzer içi `sql.js` (SQLite WASM) mühərriki',
          [
            'Yalnız Windows Notepad',
            'Yalnız Python `math` modulu',
            'Brauzerdə SQL işlətmək ümumiyyətlə mümkün deyil',
          ],
          'Kodera-nın Laboratoriya bölməsində həm Python Sandbox (Pyodide), həm də real SQLite işlədən SQL Playground mövcuddur.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Heç vaxt istifadəçi girişini `f-string` və ya `+` ilə SQL sorğusuna birləşdirməyin — həmişə `?` parametrləşdirilmiş sorğu istifadə edin.',
      'Tək parametrli kortej `(x,)` vergül ilə yazılır.',
      'Real SQL sorğularını Kodera SQL Playground-da, backend məntiqini isə Python-da məşq edin.',
    ],
    completionCriteria: [
      '`bind_sql` və `MiniCedvel` məşqlərini bütün testlərdən keçirmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Verilənlər bazasını öyrəndikdən sonra növbəti dərsdə backend-in dünya ilə danışdığı dili: HTTP, REST API, JSON cavab strukturları, status kodları və FastAPI əsaslarını öyrənəcəyik!',
  },

  // ===========================================================================
  // LESSON 12.2 — HTTP, REST API, JSON, Status Codes & FastAPI
  // ===========================================================================
  {
    moduleId: PY_M12_MODULE_ID,
    sortOrder: 2,
    slug: 'http-rest-api-status-kodlari-fastapi',
    title: '12.2 HTTP, REST API, Status Kodları, JSON Cavabları və FastAPI Əsasları',
    summary:
      'REST API dizaynı (GET/POST/PUT/DELETE), HTTP status kodları (200/201/400/401/403/404/422/500), ardıcıl JSON cavab strukturları və müasir Python FastAPI nümunələri.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Mobil tətbiqlər, veb saytlar (Kodera-nın özü daxil!) və serverlər bir-biri ilə **HTTP REST API** və **JSON** vasitəsilə danışır. Python-un ən populyar müasir backend framework-ü olan **FastAPI** məhz Modul 10-da öyrəndiyiniz tip işarələri (Type Hints) əsasında qurulub!',
    learningObjectives: [
      'HTTP metodlarının (`GET`, `POST`, `PUT`/`PATCH`, `DELETE`) rolunu düzgün ayırmaq',
      'Əsas HTTP status kodlarını (`200`, `201`, `400`, `401`, `403`, `404`, `422`, `500`) yerində istifadə etmək',
      'Ardıcıl JSON cavab zərfləri (`{"ok": true, "data": ...}` / `{"ok": false, "error": ...}`) dizayn etmək',
      'Sadə **FastAPI** marşrutlarının (`@app.get`, `@app.post`, Pydantic model) quruluşunu oxuyub yazmaq',
    ],
    prerequisites: [
      'JSON (`json.dumps`/`json.loads`) (Dərs 7.1)',
      'Tip işarələri və dekoratorlar (Dərs 10.1, 11.2)',
    ],
    simpleExplanationHeading: 'Sadə izah: Restoranda ofisiant (HTTP) və standart sifariş qabı (JSON)',
    simpleExplanation:
      'Brauzeriniz (müştəri / client) serverə (mətbəxə) HTTP sorğusu göndərir:\n- **`GET /api/courses`** — "Mənə kursların siyahısını gətir" (məlumatı dəyişmir)\n- **`POST /api/courses`** — "Yeni kurs yarat" (gövdədə JSON göndərir)\n- **`PATCH /api/courses/5`** — "5 nömrəli kursu qismən yenilə"\n- **`DELETE /api/courses/5`** — "5 nömrəli kursu sil"\n\nServer isə 3 rəqəmli **status kodu** (məsələn `200 OK`, `201 Created`, `404 Not Found`) və **JSON məlumatı** ilə cavab verir.',
    analogy: {
      title: 'Status kod ailələri (2xx / 4xx / 5xx)',
      scenario:
        '`2xx` = "Hər şey uğurludur" (`200 OK`, `201 Created`), `4xx` = "Müştəri tərəfdə səhv/icazə problemi var" (`400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `422 Validation Error`), `5xx` = "Serverin daxilində gözlənilməz xəta baş verdi" (`500 Internal Server Error`).',
      code: code(
        'import json',
        '',
        'cavab = {"ok": True, "status": 201, "data": {"id": 1, "ad": "Aysel"}}',
        'print(json.dumps(cavab, ensure_ascii=False))',
      ),
      expectedOutput: '{"ok": true, "status": 201, "data": {"id": 1, "ad": "Aysel"}}',
      technicalNote:
        'JSON-da Python-un `True`/`False`/`None` dəyərləri avtomatik `true`/`false`/`null` olur.',
    },
    technicalHeading: 'Texniki izah: FastAPI əsasları və brauzer uyğunluğu qeydi',
    technicalExplanation:
      'Lokal kompüterinizdə `pip install fastapi uvicorn` quraşdırdıqdan sonra cəmi 15 sətirlik Python kodu ilə tam sənədləşdirilmiş (`/docs` Swagger UI!) sürətli REST API qaldıra bilərsiniz.\n\n**Brauzer Pyodide 0.27.5 qeydi:** Real HTTP server (`uvicorn`) şəbəkə portu dinlədiyi və xarici paket (`fastapi`) tələb etdiyi üçün birbaşa Pyodide sandbox-da işə salına bilməz. Buna görə aşağıda əvvəlcə real FastAPI tətbiqinin nümunəsini görəcək, məşqlərdə isə Pyodide-də tam işləyən saf Python REST Router və JSON cavab mühərriki quracağıq!',
    syntaxExample: {
      title: 'Real FastAPI nümunəsi (lokal kompüterdə `uvicorn app:app --reload` ilə işlədilir)',
      filename: 'fastapi_local_app.py',
      code: code(
        'from fastapi import FastAPI, HTTPException',
        'from pydantic import BaseModel',
        '',
        'app = FastAPI(title="Kodera Mini API")',
        'telebeler: dict[int, dict] = {1: {"id": 1, "ad": "Aysel", "bal": 95}}',
        '',
        'class YeniTelebe(BaseModel):',
        '    ad: str',
        '    bal: int',
        '',
        '@app.get("/api/telebeler/{tid}")',
        'def telebe_al(tid: int):',
        '    if tid not in telebeler:',
        '        raise HTTPException(status_code=404, detail="Tələbə tapılmadı")',
        '    return {"ok": True, "data": telebeler[tid]}',
        '',
        '@app.post("/api/telebeler", status_code=201)',
        'def telebe_yarat(body: YeniTelebe):',
        '    yeni_id = max(telebeler, default=0) + 1',
        '    telebeler[yeni_id] = {"id": yeni_id, "ad": body.ad, "bal": body.bal}',
        '    return {"ok": True, "data": telebeler[yeni_id]}',
      ),
    },
    examples: [
      {
        title: 'Pyodide-də işləyən JSON API cavab qurucusu və status təsnifatı',
        filename: 'api_envelope.py',
        code: code(
          'import json',
          '',
          'def cavab_qur(status: int, data=None, error: str | None = None) -> tuple[int, str]:',
          '    body = {"ok": False, "error": error} if error else {"ok": True, "data": data}',
          '    return status, json.dumps(body, ensure_ascii=False)',
          '',
          'print(cavab_qur(200, {"kurs": "Python"}))',
          'print(cavab_qur(404, error="Tapılmadı"))',
        ),
        expectedOutput:
          '(200, \'{"ok": true, "data": {"kurs": "Python"}}\')\n(404, \'{"ok": false, "error": "Tapılmadı"}\')',
        walkthroughIntro: 'Hər API cavabının eyni zərf (`ok`, `data`/`error`) formasında olması frontend-in işini çox asanlaşdırır:',
        steps: [
          { line: 4, note: 'Xəta varsa `ok: false` və `error`, yoxdursa `ok: true` və `data`.' },
          { line: 5, note: '`ensure_ascii=False` Azərbaycan hərflərini oxunaqlı saxlayır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Tapılmayan resurs üçün `200 OK` statusu qaytarmaq',
        description:
          'Məlumat tapılmadıqda `200` qaytarmaq REST qaydalarını pozur — müştəri (brauzer/mobil) bunu uğurlu cavab sanar. Resurs yoxdursa `404`, giriş yoxdursa `401`, icazə yoxdursa `403`, məlumat yanlışdırsa `400`/`422` qaytarılmalıdır.',
        wrongCode: code(
          'import json',
          '# Səhv: etibarsız JSON mətni (tək dırnaq) parse etmək',
          'json.loads("{\'ad\': \'Aysel\'}")',
        ),
        whyItHappens:
          'JSON standartı yalnız cüt dırnaq (`"..."`) qəbul edir; tək dırnaqlı mətn `json.JSONDecodeError` (alt-sinfi `ValueError`) qaldırır.',
        correctedCode: code(
          'import json',
          'print(json.loads(\'{"ad": "Aysel"}\')["ad"])',
        ),
        expectedError: 'JSONDecodeError',
      },
    ],
    exercises: [
      {
        title: 'HTTP Status sinifləndiricisi və JSON cavab qurucusu',
        instructions:
          'İki funksiya yazın:\n1) `status_sinfi(kod: int) -> str` — `200 <= kod < 300` → `"success"`, `400 <= kod < 500` → `"client_error"`, `500 <= kod < 600` → `"server_error"`, əks halda `"other"`.\n2) `api_cavab(kod: int, data=None, error: str | None = None) -> str` — JSON sətiri qaytarsın (`ensure_ascii=False`, `sort_keys=True`): `error` verilərsə `{"error": error, "ok": False, "status": kod}`, əks halda `{"data": data, "ok": True, "status": kod}`.\nGirişdə 1-ci sətirdə `kod` (`int`), 2-ci sətirdə `mesaj` verilir: `kod >= 400` isə `error=mesaj`, əks halda `data={"mesaj": mesaj}` ilə `api_cavab` nəticəsini, 2-ci sətirdə isə `status_sinfi(kod)` çap edin.',
        starterCode:
          'import json\n\ndef status_sinfi(kod: int) -> str:\n    pass\n\ndef api_cavab(kod: int, data=None, error: str | None = None) -> str:\n    pass\n\nif __name__ == "__main__":\n    kod = int(input())\n    mesaj = input().strip()\n    if kod >= 400:\n        print(api_cavab(kod, error=mesaj))\n    else:\n        print(api_cavab(kod, data={"mesaj": mesaj}))\n    print(status_sinfi(kod))\n',
        solutionCode: code(
          'import json',
          '',
          'def status_sinfi(kod: int) -> str:',
          '    if 200 <= kod < 300:',
          '        return "success"',
          '    if 400 <= kod < 500:',
          '        return "client_error"',
          '    if 500 <= kod < 600:',
          '        return "server_error"',
          '    return "other"',
          '',
          'def api_cavab(kod: int, data=None, error: str | None = None) -> str:',
          '    if error is not None:',
          '        payload = {"error": error, "ok": False, "status": kod}',
          '    else:',
          '        payload = {"data": data, "ok": True, "status": kod}',
          '    return json.dumps(payload, ensure_ascii=False, sort_keys=True)',
          '',
          'if __name__ == "__main__":',
          '    kod = int(input())',
          '    mesaj = input().strip()',
          '    if kod >= 400:',
          '        print(api_cavab(kod, error=mesaj))',
          '    else:',
          '        print(api_cavab(kod, data={"mesaj": mesaj}))',
          '    print(status_sinfi(kod))',
        ),
        solutionExplanation:
          '`sort_keys=True` JSON açarlarını sabit ardıcıllıqda saxlayır ki, avtomatik testlər deterministik müqayisə apara bilsin.',
        hints: [
          '`json.dumps(payload, ensure_ascii=False, sort_keys=True)` istifadə edin.',
          'Status aralıqları: `200..299`, `400..499`, `500..599`.',
        ],
        testCases: [
          {
            label: '201 Created → success',
            stdinInput: '201\nYaradıldı',
            expectedStdout: '{"data": {"mesaj": "Yaradıldı"}, "ok": true, "status": 201}\nsuccess',
          },
          {
            label: '404 Not Found → client_error',
            stdinInput: '404\nTapılmadı',
            expectedStdout: '{"error": "Tapılmadı", "ok": false, "status": 404}\nclient_error',
          },
          {
            label: 'Gizli test: 500 server_error və 301 other',
            stdinInput: '500\nDaxili xəta',
            expectedStdout: '{"error": "Daxili xəta", "ok": false, "status": 500}\nserver_error',
            assertionCode: 'assert status_sinfi(301) == "other" and status_sinfi(422) == "client_error"',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Mini REST API Router (`MiniAPI` — GET & POST simulyatoru)',
        instructions:
          '`MiniAPI` sinfi yazın: `__init__(self)` boş `self.db: dict[int, dict]` və `self._next_id = 1` saxlasın. `handle(self, method: str, path: str, body_json: str = "") -> tuple[int, dict]` metodu:\n- `POST /items`: `body_json`-u `json.loads` ilə oxusun; əgər JSON səhvdirsə və ya `"ad"` açarı boş/yoxdursa `(400, {"error": "Yanlış giriş"})`; əks halda yeni `id` verib `self.db[id] = {"id": id, "ad": data["ad"]}` saxlasın və `(201, self.db[id])` qaytarsın.\n- `GET /items/<id>`: `id` varsa `(200, self.db[id])`, yoxdursa `(404, {"error": "Tapılmadı"})`.\n- Digər yollar üçün `(404, {"error": "Marşrut yoxdur"})`.\nGirişdə `n` sətir verilir: `METHOD PATH [JSON]`. Hər sorğunun `status` və `json.dumps(body, ensure_ascii=False, sort_keys=True)` nəticəsini `f"{status} {body_str}"` şəklində çap edin.',
        starterCode:
          'import json\n\nclass MiniAPI:\n    def __init__(self) -> None:\n        self.db: dict[int, dict] = {}\n        self._next_id = 1\n\n    def handle(self, method: str, path: str, body_json: str = "") -> tuple[int, dict]:\n        pass\n\nif __name__ == "__main__":\n    api = MiniAPI()\n    n = int(input())\n    for _ in range(n):\n        h = input().split(" ", 2)\n        method, path = h[0], h[1]\n        body = h[2] if len(h) > 2 else ""\n        st, res = api.handle(method, path, body)\n        print(f"{st} {json.dumps(res, ensure_ascii=False, sort_keys=True)}")\n',
        solutionCode: code(
          'import json',
          '',
          'class MiniAPI:',
          '    def __init__(self) -> None:',
          '        self.db: dict[int, dict] = {}',
          '        self._next_id = 1',
          '',
          '    def handle(self, method: str, path: str, body_json: str = "") -> tuple[int, dict]:',
          '        if method == "POST" and path == "/items":',
          '            try:',
          '                data = json.loads(body_json)',
          '            except (ValueError, TypeError):',
          '                return 400, {"error": "Yanlış giriş"}',
          '            if not isinstance(data, dict) or not str(data.get("ad", "")).strip():',
          '                return 400, {"error": "Yanlış giriş"}',
          '            item_id = self._next_id',
          '            self._next_id += 1',
          '            self.db[item_id] = {"id": item_id, "ad": str(data["ad"]).strip()}',
          '            return 201, self.db[item_id]',
          '        if method == "GET" and path.startswith("/items/"):',
          '            try:',
          '                item_id = int(path.split("/", 2)[2])',
          '            except ValueError:',
          '                return 404, {"error": "Tapılmadı"}',
          '            if item_id in self.db:',
          '                return 200, self.db[item_id]',
          '            return 404, {"error": "Tapılmadı"}',
          '        return 404, {"error": "Marşrut yoxdur"}',
          '',
          'if __name__ == "__main__":',
          '    api = MiniAPI()',
          '    n = int(input())',
          '    for _ in range(n):',
          '        h = input().split(" ", 2)',
          '        method, path = h[0], h[1]',
          '        body = h[2] if len(h) > 2 else ""',
          '        st, res = api.handle(method, path, body)',
          '        print(f"{st} {json.dumps(res, ensure_ascii=False, sort_keys=True)}")',
        ),
        solutionExplanation:
          'Bu `MiniAPI` sinfi FastAPI/Flask kimi web framework-lərin daxildə etdiyi əsas 3 işi (routing, JSON parsing/validation, status kodu qaytarma) şəffaf şəkildə göstərir.',
        hints: [
          '`POST /items` zamanı `try/except ValueError` ilə pozulmuş JSON-u tutub `400` qaytarın.',
          '`GET /items/<id>` üçün `path.startswith("/items/")` və `int(...)` yoxlaması aparın.',
        ],
        testCases: [
          {
            label: 'POST 201, GET 200, GET 404',
            stdinInput: '3\nPOST /items {"ad": "Kitab"}\nGET /items/1\nGET /items/99',
            expectedStdout: '201 {"ad": "Kitab", "id": 1}\n200 {"ad": "Kitab", "id": 1}\n404 {"error": "Tapılmadı"}',
          },
          {
            label: 'Pozulmuş JSON və boş ad → 400',
            stdinInput: '2\nPOST /items {sehv\nPOST /items {"ad": ""}',
            expectedStdout: '400 {"error": "Yanlış giriş"}\n400 {"error": "Yanlış giriş"}',
          },
          {
            label: 'Gizli test: ardıcıl ID artımı və naməlum marşrut',
            stdinInput: '3\nPOST /items {"ad": "A"}\nPOST /items {"ad": "B"}\nGET /unknown',
            expectedStdout: '201 {"ad": "A", "id": 1}\n201 {"ad": "B", "id": 2}\n404 {"error": "Marşrut yoxdur"}',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `DELETE /items/<id>` marşrutunu dizayn etmək',
      problem:
        'Verilmiş lüğətdən (`db = {1: "Kitab"}`) açar silən `delete_item(db, item_id)` funksiyası yazın: varsa silib `(200, {"deleted": item_id})`, yoxdursa `(404, {"error": "Tapılmadı"})` qaytarsın.',
      solutionCode: code(
        'def delete_item(db: dict[int, str], item_id: int) -> tuple[int, dict]:',
        '    if item_id in db:',
        '        del db[item_id]',
        '        return 200, {"deleted": item_id}',
        '    return 404, {"error": "Tapılmadı"}',
        '',
        'db = {1: "Kitab"}',
        'print(delete_item(db, 1), delete_item(db, 1))',
      ),
      solutionExplanation:
        'Birinci `DELETE` `200`, ikinci eyni `DELETE` isə artıq resurs olmadığı üçün `404` qaytarır.',
    },
    quiz: {
      title: '12.2 Quiz: HTTP, REST API, Status Kodları və FastAPI',
      description: 'HTTP metodları, status kodları (401 vs 403, 200 vs 201), JSON və FastAPI əsaslarını yoxlayın.',
      questions: [
        q4(
          'HTTP `401 Unauthorized` və `403 Forbidden` status kodları arasındakı fərq nədir?',
          '`401` istifadəçinin kimliyinin təsdiqlənmədiyini (giriş/token yoxdur), `403` isə kimliyi məlum olsa da bu əməliyyata icazəsi olmadığını (məsələn, tələbənin admin səhifəsinə girmək istəməsi) bildirir',
          [
            '`401` server xətasıdır, `403` uğurlu cavabdır',
            'İkisi də "səhifə tapılmadı" deməkdir',
            '`403` yalnız `POST` sorğularında işlənir',
          ],
          'Authentication (`401` — sən kimsən?) ilə Authorization (`403` — sənin buna hüququn çatırmı?) backend təhlükəsizliyinin təməl fərqidir.',
          0,
        ),
        q4(
          'REST API-də yeni resurs (məsələn yeni tələbə və ya sifariş) uğurla yaradıldıqda hansı HTTP metodu və status kodu istifadə olunur?',
          '`POST` metodu və `201 Created` status kodu',
          [
            '`GET` metodu və `404 Not Found`',
            '`DELETE` metodu və `500 Internal Server Error`',
            '`GET` metodu və `401 Unauthorized`',
          ],
          'Yeni resurs yaratmaq üçün `POST`, cavab olaraq isə `201 Created` (və ya uyğun halda `200`) standartdır.',
          1,
        ),
        tf(
          'FastAPI-də Python tip işarələri (`tid: int`, Pydantic `BaseModel`) həm giriş məlumatlarını avtomatik yoxlayır (`422` xətası ilə), həm də `/docs` interaktiv API sənədlərini özü yaradır.',
          true,
          'Doğrudur: FastAPI-nin əsas gücü Modul 10-da öyrəndiyimiz Python tip anotasiyalarına əsaslanmasıdır.',
        ),
        mc(
          'HTTP status kodları və onların mənaları haqqında hansı uyğunluqlar DÜZGÜNDÜR?',
          [
            ['`200` — Sorğu uğurla yerinə yetirildi (OK)', true],
            ['`404` — İstənilən resurs tapılmadı (Not Found)', true],
            ['`500` — Server tərəfində gözlənilməz daxili xəta (Internal Server Error)', true],
            ['`201` — İstifadəçinin giriş icazəsi yoxdur', false],
          ],
          '`201` uğurlu yaradılmanı (`Created`) bildirir; icazə yoxluğu `401`/`403`-dür.',
        ),
        q4(
          '`GET` sorğusu nə üçün serverdə məlumat silməməli və ya dəyişməməlidir?',
          '`GET` "təhlükəsiz" (safe) oxuma metodu sayılır — brauzerlər, axtarış robotları və keşlər onu təkrar-təkrar avtomatik çağıra bilər',
          [
            '`GET` sorğusu JSON qaytara bilmir',
            '`GET` yalnız adminlər üçündür',
            'Python `GET` sorğusunu dəstəkləmir',
          ],
          'Əgər `GET /delete-user/5` yazsanız, sadəcə linkin önizləməsini yükləyən brauzer belə məlumatı silə bilər! Dəyişikliklər həmişə `POST`/`PUT`/`PATCH`/`DELETE` ilə edilməlidir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'REST metodları: `GET` (oxu), `POST` (yarat), `PUT`/`PATCH` (yenilə), `DELETE` (sil).',
      'Status kodlarını dəqiq seçin: `200`/`201` (uğur), `400`/`422` (səhv giriş), `401` (girişsiz), `403` (icazəsiz), `404` (tapılmadı), `500` (server xətası).',
      'FastAPI Python tip işarələri üzərində avtomatik validasiya və `/docs` sənədləşdirməsi qurur.',
    ],
    completionCriteria: [
      '`status_sinfi`/`api_cavab` və `MiniAPI` məşqlərini tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'API-niz işləyir, amma 100.000 istifadəçi gələndə yavaşlayırsa nə edəcəksiniz? Növbəti dərsdə Big-O mürəkkəbliyini, `list` vs `set` vs `dict` seçimini, memoizasiyanı və sıralama ticarətlərini öyrənəcəyik!',
  },

  // ===========================================================================
  // LESSON 12.3 — Big-O Complexity, Data Structures, Recursion & Sorting
  // ===========================================================================
  {
    moduleId: PY_M12_MODULE_ID,
    sortOrder: 3,
    slug: 'big-o-murekkebliyi-list-set-dict-siralama',
    title: '12.3 Big-O Mürəkkəbliyi: list vs set vs dict, Rekursiya və Sıralama Seçimləri',
    summary:
      'Alqoritm sürətini Big-O notasiyası ilə ölçmək, O(n) siyahı axtarışını O(1) set/dict ilə əvəzləmək, @lru_cache memoizasiyası və Timsort (O(n log n)) ticarətləri.',
    estimatedMinutes: 35,
    whyWeLearn:
      '100 elementdə 1 millisaniyədə işləyən `O(n^2)` alqoritm 100.000 elementdə dəqiqələrlə donub qala bilər. Düzgün məlumat strukturunu (`set`/`dict` əvəzinə `list` seçməmək) və memoizasiyanı (`@lru_cache`) bilmək proqramınızı 1000 dəfə sürətləndirir — həm də texniki iş müsahibələrinin ən əsas mövzusudur!',
    learningObjectives: [
      '`O(1)`, `O(log n)`, `O(n)`, `O(n log n)` və `O(n^2)` artım əyrilərini müqayisə etmək',
      '`x in list` (`O(n)`) ilə `x in set` / `x in dict` (`O(1)` orta) arasındakı dramatik fərqi tətbiq etmək',
      'Sadə rekursiyanın `O(2^n)` təhlükəsini `@functools.lru_cache` (memoizasiya) ilə `O(n)`-ə endirmək',
      'Python-un daxili `sorted()` / `.sort()` (Timsort — `O(n log n)`, stabil) alqoritminin xüsusiyyətlərini bilmək',
    ],
    prerequisites: [
      'Xətti və ikilik axtarış (Dərs 8.1)',
      'Rekursiya (Dərs 6.3), `set` və `dict` (Modul 5)',
    ],
    simpleExplanationHeading: 'Sadə izah: Məlumat 10 dəfə böyüyəndə vaxt neçə dəfə artır?',
    simpleExplanation:
      '**Big-O notasiyası** saniyələri yox, məlumat ölçüsü `n` böyüdükcə əməliyyat sayının **necə böyüdüyünü** göstərir:\n- **`O(1)` (Sabit):** Siyahıda `a[5]` oxumaq və ya `dict["aysel"]` / `x in set` — istər 10, istər 10 milyon element olsun, təxminən 1 addım!\n- **`O(log n)` (Loqarifmik):** Sıralı siyahıda ikilik axtarış — 1.000.000 elementdə cəmi ~20 addım.\n- **`O(n)` (Xətti):** Bir `for` dövrü, `x in list`, `sum(list)`.\n- **`O(n log n)`:** Python-un `sorted()` (Timsort) sıralaması.\n- **`O(n^2)` (Kvadratik):** İç-içə iki `for` dövrü — 10.000 elementdə 100 milyon addım!',
    analogy: {
      title: 'Sözlükdə (lütğətdə) söz tapmaq vs qarışıq vərəqləri bir-bir çevirmək',
      scenario:
        'Qarışıq vərəqlər yığınında (`list`) bir adı axtarmaq orta hesabla yarısını çevirmək deməkdir (`O(n)`). Hash cədvəli (`dict`/`set`) isə sizə birbaşa dəqiq rəf nömrəsini verir (`O(1)`)!',
      code: code(
        '# O(n^2) yerinə O(n): iki siyahının ortaq elementləri',
        'a = [1, 2, 3, 4, 5, 6]',
        'b = [4, 5, 6, 7, 8, 9]',
        'ortaq = sorted(set(a) & set(b))',
        'print(ortaq)',
      ),
      expectedOutput: '[4, 5, 6]',
      technicalNote:
        'Əgər `[x for x in a if x in b]` yazsaydıq, hər `x` üçün `b` siyahısı başdan sona axtarılar (`O(n * m)`). `set(a) & set(b)` isə `O(n + m)` vaxtda işləyir!',
    },
    diagram: {
      title: 'Diaqram: Big-O böyümə əyriləri (n artdıqca addım sayı)',
      url: '/diagrams/python-big-o-growth.svg',
      alt: 'O(1), O(log n), O(n), O(n log n) və O(n^2) əyrilərinin müqayisəsi',
      caption: 'Məlumat ölçüsü n artdıqca O(n^2) kəskin yüksəlir, O(1) və O(log n) isə demək olar ki, sabit qalır.',
    },
    technicalHeading: 'Texniki izah: Rekursiyada `@lru_cache` və Timsort stabilliyi',
    technicalExplanation:
      '1. **Rekursiya tələsi:** Sadə `fib(n) = fib(n-1) + fib(n-2)` eyni alt-məsələləri milyonlarla dəfə təkrar hesablayır (`O(2^n)` — `fib(45)` saniyələr/dəqiqələr çəkir!). Üzərinə **`@functools.lru_cache(maxsize=None)`** əlavə edildikdə hər `n` yalnız 1 dəfə hesablanır və nəticə lüğətdə keşlənir → **`O(n)`**!\n2. **Sıralama ticarəti:** Python-un `sorted()` və `.sort()` funksiyaları **Timsort** (`O(n log n)` ən pis, qismən sıralı məlumatda `O(n)`) işlədir və **stabildir** — açarı bərabər olan elementlərin ilkin sırası pozulmur.\n3. **Yaddaş vs Sürət ticarəti (Time-Space Tradeoff):** `set`/`dict` və `@lru_cache` əlavə RAM yaddaşı (`O(n)`) istifadə edərək vaxtı `O(n^2)`/`O(2^n)`-dən `O(n)`-ə salır.',
    syntaxExample: {
      title: '`@lru_cache` ilə `O(2^n)`-dən `O(n)`-ə sıçrayış və stabil sıralama',
      filename: 'bigo_lru_sort.py',
      code: code(
        'from functools import lru_cache',
        '',
        '@lru_cache(maxsize=None)',
        'def fib(n: int) -> int:',
        '    if n <= 1:',
        '        return n',
        '    return fib(n - 1) + fib(n - 2)',
        '',
        'print("fib(50):", fib(50))',
        '',
        '# Stabil sıralama: bal bərabər olduqda əvvəlki sıra (Aysel, Nigar) qorunur',
        'telebeler = [("Aysel", 90), ("Murad", 80), ("Nigar", 90)]',
        'print(sorted(telebeler, key=lambda t: t[1], reverse=True))',
      ),
      expectedOutput: "fib(50): 12586269025\n[('Aysel', 90), ('Nigar', 90), ('Murad', 80)]",
    },
    examples: [
      {
        title: '`O(n)` Two-Sum alqoritmi (`dict` ilə tək keçid)',
        filename: 'two_sum_fast.py',
        code: code(
          'def iki_cem_var(ededler: list[int], hedef: int) -> bool:',
          '    gorulenler: set[int] = set()',
          '    for x in ededler:',
          '        if (hedef - x) in gorulenler:',
          '            return True',
          '        gorulenler.add(x)',
          '    return False',
          '',
          'print(iki_cem_var([2, 7, 11, 15], 9))',
          'print(iki_cem_var([1, 2, 3], 10))',
        ),
        expectedOutput: 'True\nFalse',
        walkthroughIntro: 'İç-içə iki dövr (`O(n^2)`) əvəzinə `set` ilə cəmi 1 keçid (`O(n)`) kifayətdir:',
        steps: [
          { line: 2, note: '`gorulenler` çoxluğunda `in` yoxlaması orta `O(1)` vaxt aparır.' },
          { line: 4, note: 'Cari `x` üçün çatışmayan cüt (`hedef - x`) əvvəllər görülübsə dərhal `True`!' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Böyük dövrün içində `if x in boyuk_siyahi:` yazmaq',
        description:
          'Xarici dövr `O(n)`, içindəki `x in list` yenə `O(n)` → cəmi `O(n^2)`! Siyahını dövrdən əvvəl `set`-ə çevirməklə dərhal `O(n)` olur.',
        wrongCode: code(
          '# Səhv: unhashable list-i lru_cache funksiyasına göndərmək',
          'from functools import lru_cache',
          '@lru_cache',
          'def cemle(a):',
          '    return sum(a)',
          'cemle([1, 2, 3])',
        ),
        whyItHappens:
          '`@lru_cache` arqumentləri daxili lüğətdə açar kimi saxlayır; `list` hashable deyil, ona görə `tuple` ötürülməlidir (`cemle((1, 2, 3))`).',
        correctedCode: code(
          'from functools import lru_cache',
          '@lru_cache',
          'def cemle(a: tuple[int, ...]) -> int:',
          '    return sum(a)',
          'print(cemle((1, 2, 3)))',
        ),
        expectedError: 'TypeError',
      },
    ],
    exercises: [
      {
        title: '`O(n)` Two-Sum: Hədəf cəmi verən iki indeks (`dict` ilə)',
        instructions:
          '`iki_cem_indeksi(ededler: list[int], hedef: int) -> tuple[int, int] | None` funksiyasını `O(n)` vaxtda (`dict` istifadə edərək!) yazın: siyahıda `ededler[i] + ededler[j] == hedef` (`i < j`) şərtini ödəyən ilk cütlüyün `(i, j)` indekslərini qaytarsın, yoxdursa `None`. Girişdə 1-ci sətirdə boşluqla ayrılmış ədədlər, 2-ci sətirdə `hedef` verilir. Tapılarsa `f"{i} {j}"`, tapılmazsa `"Yoxdur"` çap edin.',
        starterCode:
          'def iki_cem_indeksi(ededler: list[int], hedef: int) -> tuple[int, int] | None:\n    pass\n\nif __name__ == "__main__":\n    ededler = [int(x) for x in input().split()]\n    hedef = int(input())\n    res = iki_cem_indeksi(ededler, hedef)\n    print(f"{res[0]} {res[1]}" if res is not None else "Yoxdur")\n',
        solutionCode: code(
          'def iki_cem_indeksi(ededler: list[int], hedef: int) -> tuple[int, int] | None:',
          '    indeksler: dict[int, int] = {}',
          '    for j, x in enumerate(ededler):',
          '        lazim = hedef - x',
          '        if lazim in indeksler:',
          '            return (indeksler[lazim], j)',
          '        if x not in indeksler:',
          '            indeksler[x] = j',
          '    return None',
          '',
          'if __name__ == "__main__":',
          '    ededler = [int(x) for x in input().split()]',
          '    hedef = int(input())',
          '    res = iki_cem_indeksi(ededler, hedef)',
          '    print(f"{res[0]} {res[1]}" if res is not None else "Yoxdur")',
        ),
        solutionExplanation:
          'Hər ədəd lüğətə yalnız 1 dəfə əlavə olunur və `lazim in indeksler` yoxlaması `O(1)` çəkir — 10.000 elementdə belə anında cavab verir!',
        hints: [
          '`indeksler[deyer] = indeks` lüğəti saxlayın.',
          'Hər `(j, x)` üçün əvvəlcə `hedef - x` lüğətdə varmı yoxlayın, sonra `x`-i əlavə edin (özü-özü ilə cütləşməsin!).',
        ],
        testCases: [
          {
            label: '2 7 11 15 / 9 → 0 1',
            stdinInput: '2 7 11 15\n9',
            expectedStdout: '0 1',
            assertionCode: 'assert iki_cem_indeksi([3, 3], 6) == (0, 1) and iki_cem_indeksi([3, 2, 4], 6) == (1, 2)',
          },
          {
            label: 'Tapılmayan cüt → Yoxdur',
            stdinInput: '1 2 3\n10',
            expectedStdout: 'Yoxdur',
          },
          {
            label: 'Gizli test: 5000 elementli performans testi (O(n) olmalıdır!)',
            stdinInput: '-5 4 9 12\n7',
            expectedStdout: '0 3',
            assertionCode:
              'big = list(range(5000))\nassert iki_cem_indeksi(big, 9997) == (4998, 4999) and iki_cem_indeksi(big, -1) is None',
            isHidden: true,
          },
        ],
      },
      {
        title: '`@lru_cache` ilə sürətli rekursiya: Pilləkən yolları',
        instructions:
          '`n` pilləli pilləkəni hər addımda 1 və ya 2 pillə çıxaraq neçə fərqli üsulla qalxmaq olar? (`n=1 → 1`, `n=2 → 2`, `n=3 → 3`, `n=4 → 5`, ümumi halda `yollar(n) = yollar(n-1) + yollar(n-2)`). `@lru_cache(maxsize=None)` dekoratoru ilə `pilleken_yollari(n: int) -> int` rekursiv funksiyasını yazın (`n <= 0` üçün `0`). Girişdən `n` oxuyub cavabı çap edin. (Gizli testdə `n = 60` yoxlanacaq — memoizasiyasız vaxt bitəcək!)',
        starterCode:
          'from functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef pilleken_yollari(n: int) -> int:\n    pass\n\nif __name__ == "__main__":\n    print(pilleken_yollari(int(input())))\n',
        solutionCode: code(
          'from functools import lru_cache',
          '',
          '@lru_cache(maxsize=None)',
          'def pilleken_yollari(n: int) -> int:',
          '    if n <= 0:',
          '        return 0',
          '    if n <= 2:',
          '        return n',
          '    return pilleken_yollari(n - 1) + pilleken_yollari(n - 2)',
          '',
          'if __name__ == "__main__":',
          '    print(pilleken_yollari(int(input())))',
        ),
        solutionExplanation:
          '`@lru_cache(maxsize=None)` rekursiyanın `O(2^n)` eksponensial partlayışını `O(n)` xətti vaxta endirir — `pilleken_yollari(60)` 1 millisaniyədən az çəkir!',
        hints: [
          'Baza halları: `n <= 0 → 0`, `n == 1 → 1`, `n == 2 → 2`.',
          '`@lru_cache(maxsize=None)` mütləq funksiyanın üzərində olmalıdır.',
        ],
        testCases: [
          {
            label: 'n = 5 → 8',
            stdinInput: '5',
            expectedStdout: '8',
          },
          {
            label: 'n = 10 → 89',
            stdinInput: '10',
            expectedStdout: '89',
          },
          {
            label: 'Gizli test: n = 60 (memoizasiya sürət testi)',
            stdinInput: '60',
            expectedStdout: '2504730781961',
            assertionCode: 'assert pilleken_yollari(0) == 0 and pilleken_yollari(50) == 20365011074',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: İki açara görə sıralama (Timsort)',
      problem:
        'Tələbələri `[("Murad", 85), ("Aysel", 95), ("Ləman", 85)]` əvvəlcə bala görə azalan, bal bərabər olduqda isə ada görə artan sıralayıb çap edin.',
      solutionCode: code(
        'telebeler = [("Murad", 85), ("Aysel", 95), ("Ləman", 85)]',
        'print(sorted(telebeler, key=lambda t: (-t[1], t[0])))',
      ),
      solutionExplanation:
        'Kortej açarı `(-bal, ad)` tək `O(n log n)` keçidlə çoxmeyarlı sıralama aparır.',
    },
    quiz: {
      title: '12.3 Quiz: Big-O, Məlumat Strukturları və Sıralama',
      description: 'Big-O artımı, list vs set vs dict, @lru_cache və Timsort biliklərinizi yoxlayın.',
      questions: [
        q4(
          '100.000 elementli kolleksiyada `x in kolleksiya` yoxlamasını tez-tez icra edəcəksinizsə, ən sürətli struktur hansıdır?',
          '`set` (və ya `dict` açarları) — orta `O(1)` axtarış vaxtı',
          [
            '`list` — orta `O(1)`',
            '`tuple` — orta `O(1)`',
            'Hamısının axtarış sürəti eynidir',
          ],
          '`list` və `tuple`-da `in` əməliyyatı xətti (`O(n)`), `set` və `dict`-də isə hash cədvəli sayəsində orta `O(1)` çəkir.',
          0,
        ),
        q4(
          'Sadə rekursiv `fib(n)` funksiyasının üzərinə `@functools.lru_cache(maxsize=None)` əlavə edildikdə vaxt mürəkkəbliyi necə dəyişir?',
          '`O(2^n)`-dən `O(n)`-ə düşür (çünki hər `n` yalnız bir dəfə hesablanıb yadda saxlanır)',
          [
            '`O(n)`-dən `O(n^2)`-ə yüksəlir',
            'Heç bir dəyişiklik olmur',
            'Rekursiya `SyntaxError` verir',
          ],
          'Memoizasiya təkrarlanan alt-çağırışları keşdən `O(1)` vaxtda qaytarır.',
          1,
        ),
        tf(
          'Python-un daxili `sorted()` (Timsort) alqoritmi stabil sıralamadır və ən pis halda `O(n log n)` vaxtda işləyir.',
          true,
          'Doğrudur: Timsort həm `O(n log n)` zəmanəti verir, həm də açarları bərabər olan elementlərin orijinal nisbi sırasını qoruyur.',
        ),
        mc(
          'Aşağıdakı Python əməliyyatları və onların orta Big-O mürəkkəbliyi uyğunluqlarından hansıları DÜZGÜNDÜR?',
          [
            ['`siyahi.append(x)` → orta `O(1)`', true],
            ['`siyahi.insert(0, x)` → `O(n)` (bütün elementlər sağa sürüşür)', true],
            ['`acar in luget` → orta `O(1)`', true],
            ['`x in siyahi` → orta `O(1)`', false],
          ],
          '`x in siyahi` xətti axtarışdır (`O(n)`); digər üç uyğunluq tam doğrudur.',
        ),
        q4(
          'İç-içə iki `for` dövrü (`for i in range(n): for j in range(n):`) işlədən funksiya `n = 1000` əvəzinə `n = 10000` (10 dəfə böyük) aldıqda addım sayı təxminən neçə dəfə artar?',
          '100 dəfə (`10^2 = 100`, yəni `O(n^2)`)',
          ['10 dəfə', '2 dəfə', 'Artmaz, sabit qalar'],
          'Kvadratik (`O(n^2)`) alqoritmdə giriş `k` dəfə böyüdükdə əməliyyat sayı `k * k` dəfə artır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Tez-tez axtarış (`in`) aparılan kolleksiyalar üçün `list` yerinə `set` və ya `dict` seçin (`O(n)` → `O(1)`).',
      'Təkrarlanan alt-məsələli rekursiyaları `@lru_cache(maxsize=None)` ilə `O(n)` sürətinə salın.',
      'Python `sorted()` (Timsort) `O(n log n)` və stabildir; çoxmeyarlı sıralamada kortej açarı (`key=lambda ...: (-bal, ad)`) çox effektivdir.',
    ],
    completionCriteria: [
      '`iki_cem_indeksi` (`O(n)`) və `pilleken_yollari` (`@lru_cache`) məşqlərini gizli performans testləri daxil keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Sürətli alqoritmlərdən sonra növbəti dərsdə proqramların şəbəkə/I/O gözləyərkən dayanmamasını təmin edən `asyncio` (`async`/`await`) və asinxron paralellik konseptlərini öyrənəcəyik!',
  },

  // ===========================================================================
  // LESSON 12.4 — asyncio, async/await & Concurrency
  // ===========================================================================
  {
    moduleId: PY_M12_MODULE_ID,
    sortOrder: 4,
    slug: 'asyncio-async-await-paralellik',
    title: '12.4 asyncio Əsasları: async / await və Asinxron Paralellik Konseptləri',
    summary:
      'Sinxron gözləmə ilə asinxron kooperativ paralellik arasındakı fərq, async def / await korutinləri, Event Loop, asyncio.gather() və Pyodide brauzer mühitində asinxron icra.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Bir backend serveri eyni vaxtda 500 API sorğusuna cavab verəndə hər sorğu verilənlər bazasından cavab gözləyərkən vaxt itirir. **Asinxron proqramlaşdırma (`asyncio`, `async`/`await`)** gözləmə anlarında idarəetməni boş saxlamır — Event Loop vasitəsilə digər tapşırıqları irəlilədir (FastAPI məhz buna görə bu qədər sürətlidir!).',
    learningObjectives: [
      'I/O-bound (şəbəkə/fayl/baza gözləməsi) ilə CPU-bound (ağır riyazi hesablama) tapşırıqları fərqləndirmək',
      '`async def` korutin funksiyası yaratmaq və daxilində `await` istifadə etmək',
      'Event Loop və `asyncio.gather()` ilə bir neçə tapşırığın eyni vaxtda kooperativ işləməsini anlamaq',
      'Brauzer Pyodide mühitində `asyncio.run()` məhdudiyyətinin səbəbini və kooperativ korutin planlayıcısının daxili işini bilmək',
    ],
    prerequisites: [
      'Generatorlar və `yield` (Dərs 11.1)',
      'HTTP və FastAPI əsasları (Dərs 12.2)',
    ],
    simpleExplanationHeading: 'Sadə izah: Çaydan qaynadılarkən boş dayanmayan aşpaz',
    simpleExplanation:
      '**Sinxron aşpaz:** Çaydanı qoyur → 3 dəqiqə çaydana baxıb heç nə etmir → sonra çörək doğrayır → sonra salat hazırlayır (cəmi 9 dəqiqə).\n\n**Asinxron (`async`/`await`) aşpaz:** Çaydanı qoyur (`await su_qaynat()`), su qaynayarkən idarəetməni verir və o arada çörək doğrayıb salat hazırlayır! Tək bir aşpaz (tək thread / Event Loop) heç boş gözləmədən 3 işi 3–4 dəqiqədə bitirir.',
    analogy: {
      title: 'Event Loop — dirijorluq masası',
      scenario:
        '`async def` funksiyası çağırılanda dərhal nəticə qaytarmır — **korutin (coroutine)** obyekti qaytarır. Event Loop bu korutinləri növbəyə düzür: biri `await` nöqtəsində pauza edən kimi digərini işə salır.',
      code: code(
        'import inspect',
        '',
        'async def salam_ver(ad: str) -> str:',
        '    return f"Salam, {ad}!"',
        '',
        'coro = salam_ver("Aysel")',
        'print("Korutin funksiyasıdır?", inspect.iscoroutinefunction(salam_ver))',
        'try:',
        '    coro.send(None)',
        'except StopIteration as done:',
        '    print("Nəticə:", done.value)',
      ),
      expectedOutput: 'Korutin funksiyasıdır? True\nNəticə: Salam, Aysel!',
      technicalNote:
        'Python-da `async def` korutinləri daxildə generatorlara bənzər protokol (`coro.send(None)` → bitəndə `StopIteration.value`) ilə işləyir; `asyncio` Event Loop-u məhz bu mexanizmi avtomatlaşdırır!',
    },
    technicalHeading: 'Texniki izah: Lokal `asyncio.run()` + `gather()` və Pyodide Event Loop fərqi',
    technicalExplanation:
      '- **Lokal kompüterdə:** `asyncio.run(main())` yeni Event Loop yaradır, `await asyncio.gather(t1(), t2())` isə hər iki korutini eyni anda başladır və bütün nəticələri siyahı kimi qaytarır.\n- **I/O-bound vs CPU-bound:** `asyncio` şəbəkə sorğuları, baza gözləməsi, veb-soketlər (**I/O-bound**) üçün mükəmməldir. Ağır riyazi hesablamalar (**CPU-bound**) isə Event Loop-u bloklayır — onlar üçün `multiprocessing` istifadə olunur.\n- **Brauzer Pyodide 0.27.5 uyğunluq qeydi:** Brauzerdəki Python iş mühiti (Pyodide) özü artıq aktiv Event Loop içində işlədiyi üçün `asyncio.run(main())` çağırışı `RuntimeError: asyncio.run() cannot be called from a running event loop` xətası verir. Aşağıda əvvəlcə real lokal `asyncio.run()`/`asyncio.gather()` nümunəsini görəcək, məşqlərdə isə həm Pyodide-də, həm də lokal Python 3.12-də eyni şəkildə qüsursuz işləyən əsl `async def` / `await` korutinləri və kooperativ Event Loop planlayıcısı yazacağıq!',
    syntaxExample: {
      title: 'Lokal Python-da `asyncio.run()` və `asyncio.gather()` (lokal terminal nümunəsi)',
      filename: 'asyncio_local_demo.py',
      code: code(
        'import asyncio',
        '',
        'async def mehsul_yukle(ad: str, gecikme: float) -> str:',
        '    await asyncio.sleep(gecikme)  # bloklamayan I/O gözləməsi',
        '    return f"{ad} hazırdır"',
        '',
        'async def main() -> None:',
        '    # İkisi paralel icra olunur: 1.0 + 1.0 = 2.0 yox, ~1.0 saniyə çəkir!',
        '    neticeler = await asyncio.gather(',
        '        mehsul_yukle("Kitab", 1.0),',
        '        mehsul_yukle("Kurs", 1.0),',
        '    )',
        '    print(neticeler)',
        '',
        'if __name__ == "__main__":',
        '    asyncio.run(main())',
      ),
    },
    examples: [
      {
        title: 'Pyodide-də işləyən kooperativ `async`/`await` Event Loop simulyatoru',
        filename: 'cooperative_loop.py',
        code: code(
          'from collections import deque',
          '',
          'class NovbeVer:',
          '    """Event Loop-a idarəetməni bir addımlıq təhvil verən awaitable."""',
          '    def __await__(self):',
          '        yield',
          '',
          'async def isci(ad: str, log: list[str]) -> str:',
          '    log.append(f"{ad}:1")',
          '    await NovbeVer()',
          '    log.append(f"{ad}:2")',
          '    return f"{ad}-OK"',
          '',
          'def mini_gather(korutinler: list) -> list:',
          '    novbe = deque(enumerate(korutinler))',
          '    neticeler = [None] * len(korutinler)',
          '    while novbe:',
          '        idx, coro = novbe.popleft()',
          '        try:',
          '            coro.send(None)',
          '            novbe.append((idx, coro))',
          '        except StopIteration as done:',
          '            neticeler[idx] = done.value',
          '    return neticeler',
          '',
          'iz: list[str] = []',
          'cavab = mini_gather([isci("A", iz), isci("B", iz)])',
          'print("Növbələşmə:", " ".join(iz))',
          'print("Nəticələr:", cavab)',
        ),
        expectedOutput: "Növbələşmə: A:1 B:1 A:2 B:2\nNəticələr: ['A-OK', 'B-OK']",
        walkthroughIntro: 'Baxın: `A:1` işlədikdən sonra `await NovbeVer()` idarəetməni `B`-yə verdi — `A:1 B:1 A:2 B:2` növbələşdi!',
        steps: [
          { line: 5, note: '`__await__` içində `yield` Event Loop-a "mən indi pauza edirəm" siqnalı verir.' },
          { line: 17, note: '`deque` növbəsi hər korutini bir addım irəlilədib növbənin sonuna qoyur.' },
          { line: 22, note: 'Korutin `return` edəndə `StopIteration.value` onun nəticəsini verir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `async def` funksiyasını `await` etmədən sadəcə çağırmaq',
        description:
          '`async def f(): return 5` funksiyasını `x = f()` şəklində çağırdıqda `x` `5` olmur — işə düşməmiş `<coroutine object>` olur!',
        wrongCode: code(
          'async def qiymet_al() -> int:',
          '    return 100',
          '',
          'q = qiymet_al()  # await unudulub!',
          'try:',
          '    print(q + 10)',
          'finally:',
          '    q.close()',
        ),
        whyItHappens:
          '`q` `int` deyil, `coroutine` obyektidir; ona `+ 10` tətbiq etdikdə `TypeError` yaranır.',
        correctedCode: code(
          'async def qiymet_al() -> int:',
          '    return 100',
          '',
          'async def cem_al() -> int:',
          '    q = await qiymet_al()',
          '    return q + 10',
          '',
          'c = cem_al()',
          'try:',
          '    c.send(None)',
          'except StopIteration as done:',
          '    print(done.value)',
        ),
        expectedError: 'TypeError',
      },
    ],
    exercises: [
      {
        title: '`async def` və `await` zənciri: Asinxron istifadəçi profili yığımı',
        instructions:
          'İki əsl korutin funksiyası (`async def`) yazın:\n1) `ad_normallasdir(xam_ad: str) -> str` — kənar boşluqları silib `.title()` qaytarsın.\n2) `profil_yarat(xam_ad: str, bal: int) -> dict` — içində `temiz = await ad_normallasdir(xam_ad)` çağırıb `{"ad": temiz, "status": "Keçdi" if bal >= 51 else "Kəsildi"}` qaytarsın.\nVerilmiş `icra_et(coro)` köməkçisi ilə girişdən oxunan `ad` və `bal` üçün `profil_yarat`-ı icra edib `f"{res[\'ad\']}: {res[\'status\']}"` çap edin.',
        starterCode:
          'def icra_et(coro):\n    try:\n        while True:\n            coro.send(None)\n    except StopIteration as done:\n        return done.value\n\nasync def ad_normallasdir(xam_ad: str) -> str:\n    pass\n\nasync def profil_yarat(xam_ad: str, bal: int) -> dict:\n    pass\n\nif __name__ == "__main__":\n    ad = input()\n    bal = int(input())\n    res = icra_et(profil_yarat(ad, bal))\n    print(f"{res[\'ad\']}: {res[\'status\']}")\n',
        solutionCode: code(
          'def icra_et(coro):',
          '    try:',
          '        while True:',
          '            coro.send(None)',
          '    except StopIteration as done:',
          '        return done.value',
          '',
          'async def ad_normallasdir(xam_ad: str) -> str:',
          '    return xam_ad.strip().title()',
          '',
          'async def profil_yarat(xam_ad: str, bal: int) -> dict:',
          '    temiz = await ad_normallasdir(xam_ad)',
          '    return {"ad": temiz, "status": "Keçdi" if bal >= 51 else "Kəsildi"}',
          '',
          'if __name__ == "__main__":',
          '    ad = input()',
          '    bal = int(input())',
          '    res = icra_et(profil_yarat(ad, bal))',
          '    print(f"{res[\'ad\']}: {res[\'status\']}")',
        ),
        solutionExplanation:
          'Hər iki funksiya həqiqi `async def` korutinidir (`inspect.iscoroutinefunction` ilə yoxlanır) və `await` ilə zəncirlənir — həm Pyodide-də, həm də lokal `asyncio.run()`-da işləyir!',
        hints: [
          'Hər iki funksiyanı `async def` ilə təyin edin.',
          '`profil_yarat` içində `await ad_normallasdir(xam_ad)` yazın.',
        ],
        testCases: [
          {
            label: '  aysel  / 88 → Aysel: Keçdi',
            stdinInput: '  aysel  \n88',
            expectedStdout: 'Aysel: Keçdi',
            assertionCode:
              'import inspect; assert inspect.iscoroutinefunction(ad_normallasdir) and inspect.iscoroutinefunction(profil_yarat)',
          },
          {
            label: 'murad / 40 → Murad: Kəsildi',
            stdinInput: 'murad\n40',
            expectedStdout: 'Murad: Kəsildi',
          },
          {
            label: 'Gizli test: sərhəd balı 51 və çoxsözlü ad',
            stdinInput: '  nigar əliyeva \n51',
            expectedStdout: 'Nigar Əliyeva: Keçdi',
            assertionCode: 'assert icra_et(profil_yarat("  test ", 50)) == {"ad": "Test", "status": "Kəsildi"}',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Kooperativ Event Loop planlayıcısı (`paralel_icra`)',
        instructions:
          'Sizə `NovbeVer` awaitable sinfi verilib. İki hissə yazın:\n1) `async def tapsiriq(ad: str, addim_sayi: int, iz: list[str]) -> str` — `1`-dən `addim_sayi`-na qədər hər addımda `iz.append(f"{ad}:{i}")` yazsın və `await NovbeVer()` ilə növbəni digər korutinə ötürsün; sonda `f"{ad}-bitdi"` qaytarsın.\n2) `paralel_icra(korutinler: list) -> list` — `collections.deque` ilə round-robin Event Loop işlətsin və bütün korutinlərin qayıdış dəyərlərini ilkin sırada siyahı kimi qaytarsın.\nGirişdə `n` sətirdə `ad addim_sayi` verilir; 1-ci sətirdə növbələşmiş `iz`-i boşluqla, 2-ci sətirdə nəticələri vergül+boşluqla çap edin.',
        starterCode:
          'from collections import deque\n\nclass NovbeVer:\n    def __await__(self):\n        yield\n\nasync def tapsiriq(ad: str, addim_sayi: int, iz: list[str]) -> str:\n    pass\n\ndef paralel_icra(korutinler: list) -> list:\n    pass\n\nif __name__ == "__main__":\n    n = int(input())\n    iz: list[str] = []\n    korutinler = []\n    for _ in range(n):\n        ad, say = input().split()\n        korutinler.append(tapsiriq(ad, int(say), iz))\n    neticeler = paralel_icra(korutinler)\n    print(" ".join(iz))\n    print(", ".join(neticeler))\n',
        solutionCode: code(
          'from collections import deque',
          '',
          'class NovbeVer:',
          '    def __await__(self):',
          '        yield',
          '',
          'async def tapsiriq(ad: str, addim_sayi: int, iz: list[str]) -> str:',
          '    for i in range(1, addim_sayi + 1):',
          '        iz.append(f"{ad}:{i}")',
          '        await NovbeVer()',
          '    return f"{ad}-bitdi"',
          '',
          'def paralel_icra(korutinler: list) -> list:',
          '    novbe = deque(enumerate(korutinler))',
          '    neticeler = [None] * len(korutinler)',
          '    while novbe:',
          '        idx, coro = novbe.popleft()',
          '        try:',
          '            coro.send(None)',
          '            novbe.append((idx, coro))',
          '        except StopIteration as done:',
          '            neticeler[idx] = done.value',
          '    return neticeler',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    iz: list[str] = []',
          '    korutinler = []',
          '    for _ in range(n):',
          '        ad, say = input().split()',
          '        korutinler.append(tapsiriq(ad, int(say), iz))',
          '    neticeler = paralel_icra(korutinler)',
          '    print(" ".join(iz))',
          '    print(", ".join(neticeler))',
        ),
        solutionExplanation:
          'Bu 15 sətirlik `paralel_icra` `asyncio.gather()` funksiyasının daxili məntiqidir: nəticələr hansı korutinin tez bitməsindən asılı olmayaraq ilkin indekslərdə (`neticeler[idx]`) saxlanır!',
        hints: [
          '`deque(enumerate(korutinler))` hər korutinin orijinal indeksini saxlayır.',
          '`coro.send(None)` `StopIteration` qaldıranda `neticeler[idx] = done.value` yazın, əks halda növbənin sonuna əlavə edin.',
        ],
        testCases: [
          {
            label: 'A(2) və B(2) növbələşir: A:1 B:1 A:2 B:2',
            stdinInput: '2\nA 2\nB 2',
            expectedStdout: 'A:1 B:1 A:2 B:2\nA-bitdi, B-bitdi',
            assertionCode: 'import inspect; assert inspect.iscoroutinefunction(tapsiriq)',
          },
          {
            label: 'Fərqli uzunluqlu tapşırıqlar: A(1) tez bitir, B(3) davam edir',
            stdinInput: '2\nA 1\nB 3',
            expectedStdout: 'A:1 B:1 B:2 B:3\nA-bitdi, B-bitdi',
          },
          {
            label: 'Gizli test: 3 tapşırıq və ilkin nəticə sırası qorunur (B tez bitsə belə)',
            stdinInput: '3\nX 2\nY 1\nZ 2',
            expectedStdout: 'X:1 Y:1 Z:1 X:2 Z:2\nX-bitdi, Y-bitdi, Z-bitdi',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `async` funksiyanın korutin obyektini yoxlamaq',
      problem:
        '`async def ping(): return "pong"` yazıb `inspect.iscoroutinefunction(ping)` nəticəsini və `StopIteration.value` dəyərini çap edin.',
      solutionCode: code(
        'import inspect',
        '',
        'async def ping() -> str:',
        '    return "pong"',
        '',
        'c = ping()',
        'try:',
        '    c.send(None)',
        'except StopIteration as done:',
        '    print(inspect.iscoroutinefunction(ping), done.value)',
      ),
      solutionExplanation:
        'Hər `async def` korutinini çağırmaq hələ gövdəni icra etmir — onu Event Loop (və ya `await`) irəlilədir.',
    },
    quiz: {
      title: '12.4 Quiz: asyncio, async/await və Paralellik',
      description: 'Event Loop, I/O-bound vs CPU-bound, await və asyncio.gather biliklərinizi yoxlayın.',
      questions: [
        q4(
          '`asyncio` (`async`/`await`) hansı növ tapşırıqlarda ən böyük sürət qazancı verir?',
          'I/O-bound tapşırıqlarda (şəbəkə/API sorğuları, verilənlər bazası, fayl/soket gözləmələri)',
          [
            'Ağır CPU riyazi hesablamalarında (məsələn böyük matris vurulması)',
            'Yalnız tək bir `print()` əmrində',
            'Yalnız siyahı sıralayarkən',
          ],
          '`asyncio` tək thread-də gözləmə vaxtlarından (I/O) səmərəli istifadə edir; ağır CPU işləri isə Event Loop-u bloklayır.',
          0,
        ),
        q4(
          '`async def f(): return 42` funksiyasını `await` yazmadan `x = f()` kimi çağırdıqda `x` nə olur?',
          'İcra olunmamış korutin (`coroutine`) obyekti',
          ['`42` tam ədədi', '`None`', '`SyntaxError`'],
          '`async def` funksiyası çağırıldıqda korutin obyekti qaytarır; nəticəni almaq üçün `await f()` (və ya Event Loop) lazımdır.',
          1,
        ),
        tf(
          '`asyncio.gather(coro1(), coro2())` içindəki hər korutini paralel başlatdıqdan sonra nəticələri hansının tez bitməsindən asılı olmayaraq arqumentlərin ilkin sırası ilə qaytarır.',
          true,
          'Doğrudur: `coro2()` daha tez bitsə belə, qayıdan siyahıda 0-cı element həmişə `coro1()`-in, 1-ci element `coro2()`-nin nəticəsidir.',
        ),
        mc(
          '`asyncio` və Event Loop haqqında aşağıdakılardan hansıları doğrudur?',
          [
            ['`await` açar sözü yalnız `async def` funksiyalarının daxilində yazıla bilər', true],
            ['`async` funksiya içində `time.sleep(5)` çağırmaq bütün Event Loop-u 5 saniyə bloklayır; onun əvəzinə `await asyncio.sleep(5)` yazılmalıdır', true],
            ['Artıq aktiv Event Loop olan mühitdə (məsələn Jupyter və ya brauzer Pyodide) `asyncio.run()` çağırmaq `RuntimeError` qaldırır', true],
            ['`asyncio` hər korutin üçün avtomatik ayrıca CPU nüvəsi (proses) yaradır', false],
          ],
          '`asyncio` kooperativ tək-thread Event Loop üzərində işləyir, əlavə CPU prosesi yaratmır.',
        ),
        q4(
          'Hər biri 2 saniyə şəbəkə gözləyən 5 `async` sorğunu ardıcıl `await` etmək yerinə `await asyncio.gather(*sorgular)` ilə işlətdikdə ümumi gözləmə vaxtı təxminən nə qədər olar?',
          'Təxminən 2 saniyə (5 sorğu eyni vaxtda gözləyir)',
          ['10 saniyə', '25 saniyə', '0 saniyə'],
          'Ardıcıl gözləmə `5 * 2 = 10` saniyə, `asyncio.gather()` ilə paralel gözləmə isə təxminən ən yavaş sorğunun müddəti (`~2` saniyə) çəkir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`async def` + `await` I/O-bound işlərdə tək thread-də yüksək paralellik (concurrency) təmin edir.',
      'Asinxron kodda heç vaxt bloklayıcı `time.sleep()` yazmayın — `await asyncio.sleep()` istifadə edin.',
      'Brauzerdəki Pyodide aktiv Event Loop içində işlədiyi üçün `asyncio.run()` əvəzinə kooperativ korutin icrasından istifadə olunur.',
    ],
    completionCriteria: [
      '`profil_yarat` korutin zənciri və `paralel_icra` Event Loop məşqlərini tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Bütün kursu — sıfırdan başlayaraq peşəkar Python mühəndisliyinə qədər — tamamlamaq üzrəsiniz! İndi final 12.5 Buraxılış Layihəsində Modul 10, 11 və 12-nin bütün bacarıqlarını tək real sistemdə birləşdirəcəyik!',
  },

  // ===========================================================================
  // LESSON 12.5 — Advanced Capstone Project
  // ===========================================================================
  {
    moduleId: PY_M12_MODULE_ID,
    sortOrder: 5,
    slug: 'advanced-capstone-backend-sifaris-muherriki',
    title: '12.5 Final Buraxılış Layihəsi (Advanced Capstone): Kodera Mini Backend Sifariş & Analitika Mühərriki',
    summary:
      'Modullar 10–12-də öyrəndiyiniz Type Hints, @dataclass, xüsusi istisnalar, Counter/defaultdict, O(1) indeksləmə, JSON REST cavabları və unittest bacarıqlarını vahid peşəkar layihədə birləşdirin.',
    estimatedMinutes: 45,
    whyWeLearn:
      'Əsl proqramçı mövzuları ayrı-ayrı əzbərləməklə deyil, onları vahid, etibarlı, test oluna bilən bir sistemdə birləşdirməklə yetişir. Bu Final Capstone layihəsi real junior/mid Python backend tapşırığının kiçildilmiş modelidir — onu öz portfelinizə əlavə edə bilərsiniz!',
    learningObjectives: [
      'Tip işarələri və `@dataclass` ilə təmiz domen modelləri (`Mehsul`, `Sifaris`) qurmaq',
      'Xüsusi istisnalarla (`SifarisXetasi`, `StokCatismirXetasi`) biznes qaydalarını qorumaq',
      '`dict` ilə `O(1)` kataloq axtarışı və `collections.Counter` ilə satış analitikası hesablamaq',
      'REST API üslubunda `(status_kod, json_cavab)` qaytaran servis qatı qurub `unittest` ilə doğrulamaq',
    ],
    prerequisites: [
      'Modul 10 (Typing, dataclasses, unittest)',
      'Modul 11 (Custom Exceptions, collections)',
      'Modul 12 (REST JSON cavabları, Big-O O(1) indeksləmə)',
    ],
    simpleExplanationHeading: 'Layihə memarlığı: 4 təmiz təbəqə',
    simpleExplanation:
      'Peşəkar backend tətbiqlərində bütün kod bir yığın kimi yazılmır — aydın qatlara bölünür:\n1. **Domen Modelləri (`@dataclass`):** `Mehsul(kod, ad, qiymet, stok)`.\n2. **Domen İstisnaları:** `SifarisXetasi(Exception)` → `MehsulTapilmadiXetasi`, `StokCatismirXetasi`.\n3. **Servis Mühərriki (`SifarisServisi`):** `O(1)` lüğət kataloqu, stok yoxlaması, `Counter` ilə məhsul satış sayları və `201`/`400`/`404` statuslu REST cavabları.\n4. **Avtomatik Testlər (`unittest`):** Həm normal sifariş, həm stok çatışmazlığı, həm olmayan məhsul halları yoxlanır.',
    analogy: {
      title: 'E-ticarət sifariş servisinin ürəyi',
      scenario:
        'İstifadəçi `POST /sifaris` göndərdikdə servis əvvəlcə məhsulu `O(1)` vaxtda kataloqdan tapır, anbarda kifayət qədər stok olduğunu yoxlayır, stoku azaldır, analitika sayğacını artırır və `201 Created` JSON cavabı qaytarır.',
      code: code(
        'from dataclasses import dataclass',
        'import json',
        '',
        '@dataclass',
        'class Mehsul:',
        '    kod: str',
        '    qiymet: float',
        '    stok: int',
        '',
        'm = Mehsul("PY-1", 49.0, 10)',
        'print(json.dumps({"ok": True, "kod": m.kod, "qalan_stok": m.stok}))',
      ),
      expectedOutput: '{"ok": true, "kod": "PY-1", "qalan_stok": 10}',
      technicalNote:
        'Aydın data modeli + xüsusi xəta + sabit JSON çıxışı real istehsalat (production) servislərinin qızıl üçlüyüdür.',
    },
    technicalHeading: 'Addım-addım tətbiq planı',
    technicalExplanation:
      'Final tapşırıqda quracağınız `SifarisServisi` aşağıdakı kontraktı ödəməlidir:\n- `Mehsul` (`@dataclass`): `kod: str`, `qiymet: float`, `stok: int`.\n- İstisnalar: `SifarisXetasi(Exception)`, `MehsulTapilmadiXetasi(SifarisXetasi)`, `StokCatismirXetasi(SifarisXetasi)`.\n- `SifarisServisi`:\n  - `mehsul_elave_et(self, mehsul: Mehsul) -> None` — `self.katalog[mehsul.kod] = mehsul` (`O(1)` axtarış!).\n  - `sifaris_ver(self, kod: str, say: int) -> float` — `say <= 0` → `SifarisXetasi("Say müsbət olmalıdır")`; `kod not in self.katalog` → `MehsulTapilmadiXetasi("Məhsul tapılmadı")`; `say > m.stok` → `StokCatismirXetasi("Stok çatmır")`; uğurlu olarsa `m.stok -= say`, `self.satis_sayi[kod] += say`, `self.umumi_gelir += mebleg` və `round(mebleg, 2)` qaytarır.\n  - `api_sifaris(self, kod: str, say: int) -> tuple[int, str]` — `sifaris_ver`-i çağırır: uğur → `(201, json)`, `MehsulTapilmadiXetasi` → `(404, json)`, digər `SifarisXetasi` → `(400, json)`.\n  - `analitika(self) -> dict` — `{"gelir": round(self.umumi_gelir, 2), "top_kod": ...}` (`Counter` ilə ən çox satılan kod; bərabərlikdə əlifba sırası, satış yoxdursa `None`).',
    syntaxExample: {
      title: 'JSON cavab formatı (sort_keys=True)',
      filename: 'capstone_contract.py',
      code: code(
        'import json',
        '',
        'ok_json = json.dumps({"kod": "K1", "mebleg": 50.0, "ok": True}, ensure_ascii=False, sort_keys=True)',
        'err_json = json.dumps({"error": "Stok çatmır", "ok": False}, ensure_ascii=False, sort_keys=True)',
        'print(201, ok_json)',
        'print(400, err_json)',
      ),
      expectedOutput:
        '201 {"kod": "K1", "mebleg": 50.0, "ok": true}\n400 {"error": "Stok çatmır", "ok": false}',
    },
    examples: [
      {
        title: 'Analitika hesablamasında `Counter` + deterministik bərabərlik qaydası',
        filename: 'capstone_analytics_tip.py',
        code: code(
          'from collections import Counter',
          '',
          'satislar = Counter({"B": 3, "A": 3, "C": 1})',
          'top_kod = sorted(satislar.items(), key=lambda x: (-x[1], x[0]))[0][0]',
          'print("Lider kod:", top_kod)',
        ),
        expectedOutput: 'Lider kod: A',
        walkthroughIntro: 'Bərabərlik olduqda `(-say, kod)` sıralaması hər zaman sabit və proqnozlaşdırılan nəticə verir:',
        steps: [
          { line: 4, note: '`-x[1]` böyük sayı önə gətirir, `x[0]` isə bərabərlikdə əlifba sırasını seçir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `except SifarisXetasi:` blokunu `except MehsulTapilmadiXetasi:` blokundan əvvəl yazmaq',
        description:
          '`MehsulTapilmadiXetasi`, `SifarisXetasi`-nin alt sinfi olduğu üçün ana sinif əvvəl tutularsa alt sinfin `404` budağına heç vaxt çatmaz!',
        wrongCode: code(
          'class AnaXeta(Exception): pass',
          'class AltXeta(AnaXeta): pass',
          '# Səhv: ümumi AnaXeta alt xətanı kölgələyir',
          'try:',
          '    raise AltXeta("yoxdur")',
          'except AnaXeta:',
          '    status = 400',
          'except AltXeta:',
          '    status = 404',
          'assert status == 404, "AnaXeta 404 budağını uddu!"',
        ),
        whyItHappens:
          'Python `except` bloklarını yuxarıdan aşağı yoxlayır; həmişə daha spesifik alt-istisnanı (`MehsulTapilmadiXetasi`) ümumi ana istisnadan (`SifarisXetasi`) ƏVVƏL yazın!',
        correctedCode: code(
          'class AnaXeta(Exception): pass',
          'class AltXeta(AnaXeta): pass',
          'try:',
          '    raise AltXeta("yoxdur")',
          'except AltXeta:',
          '    status = 404',
          'except AnaXeta:',
          '    status = 400',
          'print("Düzgün status:", status)',
        ),
        expectedError: 'AssertionError',
      },
    ],
    exercises: [
      {
        title: 'Advanced Capstone: Kodera Mini Backend Sifariş & Analitika Mühərriki',
        instructions:
          'Tam `SifarisServisi` mühərrikini yazın:\n1. `@dataclass class Mehsul` (`kod: str`, `qiymet: float`, `stok: int`).\n2. İstisnalar: `SifarisXetasi(Exception)`, `MehsulTapilmadiXetasi(SifarisXetasi)`, `StokCatismirXetasi(SifarisXetasi)`.\n3. `SifarisServisi` metodları:\n   - `mehsul_elave_et(self, mehsul: Mehsul) -> None`\n   - `sifaris_ver(self, kod: str, say: int) -> float` (validasiya + stok azaltma + `Counter` və `umumi_gelir` yeniləmə)\n   - `api_sifaris(self, kod: str, say: int) -> tuple[int, str]` — `201` (`{"kod": kod, "mebleg": m, "ok": True}`), `404` (`MehsulTapilmadiXetasi`), `400` (`StokCatismirXetasi` və ya `SifarisXetasi`) — `json.dumps(..., ensure_ascii=False, sort_keys=True)`.\n   - `analitika(self) -> dict` — `{"gelir": round(self.umumi_gelir, 2), "top_kod": <ən çox satılan kod və ya None>}`.\nGirişdə əvvəlcə `k` (məhsul sayı) və `k` sətirdə `kod qiymet stok`, sonra `m` (sifariş sayı) və `m` sətirdə `kod say` verilir. Hər sifariş üçün `f"{status} {body}"`, ən sonda isə `f"ANALITIKA {json.dumps(servis.analitika(), ensure_ascii=False, sort_keys=True)}"` çap edin.',
        starterCode:
          'from collections import Counter\nfrom dataclasses import dataclass\nimport json\n\n@dataclass\nclass Mehsul:\n    kod: str\n    qiymet: float\n    stok: int\n\nclass SifarisXetasi(Exception):\n    pass\n\nclass MehsulTapilmadiXetasi(SifarisXetasi):\n    pass\n\nclass StokCatismirXetasi(SifarisXetasi):\n    pass\n\nclass SifarisServisi:\n    def __init__(self) -> None:\n        self.katalog: dict[str, Mehsul] = {}\n        self.satis_sayi: Counter[str] = Counter()\n        self.umumi_gelir: float = 0.0\n\n    def mehsul_elave_et(self, mehsul: Mehsul) -> None:\n        pass\n\n    def sifaris_ver(self, kod: str, say: int) -> float:\n        pass\n\n    def api_sifaris(self, kod: str, say: int) -> tuple[int, str]:\n        pass\n\n    def analitika(self) -> dict:\n        pass\n\nif __name__ == "__main__":\n    servis = SifarisServisi()\n    k = int(input())\n    for _ in range(k):\n        kod, q, st = input().split()\n        servis.mehsul_elave_et(Mehsul(kod, float(q), int(st)))\n    m = int(input())\n    for _ in range(m):\n        kod, say = input().split()\n        status, body = servis.api_sifaris(kod, int(say))\n        print(f"{status} {body}")\n    print("ANALITIKA " + json.dumps(servis.analitika(), ensure_ascii=False, sort_keys=True))\n',
        solutionCode: code(
          'from collections import Counter',
          'from dataclasses import dataclass',
          'import json',
          '',
          '@dataclass',
          'class Mehsul:',
          '    kod: str',
          '    qiymet: float',
          '    stok: int',
          '',
          'class SifarisXetasi(Exception):',
          '    pass',
          '',
          'class MehsulTapilmadiXetasi(SifarisXetasi):',
          '    pass',
          '',
          'class StokCatismirXetasi(SifarisXetasi):',
          '    pass',
          '',
          'class SifarisServisi:',
          '    def __init__(self) -> None:',
          '        self.katalog: dict[str, Mehsul] = {}',
          '        self.satis_sayi: Counter[str] = Counter()',
          '        self.umumi_gelir: float = 0.0',
          '',
          '    def mehsul_elave_et(self, mehsul: Mehsul) -> None:',
          '        self.katalog[mehsul.kod] = mehsul',
          '',
          '    def sifaris_ver(self, kod: str, say: int) -> float:',
          '        if say <= 0:',
          '            raise SifarisXetasi("Say müsbət olmalıdır")',
          '        mehsul = self.katalog.get(kod)',
          '        if mehsul is None:',
          '            raise MehsulTapilmadiXetasi("Məhsul tapılmadı")',
          '        if say > mehsul.stok:',
          '            raise StokCatismirXetasi("Stok çatmır")',
          '        mehsul.stok -= say',
          '        mebleg = round(mehsul.qiymet * say, 2)',
          '        self.satis_sayi[kod] += say',
          '        self.umumi_gelir = round(self.umumi_gelir + mebleg, 2)',
          '        return mebleg',
          '',
          '    def api_sifaris(self, kod: str, say: int) -> tuple[int, str]:',
          '        try:',
          '            mebleg = self.sifaris_ver(kod, say)',
          '            return 201, json.dumps(',
          '                {"kod": kod, "mebleg": mebleg, "ok": True},',
          '                ensure_ascii=False,',
          '                sort_keys=True,',
          '            )',
          '        except MehsulTapilmadiXetasi as e:',
          '            return 404, json.dumps({"error": str(e), "ok": False}, ensure_ascii=False, sort_keys=True)',
          '        except SifarisXetasi as e:',
          '            return 400, json.dumps({"error": str(e), "ok": False}, ensure_ascii=False, sort_keys=True)',
          '',
          '    def analitika(self) -> dict:',
          '        if not self.satis_sayi:',
          '            return {"gelir": 0.0, "top_kod": None}',
          '        top_kod = sorted(self.satis_sayi.items(), key=lambda x: (-x[1], x[0]))[0][0]',
          '        return {"gelir": round(self.umumi_gelir, 2), "top_kod": top_kod}',
          '',
          'if __name__ == "__main__":',
          '    servis = SifarisServisi()',
          '    k = int(input())',
          '    for _ in range(k):',
          '        kod, q, st = input().split()',
          '        servis.mehsul_elave_et(Mehsul(kod, float(q), int(st)))',
          '    m = int(input())',
          '    for _ in range(m):',
          '        kod, say = input().split()',
          '        status, body = servis.api_sifaris(kod, int(say))',
          '        print(f"{status} {body}")',
          '    print("ANALITIKA " + json.dumps(servis.analitika(), ensure_ascii=False, sort_keys=True))',
        ),
        solutionExplanation:
          'Bu layihə `@dataclass`, tip anotasiyaları, xüsusi istisna iyerarxiyası, `O(1)` kataloq lüğəti, `Counter` analitikası və REST status/JSON qatını vahid, test oluna bilən memarlıqda birləşdirir!',
        hints: [
          '`api_sifaris` içində `except MehsulTapilmadiXetasi` mütləq `except SifarisXetasi`-dən əvvəl gəlməlidir.',
          'Heç satış olmadıqda `analitika()` `{"gelir": 0.0, "top_kod": None}` qaytarmalıdır.',
        ],
        testCases: [
          {
            label: 'Tam ssenari: uğurlu 201, stok xətası 400, tapılmayan 404 + analitika',
            stdinInput: '2\nPY 25.0 5\nSQL 20.0 2\n4\nPY 2\nSQL 3\nNOPE 1\nSQL 2',
            expectedStdout:
              '201 {"kod": "PY", "mebleg": 50.0, "ok": true}\n400 {"error": "Stok çatmır", "ok": false}\n404 {"error": "Məhsul tapılmadı", "ok": false}\n201 {"kod": "SQL", "mebleg": 40.0, "ok": true}\nANALITIKA {"gelir": 90.0, "top_kod": "PY"}',
            assertionCode:
              'from dataclasses import is_dataclass; assert is_dataclass(Mehsul) and issubclass(MehsulTapilmadiXetasi, SifarisXetasi) and issubclass(StokCatismirXetasi, SifarisXetasi)',
          },
          {
            label: 'Satış olmayan hal → gelir: 0.0, top_kod: null',
            stdinInput: '1\nK1 10.0 3\n1\nK1 0',
            expectedStdout:
              '400 {"error": "Say müsbət olmalıdır", "ok": false}\nANALITIKA {"gelir": 0.0, "top_kod": null}',
          },
          {
            label: 'Gizli test: stok tükənməsi ardıcıllığı və bərabər satışda əlifba sırası',
            stdinInput: '2\nB1 12.5 2\nA1 10.0 2\n3\nB1 2\nB1 1\nA1 2',
            expectedStdout:
              '201 {"kod": "B1", "mebleg": 25.0, "ok": true}\n400 {"error": "Stok çatmır", "ok": false}\n201 {"kod": "A1", "mebleg": 20.0, "ok": true}\nANALITIKA {"gelir": 45.0, "top_kod": "A1"}',
            assertionCode:
              'srv = SifarisServisi(); srv.mehsul_elave_et(Mehsul("T", 5.0, 1)); assert srv.sifaris_ver("T", 1) == 5.0 and srv.katalog["T"].stok == 0',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `SifarisServisi` üçün `unittest` testi',
      problem:
        '`unittest.TestCase` ilə `Mehsul` stokunun uğursuz sifarişdə dəyişmədiyini yoxlayan kiçik test yazın.',
      solutionCode: code(
        'import io, unittest',
        'from dataclasses import dataclass',
        '',
        '@dataclass',
        'class M:',
        '    stok: int',
        '',
        'class TestStok(unittest.TestCase):',
        '    def test_stok_qorunur(self) -> None:',
        '        m = M(stok=2)',
        '        if 5 <= m.stok:',
        '            m.stok -= 5',
        '        self.assertEqual(m.stok, 2)',
        '',
        's = unittest.defaultTestLoader.loadTestsFromTestCase(TestStok)',
        'r = unittest.TextTestRunner(stream=io.StringIO()).run(s)',
        'print(r.wasSuccessful())',
      ),
      solutionExplanation:
        'Uğursuz biznes əməliyyatlarında obyektin vəziyyətinin pozulmadığını (`assertEqual(m.stok, 2)`) test etmək çox vacibdir.',
    },
    quiz: {
      title: '12.5 Yekun Ustalığa Nəzarət Quizi (Modullar 10–12)',
      description: 'Bütün qabaqcıl Python mövzularının (Typing, Testing, Mechanics, Backend, Big-O, Asyncio) ümumi yoxlaması.',
      questions: [
        q4(
          'İstisna iyerarxiyasında `MehsulTapilmadiXetasi`, `SifarisXetasi`-nin alt-sinfidirsə, `try` blokundan sonra `except` ardıcıllığı necə olmalıdır?',
          'Əvvəl `except MehsulTapilmadiXetasi:`, sonra `except SifarisXetasi:`',
          [
            'Əvvəl `except SifarisXetasi:`, sonra `except MehsulTapilmadiXetasi:`',
            'Sıranın heç bir fərqi yoxdur',
            'İkisini eyni `try` blokunda tutmaq olmaz',
          ],
          'Python ilk uyğun `except` budağını icra etdiyinə görə spesifik alt-sinif həmişə ümumi ana sinifdən əvvəl yazılmalıdır.',
          0,
        ),
        q4(
          'Məhsul kataloqunda kod üzrə saniyədə minlərlə axtarış apararkən `list[Mehsul]` yerinə `dict[str, Mehsul]` seçmək hansı performans fərqini yaradır?',
          'Axtarışı `O(n)`-dən orta `O(1)` vaxtına endirir',
          [
            'Axtarışı `O(1)`-dən `O(n^2)`-ə yüksəldir',
            'Yalnız əlifba sırasını dəyişir, sürətə təsir etmir',
            '`dict` `@dataclass` obyektlərini dəyər kimi saxlaya bilmir',
          ],
          'Lüğət hash cədvəli ilə koddan birbaşa obyektə `O(1)` vaxtda çatır.',
          1,
        ),
        tf(
          'Təmiz backend arxitekturasında biznes məntiqini (`sifaris_ver`) HTTP/JSON formatlama qatından (`api_sifaris`) ayırmaq kodu həm `unittest` ilə test etməyi, həm də CLI/API arasında paylaşmağı asanlaşdırır.',
          true,
          'Doğrudur: təbəqələrin ayrılması (Separation of Concerns) real layihələrin uzunömürlülüyünün əsas açarıdır.',
        ),
        mc(
          'Modullar 10–12-də öyrəndiyimiz aşağıdakı peşəkar Python təcrübələrindən hansıları DÜZGÜNDÜR?',
          [
            ['`@dataclass` + `field(default_factory=list)` ilə təhlükəsiz məlumat modelləri qurmaq', true],
            ['Dekoratorlarda `@functools.wraps(func)` ilə `__name__` və `__doc__`-u qorumaq', true],
            ['SQL sorğularında `?` parametrləşdirilmiş sorğu ilə SQL Injection-ın qarşısını almaq', true],
            ['`async def` funksiyalarının içində gözləmə üçün `time.sleep()` işlətmək', false],
          ],
          '`async def` içində `time.sleep()` bütün Event Loop-u bloklayır (`await asyncio.sleep()` yazılmalıdır); digər üç bənd peşəkar Python standartıdır.',
        ),
        q4(
          'Milyon sətirlik CSV faylını az RAM yaddaşı ilə sətir-sətir emal etmək üçün hansı kombinasiya ən uyğundur?',
          '`with Path(...).open(...) as f:` + `csv.DictReader(f)` + generator (`yield`)',
          [
            'Bütün faylı `f.read()` ilə 3 dəfə siyahıya kopyalamaq',
            'Faylı `open()` edib `close()` etməmək',
            'İç-içə 3 `for` dövrü ilə hər sətri özü ilə müqayisə etmək',
          ],
          'Kontekst meneceri faylı təhlükəsiz bağlayır, `csv.DictReader` və generator isə bütün faylı RAM-a yükləmədən axınla emal edir.',
          2,
        ),
        q4(
          'Sifariş servisinizdə `stok < say` halı baş verdikdə REST API tərəfindən hansı cavab ən uyğundur?',
          '`400` (və ya `409`/`422`) status kodu və `{"ok": false, "error": "Stok çatmır"}` JSON cavabı',
          [
            '`200 OK` və boş cavab',
            '`500 Internal Server Error` ilə serveri dayandırmaq',
            'Stoku mənfi ədədə (`-3`) salıb `201` qaytarmaq',
          ],
          'Biznes qaydası pozuntusu müştəri tərəfli xətadır (`4xx`), stokun mənfiyə düşməsinə heç vaxt icazə verilməməlidir.',
          3,
        ),
      ],
    },
    keyTakeaways: [
      'Kodera Python kursunun 12 modulunun hamısını tamamladınız: sıfır başlanğıcdan Type Hints, Testing, Mechanics, SQL təhlükəsizliyi, REST API, Big-O və Asyncio səviyyəsinə çatdınız!',
      'Təmiz memarlıq: Domen modeli (`@dataclass`) + Xüsusi istisna + Sürətli struktur (`dict`/`set`/`Counter`) + Avtomatik `unittest`.',
      'Növbəti addım: Kodera Layihələr Kitabxanasından real portfel layihələri seçib GitHub-da dərc edin!',
    ],
    completionCriteria: [
      '`SifarisServisi` Final Capstone layihəsini bütün görünən və gizli testlərdən keçirmək',
      'Yekun Ustalığa Nəzarət Quizini minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Təbriklər! Bütün 12 modulluq Python proqramını bitirdiniz. İndi **Layihələr Kitabxanası** (`/dashboard/projects`) və **SQL Playground** (`/dashboard/lab`) ilə portfelinizi zənginləşdirə bilərsiniz!',
  },
];

export function buildPythonModule12(): ModuleContentBundle {
  return compilePedagogicalModule(SPECS);
}
