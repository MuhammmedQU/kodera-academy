import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module7LessonsPartA(moduleId: string): PedagogicalLessonSpec[] {
  const lesson71: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'modullar-import-standart-kitabxana',
    title: '7.1 Modullar, import və Python Standart Kitabxanası (math, random, json)',
    summary:
      'import və from ... import sintaksisi, math ilə riyazi funksiyalar, random ilə təsadüfi seçim, json ilə məlumat mübadiləsi.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Kvadrat kök, yuvarlaqlaşdırma, təsadüfi ədəd seçimi və ya JSON formatına çevirmə kimi yüzlərlə funksiyanı hər dəfə sıfırdan yazmaq lazım deyil. Python özü ilə birlikdə "batareyaları daxilində" (**Standart Kitabxana**) gəlir. Bu hazır alət qutularına **modul** deyilir və `import` əmri ilə proqrama qoşulur.',
    learningObjectives: [
      '`import modul`, `from modul import ad` və `import modul as qisa` yazılışlarını fərqləndirmək',
      '`math` modulundan `sqrt()`, `ceil()`, `floor()`, `pi` istifadə etmək',
      '`random` modulundan `randint()`, `choice()` və təkrarlanan nəticə üçün `seed()` işlətmək',
      '`json` modulundan `dumps()` və `loads()` ilə lüğəti JSON mətninə və əksinə çevirmək',
    ],
    prerequisites: [
      'Dərs 5.1–5.5: siyahılar və lüğətlər',
      'Dərs 6.1–6.2: funksiyaların çağırılması',
    ],
    simpleExplanationHeading: 'Modul və import nədir?',
    simpleExplanation:
      '**Modul** — içində hazır funksiyalar və sabitlər saxlanılan `.py` faylıdır. Onu proqramımıza qoşmağın 3 yolu var:\n1) `import math` → bütöv qutunu gətirir, içindəkiləri nöqtə ilə çağırırıq: `math.sqrt(16)`.\n2) `from math import sqrt, ceil` → qutudan yalnız seçdiyimiz alətləri çıxarır, birbaşa `sqrt(16)` yazırıq.\n3) `import datetime as dt` → modula qısa ləqəb (`dt`) verir.\n\n**Ən vacib standart modullar:**\n- `math` — riyaziyyat (`sqrt` kökaltı, `ceil` yuxarı tam ədədə, `floor` aşağı tam ədədə yuvarlaqlaşdırma).\n- `random` — təsadüfi ədəd (`randint(a, b)` — həm `a`, həm `b` DAXİLDİR!) və siyahıdan seçim (`choice(siyahi)`).\n- `json` — Python lüğət/siyahısını beynəlxalq JSON mətninə (`json.dumps()`) və JSON mətnini geri Python obyektinə (`json.loads()`) çevirir.',
    analogy: {
      title: 'Analogiya: mətbəx şkafındakı xüsusi alət qutuları',
      scenario:
        'Gündəlik qaşıq-çəngəl (`print`, `len`, `sum`) həmişə masanın üstündədir. Amma mikser (`math`) və ya tərəzi (`json`) şkafda qutudadır — yalnız lazım olanda şkafdan çıxarıb (`import`) işlədirsən ki, masa qarışmasın.',
      technicalNote:
        'Diqqət: `range(1, 6)`-da `6` daxil deyildi, amma `random.randint(1, 6)` funksiyasında **hər iki sərhəd (1 də, 6 da) daxildir** (zər atışı kimi 1..6 verir). Testlərdə eyni təsadüfi ardıcıllığı almaq üçün `random.seed(42)` işlədilir.',
    },
    technicalHeading: 'Texniki izah: math, random və json',
    technicalExplanation:
      '1) `math.sqrt(x)` həmişə `float` qaytarır (`math.sqrt(25)` → `5.0`). `math.ceil(3.1)` → `4` (yuxarı), `math.floor(3.9)` → `3` (aşağı).\n2) `random.seed(n)` təsadüfi ədəd generatorunu sabit başlanğıc nöqtəsinə qurur — eyni seed ilə kod hər dəfə eyni nəticəni verir (avtomatik testlər və elmi təcrübələr üçün əvəzolunmazdır).\n3) `json.loads(\'{"ad": "Aysel", "bal": 95}\')` JSON mətnini oxuyub Python `dict` qaytarır; `json.dumps(d)` isə `dict`-i JSON mətninə (`str`) çevirir.',
    syntaxExample: {
      title: 'math, random və json nümunəsi',
      filename: 'modullar_sintaksis.py',
      code: code(
        'import math',
        'import json',
        'print(math.sqrt(25), math.ceil(4.2), math.floor(4.9))',
        'melumat = json.loads(\'{"kurs": "Python", "modul": 7}\')',
        'print(melumat["kurs"], melumat["modul"])',
      ),
      expectedOutput: '5.0 5 4\nPython 7',
    },
    examples: [
      {
        title: 'Nümunə 1: math modulu ilə Pifaqor hipotenuzu və qutu sayı',
        filename: 'math_numune.py',
        code: code(
          'import math',
          'a = 3',
          'b = 4',
          'c = math.sqrt(a * a + b * b)',
          'insan_sayi = 17',
          'masin_tutumu = 4',
          'masin_sayi = math.ceil(insan_sayi / masin_tutumu)',
          'print("Hipotenuz:", c)',
          'print("Lazım olan maşın:", masin_sayi)',
        ),
        expectedOutput: 'Hipotenuz: 5.0\nLazım olan maşın: 5',
        walkthroughIntro:
          '17 nəfər üçün 4 nəfərlik maşın: `17 / 4 = 4.25` — yarımçıq maşın olmadığı üçün `math.ceil()` yuxarı tam ədədə (`5`-ə) tamamlayır.',
        steps: [
          { line: 4, note: '`math.sqrt(9 + 16)` → `5.0`.' },
          { line: 7, note: '`math.ceil(4.25)` yuxarıya yuvarlaqlaşdırıb `5` tam ədədini verir.' },
        ],
      },
      {
        title: 'Nümunə 2: random.seed() ilə təkrarlanan təsadüfi seçim',
        filename: 'random_seed.py',
        code: code(
          'import random',
          'random.seed(10)',
          'print("Zər:", random.randint(1, 6))',
          'adlar = ["Aysel", "Murad", "Ləman"]',
          'print("Qalib:", random.choice(adlar))',
        ),
        expectedOutput: 'Zər: 5\nQalib: Aysel',
        walkthroughIntro:
          '`random.seed(10)` sayəsində bu kod hər kompüterdə həmişə `5` və `Aysel` çıxarır.',
        steps: [
          { line: 2, note: 'Generator `10` nömrəli başlanğıc vəziyyətinə qurulur.' },
          { line: 3, note: '`randint(1, 6)` 1..6 aralığından (6 daxil) ədəd seçir.' },
          { line: 5, note: '`choice(adlar)` siyahıdan bir element seçir.' },
        ],
      },
      {
        title: 'Nümunə 3: json.loads və json.dumps',
        filename: 'json_numune.py',
        code: code(
          'import json',
          'metn = \'{"ad": "Aysel", "ballar": [90, 100]}\'',
          'd = json.loads(metn)',
          'd["ballar"].append(95)',
          'yeni_json = json.dumps(d)',
          'print(yeni_json)',
        ),
        expectedOutput: '{"ad": "Aysel", "ballar": [90, 100, 95]}',
        walkthroughIntro:
          'JSON mətnini Python lüğətinə çeviririk, siyahıya `95` əlavə edirik və yenidən JSON mətninə çeviririk.',
        steps: [
          { line: 3, note: '`json.loads` mətni (`str`) həqiqi `dict` obyektinə çevirir.' },
          { line: 5, note: '`json.dumps` dəyişdirilmiş lüğəti yenidən standart JSON mətninə çevirir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: import etmədən modulu çağırmaq (NameError)',
        description: '`import math` yazmadan `math.sqrt(9)` çağırmaq.',
        wrongCode: code('print(math.sqrt(9))'),
        expectedError: 'NameError',
        whyItHappens:
          'Standart kitabxana modulları yaddaşa yalnız `import` əmri ilə yüklənir (`NameError: name \'math\' is not defined`).',
        correctedCode: code('import math', 'print(math.sqrt(9))'),
      },
      {
        title: 'Xəta 2: from math import sqrt yazdıqdan sonra math.sqrt çağırmaq',
        description: 'Yalnız `sqrt` gətirildikdə `math` adı özü mövcud olmur.',
        wrongCode: code('from math import sqrt', 'print(math.sqrt(16))'),
        expectedError: 'NameError',
        whyItHappens:
          '`from math import sqrt` yalnız `sqrt` adını gətirir, `math` adını yox. Ya `sqrt(16)` yaz, ya da `import math`.',
        correctedCode: code('from math import sqrt', 'print(sqrt(16))'),
      },
    ],
    exercises: [
      {
        title: 'Qutuların sayı (math.ceil)',
        instructions:
          '1-ci sətirdə ümumi məhsul sayı, 2-ci sətirdə bir qutunun tutumu verilir. Bütün məhsulları yerləşdirmək üçün ən azı neçə qutu lazım olduğunu `math.ceil()` ilə tapıb çap et.',
        starterCode: 'import math\nmehsul = int(input())\ntutum = int(input())\n# math.ceil ilə qutu sayını çap et\n',
        solutionCode: code(
          'import math',
          'mehsul = int(input())',
          'tutum = int(input())',
          'print(math.ceil(mehsul / tutum))',
        ),
        solutionExplanation:
          '`mehsul / tutum` kəsr nəticə verir, `math.ceil()` isə onu yuxarı tam ədədə tamamlayır (məsələn `17 / 5 = 3.4` → `4` qutu).',
        hints: [
          '`math.ceil(mehsul / tutum)` yaz.',
        ],
        testCases: [
          { label: '17 məhsul, tutum 5 → 4', stdinInput: '17\n5', expectedStdout: '4' },
          { label: '20 məhsul, tutum 5 → 4', stdinInput: '20\n5', expectedStdout: '4' },
          { label: '1 məhsul, tutum 10 → 1', stdinInput: '1\n10', expectedStdout: '1', isHidden: true },
        ],
      },
      {
        title: 'JSON sətirindən qiymət hesablamaq',
        instructions:
          'İstifadəçi tək sətirdə JSON formatında məhsul məlumatı daxil edir, məsələn `{"ad": "Kitab", "qiymet": 12, "say": 3}`. `json.loads()` ilə onu lüğətə çevir və `<ad>: <qiymet * say>` formatında çap et.',
        starterCode: 'import json\nmetn = input()\n# json.loads ilə oxu və hesabla\n',
        solutionCode: code(
          'import json',
          'd = json.loads(input())',
          'print(f"{d[\'ad\']}: {d[\'qiymet\'] * d[\'say\']}")',
        ),
        solutionExplanation:
          '`json.loads(input())` JSON mətnini Python lüğətinə çevirir, sonra `"ad"`, `"qiymet"` və `"say"` açarları ilə məbləğ hesablanır.',
        hints: [
          '`d = json.loads(input())` lüğət qaytarır.',
          '`d["qiymet"] * d["say"]` hasilini hesabla.',
        ],
        testCases: [
          {
            label: 'Kitab 12 * 3 → Kitab: 36',
            stdinInput: '{"ad": "Kitab", "qiymet": 12, "say": 3}',
            expectedStdout: 'Kitab: 36',
          },
          {
            label: 'Qələm 2 * 10 → Qələm: 20',
            stdinInput: '{"ad": "Qələm", "qiymet": 2, "say": 10}',
            expectedStdout: 'Qələm: 20',
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: İki nöqtə arasındakı məsafə (Evklid məsafəsi)',
      problem:
        'Bir sətirdə 4 tam ədəd verilir: `x1 y1 x2 y2`. `math.sqrt((x2 - x1)**2 + (y2 - y1)**2)` düsturu ilə iki nöqtə arasındakı məsafəni tap və `round(..., 2)` ilə çap et.',
      verifyStdin: '0 0 3 4',
      solutionCode: code(
        'import math',
        'x1, y1, x2, y2 = [int(h) for h in input().split()]',
        'mesafe = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)',
        'print(round(mesafe, 2))',
      ),
      solutionExplanation:
        '`(3 - 0)**2 + (4 - 0)**2 = 9 + 16 = 25`, `math.sqrt(25) = 5.0`.',
    },
    quiz: {
      title: 'Dərs 7.1 üzrə qısa test',
      description: 'import, math, random və json biliklərini yoxla.',
      questions: [
        q(
          '`math.ceil(4.1)` və `math.floor(4.9)` ifadələrinin nəticəsi uyğun olaraq nədir?',
          '5 və 4',
          ['4 və 5', '4.0 və 4.0'],
          '`ceil` həmişə yuxarı tam ədədə (`5`), `floor` isə aşağı tam ədədə (`4`) yuvarlaqlaşdırır.',
          0,
        ),
        q(
          '`random.randint(1, 6)` hansı ədədləri qaytara bilər?',
          '1, 2, 3, 4, 5 və ya 6 (hər iki sərhəd daxildir)',
          ['Yalnız 1, 2, 3, 4, 5 (6 daxil deyil)', '0-dan 5-ə qədər'],
          '`range()`-dən fərqli olaraq `random.randint(a, b)` funksiyasında həm `a`, həm də `b` daxildir.',
          1,
        ),
        q(
          'JSON mətnini (`str`) Python lüğətinə (`dict`) çevirən funksiya hansıdır?',
          '`json.loads(metn)`',
          ['`json.dumps(metn)`', '`json.split(metn)`'],
          '`json.loads` ("load string") JSON mətnini Python obyektinə, `json.dumps` ("dump string") isə əksinə çevirir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`import modul` standart kitabxana modullarını proqrama qoşur.',
      '`math` (`sqrt`, `ceil`, `floor`), `random` (`randint`, `choice`, `seed`), `json` (`loads`, `dumps`) gündəlik ən vacib modullardır.',
    ],
    completionCriteria: [
      '`math` və `json` modullarını import edib məsələ həll edə bilirəm',
      '`import m` ilə `from m import f` arasındakı fərqi bilirəm',
    ],
    nextLessonConnection:
      'İndiyə qədər kodu Kodera-nın brauzer redaktorunda işlədirdik. Bəs öz kompüterində Python-u necə quraşdırırsan, VS Code redaktorunda `.py` fayllarını və öz şəxsi modulunu necə yaradırsan? Növbəti dərsdə bunu öyrənirik.',
  };

  const lesson72: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'python-qurasdirilmasi-ide-ve-oz-modulun',
    title: '7.2 Kompüterdə Python quraşdırılması, IDE (VS Code) və öz modulunu yaratmaq',
    summary:
      'Python-u rəsmi saytdan quraşdırmaq (Add to PATH), VS Code və terminal ilə .py faylı işə salmaq, çoxfayllı layihə və if __name__ == "__main__": qaydası.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Brauzerdə məşq etmək başlanğıc üçün əladır, amma müstəqil proqramçı olmaq üçün öz kompüterində Python quraşdırmağı, peşəkar kod redaktorunda (IDE) layihə qovluğu açmağı və kodunu bir neçə `.py` faylına (öz modullarına) bölməyi bacarmalısan.',
    learningObjectives: [
      '`python.org`-dan Python 3.12+ quraşdırarkən **"Add python.exe to PATH"** seçiminin niyə vacib olduğunu bilmək',
      'Terminalda `python --version` və `python proqram.py` əmrləri ilə skripti işə salmaq',
      'Kod redaktoru / IDE (VS Code, PyCharm, IDLE) anlayışını və öz faylını modul kimi `import` etməyi anlamaq',
      'Faylın adını standart modul adı ilə (`random.py`, `math.py`) eyni qoymamaq qaydasını (kölgələmə tələsini) bilmək',
      '`if __name__ == "__main__":` blokunun nə iş gördüyünü izah etmək',
    ],
    prerequisites: [
      'Dərs 6.1: funksiyalar',
      'Dərs 7.1: `import` və modullar',
    ],
    simpleExplanationHeading: 'Kompüterdə Python mühiti və çoxfayllı proqram',
    simpleExplanation:
      '**1) Python-un quraşdırılması:**\n- Rəsmi `https://www.python.org/downloads/` səhifəsindən Python 3.12+ yüklənir.\n- Windows quraşdırıcısının ilk pəncərəsində aşağıdakı **"Add python.exe to PATH"** xanasını mütləq işarələ! Bu, kompüterin terminalına (PowerShell / CMD) `python` əmrini harada axtaracağını öyrədir.\n- Terminalı açıb `python --version` yazanda `Python 3.12.x` çıxırsa, hər şey hazırdır.\n\n**2) IDE və Kod Redaktoru nədir?**\nKod adi mətn olduğu üçün onu Notepad-də də yazmaq olar, amma peşəkarlar **VS Code** və ya **PyCharm** işlədir: onlar açar sözləri rəngləyir, girintini (4 boşluq) avtomatik qoyur, sintaksis səhvini dərhal altından xətlə göstərir və bir düymə ilə terminalda `python salam.py` işlədir.\n\n**3) Öz modulunu yaratmaq və `__name__`:**\nEyni qovluqda `hesab.py` faylı yaradıb içində `def topla(a, b): return a + b` yazsan, başqa `esas.py` faylında `import hesab` yazıb `hesab.topla(3, 4)` çağıra bilərsən! Hər `.py` faylı özü bir moduldur.',
    analogy: {
      title: 'Analogiya: emalatxana (IDE) və ayrı-ayrı alət çekmecələri (.py faylları)',
      scenario:
        'Bütün alətləri və detalları bir otağın ortasına töksən (1000 sətirlik tək fayl), axtardığını tapa bilməzsən. Emalatxanada (VS Code layihə qovluğunda) elektrik alətlərini bir çekmecəyə (`hesab.py`), boya alətlərini başqa çekmecəyə (`format.py`) yığırsan və əsas masada (`esas.py`) lazım olanı `import` edirsən.',
      technicalNote:
        'Python faylı birbaşa işə salınanda onun daxili `__name__` dəyişəni `"__main__"` olur; başqa fayldan `import` ediləndə isə `__name__` faylın öz adına (`"hesab"`) bərabər olur. Buna görə yalnız birbaşa işə salınanda işləməli olan test kodlarını `if __name__ == "__main__":` blokunun içinə yazırıq.',
    },
    technicalHeading: 'Texniki izah: PATH, modul kölgələməsi (shadowing) və __name__',
    technicalExplanation:
      '1) **PATH nədir?** Əməliyyat sisteminin əmrləri axtardığı qovluqlar siyahısıdır. Python PATH-a əlavə edilməsə, terminalda `python` yazanda `"python is not recognized"` xətası çıxır.\n2) **Çox təhlükəli başlanğıc xətası — Modul Kölgələməsi (Shadowing):** Öz faylının adını heç vaxt `random.py`, `math.py`, `json.py` qoyma! Əgər öz faylını `random.py` adlandırsan və içində `import random` yazsan, Python standart `random` kitabxanasını yox, sənin öz faylını yükləyəcək və `random.randint` tapılmayacaq (`AttributeError`).\n3) **`if __name__ == "__main__":`** — bir faylı həm müstəqil proqram kimi işlətməyə, həm də başqa fayllara təmiz modul kimi `import` etməyə imkan verir.',
    syntaxExample: {
      title: 'Birbaşa icra yoxlaması: __name__ == "__main__"',
      filename: 'modul_numune.py',
      code: code(
        'def kvadrat(x):',
        '    return x * x',
        '',
        'if __name__ == "__main__":',
        '    print("Birbaşa işə salındı:", kvadrat(6))',
      ),
      expectedOutput: 'Birbaşa işə salındı: 36',
    },
    examples: [
      {
        title: 'Nümunə 1: __name__ dəyişəninin dəyərini görmək',
        filename: 'name_yoxla.py',
        code: code(
          'import math',
          'print("Bu faylın __name__ dəyəri:", __name__)',
          'print("math modulunun __name__ dəyəri:", math.__name__)',
        ),
        expectedOutput: 'Bu faylın __name__ dəyəri: __main__\nmath modulunun __name__ dəyəri: math',
        walkthroughIntro:
          'Birbaşa işə salınan faylın `__name__` dəyəri `"__main__"`, `import` edilmiş modulunku isə öz adı (`"math"`) olur.',
        steps: [
          { line: 2, note: 'Hazırkı skript birbaşa icra olunduğu üçün `__name__` → `"__main__"`.' },
          { line: 3, note: '`import` olunmuş `math` modulunun `__name__` atributu isə `"math"`-dır.' },
        ],
      },
      {
        title: 'Nümunə 2: təmiz modul quruluşu (funksiyalar + main qoruyucusu)',
        filename: 'vergi_modulu.py',
        code: code(
          'VERGI_DERECESI = 0.18',
          '',
          'def vergi_hesabla(mebleg):',
          '    return round(mebleg * VERGI_DERECESI, 2)',
          '',
          'def yekun_mebleg(mebleg):',
          '    return round(mebleg + vergi_hesabla(mebleg), 2)',
          '',
          'if __name__ == "__main__":',
          '    print("Vergi:", vergi_hesabla(100))',
          '    print("Yekun:", yekun_mebleg(100))',
        ),
        expectedOutput: 'Vergi: 18.0\nYekun: 118.0',
        walkthroughIntro:
          'Yuxarıda sabit (`VERGI_DERECESI`) və funksiyalar təyin edilir, ən aşağıda isə `if __name__ == "__main__":` içində yoxlama aparılır.',
        steps: [
          { line: 1, note: 'Böyük hərflə yazılan `VERGI_DERECESI` PEP 8-ə görə modul sabitidir.' },
          { line: 9, note: 'Başqa fayl bu modulu `import` etsə, 10–11-ci sətirlər avtomatik çap olunub ekranı çirkləndirməyəcək.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: terminal komandasını Python kodunun içinə yazmaq (SyntaxError)',
        description:
          '`python --version` və ya `pip install` terminal (PowerShell/CMD) əmridir, `.py` faylının içinə yazılmır!',
        wrongCode: code('python --version'),
        expectedError: 'NameError',
        whyItHappens:
          'Python faylının içində `python --version` yazanda interpreter `python` və `version` adlı iki dəyişəni çıxmağa çalışır və `NameError: name \'python\' is not defined` verir. Python daxilində versiyanı görmək üçün `import sys; print(sys.version)` yazılır.',
        correctedCode: code('import sys', 'print(sys.version_info.major)'),
      },
      {
        title: 'Xəta 2: öz dəyişən və ya fayl adını modul adı ilə eyni qoymaq (kölgələmə)',
        description: '`import math` etdikdən sonra `math = 10` yazmaq `math` modulunu əzir.',
        wrongCode: code('import math', 'math = 10', 'print(math.sqrt(9))'),
        expectedError: 'AttributeError',
        whyItHappens:
          '`math = 10` sətri `math` adını moduldan ayırıb adi `10` tam ədədinə bağlayır. Sonra `10.sqrt(9)` çağırılanda `AttributeError: \'int\' object has no attribute \'sqrt\'` baş verir.',
        correctedCode: code('import math', 'qiymet = 10', 'print(math.sqrt(9), qiymet)'),
      },
    ],
    exercises: [
      {
        title: 'Modul quruluşu: çevrənin uzunluğu və sahəsi',
        instructions:
          '`math` modulunu import et. `cevre_uzunlugu(r)` (`round(2 * math.pi * r, 2)`) və `daire_sahesi(r)` (`round(math.pi * r * r, 2)`) adlı iki funksiya yaz. `if __name__ == "__main__":` blokunun içində istifadəçidən `r` (`float`) oxu və iki ayrı sətirdə əvvəl uzunluğu, sonra sahəni çap et.',
        starterCode:
          'import math\n\ndef cevre_uzunlugu(r):\n    pass\n\ndef daire_sahesi(r):\n    pass\n\nif __name__ == "__main__":\n    r = float(input())\n    # uzunluq və sahəni çap et\n',
        solutionCode: code(
          'import math',
          '',
          'def cevre_uzunlugu(r):',
          '    return round(2 * math.pi * r, 2)',
          '',
          'def daire_sahesi(r):',
          '    return round(math.pi * r * r, 2)',
          '',
          'if __name__ == "__main__":',
          '    r = float(input())',
          '    print(cevre_uzunlugu(r))',
          '    print(daire_sahesi(r))',
        ),
        solutionExplanation:
          '`math.pi` sabitini (`π ≈ 3.14159...`) verir. Funksiyalar modul səviyyəsində təyin edilir, `input()` və `print()` isə `if __name__ == "__main__":` qoruyucusunun içində yerləşir.',
        hints: [
          '`math.pi` sabitindən və `round(..., 2)` funksiyasından istifadə et.',
        ],
        testCases: [
          {
            label: 'r = 10 → 62.83 və 314.16',
            stdinInput: '10',
            expectedStdout: '62.83\n314.16',
            assertionCode: 'assert cevre_uzunlugu(0) == 0.0 and daire_sahesi(0) == 0.0',
          },
          { label: 'r = 1 → 6.28 və 3.14', stdinInput: '1', expectedStdout: '6.28\n3.14' },
          {
            label: 'Gizli test: r = 2.5 → 15.71 və 19.63',
            stdinInput: '2.5',
            expectedStdout: '15.71\n19.63',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Yenidən istifadə olunan modul: Valyuta və faiz köməkçisi',
        instructions:
          'Başqa layihələrə `import` edilə biləcək təmiz modul yazın: `azn_to_usd(mebleg, kurs=1.7)` (`round(mebleg / kurs, 2)`) və `fayl_adi_uygundurmu(ad)` (ad `.py` ilə bitirsə sonunu kəsib `{"math", "random", "json", "os", "sys"}` siyahısında OLMADIĞINI `bool` kimi qaytarır) funksiyalarını təyin edin. `if __name__ == "__main__":` daxilində 1-ci sətirdən `mebleg` (`float`), 2-ci sətirdən `fayl_adi` oxuyun və iki sətirdə uyğun nəticələri çap edin.',
        starterCode:
          'QADAGAN_MODULLAR = {"math", "random", "json", "os", "sys"}\n\ndef azn_to_usd(mebleg, kurs=1.7):\n    pass\n\ndef fayl_adi_uygundurmu(ad):\n    pass\n\nif __name__ == "__main__":\n    mebleg = float(input())\n    fayl = input().strip()\n    print(azn_to_usd(mebleg))\n    print(fayl_adi_uygundurmu(fayl))\n',
        solutionCode: code(
          'QADAGAN_MODULLAR = {"math", "random", "json", "os", "sys"}',
          '',
          'def azn_to_usd(mebleg, kurs=1.7):',
          '    return round(mebleg / kurs, 2)',
          '',
          'def fayl_adi_uygundurmu(ad):',
          '    temiz = ad[:-3] if ad.endswith(".py") else ad',
          '    return len(temiz) > 0 and temiz not in QADAGAN_MODULLAR',
          '',
          'if __name__ == "__main__":',
          '    mebleg = float(input())',
          '    fayl = input().strip()',
          '    print(azn_to_usd(mebleg))',
          '    print(fayl_adi_uygundurmu(fayl))',
        ),
        solutionExplanation:
          'Təkrar istifadə olunan funksiyalar və sabitlər faylın yuxarısında təyin olunur; `input()` / `print()` yalnız birbaşa icrada işləyən `if __name__ == "__main__":` blokunda saxlanır.',
        hints: [
          '`ad.endswith(".py")` şərti ilə `.py` uzantısını `ad[:-3]` şəklində ayırın.',
          '`round(mebleg / kurs, 2)` yuvarlaqlaşdırılmış USD dəyərini qaytarır.',
        ],
        testCases: [
          {
            label: '170 AZN və hesab.py → 100.0 və True',
            stdinInput: '170\nhesab.py',
            expectedStdout: '100.0\nTrue',
            assertionCode:
              'assert azn_to_usd(340, 1.7) == 200.0 and fayl_adi_uygundurmu("math.py") is False',
          },
          {
            label: '85 AZN və random.py → 50.0 və False',
            stdinInput: '85\nrandom.py',
            expectedStdout: '50.0\nFalse',
          },
          {
            label: 'Gizli test: 51 AZN və json.py → 30.0 və False + xüsusi kurs',
            stdinInput: '51\njson.py',
            expectedStdout: '30.0\nFalse',
            assertionCode:
              'assert azn_to_usd(100, 2.0) == 50.0 and fayl_adi_uygundurmu("kodera_utils.py") is True',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Fayl adının standart modulla toqquşub-toqquşmadığını yoxla',
      problem:
        'Standart modul adları siyahısı verilib: `qadagan = {"math", "random", "json", "sys", "time"}`. İstifadəçi yaratmaq istədiyi faylın adını daxil edir (məsələn `random.py` və ya `hesab.py`). Sondakı `.py` hissəsini kənarlaşdır və ad `qadagan` çoxluğundadırsa `Təhlükəli ad: standart modulu kölgələyir`, əks halda `Yararlı fayl adı` çap et.',
      verifyStdin: 'random.py',
      solutionCode: code(
        'qadagan = {"math", "random", "json", "sys", "time"}',
        'fayl = input().strip()',
        'if fayl.endswith(".py"):',
        '    ad = fayl[:-3]',
        'else:',
        '    ad = fayl',
        'if ad in qadagan:',
        '    print("Təhlükəli ad: standart modulu kölgələyir")',
        'else:',
        '    print("Yararlı fayl adı")',
      ),
      solutionExplanation:
        '`fayl[:-3]` sondakı 3 simvolu (`.py`) kəsir. Əgər qalan ad `qadagan` çoxluğunda varsa, həmin ad standart kitabxananı kölgələyəcəyi üçün xəbərdarlıq verilir.',
    },
    quiz: {
      title: 'Dərs 7.2 üzrə qısa test',
      description: 'Python quraşdırılması, PATH və modul qaydalarını yoxla.',
      questions: [
        q(
          'Windows-da Python quraşdırarkən "Add python.exe to PATH" seçimi nə üçündür?',
          'Terminalda (PowerShell/CMD) istənilən qovluqdan `python` əmrini birbaşa işlətməyə imkan verir',
          ['Python-un internetə qoşulmasını bağlayır', 'Yalnız oyun kitabxanalarını yükləyir'],
          'PATH mühit dəyişəninə Python-un yolu əlavə olunduqda əməliyyat sistemi `python` əmrini tanıyır.',
          0,
        ),
        q(
          'Niyə öz Python faylını `random.py` adlandırmaq olmaz?',
          'Çünki `import random` yazanda Python standart kitabxananı yox, sənin `random.py` faylını yükləyəcək (kölgələmə)',
          ['Python 6 hərfdən uzun fayl adlarını qəbul etmir', 'Windows bu adı silir'],
          'Python əvvəlcə cari qovluqdakı fayllara baxır; eyni adlı fayl standart modulu kölgələyir.',
          1,
        ),
        q(
          '`if __name__ == "__main__":` bloku nə vaxt icra olunur?',
          'Yalnız həmin `.py` faylı birbaşa əsas proqram kimi işə salındıqda (`import` ediləndə işləmir)',
          ['Yalnız fayl başqa fayla `import` edildikdə', 'Hər funksiya çağırılanda'],
          'Bu qoruyucu blok modulun test/icra kodunun `import` zamanı özbaşına işləməsinin qarşısını alır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Kompüterdə Python quraşdırarkən "Add to PATH" seçilir və `python --version` ilə yoxlanılır.',
      'Hər `.py` faylı bir moduldur; öz fayllarını standart modul adları (`random.py`, `math.py`) ilə adlandırma.',
      '`if __name__ == "__main__":` bloku yalnız fayl birbaşa işə salınanda icra olunur.',
    ],
    completionCriteria: [
      'Kompüterdə `.py` faylının necə yaradılıb işə salındığını bilirəm',
      'Modul kölgələməsi (shadowing) xətasını və `__name__ == "__main__"` qaydasını izah edə bilirəm',
    ],
    nextLessonConnection:
      'Proqram bağlananda bütün dəyişənlər RAM yaddaşından silinir. Bəs nəticələri diskdə qalıcı olaraq necə saxlayaq və sonradan oxuyaq? Növbəti dərsdə **Fayllarla İşləməyi (`open`, `with`, oxuma/yazma)** öyrənəcəyik.',
  };

  return [lesson71, lesson72];
}
