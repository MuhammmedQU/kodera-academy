import {
  compilePedagogicalModule,
  type ModuleContentBundle,
  type PedagogicalLessonSpec,
} from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

/** Module 9 (Advanced Python Patterns, Mini-Projects & Final Capstone Project). */
export const PY_M9_MODULE_ID = '20000000-0000-4000-8000-000000000010';

function module9Lessons(moduleId: string): PedagogicalLessonSpec[] {
  const lesson91: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'muasir-python-comprehension-enumerate-zip',
    title: '9.1 Müasir Python üsulları: List/Dict Comprehension, enumerate() və zip()',
    summary:
      'Siyahı və lüğət qurmağın birsətirli (comprehension) sintaksisi, enumerate() ilə həm indeks həm dəyər almaq, zip() ilə iki siyahını paralel gəzmək.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Peşəkar Python kodlarını oxuyanda 4 sətirlik `append` dövrünün əvəzinə `[x * x for x in a if x > 0]` kimi zərif birsətirli ifadələr, `range(len(a))` əvəzinə isə `enumerate()` və `zip()` görəcəksən. Bu alətlər kodu həm qısaldır, həm də Python-un öz üslubuna (**Pythonic**) uyğunlaşdırır.',
    learningObjectives: [
      '`[ifade for x in siyahi if sert]` (List Comprehension) ilə siyahı yaratmaq və filtrləmək',
      '`{k: v for ...}` (Dict Comprehension) ilə bir sətirdə lüğət qurmaq',
      '`for indeks, deyer in enumerate(siyahi, start=1):` ilə nömrələnmiş siyahı çap etmək',
      '`for a, b in zip(siyahi1, siyahi2):` ilə iki siyahını paralel birləşdirmək',
    ],
    prerequisites: [
      'Dərs 4.1: `for` dövrü',
      'Dərs 5.1–5.4: siyahılar, kortej açılışı və lüğətlər',
    ],
    simpleExplanationHeading: 'Comprehension, enumerate() və zip() nədir?',
    simpleExplanation:
      '1) **List Comprehension:** Boş siyahı yaradıb dövrdə `append` etməyin birsətirli qısa yoludur:\n`kvadratlar = [x * x for x in range(1, 5)]` → `[1, 4, 9, 16]`.\nSonuna `if` əlavə edib filtrləmək də olur: `[x for x in a if x > 0]`.\n\n2) **`enumerate(siyahi)`:** Dövr gedərkən həm elementin özünü, həm də onun sıra nömrəsini (indeksini) `(indeks, deyer)` cütlüyü kimi verir.\n\n3) **`zip(siyahi1, siyahi2)`:** Paltar zəncirbəndi (fermuar) kimi iki siyahının uyğun elementlərini cüt-cüt birləşdirir: `("Aysel", 95)`, `("Murad", 88)`.',
    analogy: {
      title: 'Analogiya: paltar zəncirbəndi (zip) və nömrəli bilet aparatı (enumerate)',
      scenario:
        'Zəncirbənd (`zip`) sağ və sol tərəfdəki dişləri bir-bir qarşı-qarşıya bağlayır: 1-ci adla 1-ci balı, 2-ci adla 2-ci balı. `enumerate` isə növbə aparatı kimidir: gələn hər adama avtomatik sıra nömrəsi yapışdırır.',
      technicalNote:
        'Oxunaqlılıq qaydası: List comprehension yalnız sadə çevirmə və filtr üçündür. İç-içə 3 dövr və ya mürəkkəb `if/elif/else` məntiqi varsa, adi `for` dövrü yazmaq daha təmizdir.',
    },
    technicalHeading: 'Texniki izah: comprehension → adi dövr çevrilməsi',
    technicalExplanation:
      '1) `[f(x) for x in S if P(x)]` ifadəsi tam olaraq bu dövrə bərabərdir:\n```python\nnetice = []\nfor x in S:\n    if P(x):\n        netice.append(f(x))\n```\n2) `dict(zip(adlar, ballar))` iki siyahıdan bir sətirdə lüğət qurmağın ən sürətli yoludur.',
    syntaxExample: {
      title: 'Comprehension, enumerate və zip sintaksisi',
      filename: 'pythonic_sintaksis.py',
      code: code(
        'cut_kvadrat = [x * x for x in range(1, 7) if x % 2 == 0]',
        'print(cut_kvadrat)',
        'adlar = ["Aysel", "Murad"]',
        'ballar = [95, 88]',
        'for sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):',
        '    print(f"{sira}. {ad} - {bal}")',
      ),
      expectedOutput: '[4, 16, 36]\n1. Aysel - 95\n2. Murad - 88',
    },
    examples: [
      {
        title: 'Nümunə 1: bir sətirdə input().split() ədədlərini oxumaq və filtrləmək',
        filename: 'comp_input.py',
        code: code(
          'setir = "10 -3 25 0 8"',
          'ededler = [int(h) for h in setir.split()]',
          'musbetler = [x for x in ededler if x > 0]',
          'uzunluq_lugeti = {s: len(s) for s in ["kod", "python"]}',
          'print(ededler)',
          'print(musbetler)',
          'print(uzunluq_lugeti)',
        ),
        expectedOutput: "[10, -3, 25, 0, 8]\n[10, 25, 8]\n{'kod': 3, 'python': 6}",
        walkthroughIntro:
          '3 sətirlik `for + append` dövrü `[int(h) for h in setir.split()]` ilə tək sətirdə yazılır.',
        steps: [
          { line: 2, note: 'Hər `h` mətnini `int(h)` edir və siyahıya yığır.' },
          { line: 3, note: 'Yalnız `x > 0` şərtini ödəyənləri yeni siyahıya seçir.' },
          { line: 4, note: 'Fiqurlu mötərizədə `s: len(s)` yazdığımız üçün `dict` (lüğət) yaranır.' },
        ],
      },
      {
        title: 'Nümunə 2: zip() ilə iki siyahıdan lüğət qurmaq',
        filename: 'zip_dict.py',
        code: code(
          'mehsullar = ["çay", "qəhvə", "tort"]',
          'qiymetler = [2, 4, 6]',
          'menyu = dict(zip(mehsullar, qiymetler))',
          'print(menyu)',
        ),
        expectedOutput: "{'çay': 2, 'qəhvə': 4, 'tort': 6}",
        walkthroughIntro:
          '`zip` uyğun elementləri cütləşdirir, `dict(...)` isə həmin cütlükləri açar-dəyər lüğətinə çevirir.',
        steps: [
          { line: 3, note: '`zip` `("çay", 2)`, `("qəhvə", 4)`, `("tort", 6)` cütlüklərini yaradır və `dict` onları lüğətə çevirir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta: enumerate(a) nəticəsini tək dəyişənə açıb ədədlə toplamaq (TypeError)',
        description: '`for x in enumerate(a):` yazdıqda `x` ədəd yox, `(indeks, deyer)` kortejidir!',
        wrongCode: code('a = [10, 20]', 'for x in enumerate(a):', '    print(x + 1)'),
        expectedError: 'TypeError',
        whyItHappens:
          '`enumerate` hər addımda `(0, 10)` korteji verir. Kortejin üzərinə `1` gəlmək `TypeError` yaradır. Həmişə `for i, deyer in enumerate(a):` kimi iki dəyişənə aç.',
        correctedCode: code('a = [10, 20]', 'for i, deyer in enumerate(a):', '    print(i, deyer + 1)'),
      },
    ],
    exercises: [
      {
        title: 'Tək ədədlərin kvadratları (List Comprehension)',
        instructions:
          'İstifadəçi bir sətirdə boşluqla ayrılmış tam ədədlər daxil edir. Yalnız TƏK ədədlərin (`x % 2 != 0`) kvadratlarını (`x * x`) list comprehension ilə siyahıya yığ və `print(netice)` ilə çap et.',
        starterCode: 'ededler = [int(h) for h in input().split()]\n# [x * x for x in ededler if ...] yaz\n',
        solutionCode: code(
          'ededler = [int(h) for h in input().split()]',
          'netice = [x * x for x in ededler if x % 2 != 0]',
          'print(netice)',
        ),
        solutionExplanation:
          '`[x * x for x in ededler if x % 2 != 0]` yalnız tək ədədləri seçib onların kvadratından ibarət siyahı yaradır.',
        hints: [
          '`netice = [x * x for x in ededler if x % 2 != 0]` yaz.',
        ],
        testCases: [
          { label: '1 2 3 4 5 → [1, 9, 25]', stdinInput: '1 2 3 4 5', expectedStdout: '[1, 9, 25]' },
          { label: '2 4 6 → []', stdinInput: '2 4 6', expectedStdout: '[]' },
        ],
      },
      {
        title: 'İki siyahını zip() ilə birləşdir',
        instructions:
          '1-ci sətirdə tələbə adları, 2-ci sətirdə onların balları boşluqla ayrılaraq verilir. `enumerate(zip(adlar, ballar), start=1)` istifadə edərək hər tələbəni `<sıra>. <ad>: <bal>` formatında çap et.',
        starterCode: 'adlar = input().split()\nballar = input().split()\n# enumerate və zip ilə çap et\n',
        solutionCode: code(
          'adlar = input().split()',
          'ballar = input().split()',
          'for sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):',
          '    print(f"{sira}. {ad}: {bal}")',
        ),
        solutionExplanation:
          '`zip(adlar, ballar)` ad və balı cütləşdirir, `enumerate(..., start=1)` isə 1-dən başlayan sıra nömrəsi verir.',
        hints: [
          '`for sira, (ad, bal) in enumerate(zip(adlar, ballar), start=1):` yaz.',
        ],
        testCases: [
          {
            label: 'Aysel Murad / 95 88',
            stdinInput: 'Aysel Murad\n95 88',
            expectedStdout: '1. Aysel: 95\n2. Murad: 88',
          },
          { label: 'Ləman / 100', stdinInput: 'Ləman\n100', expectedStdout: '1. Ləman: 100' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Lüğətin açar və dəyərlərinin yerini dəyiş (Dict Comprehension)',
      problem:
        'Bir sətirdə `ad:kod` cütlükləri boşluqla ayrılaraq verilir (məsələn `Bakı:10 Gəncə:20 Şəki:55`). Dict comprehension ilə kodu açar, şəhəri dəyər olan tərs lüğət (`{"10": "Bakı", ...}`) qur və növbəti sətirdə verilən kod üzrə şəhəri çap et.',
      verifyStdin: 'Bakı:10 Gəncə:20 Şəki:55\n20',
      solutionCode: code(
        'cutler = [c.split(":") for c in input().split()]',
        'ters = {kod: seher for seher, kod in cutler}',
        'sorğu = input().strip()',
        'print(ters.get(sorğu, "Tapılmadı"))',
      ),
      solutionExplanation:
        '`{kod: seher for seher, kod in cutler}` ifadəsi bir sətirdə açar və dəyərin yerini dəyişdirilmiş lüğət qurur.',
    },
    quiz: {
      title: 'Dərs 9.1 üzrə qısa test',
      description: 'Comprehension, enumerate və zip biliklərini yoxla.',
      questions: [
        q(
          '`[x + 1 for x in [1, 2, 3] if x > 1]` ifadəsinin nəticəsi nədir?',
          '`[3, 4]`',
          ['`[2, 3, 4]`', '`[2, 3]`'],
          '`x > 1` filtrindən `2` və `3` keçir, hər birinə `1` əlavə olunduqda `[3, 4]` alınır.',
          0,
        ),
        q(
          'İki eyni uzunluqlu siyahının uyğun elementlərini cüt-cüt paralel gəzmək üçün hansı funksiya işlədilir?',
          '`zip(siyahi1, siyahi2)`',
          ['`enumerate(siyahi1)`', '`range(siyahi1, siyahi2)`'],
          '`zip` hər iki siyahıdan eyni indeksli elementləri kortej kimi birləşdirir.',
          1,
        ),
      ],
    },
    keyTakeaways: [
      'List/Dict Comprehension sadə çevirmə və filtr dövrlərini bir sətirdə aydın yazmağa imkan verir.',
      '`enumerate()` indeks və dəyəri, `zip()` isə iki siyahının uyğun elementlərini cütləşdirir.',
    ],
    completionCriteria: [
      '`[... for x in ... if ...]` ilə siyahı filtrləyə bilirəm',
      '`enumerate()` və `zip()` ilə kodumu `range(len(...))` ağırlığından azad edirəm',
    ],
    nextLessonConnection:
      'İndi Dərs 9.2-də lüğətlər, funksiyalar, JSON fayl yaddaşı və `try / except`-i birləşdirən **Praktik Layihə: Kontakt və Telefon Kitabçası Menecerini** quracağıq.',
  };

  const lesson92: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'praktik-layihe-kontakt-meneceri',
    title: '9.2 Praktik Layihə: Kontakt və Telefon Kitabçası Meneceri (CRUD + JSON Fayl)',
    summary:
      'Əlavə etmə, axtarış, silmə, siyahılama və JSON faylında qalıcı saxlama funksiyalarından ibarət tam Kontakt Meneceri layihəsi.',
    estimatedMinutes: 45,
    whyWeLearn:
      'Real dünyadakı əksər proqramlar **CRUD** (Create — yarat, Read — oxu/axtar, Update — yenilə, Delete — sil) əməliyyatları üzərində qurulur. Bu layihədə əmrlərlə idarə olunan və məlumatları JSON faylında saxlayan tam bir Kontakt Meneceri yazırsan.',
    learningObjectives: [
      'Lüğət üzərində CRUD (`elave`, `axtar`, `sil`, `siyahi`) funksiyalarını modulyar şəkildə qurmaq',
      'Əmr dövrü (`while True:` + komanda emalı) ilə interaktiv konsol tətbiqi yazmaq',
      '`json.dumps` / `json.loads` və `with open()` ilə kontaktları faylda saxlamaq və bərpa etmək',
    ],
    prerequisites: [
      'Dərs 5.4: lüğətlər (`dict`, `.get()`, `.pop()`, `.items()`)',
      'Dərs 6.1–6.4: funksional dekompozisiya',
      'Dərs 7.1–7.4: `json`, `with open()` və `try / except`',
    ],
    simpleExplanationHeading: 'Layihənin spesifikasiyası: Kontakt Meneceri',
    simpleExplanation:
      '**Məsələ:** İstifadəçi hər sətirdə bir əmr daxil edir (`cixis` yazılana qədər):\n- `elave <ad> <nomre>` → kontaktı lüğətə əlavə edir (və ya nömrəsini yeniləyir) və `Saxlanıldı: <ad>` çap edir.\n- `axtar <ad>` → ad lüğətdə varsa `<ad>: <nomre>`, yoxdursa `Tapılmadı: <ad>` çap edir.\n- `sil <ad>` → ad varsa lüğətdən silir (`kontaktlar.pop(ad)`) və `Silindi: <ad>`, yoxdursa `Tapılmadı: <ad>` çap edir.\n- `hamisi` → kontaktları adlarına görə əlifba sırası ilə (`sorted(kontaktlar.items())`) `<ad>: <nomre>` formatında çap edir (boşdursa `Kitabça boşdur`).\n- `cixis` → dövrü dayandırır.',
    analogy: {
      title: 'Analogiya: telefonundakı "Contacts" tətbiqi',
      scenario:
        'Telefonunda yeni nömrə yaddaşa yazırsan (`elave`), dostunun adını axtarırsan (`axtar`), köhnə nömrəni silirsən (`sil`) və bütün siyahıya əlifba sırası ilə baxırsan (`hamisi`).',
      technicalNote:
        'Lüğətdən açarı silmək üçün `kontaktlar.pop(ad, None)` çox rahatdır: açar varsa silib dəyərini qaytarır, yoxdursa xəta vermədən `None` qaytarır.',
    },
    technicalHeading: 'Təklif olunan yanaşma və kod arxitekturası',
    technicalExplanation:
      '1) `kontaktlar = {}` lüğəti bütün `ad -> nomre` cütlüklərini saxlayır.\n2) Hər sətir `h = input().split()` ilə bölünür; `emr = h[0]` əmrin növünü bildirir.\n3) Fayl yaddaşı üçün kontaktlar lüğətini `json.dumps(kontaktlar)` ilə `"kontaktlar.json"` faylına yazmaq və proqram açılanda `json.loads(f.read())` ilə geri yükləmək kifayətdir.',
    syntaxExample: {
      title: 'Lüğətdən təhlükəsiz silmə (.pop) və əlifba ilə çap',
      filename: 'kontakt_numune.py',
      code: code(
        'k = {"Murad": "050111", "Aysel": "055222"}',
        'k.pop("Murad", None)',
        'for ad, tel in sorted(k.items()):',
        '    print(f"{ad}: {tel}")',
      ),
      expectedOutput: 'Aysel: 055222',
    },
    examples: [
      {
        title: 'Nümunə: Kontaktları JSON faylına yazmaq və geri yükləmək',
        filename: 'kontakt_json.py',
        code: code(
          'import json',
          'kontaktlar = {"Aysel": "050-100", "Murad": "055-200"}',
          'with open("_kodera_kontakt.json", "w", encoding="utf-8") as f:',
          '    f.write(json.dumps(kontaktlar))',
          '',
          'with open("_kodera_kontakt.json", "r", encoding="utf-8") as f:',
          '    yuklenen = json.loads(f.read())',
          'print("Yükləndi:", len(yuklenen), "kontakt ->", yuklenen["Aysel"])',
        ),
        expectedOutput: 'Yükləndi: 2 kontakt -> 050-100',
        walkthroughIntro:
          '`json` və `with open` birləşdikdə bütöv lüğət tək sətirlə diskə yazılıb geri oxunur.',
        steps: [
          { line: 4, note: '`json.dumps(kontaktlar)` lüğəti mətnə çevirib fayla yazır.' },
          { line: 7, note: '`json.loads(f.read())` fayldakı mətni yenidən Python lüğətinə çevirir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta: olmayan açarı del k[ad] və ya k.pop(ad) ilə yoxlamadan silmək (KeyError)',
        description: 'Silməzdən əvvəl açarın varlığını yoxlamadıqda `KeyError` yaranır.',
        wrongCode: code('k = {"Aysel": "123"}', 'k.pop("Orxan")'),
        expectedError: 'KeyError',
        whyItHappens:
          '`"Orxan"` lüğətdə yoxdur. Ya `if ad in k:` ilə yoxla, ya da 2-ci arqument kimi default ver: `k.pop("Orxan", None)`.',
        correctedCode: code(
          'k = {"Aysel": "123"}',
          'silinen = k.pop("Orxan", None)',
          'print("Silinən:", silinen)',
        ),
      },
    ],
    exercises: [
      {
        title: 'Layihə: İnteraktiv Kontakt Meneceri',
        instructions:
          'Dərsdə təsvir olunan 5 əmri (`elave <ad> <nomre>`, `axtar <ad>`, `sil <ad>`, `hamisi`, `cixis`) icra edən Kontakt Meneceri proqramını yaz:\n- `elave` → `Saxlanıldı: <ad>`\n- `axtar` → varsa `<ad>: <nomre>`, yoxdursa `Tapılmadı: <ad>`\n- `sil` → varsa silib `Silindi: <ad>`, yoxdursa `Tapılmadı: <ad>`\n- `hamisi` → boşdursa `Kitabça boşdur`, əks halda `sorted(kontaktlar.items())` ilə hər kontakt üçün `<ad>: <nomre>`\n- `cixis` → proqramı dayandır.',
        starterCode: 'kontaktlar = {}\nwhile True:\n    h = input().split()\n    emr = h[0]\n    # elave, axtar, sil, hamisi, cixis əmrlərini emal et\n',
        solutionCode: code(
          'kontaktlar = {}',
          'while True:',
          '    h = input().split()',
          '    emr = h[0]',
          '    if emr == "cixis":',
          '        break',
          '    elif emr == "elave":',
          '        ad, nomre = h[1], h[2]',
          '        kontaktlar[ad] = nomre',
          '        print(f"Saxlanıldı: {ad}")',
          '    elif emr == "axtar":',
          '        ad = h[1]',
          '        if ad in kontaktlar:',
          '            print(f"{ad}: {kontaktlar[ad]}")',
          '        else:',
          '            print(f"Tapılmadı: {ad}")',
          '    elif emr == "sil":',
          '        ad = h[1]',
          '        if ad in kontaktlar:',
          '            kontaktlar.pop(ad)',
          '            print(f"Silindi: {ad}")',
          '        else:',
          '            print(f"Tapılmadı: {ad}")',
          '    elif emr == "hamisi":',
          '        if len(kontaktlar) == 0:',
          '            print("Kitabça boşdur")',
          '        else:',
          '            for ad, nomre in sorted(kontaktlar.items()):',
          '                print(f"{ad}: {nomre}")',
        ),
        solutionExplanation:
          '`while True:` dövrü hər əmri oxuyub `if / elif` budaqlarına yönləndirir. `sorted(kontaktlar.items())` kontaktları adlarına görə əlifba sırası ilə düzür.',
        hints: [
          '`h = input().split()` ilə `emr = h[0]` götür.',
          '`hamisi` əmrində `for ad, nomre in sorted(kontaktlar.items()):` istifadə et.',
        ],
        testCases: [
          {
            label: 'Tam ssenari: əlavə, axtar, sil, hamisi',
            stdinInput:
              'elave Murad 050111\nelave Aysel 055222\naxtar Aysel\naxtar Orxan\nhamisi\nsil Murad\nhamisi\ncixis',
            expectedStdout:
              'Saxlanıldı: Murad\nSaxlanıldı: Aysel\nAysel: 055222\nTapılmadı: Orxan\nAysel: 055222\nMurad: 050111\nSilindi: Murad\nAysel: 055222',
          },
          {
            label: 'Boş kitabça və olmayanı silmək',
            stdinInput: 'hamisi\nsil Kimse\ncixis',
            expectedStdout: 'Kitabça boşdur\nTapılmadı: Kimse',
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Prefikslə (operator koduna görə) kontakt axtarışı',
      problem:
        'Kontakt menecerinə `operator <prefiks>` əmri əlavə et: nömrəsi verilən prefikslə (məsələn `050`) başlayan bütün kontaktların adlarını əlifba sırası ilə tək sətirdə boşluqla çap etsin (`nomre.startswith(prefiks)`).',
      verifyStdin: '3\nMurad 050111\nAysel 055222\nEli 050999\n050',
      solutionCode: code(
        'n = int(input())',
        'k = {}',
        'for i in range(n):',
        '    ad, tel = input().split()',
        '    k[ad] = tel',
        'pref = input().strip()',
        'uygun = sorted([ad for ad, tel in k.items() if tel.startswith(pref)])',
        'print(" ".join(uygun))',
      ),
      solutionExplanation:
        'List comprehension `[ad for ad, tel in k.items() if tel.startswith(pref)]` nömrəsi həmin prefikslə başlayan adları seçir və `sorted()` əlifba ilə düzür.',
    },
    quiz: {
      title: 'Dərs 9.2 Layihə testi',
      description: 'Kontakt menecerinin məntiqini yoxla.',
      questions: [
        q(
          '`kontaktlar` lüğətindəki bütün cütlükləri adların əlifba sırası ilə gəzmək üçün hansı ifadə doğrudur?',
          '`for ad, nomre in sorted(kontaktlar.items()):`',
          ['`for ad, nomre in kontaktlar.sort():`', '`for ad in kontaktlar.values():`'],
          '`sorted(kontaktlar.items())` `(ad, nomre)` kortejlərini birinci elementə (ada) görə əlifba sırası ilə düzür.',
          0,
        ),
        q(
          '`kontaktlar["Aysel"] = "055999"` əmri `"Aysel"` artıq kitabçada olduqda nə edir?',
          'Yeni `"Aysel"` yaratmır, mövcud `"Aysel"` açarının nömrəsini `"055999"` olaraq yeniləyir',
          ['`KeyError` xətası verir', 'İki ayrı `"Aysel"` saxlayır'],
          'Lüğətdə açarlar unikaldır; mövcud açara mənimsətmə onun dəyərini yeniləyir.',
          1,
        ),
      ],
    },
    keyTakeaways: [
      'Lüğət (`dict`) açar üzrə sürətli axtarış, yeniləmə və silmə tələb edən CRUD tətbiqləri üçün ideal strukturdur.',
      'Əmr dövrü (`while True:` + `input().split()`) interaktiv konsol proqramlarının əsas şablonudur.',
    ],
    completionCriteria: [
      'CRUD əməliyyatlı konsol tətbiqini sıfırdan yaza bilirəm',
      'Lüğəti JSON faylında saxlayıb geri oxuya bilirəm',
    ],
    nextLessonConnection:
      'İndi kursun zirvəsinə — **Dərs 9.3: Yekun Buraxılış Layihəsinə (Capstone)** çatdıq! Burada OOP siniflərini, kolleksiyaları, funksiyaları, xəta idarəetməsini və hesabat generasiyasını birləşdirəcəksən.',
  };

  const lesson93: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'yekun-buraxilis-layihesi-capstone',
    title: '9.3 Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya İdarəetmə və Analitika Sistemi',
    summary:
      'Bütün kursu (dəyişənlər, şərtlər, dövrlər, kolleksiyalar, funksiyalar, try/except və OOP sinifləri) birləşdirən Yekun Buraxılış Layihəsi.',
    estimatedMinutes: 60,
    whyWeLearn:
      'Bu dərs sənin sıfırdan başlayaraq müstəqil Python proqramçısına çevrildiyini sübut edən yekun sınaqdır. Burada tək bir mövzunu yox, kurs boyu öyrəndiyin **bütün anlayışları** (OOP sinifləri, siyahılar, lüğətlər, funksiyalar, mətn emalı, `try / except` və hesabat generasiyası) vahid bir sistemdə birləşdirəcəksən.',
    learningObjectives: [
      '`Telebe` və `Akademiya` OOP siniflərini sıfırdan layihələndirmək',
      'Xətalı bal sətirlərini `try / except ValueError` ilə təhlükəsiz süzmək',
      'Hər tələbənin orta balını, statusunu (`"Əlaçı"`, `"Keçdi"`, `"Kəsildi"`) və akademiya üzrə ümumi lideri hesablamaq',
      'Tam strukturlaşdırılmış yekun hesabat çıxarmaq',
    ],
    prerequisites: [
      'Modul 1–8 və Dərs 9.1–9.2: bütün Python təməl və OOP mövzuları',
    ],
    simpleExplanationHeading: 'Yekun Layihənin Məsələsi və Tələbləri',
    simpleExplanation:
      '**Problem:** Kodera Akademiyası üçün tələbələrin imtahan nəticələrini qəbul edən, xətalı qeydləri süzən və yekun analitik hesabat hazırlayan OOP əsaslı sistem qurmalıyıq.\n\n**Tələblər:**\n1) **`Telebe` sinfi:**\n   - `__init__(self, ad)` → `self.ad = ad` və `self.ballar = []` siyahısı yaradır.\n   - `bal_elave_et(self, bal)` → yalnız `0 <= bal <= 100` olduqda `self.ballar` siyahısına əlavə edir.\n   - `orta_bal(self)` → ballar siyahısı boşdursa `0.0`, əks halda `round(sum(self.ballar) / len(self.ballar), 1)` qaytarır.\n   - `status(self)` → `orta_bal() >= 85` isə `"Əlaçı"`, `>= 51` isə `"Keçdi"`, əks halda `"Kəsildi"` qaytarır.\n\n2) **Giriş emalı və Xəta tutma:**\n   - Əvvəl N, sonra N sətirdə `<ad> <bal>` gəlir.\n   - Əgər `<bal>` tam ədədə çevrilə bilmirsə (`ValueError`) və ya `0..100` aralığında deyilsə, həmin qeyd ötürülür (amma tələbə artıq yaranıbsa saxlanılır; hələ yaranmayıbsa yalnız yararlı bal gələndə yaradılır).\n\n3) **Hesabat çıxışı:**\n   - Hər tələbə üçün ilk qeydiyyat sırası ilə: `<ad>: orta=<orta>, status=<status>`\n   - Ən sonda: `Lider: <ən_yüksək_orta_balı_olan_ad>`',
    analogy: {
      title: 'Analogiya: real LMS-in (Kodera platformasının) arxa mühərriki',
      scenario:
        'Hal-hazırda oxuduğun Kodera platforması da sənin hər dərsdəki və məşqdəki nəticələrini məhz bu cür obyektlərdə toplayır, orta göstəricini hesablayır və statusunu müəyyənləşdirir!',
      technicalNote:
        'Layihəni birdən-birə bütöv yazmağa çalışma: əvvəl `Telebe` sinfini yaz və 1 tələbə üzərində yoxla; sonra lüğətdə (`telebeler = {}`, açar: ad, dəyər: `Telebe` obyekti) tələbələri toplayan dövrü qur.',
    },
    technicalHeading: 'Məsələnin addım-addım həll planı',
    technicalExplanation:
      '1) `class Telebe:` daxilində `__init__`, `bal_elave_et`, `orta_bal` və `status` metodlarını yaz.\n2) `telebeler = {}` lüğətində açar kimi tələbənin adını, dəyər kimi `Telebe(ad)` obyektini saxla.\n3) Hər sətri oxuyanda `try: bal = int(h[1]) except ValueError: continue` ilə xətalı mətni süz; sonra `if 0 <= bal <= 100:` şərti daxilində tələbə lüğətdə yoxdursa `telebeler[ad] = Telebe(ad)` yarat və `telebeler[ad].bal_elave_et(bal)` çağır.\n4) Sonda `telebeler.values()` üzərində dövr qurub həm hər tələbənin hesabat sətrini çap et, həm də `t.orta_bal() > lider_orta` ilə lideri tap.',
    syntaxExample: {
      title: 'Telebe sinfinin nümunə istifadəsi',
      filename: 'capstone_numune.py',
      code: code(
        'class Telebe:',
        '    def __init__(self, ad):',
        '        self.ad = ad',
        '        self.ballar = []',
        '',
        '    def bal_elave_et(self, bal):',
        '        if 0 <= bal <= 100:',
        '            self.ballar.append(bal)',
        '',
        '    def orta_bal(self):',
        '        if len(self.ballar) == 0:',
        '            return 0.0',
        '        return round(sum(self.ballar) / len(self.ballar), 1)',
        '',
        't = Telebe("Aysel")',
        't.bal_elave_et(90)',
        't.bal_elave_et(100)',
        'print(t.ad, t.orta_bal())',
      ),
      expectedOutput: 'Aysel 95.0',
    },
    examples: [
      {
        title: 'Tam işlək nümunə: xətalı sətirlərin süzülməsi və yekun hesabat',
        filename: 'capstone_full.py',
        code: code(
          'class Telebe:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '        self.ballar = []',
          '',
          '    def bal_elave_et(self, bal):',
          '        if 0 <= bal <= 100:',
          '            self.ballar.append(bal)',
          '',
          '    def orta_bal(self):',
          '        if len(self.ballar) == 0:',
          '            return 0.0',
          '        return round(sum(self.ballar) / len(self.ballar), 1)',
          '',
          '    def status(self):',
          '        o = self.orta_bal()',
          '        if o >= 85:',
          '            return "Əlaçı"',
          '        if o >= 51:',
          '            return "Keçdi"',
          '        return "Kəsildi"',
          '',
          'qeydler = ["Aysel 90", "Murad səhv", "Murad 60", "Aysel 150", "Aysel 80"]',
          'telebeler = {}',
          'for s in qeydler:',
          '    ad, b_metn = s.split()',
          '    try:',
          '        bal = int(b_metn)',
          '    except ValueError:',
          '        continue',
          '    if 0 <= bal <= 100:',
          '        if ad not in telebeler:',
          '            telebeler[ad] = Telebe(ad)',
          '        telebeler[ad].bal_elave_et(bal)',
          '',
          'for t in telebeler.values():',
          '    print(f"{t.ad}: orta={t.orta_bal()}, status={t.status()}")',
        ),
        expectedOutput: 'Aysel: orta=85.0, status=Əlaçı\nMurad: orta=60.0, status=Keçdi',
        walkthroughIntro:
          '`"Murad səhv"` `ValueError` ilə, `"Aysel 150"` isə `0..100` aralığı şərti ilə ötürülür; qalan yararlı ballar obyektlərdə toplanır.',
        steps: [
          { line: 27, note: '`try / except ValueError` `"səhv"` mətnini tutur və `continue` ilə növbəti qeydə keçir.' },
          { line: 31, note: '`150` `0 <= bal <= 100` şərtini ödəmədiyi üçün rədd edilir.' },
          { line: 36, note: 'Hər `Telebe` obyekti öz `orta_bal()` və `status()` metodlarını hesablayır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta: sinif atributu kimi ballar = [] yazmaq (bütün tələbələrin ballarının qarışması!)',
        description:
          '`self.ballar = []` əvəzinə `__init__`-dən çöldə `ballar = []` yazdıqda bütün obyektlər EYNİ siyahını paylaşır!',
        wrongCode: code(
          'class Telebe:',
          '    ballar = []',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          't1 = Telebe("Aysel")',
          't2 = Telebe("Murad")',
          't1.ballar.append(90)',
          'print("Muradın balları:", t2.ballar)',
        ),
        whyItHappens:
          'Sinif səviyyəsində yaradılan `ballar = []` bütün obyektlər üçün ortaq tək siyahı olur. Hər obyektin öz müstəqil siyahısı olması üçün mütləq `__init__` daxilində `self.ballar = []` yazılmalıdır.',
        correctedCode: code(
          'class Telebe:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '        self.ballar = []',
          't1 = Telebe("Aysel")',
          't2 = Telebe("Murad")',
          't1.ballar.append(90)',
          'print("Muradın balları:", t2.ballar)',
        ),
      },
    ],
    exercises: [
      {
        title: 'Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya Analitika Sistemi',
        instructions:
          'Dərsdə təsvir olunan `Telebe` sinfini (`__init__`, `bal_elave_et`, `orta_bal`, `status`) və giriş emalını tam yaz.\n- Giriş: 1-ci sətirdə N, sonra N sətirdə `<ad> <bal_mətni>`.\n- Yararsız (ədəd olmayan və ya `0..100` aralığından kənar) balları ötür.\n- Çıxış: hər tələbə üçün `<ad>: orta=<orta>, status=<status>`, ən sonda isə `Lider: <ad>`.',
        starterCode:
          'class Telebe:\n    def __init__(self, ad):\n        self.ad = ad\n        self.ballar = []\n\n    # bal_elave_et, orta_bal və status metodlarını tamamla\n\nn = int(input())\ntelebeler = {}\n# Qeydləri oxu, xətalıları süz və yekun hesabatı çap et\n',
        solutionCode: code(
          'class Telebe:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '        self.ballar = []',
          '',
          '    def bal_elave_et(self, bal):',
          '        if 0 <= bal <= 100:',
          '            self.ballar.append(bal)',
          '',
          '    def orta_bal(self):',
          '        if len(self.ballar) == 0:',
          '            return 0.0',
          '        return round(sum(self.ballar) / len(self.ballar), 1)',
          '',
          '    def status(self):',
          '        o = self.orta_bal()',
          '        if o >= 85:',
          '            return "Əlaçı"',
          '        if o >= 51:',
          '            return "Keçdi"',
          '        return "Kəsildi"',
          '',
          'n = int(input())',
          'telebeler = {}',
          'for i in range(n):',
          '    h = input().split()',
          '    ad, b_metn = h[0], h[1]',
          '    try:',
          '        bal = int(b_metn)',
          '    except ValueError:',
          '        continue',
          '    if 0 <= bal <= 100:',
          '        if ad not in telebeler:',
          '            telebeler[ad] = Telebe(ad)',
          '        telebeler[ad].bal_elave_et(bal)',
          '',
          'lider_ad = ""',
          'lider_orta = -1.0',
          'for t in telebeler.values():',
          '    o = t.orta_bal()',
          '    print(f"{t.ad}: orta={o}, status={t.status()}")',
          '    if o > lider_orta:',
          '        lider_orta = o',
          '        lider_ad = t.ad',
          'print(f"Lider: {lider_ad}")',
        ),
        solutionExplanation:
          'Bu həll OOP (`Telebe` sinfi), lüğət (`telebeler`), siyahı (`self.ballar`), `try / except ValueError`, dövr və şərtləri birləşdirərək tam, dayanıqlı analitika sistemi qurur.',
        hints: [
          'Hər tələbənin siyahısını `__init__` daxilində `self.ballar = []` kimi yarat.',
          '`try: bal = int(h[1]) except ValueError: continue` ilə ədəd olmayanları ötür.',
        ],
        testCases: [
          {
            label: 'Tam ssenari (Əlaçı, Keçdi, Kəsildi + xətalı girişlərin süzülməsi)',
            stdinInput:
              '7\nAysel 90\nMurad 60\nAysel xeta\nLəman 40\nAysel 100\nMurad 150\nMurad 70',
            expectedStdout:
              'Aysel: orta=95.0, status=Əlaçı\nMurad: orta=65.0, status=Keçdi\nLəman: orta=40.0, status=Kəsildi\nLider: Aysel',
            assertionCode:
              't = Telebe("Test"); t.bal_elave_et(85); assert t.orta_bal() == 85.0 and t.status() == "Əlaçı"',
          },
          {
            label: 'Sərhəd ballar (51 və 85)',
            stdinInput: '2\nOrxan 51\nNigar 85',
            expectedStdout:
              'Orxan: orta=51.0, status=Keçdi\nNigar: orta=85.0, status=Əlaçı\nLider: Nigar',
          },
        ],
      },
    ],
    challenge: {
      title: 'Yekun Çağırış: Əlaçıların siyahısını JSON hesabatına çevir',
      problem:
        'Buraxılış layihəsini genişləndir: bütün tələbələri emal etdikdən sonra statusu `"Əlaçı"` olan tələbələrin adlarını siyahıya yığ və `json.dumps({"elacilar": siyahı, "say": len(siyahı)})` ilə JSON sətiri kimi çap et.',
      verifyStdin: '3\nAysel 90\nMurad 70\nLəman 95',
      solutionCode: code(
        'import json',
        'n = int(input())',
        'ballar = {}',
        'for i in range(n):',
        '    ad, b = input().split()',
        '    if ad not in ballar:',
        '        ballar[ad] = []',
        '    ballar[ad].append(int(b))',
        'elacilar = [ad for ad, b in ballar.items() if sum(b) / len(b) >= 85]',
        'print(json.dumps({"elacilar": elacilar, "say": len(elacilar)}))',
      ),
      solutionExplanation:
        'List comprehension orta balı 85+-olan tələbələri seçir, `json.dumps` isə nəticəni standart JSON hesabatına çevirir.',
    },
    quiz: {
      title: 'Dərs 9.3 Yekun Kurs Testi',
      description: 'Kurs boyu öyrənilən arxitektura prinsiplərini yoxla.',
      questions: [
        q(
          '`Telebe` sinfində `self.ballar = []` nə üçün sinfin yuxarısında yox, məhz `__init__(self, ...)` metodunun içində yazılmalıdır?',
          'Hər yaradılan tələbə obyektinin özünə aid müstəqil ballar siyahısı olması üçün',
          ['Python sinfin yuxarısında siyahı yazmağa icazə vermir', '`__init__` içində yazanda siyahı dəyişməz (`tuple`) olur'],
          'Sinif səviyyəsində yazılan dəyişəbilən siyahı bütün obyektlər arasında ortaq paylaşılır; `__init__` daxilində `self.ballar` isə hər obyektə ayrı siyahı verir.',
          0,
        ),
        q(
          'İstifadəçidən gələn məlumatları emal edən real sistemdə `try / except` və aralıq (`0 <= bal <= 100`) yoxlaması nəyi təmin edir?',
          'Yanlış və ya korlanmış giriş sətirləri gəldikdə proqramın çökməməsini və hesabatın doğruluğunun qorunmasını',
          ['Kodun rəngli görünməsini', 'Faylın həcminin kiçilməsini'],
          'Müdafiəli proqramlaşdırma (defensive programming) həm icra xətalarını (`ValueError`), həm də məntiqi sərhədləri yoxlayır.',
          1,
        ),
      ],
    },
    keyTakeaways: [
      'Sıfırdan başlayaraq dəyişənlər, şərtlər, dövrlər, kolleksiyalar, funksiyalar, fayllar, `try/except`, alqoritmlər və OOP siniflərini tam mənimsədin!',
      'Böyük proqramları həmişə kiçik, aydın məsuliyyətli siniflərə və funksiyalara bölərək qur.',
    ],
    completionCriteria: [
      'Yekun Buraxılış Layihəsini müstəqil şəkildə yazıb bütün avtomatik testlərdən keçirə bilirəm',
      'Öz ideyalarımı Python-da sıfırdan layihələndirib işlək proqrama çevirə bilirəm',
    ],
    nextLessonConnection:
      'Təbriklər — Kodera Akademiyasının "Python Proqramlaşdırma — Sıfırdan Başlanğıc" kursunu tam bitirdin! İndi bu təməl üzərində Veb Backend (FastAPI/Django), Verilənlər Analitikası (SQL, Pandas) və ya Avtomatlaşdırma layihələrinə keçə bilərsən.',
  };

  return [lesson91, lesson92, lesson93];
}

export function buildPythonModule9(): ModuleContentBundle {
  return compilePedagogicalModule(module9Lessons(PY_M9_MODULE_ID));
}
