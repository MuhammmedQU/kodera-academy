import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module6LessonsPartB(moduleId: string): PedagogicalLessonSpec[] {
  const lesson63: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'deyisen-gorunus-sahesi-scope-lambda-rekursiya',
    title: '6.3 Görünüş sahəsi (scope), lambda funksiyaları və rekursiya',
    summary:
      'Lokal və qlobal dəyişənlər (scope), birsətirli lambda funksiyalar (sorted/key ilə) və funksiyanın öz-özünü çağırması (rekursiya və baza halı).',
    estimatedMinutes: 40,
    whyWeLearn:
      'Funksiyanın içində `cem = 0` yazanda çöldəki `cem` dəyişəni niyə dəyişmir? Siyahını sözlərin uzunluğuna və ya lüğətin`"bal"` açarına görə bir sətirdə necə sıralayaq? Bəs iç-içə qovluqlar və ya faktorial kimi öz-özünə oxşayan məsələləri necə həll edək? Bu dərsdə funksiyaların 3 vacib mexanizmini öyrənirik.',
    learningObjectives: [
      'Lokal (funksiya daxilindəki) və qlobal (funksiya xaricindəki) dəyişənlərin görünüş sahəsini (`scope`) ayırd etmək',
      'Qlobal dəyişəni funksiya içində dəyişmək əvəzinə parametr qəbul edib `return` ilə qaytarmağın niyə daha təmiz olduğunu bilmək',
      '`lambda x: ...` ilə kiçik adsız funksiya yazmaq və onu `sorted(..., key=...)` içində işlətmək',
      'Rekursiyanın nə olduğunu, baza halının (`base case`) və rekursiv addımın rolunu izah etmək',
    ],
    prerequisites: [
      'Dərs 6.1 və 6.2: `def`, parametrlər və `return`',
    ],
    simpleExplanationHeading: 'Scope (görünüş sahəsi), lambda və rekursiya',
    simpleExplanation:
      '1) **Görünüş sahəsi (Scope):** Funksiyanın İÇİNDƏ yaradılan dəyişən **lokal dəyişəndir** — o, yalnız həmin funksiyanın içində yaşayır, funksiya bitəndə silinir və çöldən görünmür. Funksiyadan çöldə yaradılan dəyişən isə **qlobal dəyişəndir** — funksiya onu oxuya bilir, amma içəridə eyni adla `x = ...` yazsa, yeni lokal dəyişən yaradır (çöldəkini dəyişmir).\n\n2) **Lambda (adsız funksiya):** Yalnız tək bir ifadədən ibarət çox qısa funksiyanı `def` yazmadan bir sətirdə qurmaq üçündür: `kv = lambda x: x * x`. Ən çox `sorted(siyahi, key=lambda x: ...)` kimi sıralama qaydası verəndə işlədilir.\n\n3) **Rekursiya:** Funksiyanın öz bədənində **öz-özünü** daha kiçik arqumentlə çağırmasıdır (məsələn `faktorial(5)` → `5 * faktorial(4)`). Sonsuz davam etməməsi üçün mütləq dayanma nöqtəsi — **baza halı (base case)** (`if n == 1: return 1`) olmalıdır.',
    analogy: {
      title: 'Analogiya: otaqdakı qeyd dəftəri (lokal) və binanın elan lövhəsi (qlobal)',
      scenario:
        'Hər işçinin öz otağında (funksiya daxilində) şəxsi qeyd dəftəri var — otaqdan çıxanda o qeydləri başqa otaqdakı adam görmür (lokal). Dəhlizdəki elan lövhəsini (qlobal) isə hamı oxuya bilir.',
      technicalNote:
        'Rekursiya isə Matryoşka gəlincikləri kimidir: hər gəlinciyi açanda içindən eyni formada daha kiçik gəlincik çıxır, ən kiçik bütöv gəlinciyə (baza halına) çatanda açmaq dayanır.',
    },
    diagram: {
      title: 'Diaqram: Funksiya Çağırış Yığını (Call Stack) və LEGB Görünüş Sahəsi',
      url: '/diagrams/python-call-stack.svg',
      alt: 'Python çağırış yığını (LIFO) və Local, Enclosing, Global, Built-in (LEGB) axtarış qaydası diaqramı',
      caption: 'Hər funksiya çağırışı yığında öz lokal çərçivəsini yaradır və return icra olunan kimi həmin çərçivə silinir.',
    },
    technicalHeading: 'Texniki izah: UnboundLocalError, lambda key və rekursiya yığını',
    technicalExplanation:
      '1) **Scope qaydası:** Funksiyadan çöldə lokal dəyişənə müraciət `NameError` verir. Əgər qlobal `x` varsa və funksiyanın içində `x = x + 1` yazsanız, Python `x`-i lokal sanır və hələ dəyər almamış oxunduğu üçün `UnboundLocalError` verir. Ən yaxşı təcrübə: dəyəri parametr kimi ötür və yeni dəyəri `return` et.\n2) **Lambda:** `lambda p1, p2: ifade` avtomatik olaraq `ifade`-nin nəticəsini qaytarır (içində `return` sözü yazılmır).\n3) **Rekursiya:** Hər rekursiv çağırış iki hissədən ibarət olmalıdır: (a) **baza halı** — özünü çağırmadan birbaşa cavab qaytarır; (b) **rekursiv addım** — məsələni kiçildərək (məsələn `n - 1`) özünü çağırır. Baza halı olmasa `RecursionError` baş verir.',
    syntaxExample: {
      title: 'Scope, lambda və rekursiya sintaksisi',
      filename: 'scope_lambda_rec.py',
      code: code(
        'sozler = ["nar", "alma", "banan"]',
        'print(sorted(sozler, key=lambda s: len(s)))',
        '',
        'def fakt(n):',
        '    if n <= 1:',
        '        return 1',
        '    return n * fakt(n - 1)',
        '',
        'print("5! =", fakt(5))',
      ),
      expectedOutput: "['nar', 'alma', 'banan']\n5! = 120",
    },
    examples: [
      {
        title: 'Nümunə 1: lokal və qlobal dəyişən müstəqilliyi',
        filename: 'scope_numune.py',
        code: code(
          'x = 100',
          'def sınaq():',
          '    x = 5',
          '    print("Funksiya içində x:", x)',
          '',
          'sınaq()',
          'print("Çöldəki x dəyişmədi:", x)',
        ),
        expectedOutput: 'Funksiya içində x: 5\nÇöldəki x dəyişmədi: 100',
        walkthroughIntro:
          'Funksiyanın içindəki `x = 5` yalnız lokal `x` yaradır, çöldəki `x = 100` toxunulmaz qalır.',
        steps: [
          { line: 1, note: 'Qlobal `x = 100` yaradılır.' },
          { line: 3, note: '`sınaq()` içindəki `x = 5` tamamilə ayrı lokal dəyişəndir.' },
          { line: 7, note: 'Funksiya bitəndən sonra qlobal `x` yenə `100`-dür.' },
        ],
      },
      {
        title: 'Nümunə 2: lambda ilə lüğətlər siyahısını bala görə sıralamaq',
        filename: 'lambda_sort.py',
        code: code(
          'telebeler = [',
          '    {"ad": "Aysel", "bal": 88},',
          '    {"ad": "Murad", "bal": 95},',
          '    {"ad": "Ləman", "bal": 72},',
          ']',
          'sirali = sorted(telebeler, key=lambda t: t["bal"], reverse=True)',
          'for t in sirali:',
          '    print(f"{t[\'ad\']}: {t[\'bal\']}")',
        ),
        expectedOutput: 'Murad: 95\nAysel: 88\nLəman: 72',
        walkthroughIntro:
          '`key=lambda t: t["bal"]` Python-a deyir ki, hər tələbə lüğətini onun `"bal"` dəyərinə görə müqayisə et; `reverse=True` isə böyükdən kiçiyə düzür.',
        steps: [
          { line: 6, note: '`lambda t: t["bal"]` hər lüğətdən balı çıxarır (88, 95, 72).' },
          { line: 7, note: '`reverse=True` olduğu üçün 95 → 88 → 72 sırası ilə düzülür.' },
        ],
      },
      {
        title: 'Nümunə 3: rekursiya ilə 1-dən n-ə qədər cəm',
        filename: 'rekursiya_cem.py',
        code: code(
          'def rek_cem(n):',
          '    if n == 1:',
          '        return 1',
          '    return n + rek_cem(n - 1)',
          '',
          'print(rek_cem(4))',
        ),
        expectedOutput: '10',
        walkthroughIntro:
          '`rek_cem(4)` → `4 + rek_cem(3)` → `4 + 3 + rek_cem(2)` → `4 + 3 + 2 + 1 = 10`.',
        steps: [
          { line: 2, note: 'Baza halı: `n == 1` olduqda özünü çağırmır, birbaşa `1` qaytarır.' },
          { line: 4, note: 'Rekursiv addım: `n + rek_cem(n - 1)` ilə məsələni bir vahid kiçildir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: lokal dəyişəni funksiyadan çöldə oxumaq (NameError)',
        description: 'Funksiya daxilində yaradılan dəyişən çöldə mövcud deyil.',
        wrongCode: code('def hesabla():', '    gizli_cavab = 42', 'hesabla()', 'print(gizli_cavab)'),
        expectedError: 'NameError',
        whyItHappens:
          '`gizli_cavab` yalnız `hesabla()` işləyərkən lokal olaraq mövcud idi. Çöldə istifadə etmək üçün onu `return` etmək lazımdır.',
        correctedCode: code(
          'def hesabla():',
          '    gizli_cavab = 42',
          '    return gizli_cavab',
          'cavab = hesabla()',
          'print(cavab)',
        ),
      },
      {
        title: 'Xəta 2: baza halı olmayan rekursiya (RecursionError)',
        description: 'Dayanma şərti olmadıqda funksiya özünü sonsuz çağırır və yaddaş limiti dolur.',
        wrongCode: code('def sonsuz(n):', '    return sonsuz(n - 1)', 'sonsuz(5)'),
        expectedError: 'RecursionError',
        whyItHappens:
          'Heç bir `if` (baza halı) olmadığı üçün çağırışlar dayanmır və Python `RecursionError: maximum recursion depth exceeded` ilə proqramı qoruyur.',
        correctedCode: code(
          'def geri(n):',
          '    if n <= 0:',
          '        return 0',
          '    return geri(n - 1)',
          'print(geri(5))',
        ),
      },
    ],
    exercises: [
      {
        title: 'Sözləri uzunluğuna görə sırala (lambda)',
        instructions:
          'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. `sorted(..., key=lambda s: len(s))` istifadə edərək sözləri qısadan uzuna doğru sırala və boşluqla birləşdirib çap et.',
        starterCode: 'sozler = input().split()\n# sorted və key=lambda ilə sırala\n',
        solutionCode: code(
          'sozler = input().split()',
          'sirali = sorted(sozler, key=lambda s: len(s))',
          'print(" ".join(sirali))',
        ),
        solutionExplanation:
          '`key=lambda s: len(s)` hər sözün uzunluğunu açar kimi verir və `sorted()` sözləri həmin uzunluğa görə artan sırada düzür.',
        hints: [
          '`sirali = sorted(sozler, key=lambda s: len(s))` yaz.',
          'Sonda `" ".join(sirali)` ilə çap et.',
        ],
        testCases: [
          { label: 'proqram kod python → kod python proqram', stdinInput: 'proqram kod python', expectedStdout: 'kod python proqram' },
          { label: 'alma su nar → su nar alma', stdinInput: 'alma su nar', expectedStdout: 'su nar alma' },
        ],
      },
      {
        title: 'Rekursiya ilə rəqəmlərin cəmi',
        instructions:
          '`reqem_cemi(n)` adlı REKURSİV funksiya yaz (n ≥ 0): baza halı `n < 10` olduqda `n`-in özünü qaytarsın; əks halda `(n % 10) + reqem_cemi(n // 10)` qaytarsın. İstifadəçidən tam ədəd oxu və funksiyanın nəticəsini çap et.',
        starterCode: 'def reqem_cemi(n):\n    # baza halı: n < 10\n    # rekursiv addım: (n % 10) + reqem_cemi(n // 10)\n\nprint(reqem_cemi(int(input())))\n',
        solutionCode: code(
          'def reqem_cemi(n):',
          '    if n < 10:',
          '        return n',
          '    return (n % 10) + reqem_cemi(n // 10)',
          '',
          'print(reqem_cemi(int(input())))',
        ),
        solutionExplanation:
          '`n % 10` son rəqəmi verir, `n // 10` isə qalan rəqəmləri kiçik məsələ kimi `reqem_cemi`-nə ötürür. Tək rəqəmə (`n < 10`) çatdıqda rekursiya dayanır.',
        hints: [
          '`if n < 10: return n` baza halıdır.',
          'Sonra `return (n % 10) + reqem_cemi(n // 10)` yaz.',
        ],
        testCases: [
          {
            label: '1234 → 10',
            stdinInput: '1234',
            expectedStdout: '10',
            assertionCode: 'assert reqem_cemi(905) == 14 and reqem_cemi(7) == 7',
          },
          { label: '0 → 0', stdinInput: '0', expectedStdout: '0' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Məhsulları qiymətə görə sırala',
      problem:
        'Əvvəl N, sonra N sətirdə `<məhsul> <qiymət>` (tam ədəd) verilir. Onları `(ad, qiymet)` kortejləri kimi siyahıya yığ, `sorted(..., key=lambda x: x[1])` ilə ən ucuzdan ən bahalıya sırala və hər birini `<ad>: <qiymet>` kimi çap et.',
      verifyStdin: '3\nKitab 12\nQələm 2\nDəftər 5',
      solutionCode: code(
        'n = int(input())',
        'mehsullar = []',
        'for i in range(n):',
        '    ad, q = input().split()',
        '    mehsullar.append((ad, int(q)))',
        'for ad, q in sorted(mehsullar, key=lambda m: m[1]):',
        '    print(f"{ad}: {q}")',
      ),
      solutionExplanation:
        'Hər kortejdə 1-ci indeks (`m[1]`) qiymətdir. `key=lambda m: m[1]` kortejləri qiymətə görə sıralayır.',
    },
    quiz: {
      title: 'Dərs 6.3 üzrə qısa test',
      description: 'Scope, lambda və rekursiya biliklərini yoxla.',
      questions: [
        q(
          'Funksiyanın içində yaradılmış lokal dəyişənə funksiyadan çöldə müraciət etsək nə baş verər?',
          '`NameError` xətası yaranar, çünki lokal dəyişən yalnız funksiya daxilində mövcuddur',
          ['Dəyişənin dəyəri çap olunar', '`0` çap olunar'],
          'Lokal dəyişənlər funksiyanın icrası bitən kimi yaddaşdan silinir.',
          0,
        ),
        q(
          '`(lambda x: x + 3)(7)` ifadəsinin nəticəsi nədir?',
          '10',
          ['21', 'Xəta verir'],
          '`lambda x: x + 3` arqumentin üzərinə 3 gəlir: `7 + 3 = 10`.',
          1,
        ),
        q(
          'Rekursiv funksiyada baza halı (base case) nə üçündür?',
          'Rekursiyanı dayandırmaq və sonsuz çağırışın (`RecursionError`) qarşısını almaq üçün',
          ['Funksiyanı daha sürətli etmək üçün', 'Dəyişənləri qlobal etmək üçün'],
          'Baza halı olmadan rekursiv funksiya heç vaxt dayanmaz.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Funksiya daxilində yaradılan dəyişənlər lokaldır; məlumatı funksiya ilə `parametr → return` vasitəsilə mübadilə et.',
      '`lambda x: ...` birsətirli adsız funksiyadır, `sorted(..., key=...)` üçün idealdır.',
      'Hər rekursiv funksiyanın mütləq dayanma nöqtəsi (baza halı) olmalıdır.',
    ],
    completionCriteria: [
      'Lokal və qlobal dəyişən fərqini kod üzərində göstərə bilirəm',
      '`sorted()` içində `key=lambda ...` işlədə bilirəm',
      'Sadə rekursiv funksiyada baza halını və rekursiv addımı ayıra bilirəm',
    ],
    nextLessonConnection:
      'İndi Modul 6-nın yekun layihəsində bir neçə kiçik, təmiz funksiyanı bir-biri ilə əlaqələndirib tam funksional **Sifariş və Çek Hesablayıcı Sistem** quracağıq.',
  };

  const lesson64: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 4,
    slug: 'modul-6-layihe-funksional-cek-hesablayici',
    title: '6.4 Modul 6 layihəsi: Funksiyalarla Ağıllı Sifariş və Çek Sistemi',
    summary:
      'Böyük məsələni kiçik funksiyalara bölmək (dekompozisiya): ara cəm, endirim və yekun çek funksiyalarından ibarət modul layihəsi.',
    estimatedMinutes: 40,
    whyWeLearn:
      'Peşəkar proqramçılar 200 sətirlik tək bir qarışıq kod yazmırlar — məsələni hər biri tək bir iş görən kiçik funksiyalara bölürlər (buna **dekompozisiya** deyilir). Belə kodu həm oxumaq, həm də test etmək çox asandır.',
    learningObjectives: [
      'Məsələni 3 müstəqil funksiyaya bölmək və bir funksiyanın içindən digərini çağırmaq',
      '`ara_cem(sifarisler)`, `endirim_faizi(mebleg, vip=False)` və `yekun_hesabla(sifarisler, vip=False)` funksiyalarını qurmaq',
      'Hər funksiyanı ayrıca test halları ilə yoxlamaq',
    ],
    prerequisites: [
      'Dərs 5.1–5.5: siyahılar və lüğətlər',
      'Dərs 6.1–6.3: funksiyalar, default parametrlər və `return`',
    ],
    simpleExplanationHeading: 'Layihənin arxitekturası: 3 kiçik funksiya',
    simpleExplanation:
      'Mağaza üçün çek hesablayan sistem qururuq. Tək böyük kod əvəzinə 3 funksiya yazırıq:\n1) `ara_cem(qiymetler)` — qiymətlər siyahısının cəmini qaytarır.\n2) `endirim_faizi(mebleg, vip=False)` — əgər `mebleg >= 100` olarsa əsas endirim `10`%, əks halda `0`%-dir; əgər `vip` `True`-dursa üstünə əlavə `5`% gəlir. Faizi (`0`, `5`, `10` və ya `15`) qaytarır.\n3) `yekun_hesabla(qiymetler, vip=False)` — yuxarıdakı iki funksiyanı çağırır, endirimi çıxır və `round(yekun, 2)` qaytarır.',
    analogy: {
      title: 'Analogiya: mətbəx komandası',
      scenario:
        'Restoranda bir aşpaz tərəvəzi doğrayır (`ara_cem`), ikincisi sousu hazırlayır (`endirim_faizi`), baş aşpaz isə onları birləşdirib boşqabı təqdim edir (`yekun_hesabla`). Hər kəsin vəzifəsi aydındır.',
      technicalNote:
        'Bir funksiyanın digər funksiyanı çağırması kod təkrarını sıfıra endirir: endirim qaydası dəyişsə, yalnız `endirim_faizi` funksiyasına toxunursan.',
    },
    technicalHeading: 'Texniki tələblər və dekompozisiya planı',
    technicalExplanation:
      '1) `ara_cem(qiymetler)` → `return sum(qiymetler)`.\n2) `endirim_faizi(mebleg, vip=False)` → `faiz = 10 if mebleg >= 100 else 0`; `if vip: faiz = faiz + 5`; `return faiz`.\n3) `yekun_hesabla(qiymetler, vip=False)` → `cem = ara_cem(qiymetler)`, `faiz = endirim_faizi(cem, vip)`, `return round(cem - cem * faiz / 100, 2)`.',
    syntaxExample: {
      title: 'Funksiyanın başqa funksiyanı çağırması',
      filename: 'func_chain.py',
      code: code(
        'def kvadrat(x):',
        '    return x * x',
        '',
        'def kvadratlar_cemi(a, b):',
        '    return kvadrat(a) + kvadrat(b)',
        '',
        'print(kvadratlar_cemi(3, 4))',
      ),
      expectedOutput: '25',
    },
    examples: [
      {
        title: 'Nümunə: 3 funksiyalı çek sistemi',
        filename: 'cek_numune.py',
        code: code(
          'def ara_cem(qiymetler):',
          '    return sum(qiymetler)',
          '',
          'def endirim_faizi(mebleg, vip=False):',
          '    faiz = 0',
          '    if mebleg >= 100:',
          '        faiz = 10',
          '    if vip:',
          '        faiz = faiz + 5',
          '    return faiz',
          '',
          'def yekun_hesabla(qiymetler, vip=False):',
          '    cem = ara_cem(qiymetler)',
          '    faiz = endirim_faizi(cem, vip=vip)',
          '    return round(cem - cem * faiz / 100, 2)',
          '',
          'print("Adi 120 AZN:", yekun_hesabla([50, 70]))',
          'print("VIP 120 AZN:", yekun_hesabla([50, 70], vip=True))',
        ),
        expectedOutput: 'Adi 120 AZN: 108.0\nVIP 120 AZN: 102.0',
        walkthroughIntro:
          '120 AZN üçün adi müştəri 10% (108.0), VIP müştəri isə 10% + 5% = 15% (102.0) endirim alır.',
        steps: [
          { line: 13, note: '`ara_cem([50, 70])` → `120`.' },
          { line: 14, note: '`endirim_faizi(120, vip=True)` → `10 + 5 = 15`.' },
          { line: 15, note: '`120 - 120 * 15 / 100 = 102.0` qaytarılır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta: köməkçi funksiyada return əvəzinə print yazmaq (TypeError)',
        description:
          '`ara_cem` dəyəri `print` edib `return` etməsə, `yekun_hesabla` içində `cem` `None` olur və riyazi əməliyyat çökür.',
        wrongCode: code(
          'def ara_cem(q):',
          '    print(sum(q))',
          'def yekun(q):',
          '    return ara_cem(q) * 0.9',
          'yekun([50, 50])',
        ),
        expectedError: 'TypeError',
        whyItHappens:
          '`ara_cem(q)` geri `None` qaytarır və `None * 0.9` ifadəsi `TypeError: unsupported operand type(s) for *: \'NoneType\' and \'float\'` verir.',
        correctedCode: code(
          'def ara_cem(q):',
          '    return sum(q)',
          'def yekun(q):',
          '    return ara_cem(q) * 0.9',
          'print(yekun([50, 50]))',
        ),
      },
    ],
    exercises: [
      {
        title: 'Modul 6 Layihəsi: Sifariş və Çek Hesablayıcı',
        instructions:
          'Dərsdəki 3 funksiyanı dəqiq adlarla yaz:\n1) `ara_cem(qiymetler)`\n2) `endirim_faizi(mebleg, vip=False)` (mebleg >= 100 → 10%, əks halda 0%; vip True olarsa +5%)\n3) `yekun_hesabla(qiymetler, vip=False)`\n\nSonra 1-ci sətirdə boşluqla ayrılmış tam qiymətləri, 2-ci sətirdə `"vip"` və ya `"adi"` sözünü oxu və `yekun_hesabla` funksiyasının nəticəsini çap et.',
        starterCode:
          'def ara_cem(qiymetler):\n    pass\n\ndef endirim_faizi(mebleg, vip=False):\n    pass\n\ndef yekun_hesabla(qiymetler, vip=False):\n    pass\n\n# Girişi oxu və yekun_hesabla nəticəsini çap et\n',
        solutionCode: code(
          'def ara_cem(qiymetler):',
          '    return sum(qiymetler)',
          '',
          'def endirim_faizi(mebleg, vip=False):',
          '    faiz = 0',
          '    if mebleg >= 100:',
          '        faiz = 10',
          '    if vip:',
          '        faiz = faiz + 5',
          '    return faiz',
          '',
          'def yekun_hesabla(qiymetler, vip=False):',
          '    cem = ara_cem(qiymetler)',
          '    faiz = endirim_faizi(cem, vip=vip)',
          '    return round(cem - cem * faiz / 100, 2)',
          '',
          'qiymetler = []',
          'for h in input().split():',
          '    qiymetler.append(int(h))',
          'status = input().strip()',
          'print(yekun_hesabla(qiymetler, vip=(status == "vip")))',
        ),
        solutionExplanation:
          'Hər üç funksiya müstəqil şəkildə öz işini görür və `return` edir. `vip=(status == "vip")` ifadəsi `"vip"` olduqda `True`, `"adi"` olduqda `False` ötürür.',
        hints: [
          '`if vip:` yoxlamasını `elif` yox, ayrıca `if` kimi yaz ki, 100+ AZN olan VIP müştəri həm 10%, həm də +5% (cəmi 15%) alsın!',
        ],
        testCases: [
          {
            label: '50 70 / vip → 102.0 (15% endirim)',
            stdinInput: '50 70\nvip',
            expectedStdout: '102.0',
            assertionCode:
              'assert endirim_faizi(120, True) == 15 and endirim_faizi(80, True) == 5 and endirim_faizi(80) == 0',
          },
          {
            label: '50 70 / adi → 108.0 (10% endirim)',
            stdinInput: '50 70\nadi',
            expectedStdout: '108.0',
          },
          {
            label: '30 40 / vip → 66.5 (5% endirim)',
            stdinInput: '30 40\nvip',
            expectedStdout: '66.5',
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Çatdırılma haqqı funksiyasını əlavə et',
      problem:
        '`catdirilma(yekun_mebleg)` funksiyası əlavə et: endirimdən sonrakı `yekun_mebleg >= 50` olarsa çatdırılma pulsuzdur (`0`), əks halda `5` AZN-dir. İstifadəçidən qiymətləri və statusu oxu, `yekun + catdirilma(yekun)` dəyərini çap et.',
      verifyStdin: '20 20\nadi',
      solutionCode: code(
        'def ara_cem(qiymetler):',
        '    return sum(qiymetler)',
        '',
        'def endirim_faizi(mebleg, vip=False):',
        '    faiz = 10 if mebleg >= 100 else 0',
        '    if vip:',
        '        faiz = faiz + 5',
        '    return faiz',
        '',
        'def yekun_hesabla(qiymetler, vip=False):',
        '    cem = ara_cem(qiymetler)',
        '    faiz = endirim_faizi(cem, vip=vip)',
        '    return round(cem - cem * faiz / 100, 2)',
        '',
        'def catdirilma(yekun_mebleg):',
        '    if yekun_mebleg >= 50:',
        '        return 0',
        '    return 5',
        '',
        'q = []',
        'for h in input().split():',
        '    q.append(int(h))',
        'st = input().strip()',
        'y = yekun_hesabla(q, vip=(st == "vip"))',
        'print(y + catdirilma(y))',
      ),
      solutionExplanation:
        'Dekompozisiyanın gücü buradadır: mövcud 3 funksiyaya toxunmadan 4-cü `catdirilma` funksiyasını əlavə edib birləşdirdik.',
    },
    quiz: {
      title: 'Dərs 6.4 Layihə testi',
      description: 'Funksional dekompozisiya qaydalarını yoxla.',
      questions: [
        q(
          '`endirim_faizi` funksiyasında `if vip:` nə üçün `elif vip:` kimi yazılmamalıdır?',
          'Çünki 100 AZN-dən çox alış edən VIP müştəri həm 10%, həm də əlavə 5% (cəmi 15%) endirim almalıdır',
          ['Python-da `elif` funksiyaların içində işləmir', '`elif` yalnız mətnlərlə işləyir'],
          '`elif` yazılsa birinci şərt (`mebleg >= 100`) doğru olduqda ikinci şərt heç yoxlanmaz və VIP müştəri 15% əvəzinə 10% alar.',
          0,
        ),
        q(
          'Böyük proqramı kiçik funksiyalara bölməyin (dekompozisiyanın) əsas üstünlüyü nədir?',
          'Hər funksiyanı ayrıca anlamaq, test etmək və təkrar istifadə etmək asanlaşır',
          ['Kod daha çox sətir tutur', 'Dəyişənlərə ehtiyac qalmır'],
          'Kiçik, tək məsuliyyətli funksiyalar proqramın etibarlılığını və oxunaqlılığını qat-qat artırır.',
          1,
        ),
      ],
    },
    keyTakeaways: [
      'Böyük məsələni hər biri tək bir iş görən kiçik funksiyalara böl (dekompozisiya).',
      'Köməkçi funksiyalar nəticəni `print` yox, `return` etməlidir ki, digər funksiyalar onu işlədə bilsin.',
    ],
    completionCriteria: [
      'Bir-birini çağıran 3 funksiyadan ibarət sistemi müstəqil qura bilirəm',
      'Hər funksiyanı ayrıca test edə bilirəm',
    ],
    nextLessonConnection:
      'Təbriklər, Modul 6 tamamlandı! Öz funksiyalarımızı yazmağı öyrəndik. Növbəti modulda (Modul 7) Python-un hazır **Modullarını və Standart Kitabxanasını (`import math`, `random`)**, öz modulumuzu yaratmağı, **Fayllarla işləməyi** və **Xətaları idarə etməyi (`try / except`)** öyrənəcəyik.',
  };

  return [lesson63, lesson64];
}
