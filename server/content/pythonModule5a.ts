import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module5LessonsPartA(moduleId: string): PedagogicalLessonSpec[] {
  const lesson51: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'siyahilar-list-yaradilmasi-indeks-elave',
    title: '5.1 Siyahılar (list): bir dəyişəndə çoxlu məlumat saxlamaq',
    summary:
      'Siyahı (list) yaratmaq, indekslə elementə çatmaq və onu dəyişmək, append() və pop() ilə element əlavə/silmək, for dövrü ilə siyahını gəzmək.',
    estimatedMinutes: 35,
    whyWeLearn:
      'İndiyə qədər 3 tələbənin adını saxlamaq üçün `ad1`, `ad2`, `ad3` adlı 3 ayrı dəyişən yaratmalı idik. Bəs sinifdə 30 və ya 3000 tələbə varsa? Minlərlə dəyişən yaratmaq mümkün deyil! Proqramlaşdırmada bir-biri ilə əlaqəli çoxlu dəyəri tək bir dəyişəndə ardıcıl saxlamaq üçün **siyahı (list)** istifadə olunur.',
    learningObjectives: [
      'Kvadrat mötərizə `[...]` ilə siyahı yaratmaq və `len()` ilə element sayını tapmaq',
      'İndekslə (`siyahi[0]`, `siyahi[-1]`) elementə çatmaq və onu yerində dəyişmək (`siyahi[0] = yeni`)',
      'Mətnin dəyişməz (`immutable`), siyahının isə dəyişəbilən (`mutable`) olduğunu fərqləndirmək',
      '`append()` ilə sona element əlavə etmək, `pop()` ilə sondan (və ya indeksdən) silmək',
      '`in` ilə elementin siyahıda olub-olmadığını yoxlamaq',
      '`for x in siyahi:` ilə bütün elementləri gəzmək',
    ],
    prerequisites: [
      'Dərs 3.1: indeks (`[0]`, `[-1]`) və `len()` anlayışı',
      'Dərs 4.1: `for` dövrü və akkumulyator şablonu',
    ],
    simpleExplanationHeading: 'Siyahı (list) nədir?',
    simpleExplanation:
      '**Siyahı (list)** — kvadrat mötərizə `[ ]` içində vergüllə ayrılmış dəyərlər ardıcıllığıdır. Məsələn: `meyveler = ["alma", "armud", "nar"]`.\n\nSiyahıdakı hər dəyərə **element** deyilir. Eynilə mətnlərdə olduğu kimi elementlər **0-dan başlayaraq** nömrələnir (`meyveler[0]` → `"alma"`).\n\nMətnlərdən ən böyük fərqi: siyahı **dəyişəbiləndir (mutable)**. Yəni siyahı yaratdıqdan sonra onun həm daxilindəki elementi dəyişə (`meyveler[1] = "banan"`), həm sonuna yeni element əlavə edə (`meyveler.append("üzüm")`), həm də element silə (`meyveler.pop()`) bilərsən.',
    analogy: {
      title: 'Real həyat bənzətməsi: alış-veriş siyahısı',
      scenario:
        'Marketə getməzdən əvvəl kağıza nömrələnmiş siyahı yazırsan: 0) Çörək, 1) Süd, 2) Yumurta. Yolda yadına düşür ki, pendir də lazımdır — siyahının sonuna əlavə edirsən (`append`). Süd əvəzinə qatıq almaq qərarına gəlirsən — 1-ci sətri pozub yerinə qatıq yazırsan (`siyahi[1] = "Qatıq"`).',
      technicalNote:
        'Dərs 3.1-də mətni (`str`) dəyişməz adlandırmışdıq (`soz[0] = "S"` xəta verirdi). Siyahıda isə `siyahi[0] = "Qatıq"` tam qanunidir və yeni siyahı yaratmadan mövcud siyahının özünü yaddaşda dəyişdirir.',
    },
    technicalHeading: 'Texniki izah: indeks, dəyişəbilənlik, append() və pop()',
    technicalExplanation:
      '1) Boş siyahı `bos = []` kimi yaradılır. `len(siyahi)` elementlərin sayını qaytarır.\n2) `siyahi[i]` i-ci elementi oxuyur (`0 <= i < len(siyahi)`), `siyahi[-1]` sonuncu elementdir. Sərhəddən kənar indeks `IndexError` verir.\n3) `siyahi.append(x)` elementi siyahının **sonuna** əlavə edir. Vacib qayda: `append()` siyahını yerində dəyişir və geri `None` (heç nə) qaytarır; ona görə `siyahi = siyahi.append(x)` yazmaq SƏHVDİR!\n4) `siyahi.pop()` sonuncu elementi silir və silinən dəyəri qaytarır (`silinen = siyahi.pop()`). Mötərizədə indeks verilsə (`siyahi.pop(0)`), həmin indeksdəki elementi silir.\n5) `for element in siyahi:` dövrü elementləri soldan sağa bir-bir gəzir.',
    syntaxExample: {
      title: 'Siyahının əsas əməliyyatları',
      filename: 'list_sintaksis.py',
      code: code(
        'bal = [70, 85, 90]',
        'bal[0] = 75',
        'bal.append(100)',
        'son = bal.pop()',
        'print(bal)',
        'print("Silinən:", son, "Uzunluq:", len(bal))',
      ),
      expectedOutput: '[75, 85, 90]\nSilinən: 100 Uzunluq: 3',
    },
    examples: [
      {
        title: 'Nümunə 1: yaratmaq, indeks və yerində dəyişmək',
        filename: 'list_indeks.py',
        code: code(
          'seherler = ["Bakı", "Gəncə", "Şəki"]',
          'print(seherler[0])',
          'print(seherler[-1])',
          'seherler[1] = "Sumqayıt"',
          'print(seherler)',
          'print("Bakı" in seherler)',
        ),
        expectedOutput: "Bakı\nŞəki\n['Bakı', 'Sumqayıt', 'Şəki']\nTrue",
        walkthroughIntro:
          'Siyahının 0-cı, sonuncu elementinə baxırıq və 1-ci indeksdəki `"Gəncə"` dəyərini `"Sumqayıt"` ilə əvəz edirik.',
        steps: [
          { line: 1, note: '3 elementli siyahı yaradılır: indekslər 0, 1, 2.' },
          { line: 2, note: '`seherler[0]` → `"Bakı"`.' },
          { line: 3, note: '`seherler[-1]` → sonuncu element `"Şəki"`.' },
          { line: 4, note: '1-ci indeksdəki `"Gəncə"` yerindəcə `"Sumqayıt"` ilə əvəz olunur.' },
          { line: 6, note: '`"Bakı" in seherler` siyahıda `"Bakı"` olduğu üçün `True` verir.' },
        ],
      },
      {
        title: 'Nümunə 2: boş siyahıya dövrlə element yığmaq (append)',
        filename: 'list_append.py',
        code: code(
          'kvadratlar = []',
          'for i in range(1, 5):',
          '    kvadratlar.append(i * i)',
          'print(kvadratlar)',
        ),
        expectedOutput: '[1, 4, 9, 16]',
        walkthroughIntro:
          'Çox geniş yayılan şablon: əvvəl boş siyahı `[]` yaradılır, sonra dövrün içində `append()` ilə doldurulur.',
        steps: [
          { line: 1, note: '`kvadratlar` boş siyahı kimi başlayır: `[]`.' },
          { line: 2, note: '`i` ardıcıl olaraq 1, 2, 3, 4 dəyərlərini alır.' },
          { line: 3, note: 'Hər təkrarda `i * i` siyahının sonuna əlavə olunur: `[1]` → `[1, 4]` → `[1, 4, 9]` → `[1, 4, 9, 16]`.' },
        ],
      },
      {
        title: 'Nümunə 3: for dövrü ilə siyahının cəmi və filtrasiyası',
        filename: 'list_dovr.py',
        code: code(
          'qiymetler = [12, 5, 20, 8, 15]',
          'cem = 0',
          'bahali_say = 0',
          'for q in qiymetler:',
          '    cem = cem + q',
          '    if q >= 12:',
          '        bahali_say = bahali_say + 1',
          'print(f"Cəm: {cem}, 12+-olanlar: {bahali_say}")',
        ),
        expectedOutput: 'Cəm: 60, 12+-olanlar: 3',
        walkthroughIntro:
          '`for q in qiymetler:` siyahıdakı hər ədədi növbə ilə `q` dəyişəninə verir.',
        steps: [
          { line: 4, note: '`q` ardıcıl olaraq 12, 5, 20, 8, 15 olur.' },
          { line: 5, note: 'Hər `q` `cem`-ə toplanır: 12 → 17 → 37 → 45 → 60.' },
          { line: 6, note: '`q >= 12` şərti 12, 20 və 15 üçün doğrudur (`bahali_say = 3`).' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: siyahi = siyahi.append(...) yazmaq',
        description:
          'Mətn metodlarından fərqli olaraq `append()` yeni siyahı qaytarmır — mövcud siyahını dəyişir və `None` qaytarır.',
        wrongCode: code(
          'a = [1, 2]',
          'a = a.append(3)',
          'print(a)',
        ),
        whyItHappens:
          '`a.append(3)` siyahıya 3 əlavə edir və geri `None` qaytarır. `a = ...` yazdıqda `a` dəyişəninə həmin `None` yazılır və siyahımız itir! Sadəcə `a.append(3)` yazmaq lazımdır.',
        correctedCode: code(
          'a = [1, 2]',
          'a.append(3)',
          'print(a)',
        ),
      },
      {
        title: 'Xəta 2: mövcud olmayan indeksə müraciət (IndexError)',
        description: '3 elementli siyahıda 3-cü indeksə müraciət etmək.',
        wrongCode: code('x = [10, 20, 30]', 'print(x[3])'),
        expectedError: 'IndexError',
        whyItHappens:
          '3 elementli siyahının indeksləri 0, 1 və 2-dir. `x[3]` mövcud deyil. Həmçinin boş siyahıda yeni element əlavə etmək üçün `bos[0] = 5` yox, `bos.append(5)` yazılır.',
        correctedCode: code('x = [10, 20, 30]', 'print(x[2])', 'print(x[-1])'),
      },
    ],
    exercises: [
      {
        title: 'Birinci və sonuncu elementin cəmi',
        instructions:
          'İstifadəçi əvvəl N ədədi (N ≥ 1), sonra N sətirdə tam ədədlər daxil edir. Onları siyahıya yığ, sonra siyahının birinci və sonuncu elementinin cəmini çap et.',
        starterCode: 'n = int(input())\nededler = []\n# n ədədi oxuyub siyahıya append et, sonra ededler[0] + ededler[-1] çap et\n',
        solutionCode: code(
          'n = int(input())',
          'ededler = []',
          'for i in range(n):',
          '    ededler.append(int(input()))',
          'print(ededler[0] + ededler[-1])',
        ),
        solutionExplanation:
          'Boş `ededler = []` siyahısı yaradılır, `range(n)` dövründə hər oxunan ədəd `append()` ilə əlavə edilir. Sonda `ededler[0]` (birinci) və `ededler[-1]` (sonuncu) toplanır. `n = 1` olduqda həm birinci, həm sonuncu eyni elementdir.',
        hints: [
          'Dövrün içində `ededler.append(int(input()))` yaz.',
          'Birinci element `ededler[0]`, sonuncu element `ededler[-1]`-dir.',
        ],
        testCases: [
          { label: '3 ədəd: 10, 20, 30 → 40', stdinInput: '3\n10\n20\n30', expectedStdout: '40' },
          { label: '1 ədəd: 7 → 14', stdinInput: '1\n7', expectedStdout: '14' },
          { label: '4 ədəd: -5, 1, 2, 15 → 10', stdinInput: '4\n-5\n1\n2\n15', expectedStdout: '10', isHidden: true },
        ],
      },
      {
        title: 'Yalnız müsbət ədədlər siyahısı',
        instructions:
          'Əvvəl N, sonra N tam ədəd oxunur. Yalnız müsbət (`> 0`) olanları `musbetler` adlı siyahıya `append()` ilə yığ və sonda `print(musbetler)` ilə siyahının özünü çap et.',
        starterCode: 'n = int(input())\nmusbetler = []\n# Yalnız > 0 olanları əlavə et\n',
        solutionCode: code(
          'n = int(input())',
          'musbetler = []',
          'for i in range(n):',
          '    x = int(input())',
          '    if x > 0:',
          '        musbetler.append(x)',
          'print(musbetler)',
        ),
        solutionExplanation:
          'Hər oxunan `x` üçün `if x > 0:` yoxlanılır; doğru olduqda `musbetler.append(x)` çağırılır. Heç bir müsbət ədəd yoxdursa boş siyahı `[]` çap olunur.',
        hints: [
          'Hər ədədi `x = int(input())` ilə oxu.',
          '`if x > 0:` içində `musbetler.append(x)` yaz.',
        ],
        testCases: [
          { label: '4 ədəd: 5, -2, 0, 9 → [5, 9]', stdinInput: '4\n5\n-2\n0\n9', expectedStdout: '[5, 9]' },
          { label: 'Hamısı mənfi → []', stdinInput: '2\n-1\n-5', expectedStdout: '[]' },
          { label: 'Hamısı müsbət → [1, 2, 3]', stdinInput: '3\n1\n2\n3', expectedStdout: '[1, 2, 3]', isHidden: true },
        ],
      },
      {
        title: 'Ortalamadan böyük olanların sayı',
        instructions:
          'Əvvəl N (N ≥ 1), sonra N tam ədəd oxunur. Əvvəlcə bütün ədədləri siyahıya yığ və onların ədədi ortasını (`cem / n`) tap. Sonra siyahını ikinci dəfə gəzərək ortalamadan CİDDİ böyük (`> orta`) olan ədədlərin sayını çap et.',
        starterCode: 'n = int(input())\nededler = []\n# 1) Siyahıya yığ və cəmi tap\n# 2) Ortalamadan böyük olanları say\n',
        solutionCode: code(
          'n = int(input())',
          'ededler = []',
          'cem = 0',
          'for i in range(n):',
          '    x = int(input())',
          '    ededler.append(x)',
          '    cem = cem + x',
          'orta = cem / n',
          'say = 0',
          'for x in ededler:',
          '    if x > orta:',
          '        say = say + 1',
          'print(say)',
        ),
        solutionExplanation:
          'Bu məsələ siyahının niyə lazım olduğunu əla göstərir: bütün ədədləri oxuyub qurtarmadan ortalamanı bilmək olmur. Siyahı ədədləri yadda saxlayır ki, ortalamanı tapandan sonra ikinci dövrlə hər ədədi `orta` ilə müqayisə edə bilək.',
        hints: [
          '1-ci dövrdə ədədləri həm `ededler.append(x)` ilə siyahıya yığ, həm də `cem`-ə topla.',
          '`orta = cem / n` hesabla, sonra `for x in ededler:` ilə `x > orta` olanları say.',
        ],
        testCases: [
          { label: '10, 20, 30 (orta 20) → 1 (yalnız 30)', stdinInput: '3\n10\n20\n30', expectedStdout: '1' },
          { label: '10, 10, 10 (orta 10) → 0', stdinInput: '3\n10\n10\n10', expectedStdout: '0' },
          { label: '1, 9, 10, 12 (orta 8) → 3', stdinInput: '4\n1\n9\n10\n12', expectedStdout: '3', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Birinci və sonuncu elementin yerini dəyiş',
      problem:
        'Əvvəl N (N ≥ 2), sonra N tam ədəd oxuyub siyahıya yığ. Siyahının birinci (`[0]`) və sonuncu (`[-1]`) elementinin yerini dəyiş və dəyişdirilmiş siyahını `print(ededler)` ilə çap et. İpucu: Dərs 1.3-də iki dəyişənin yerini `muveqqeti` dəyişənlə necə dəyişdiyini xatırla.',
      verifyStdin: '3\n10\n20\n30',
      solutionCode: code(
        'n = int(input())',
        'ededler = []',
        'for i in range(n):',
        '    ededler.append(int(input()))',
        'muveqqeti = ededler[0]',
        'ededler[0] = ededler[-1]',
        'ededler[-1] = muveqqeti',
        'print(ededler)',
      ),
      solutionExplanation:
        'Birbaşa `ededler[0] = ededler[-1]` yazsaq, köhnə `ededler[0]` dəyəri itər. Ona görə əvvəl `muveqqeti = ededler[0]` ilə onu saxlayırıq, sonra sonuncunu birinciyə, `muveqqeti`-ni isə sonuncuya yazırıq.',
    },
    quiz: {
      title: 'Dərs 5.1 üzrə qısa test',
      description: 'Siyahı indeksləri, append() və pop() biliklərini yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '20',
          ['10', '30'],
          'İndekslər 0-dan başlayır: `x[0]` 10, `x[1]` isə 20-dir.',
          0,
          'x = [10, 20, 30]\nprint(x[1])',
        ),
        q(
          'Bu kod işlədikdən sonra `a` siyahısı necə olur?',
          '[1, 5, 3, 4]',
          ['[5, 2, 3, 4]', 'None'],
          '`a[1] = 5` 1-ci indeksdəki 2-ni 5 edir, `a.append(4)` isə sona 4 əlavə edir.',
          1,
          'a = [1, 2, 3]\na[1] = 5\na.append(4)\nprint(a)',
        ),
        q(
          'Niyə `a = a.append(10)` yazmaq səhvdir?',
          '`append()` siyahını yerində dəyişir və geri `None` qaytarır; nəticədə `a` `None` olur',
          ['Python-da `append` adlı metod yoxdur', '`append()` yalnız mətnlərlə işləyir'],
          'Siyahını dəyişdirən metodlar (`append`, `sort`, `reverse`) yeni siyahı qaytarmır, `None` qaytarır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Siyahı `[...]` ilə yaradılır, indekslər 0-dan başlayır, `-1` sonuncu elementdir.',
      'Siyahı dəyişəbiləndir (mutable): `siyahi[i] = yeni` ilə elementi yerində dəyişmək olar.',
      '`append(x)` sona əlavə edir (geri `None` qaytarır!), `pop()` sondan silir və silinəni qaytarır.',
      'Bütün elementlərə əvvəl baxıb sonra qərar vermək lazım olduqda məlumatları siyahıya yığırıq.',
    ],
    completionCriteria: [
      'Dövrlə oxunan dəyərləri boş siyahıya `append()` ilə yığa bilirəm',
      'İndeks vasitəsilə siyahının elementini oxuya və dəyişə bilirəm',
      '`a.append(x)` ilə `a = a.append(x)` arasındakı fərqi bilirəm',
    ],
    nextLessonConnection:
      'Növbəti dərsdə siyahılar üzərində daha güclü əməliyyatları — dilimləməni (`a[1:4]`), `split()`/`join()`, `sum()`/`min()`/`max()`/`sorted()` funksiyalarını və siyahı eyni-referans (aliasing) qaydasını öyrənəcəyik.',
  };

  const lesson52: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'siyahi-emeliyyatlari-dilimleme-metodlar',
    title: '5.2 Siyahı əməliyyatları: dilimləmə, split/join, sıralama və yaddaş',
    summary:
      'Siyahını dilimləmək, sum/min/max/sorted funksiyaları, mətni split() ilə siyahıya və siyahını join() ilə mətnə çevirmək, b = a ilə b = a[:] fərqi.',
    estimatedMinutes: 40,
    whyWeLearn:
      'İstifadəçi bir sətirdə `"10 20 30"` yazanda onu necə ayrı ədədlərə bölək? Siyahıdakı ən böyük qiyməti, cəmi və ya sıralanmış formanı bir sətirdə necə tapaq? Bəs niyə `b = a` yazıb `b`-ni dəyişəndə `a` da öz-özünə dəyişir? Bu dərs həm gündəlik alətləri, həm də Python-un yaddaşda siyahıları necə saxladığını öyrədir.',
    learningObjectives: [
      '`siyahi[start:stop:step]` ilə siyahının alt-hissəsini (dilimini) götürmək',
      '`sum()`, `min()`, `max()` və `sorted()` hazır funksiyalarını tətbiq etmək',
      'Mətni `.split()` ilə sözlər siyahısına, siyahını `" ".join(...)` ilə mətnə çevirmək',
      '`remove()`, `count()`, `index()` metodlarından düzgün istifadə etmək',
      '`b = a` (eyni siyahıya iki ad) ilə `b = a[:]` (müstəqil surət) arasındakı yaddaş fərqini izah etmək',
    ],
    prerequisites: [
      'Dərs 3.1: mətn dilimləməsi',
      'Dərs 5.1: siyahı yaratmaq, `append()`, `for` ilə gəzmək',
    ],
    simpleExplanationHeading: 'Siyahılar üçün hazır alətlər və "iki ad, bir siyahı" qaydası',
    simpleExplanation:
      '1) **Dilimləmə:** eynilə mətnlərdəki kimidir: `a[1:4]` 1, 2, 3-cü indekslərdən ibarət YENİ siyahı verir (`4` daxil deyil).\n\n2) **Riyazi və sıralama funksiyaları:** rəqəm siyahıları üçün `sum(a)` cəmi, `min(a)` ən kiçiyi, `max(a)` ən böyüyü, `sorted(a)` isə kiçikdən böyüyə sıralanmış **yeni** siyahını verir.\n\n3) **Mətn ↔ Siyahı körpüsü:** `"alma armud nar".split()` boşluqlara görə bölüb `["alma", "armud", "nar"]` siyahısı qaytarır. `"-".join(["2026", "11", "27"])` isə mətn siyahısını `"-"` ilə birləşdirib `"2026-11-27"` qaytarır.\n\n4) **Çox vacib yaddaş qaydası:** `a = [1, 2]` yazıb sonra `b = a` yazanda yaddaşda yeni siyahı YARANMIR! `a` və `b` eyni siyahıya baxan iki etiket olur; `b.append(3)` etsən, `a` da `[1, 2, 3]` olacaq. Müstəqil surət (kopya) üçün `b = a[:]` və ya `b = a.copy()` yazılır.',
    analogy: {
      title: 'Analogiya: Google Docs ortaq sənəd linki vs. faylın kopyası',
      scenario:
        '`b = a` dostuna eyni Google Docs sənədinin linkini göndərmək kimidir: dostun sənəddə nəsə silsə, sən baxanda da silinmiş görəcəksən (çünki sənəd təkdir). `b = a[:]` isə faylın "Make a copy" (surətini çıxar) düyməsini basıb ayrı fayl yaratmaqdır: biri dəyişəndə o biri dəyişmir.',
      technicalNote:
        'Dərs 1.3-də `x = 5; y = x; x = 7` nümunəsində `int` dəyişməz (immutable) olduğu üçün problem çıxmırdı. Siyahı isə dəyişəbilən (mutable) obyektdir: `b[0] = 99` və ya `b.append(99)` yaddaşdakı həmin ortaq siyahı obyektinin içini dəyişdirir.',
    },
    diagram: {
      title: 'Diaqram: Siyahı yaddaş istinadı (b = a) vs Müstəqil kopya (b = a[:])',
      url: '/diagrams/python-list-reference.svg',
      alt: 'b = a yazdıqda hər iki dəyişənin eyni siyahıya baxdığını, b = a[:] yazdıqda isə ayrıca kopya yarandığını göstərən diaqram',
      caption: 'Siyahını dəyişdirməzdən əvvəl orijinalı qorumaq istəyirsinizsə b = a[:] və ya a.copy() istifadə edin.',
    },
    technicalHeading: 'Texniki izah: dilimləmə, split/join, sorted() vs .sort()',
    technicalExplanation:
      '1) `a[start:stop:step]` həmişə **yeni siyahı** qaytarır. `a[::-1]` siyahını tərsinə çevrilmiş yeni siyahı kimi verir, `a[:]` isə tam səthi surətini (shallow copy) çıxarır.\n2) `s.split()` arqumentsiz çağırıldıqda ardıcıl bütün boşluqlara görə bölür. `s.split(",")` vergülə görə bölür. Diqqət: `split()` həmişə **mətnlərdən (`str`) ibarət siyahı** qaytarır; içində rəqəmlər varsa dövrlə `int()`-ə çevirmək lazımdır.\n3) `ayirici.join(siyahi)` yalnız bütün elementləri `str` olan siyahı ilə işləyir (içində `int` varsa `TypeError` verir).\n4) `sorted(a)` əsl siyahıya toxunmur, sıralanmış **yeni** siyahı qaytarır. `a.sort()` isə siyahını yerində dəyişir və geri `None` qaytarır.',
    syntaxExample: {
      title: 'Dilimləmə, split/join və hazır funksiyalar',
      filename: 'list_ops_sintaksis.py',
      code: code(
        'a = [40, 10, 30, 20]',
        'print(a[1:3])',
        'print(sum(a), min(a), max(a))',
        'print(sorted(a))',
        'sozler = "Python cox sadedir".split()',
        'print("-".join(sozler))',
      ),
      expectedOutput: '[10, 30]\n100 10 40\n[10, 20, 30, 40]\nPython-cox-sadedir',
    },
    examples: [
      {
        title: 'Nümunə 1: dilimləmə və hazır funksiyalar (sum, min, max, sorted)',
        filename: 'list_funksiyalar.py',
        code: code(
          'ballar = [75, 90, 60, 85, 100]',
          'print("İlk 3:", ballar[:3])',
          'print("Son 2:", ballar[-2:])',
          'print("Tərsi:", ballar[::-1])',
          'print("Min:", min(ballar), "Max:", max(ballar), "Cəm:", sum(ballar))',
          'print("Sıralı:", sorted(ballar))',
          'print("Əsl siyahı dəyişmədi:", ballar)',
        ),
        expectedOutput:
          'İlk 3: [75, 90, 60]\nSon 2: [85, 100]\nTərsi: [100, 85, 60, 90, 75]\nMin: 60 Max: 100 Cəm: 410\nSıralı: [60, 75, 85, 90, 100]\nƏsl siyahı dəyişmədi: [75, 90, 60, 85, 100]',
        walkthroughIntro:
          'Dilimləmə və `sorted()` yeni siyahı yaradır, `ballar` siyahısının özü isə dəyişmir.',
        steps: [
          { line: 2, note: '`ballar[:3]` → 0, 1, 2-ci indekslər: `[75, 90, 60]`.' },
          { line: 3, note: '`ballar[-2:]` → sondan 2-ci elementdən axıra qədər: `[85, 100]`.' },
          { line: 4, note: '`ballar[::-1]` → addım -1 olduğu üçün sondan əvvələ yeni siyahı.' },
          { line: 6, note: '`sorted(ballar)` artan sıra ilə yeni siyahı qaytarır; 7-ci sətir təsdiq edir ki, `ballar` əvvəlki sırasındadır.' },
        ],
      },
      {
        title: 'Nümunə 2: bir sətirdə yazılmış ədədləri split() ilə oxumaq',
        filename: 'split_join.py',
        code: code(
          'setir = "10 25 15"',
          'hisseler = setir.split()',
          'print("Mətn siyahısı:", hisseler)',
          'ededler = []',
          'for h in hisseler:',
          '    ededler.append(int(h))',
          'print("Ədəd siyahısı:", ededler, "Cəm:", sum(ededler))',
        ),
        expectedOutput: "Mətn siyahısı: ['10', '25', '15']\nƏdəd siyahısı: [10, 25, 15] Cəm: 50",
        walkthroughIntro:
          '`.split()` mətni boşluqlara görə bölür, amma elementlər hələ `str` olur; dövrlə `int()`-ə çeviririk.',
        steps: [
          { line: 2, note: '`"10 25 15".split()` → `[\'10\', \'25\', \'15\']`.' },
          { line: 5, note: 'Hər `h` mətnini `int(h)` ilə tam ədədə çevirib `ededler` siyahısına əlavə edirik.' },
          { line: 7, note: 'İndi `sum(ededler)` ilə riyazi cəmi (50) tapmaq mümkündür.' },
        ],
      },
      {
        title: 'Nümunə 3: b = a (ortaqlıq) və b = a[:] (müstəqil surət)',
        filename: 'list_aliasing.py',
        code: code(
          'a = [1, 2]',
          'b = a',
          'b.append(3)',
          'print("Ortaq:", a, b)',
          'c = a[:]',
          'c.append(99)',
          'print("Surətdən sonra a:", a, "c:", c)',
        ),
        expectedOutput: 'Ortaq: [1, 2, 3] [1, 2, 3]\nSurətdən sonra a: [1, 2, 3] c: [1, 2, 3, 99]',
        walkthroughIntro:
          'Bu nümunəni diqqətlə izlə: `b = a` və `c = a[:]` tamamilə fərqli davranır.',
        steps: [
          { line: 2, note: '`b = a` — `b` adı `a` ilə EYNİ siyahı obyektinə bağlanır.' },
          { line: 3, note: '`b.append(3)` həmin tək siyahını dəyişir, ona görə `a` da `[1, 2, 3]` görünür.' },
          { line: 5, note: '`c = a[:]` — bütün elementlərin yeni siyahıya surətini çıxarır.' },
          { line: 6, note: '`c.append(99)` yalnız `c`-ni dəyişir; `a` `[1, 2, 3]` olaraq qalır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: split() nəticəsini int()-ə çevirmədən sum() etmək',
        description: '`split()` mətn siyahısı qaytarır, `sum()` isə yalnız ədədləri toplaya bilir.',
        wrongCode: code('hisseler = "10 20 30".split()', 'print(sum(hisseler))'),
        expectedError: 'TypeError',
        whyItHappens:
          '`hisseler` içində `\'10\'`, `\'20\'`, `\'30\'` mətnləri var. `sum()` başlanğıc 0 ədədinin üzərinə mətn gələ bilmir və `TypeError` verir.',
        correctedCode: code(
          'hisseler = "10 20 30".split()',
          'ededler = []',
          'for h in hisseler:',
          '    ededler.append(int(h))',
          'print(sum(ededler))',
        ),
      },
      {
        title: 'Xəta 2: ədəd siyahısını birbaşa join() etmək',
        description: '`join()` yalnız mətn (`str`) elementlərini birləşdirə bilir.',
        wrongCode: code('a = [1, 2, 3]', 'print("-".join(a))'),
        expectedError: 'TypeError',
        whyItHappens:
          '`a` siyahısının elementləri `int` növündədir. `join` isə `str` gözləyir və `TypeError: sequence item 0: expected str instance, int found` verir.',
        correctedCode: code(
          'a = [1, 2, 3]',
          'metnler = []',
          'for x in a:',
          '    metnler.append(str(x))',
          'print("-".join(metnler))',
        ),
      },
      {
        title: 'Xəta 3: siyahı üzərində dövr gedərkən həmin siyahıdan element silmək',
        description:
          'Dövr gedən siyahıdan `.remove()` etdikdə elementlər sola sürüşür və növbəti element ötürülür!',
        wrongCode: code(
          'a = [2, 4, 5, 7]',
          'for x in a:',
          '    if x % 2 == 0:',
          '        a.remove(x)',
          'print(a)',
        ),
        whyItHappens:
          '0-cı indeksdəki `2` silinəndə `4` 0-cı indeksə sürüşür, amma dövr 1-ci indeksə (`5`-ə) keçir və `4` yoxlanmadan qalır (`[4, 5, 7]` çıxır). Düzgün yol: uyğun elementləri YENİ siyahıya yığmaqdır.',
        correctedCode: code(
          'a = [2, 4, 5, 7]',
          'tekler = []',
          'for x in a:',
          '    if x % 2 != 0:',
          '        tekler.append(x)',
          'print(tekler)',
        ),
      },
    ],
    exercises: [
      {
        title: 'Bir sətirdəki ədədlərin cəmi və ən böyüyü',
        instructions:
          'İstifadəçi tək bir sətirdə boşluqla ayrılmış tam ədədlər daxil edir (məsələn `10 4 25 8`). `.split()` ilə onları ayır, tam ədədlər siyahısına çevir və `Cəm: <cəm>, Maks: <maks>` formatında çap et.',
        starterCode: 'hisseler = input().split()\nededler = []\n# int-ə çevirib sum və max tap\n',
        solutionCode: code(
          'hisseler = input().split()',
          'ededler = []',
          'for h in hisseler:',
          '    ededler.append(int(h))',
          'print(f"Cəm: {sum(ededler)}, Maks: {max(ededler)}")',
        ),
        solutionExplanation:
          '`input().split()` mətn siyahısı verir. Dövrlə hər biri `int(h)` olaraq `ededler` siyahısına yığılır, sonra `sum(ededler)` və `max(ededler)` f-string ilə çap edilir.',
        hints: [
          '`for h in hisseler:` içində `ededler.append(int(h))` yaz.',
          'Sonda `sum(ededler)` və `max(ededler)` istifadə et.',
        ],
        testCases: [
          { label: '10 4 25 8', stdinInput: '10 4 25 8', expectedStdout: 'Cəm: 47, Maks: 25' },
          { label: 'Mənfi ədədlər: -5 -2 -10', stdinInput: '-5 -2 -10', expectedStdout: 'Cəm: -17, Maks: -2' },
          { label: 'Tək ədəd: 42', stdinInput: '42', expectedStdout: 'Cəm: 42, Maks: 42', isHidden: true },
        ],
      },
      {
        title: 'Sözlərin sırasını tərsinə çevir',
        instructions:
          'İstifadəçi bir cümlə daxil edir (məsələn `Mən Python öyrənirəm`). Sözlərin sırasını tərsinə çevirib aralarında tək boşluqla çap et (`öyrənirəm Python Mən`). Hərfləri yox, məhz sözlərin sırasını tərsinə çevir!',
        starterCode: 'cumle = input()\n# split(), [::-1] və " ".join() istifadə et\n',
        solutionCode: code(
          'sozler = input().split()',
          'ters = sozler[::-1]',
          'print(" ".join(ters))',
        ),
        solutionExplanation:
          '`split()` cümləni sözlər siyahısına bölür (`["Mən", "Python", "öyrənirəm"]`). `sozler[::-1]` siyahını tərsinə çevirir, `" ".join(ters)` isə yenidən boşluqla birləşdirir.',
        hints: [
          '`sozler = input().split()` sözlərin siyahısını verir.',
          'Siyahının tərsi `sozler[::-1]`-dir, birləşdirmək üçün `" ".join(...)` işlət.',
        ],
        testCases: [
          { label: 'Mən Python öyrənirəm', stdinInput: 'Mən Python öyrənirəm', expectedStdout: 'öyrənirəm Python Mən' },
          { label: 'Salam Kodera', stdinInput: 'Salam Kodera', expectedStdout: 'Kodera Salam' },
          { label: 'Tək söz: Salam', stdinInput: 'Salam', expectedStdout: 'Salam', isHidden: true },
        ],
      },
      {
        title: 'Ən kiçik və ən böyük olmadan ortalama (Olimpiada qaydası)',
        instructions:
          'İdman yarışında münsiflər bir sətirdə boşluqla ayrılmış ən azı 3 tam xal verirlər. Xalları kiçikdən böyüyə sırala (`sorted()`), ən kiçik (birinci) və ən böyük (sonuncu) xalı dilimləmə (`[1:-1]`) ilə kənarlaşdır və qalan xalların cəmini çap et.',
        starterCode: 'hisseler = input().split()\n# Ədəd siyahısına çevir, sorted() və [1:-1] ilə orta hissənin cəmini tap\n',
        solutionCode: code(
          'hisseler = input().split()',
          'xallar = []',
          'for h in hisseler:',
          '    xallar.append(int(h))',
          'sirali = sorted(xallar)',
          'orta_xallar = sirali[1:-1]',
          'print(sum(orta_xallar))',
        ),
        solutionExplanation:
          '`sorted(xallar)` xalları artan sıra ilə düzür: 0-cı indeks ən kiçik, sonuncu (`-1`) isə ən böyük olur. `sirali[1:-1]` dilimi 1-ci indeksdən sonuncudan əvvəlkiyə qədər götürür (yəni hər iki ucu kəsir) və `sum()` onların cəmini hesablayır.',
        hints: [
          '`sirali = sorted(xallar)` ilə sırala.',
          '`sirali[1:-1]` həm ilk (ən kiçik), həm də son (ən böyük) elementi kənarlaşdırır.',
        ],
        testCases: [
          { label: '10 2 8 5 9 → sıralı [2,5,8,9,10] → orta [5,8,9] → 22', stdinInput: '10 2 8 5 9', expectedStdout: '22' },
          { label: '3 xal: 1 5 10 → 5', stdinInput: '1 5 10', expectedStdout: '5' },
          { label: '4 xal: 7 7 7 7 → 14', stdinInput: '7 7 7 7', expectedStdout: '14', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Sıranı pozmadan təkrarlananları sil',
      problem:
        'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir (məsələn `alma nar alma armud nar`). İlk rast gəlinmə sırasını QORUYARAQ təkrarlanan sözləri sil və nəticəni boşluqla birləşdirib çap et (`alma nar armud`). İpucu: boş `unikal = []` siyahısı yarat; hər söz üçün `if soz not in unikal:` doğru olduqda əlavə et.',
      verifyStdin: 'alma nar alma armud nar',
      solutionCode: code(
        'sozler = input().split()',
        'unikal = []',
        'for s in sozler:',
        '    if s not in unikal:',
        '        unikal.append(s)',
        'print(" ".join(unikal))',
      ),
      solutionExplanation:
        '`unikal` siyahısı yalnız daha əvvəl görünməmiş sözləri qəbul edir (`if s not in unikal:`). Beləliklə həm təkrarlar atılır, həm də sözlərin ilk gəliş sırası dəqiq qorunur.',
    },
    quiz: {
      title: 'Dərs 5.2 üzrə qısa test',
      description: 'Dilimləmə, split/join və siyahı referansları üzrə biliklərini yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '[20, 30]',
          ['[10, 20, 30]', '[20, 30, 40]'],
          '`a[1:3]` 1 və 2-ci indeksləri götürür, sağ sərhəd (3) daxil deyil.',
          0,
          'a = [10, 20, 30, 40]\nprint(a[1:3])',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          '[1, 2, 9]',
          ['[1, 2]', 'Xəta verir'],
          '`b = a` yeni siyahı yaratmır; `a` və `b` eyni siyahıya baxır. `b`-yə əlavə olunan 9 `a`-da da görünür.',
          1,
          'a = [1, 2]\nb = a\nb.append(9)\nprint(a)',
        ),
        q(
          '`"a-b-c".split("-")` ifadəsinin nəticəsi nədir?',
          "['a', 'b', 'c']",
          ["'abc'", "['a-b-c']"],
          '`split("-")` mətni tire işarələrinə görə bölüb 3 elementli siyahı qaytarır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`a[start:stop:step]` yeni siyahı qaytarır; `a[::-1]` tərsini, `a[:]` isə müstəqil surətini verir.',
      '`sum()`, `min()`, `max()`, `sorted()` siyahılarla işləyən ən vacib hazır funksiyalardır.',
      '`split()` mətni siyahıya bölür, `join()` mətn siyahısını birləşdirir.',
      '`b = a` eyni siyahıya ikinci ad verir; müstəqil kopya üçün `b = a[:]` yaz. Dövr gedən siyahıdan birbaşa element silmə.',
    ],
    completionCriteria: [
      'Bir sətirdə verilmiş ədədləri `split()` ilə oxuyub ədəd siyahısına çevirə bilirəm',
      '`b = a` və `b = a[:]` arasındakı fərqi izah edə bilirəm',
      '`sorted(a)` ilə `a.sort()` fərqini bilirəm',
    ],
    nextLessonConnection:
      'Siyahılar dəyişəbiləndir. Bəs elə məlumatlar var ki, proqram boyu dəyişməsinə qəti qadağa qoymaq və ya eyni dəyərin iki dəfə təkrarlanmasına imkan verməmək istəyirik — növbəti dərsdə Kortejləri (`tuple`) və Çoxluqları (`set`) öyrənəcəyik.',
  };

  const lesson53: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'kortejler-tuple-ve-coxluqlar-set',
    title: '5.3 Kortejlər (tuple) və Çoxluqlar (set): dəyişməzlik və unikallıq',
    summary:
      'Dəyişməz ardıcıllıq olan tuple və açılış (unpacking) qaydası, təkrarsız elementlər toplusu olan set, add/remove və kəsişmə/birləşmə əməliyyatları.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Siyahı hər işə yarayır, amma iki halda daha uyğun kolleksiya var: (1) Xəritədə Bakının koordinatı `(40.4093, 49.8671)` və ya həftənin günləri kimi **heç vaxt təsadüfən dəyişdirilməməli** sabit qruplar üçün **kortej (`tuple`)**; (2) Sayta daxil olan unikal istifadəçilər kimi **təkrara icazə verilməyən** və içində ildırım sürəti ilə axtarış edilən toplular üçün **çoxluq (`set`)**.',
    learningObjectives: [
      'Dairəvi mötərizə `(...)` ilə `tuple` yaratmaq və onun dəyişməz (`immutable`) olduğunu bilmək',
      'Kortej açılışı (`x, y = koordinat` və `a, b = b, a`) yazmaq',
      '`set()` və `{...}` ilə çoxluq yaratmaq, təkrarların avtomatik silindiyini görmək',
      '`add()` və `discard()` ilə çoxluğa element əlavə/silmək',
      'İki çoxluğun ortaq elementlərini (`&`), birləşməsini (`|`) və fərqini (`-`) tapmaq',
      '`list`, `tuple` və `set` arasında nə vaxt hansını seçməli olduğunu müəyyənləşdirmək',
    ],
    prerequisites: [
      'Dərs 5.1 və 5.2: siyahılar (`list`), indeks və dəyişəbilənlik anlayışı',
    ],
    simpleExplanationHeading: 'Kortej (tuple) və Çoxluq (set) nədir?',
    simpleExplanation:
      '**Kortej (`tuple`)** — dəyişməz siyahıdır. Kvadrat mötərizə əvəzinə dairəvi mötərizə ilə yazılır: `gunler = ("B.e.", "Ç.a.", "Ç.")`. İndekslə oxumaq olur (`gunler[0]`), amma elementini dəyişmək, əlavə etmək və ya silmək **olmaz**.\n\n**Açılış (unpacking):** `koord = (40, 50)` olduqda `en, uzun = koord` yazsaq, `en = 40` və `uzun = 50` olur.\n\n**Çoxluq (`set`)** — fiqurlu mötərizə `{1, 2, 3}` ilə yazılan **təkrarsız** və **sırasız** elementlər toplusudur. `{1, 2, 2, 3}` yazsan belə, Python təkrarı atıb `{1, 2, 3}` saxlayır. Sırasız olduğu üçün çoxluqda indeks (`s[0]`) YOXDUR!',
    analogy: {
      title: 'Analogiya: pasport məlumatı (tuple) və klub üzvlük siyahısı (set)',
      scenario:
        'Pasportda doğum tarixi `(27, 11, 2005)` möhürlənib — üstündən qələmlə silib dəyişmək olmaz (`tuple`). Klubun üzvlük torbasında (`set`) isə hər adamın adı yalnız BİR dəfə ola bilər (eyni adam iki dəfə üzv yazılıb iki səs verə bilməz) və torbada "0-cı üzv, 1-ci üzv" sırası yoxdur — yalnız "bu adam üzvdürmü?" (`in`) sualı var.',
      technicalNote:
        'Texniki detal: boş fiqurlu mötərizə `{}` çoxluq DEYİL, növbəti dərsdə öyrənəcəyimiz lüğətdir (`dict`). Ona görə **boş çoxluq yalnız `set()`** ilə yaradılır. Tək elementli kortejdə isə vergül məcburidir: `(5,)` kortejdir, `(5)` isə sadəcə mötərizədə ədəd `5`-dir.',
    },
    technicalHeading: 'Texniki izah: tuple açılışı və set əməliyyatları',
    technicalExplanation:
      '1) **Tuple:** `t = (10, 20)`. `t[0]` oxunur, `t[0] = 99` isə `TypeError` verir. Açılış (`a, b = t`) sağdakı elementlərin sayı soldakı dəyişənlərin sayına bərabər olduqda işləyir. Bunun sayəsində Python-da iki dəyişənin yerini əlavə dəyişənsiz `a, b = b, a` ilə bir sətirdə dəyişmək olur.\n2) **Set:** `s = {10, 20}` və ya `s = set([1, 2, 2])`. Element əlavə etmək: `s.add(30)`. Element silmək: `s.discard(20)` (element yoxdursa xəta vermir; `s.remove(20)` isə yoxdursa `KeyError` verir).\n3) **Çoxluq cəbri:** `a & b` — kəsişmə (hər ikisində olanlar); `a | b` — birləşmə (ən azı birində olanlar); `a - b` — fərq (`a`-da olub `b`-də olmayanlar). Çoxluğu çap etməzdən əvvəl sabit sıra üçün `sorted(s)` istifadə etmək tövsiyə olunur (çünki `set`-in öz çap sırası sabit deyil).',
    syntaxExample: {
      title: 'Tuple və Set sintaksisi',
      filename: 'tuple_set_sintaksis.py',
      code: code(
        'noqte = (3, 7)',
        'x, y = noqte',
        'print(f"x={x}, y={y}")',
        'a = {1, 2, 2, 3}',
        'b = {2, 3, 4}',
        'print("Unikal a:", sorted(a))',
        'print("Ortaq:", sorted(a & b))',
        'print("Fərq a-b:", sorted(a - b))',
      ),
      expectedOutput: 'x=3, y=7\nUnikal a: [1, 2, 3]\nOrtaq: [2, 3]\nFərq a-b: [1]',
    },
    examples: [
      {
        title: 'Nümunə 1: kortej (tuple), açılış və bir sətirdə yer dəyişmə',
        filename: 'tuple_numune.py',
        code: code(
          'telebe = ("Aysel", 19, "Bakı")',
          'print("Ad:", telebe[0], "Uzunluq:", len(telebe))',
          'ad, yas, seher = telebe',
          'print(f"{ad} ({yas}) - {seher}")',
          'a = 5',
          'b = 9',
          'a, b = b, a',
          'print("Yer dəyişdi:", a, b)',
        ),
        expectedOutput: 'Ad: Aysel Uzunluq: 3\nAysel (19) - Bakı\nYer dəyişdi: 9 5',
        walkthroughIntro:
          'Kortejdən həm indekslə, həm də birbaşa dəyişənlərə açılışla (`ad, yas, seher = telebe`) istifadə edirik.',
        steps: [
          { line: 1, note: '3 elementli dəyişməz kortej yaradılır.' },
          { line: 3, note: 'Açılış: 0-cı element `ad`-a, 1-ci `yas`-a, 2-ci `seher`-ə düşür.' },
          { line: 7, note: '`a, b = b, a` sağda `(9, 5)` korteji qurub soldakı `a` və `b`-yə açır.' },
        ],
      },
      {
        title: 'Nümunə 2: tək elementli kortej tələsi: (5) vs (5,)',
        filename: 'tek_tuple.py',
        code: code(
          'adi_eded = (5)',
          'kortej = (5,)',
          'print(type(adi_eded), adi_eded)',
          'print(type(kortej), kortej, len(kortej))',
        ),
        expectedOutput: "<class 'int'> 5\n<class 'tuple'> (5,) 1",
        walkthroughIntro:
          'Korteji yaradan əslində mötərizə yox, içindəki vergüldür.',
        steps: [
          { line: 1, note: '`(5)` riyazi mötərizə kimi oxunur, nəticə adi `int` `5`-dir.' },
          { line: 2, note: '`(5,)` sonunda vergül olduğu üçün 1 elementli `tuple` yaradır.' },
        ],
      },
      {
        title: 'Nümunə 3: set ilə təkrarları silmək və iki qrupu müqayisə etmək',
        filename: 'set_numune.py',
        code: code(
          'python_kurs = {"Aysel", "Murad", "Aysel", "Ləman"}',
          'sql_kurs = {"Murad", "Orxan"}',
          'python_kurs.add("Nigar")',
          'print("Python say:", len(python_kurs))',
          'print("Hər ikisində:", sorted(python_kurs & sql_kurs))',
          'print("Yalnız Python:", sorted(python_kurs - sql_kurs))',
        ),
        expectedOutput: "Python say: 4\nHər ikisində: ['Murad']\nYalnız Python: ['Aysel', 'Ləman', 'Nigar']",
        walkthroughIntro:
          '`"Aysel"` iki dəfə yazılsa da çoxluqda bir dəfə saxlanılır. `&` ortaq tələbələri, `-` isə fərqi tapır.',
        steps: [
          { line: 1, note: 'Təkrar `"Aysel"` avtomatik silinir, çoxluqda 3 nəfər qalır.' },
          { line: 3, note: '`add("Nigar")` 4-cü unikal üzvü əlavə edir.' },
          { line: 5, note: '`python_kurs & sql_kurs` hər iki kursda olanları (`Murad`) verir.' },
          { line: 6, note: '`python_kurs - sql_kurs` Python-da olub SQL-də olmayanları verir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: kortejin elementini dəyişməyə çalışmaq (TypeError)',
        description: '`tuple` dəyişməzdir — indeksə yeni dəyər yazmaq olmaz.',
        wrongCode: code('koord = (40, 50)', 'koord[0] = 41'),
        expectedError: 'TypeError',
        whyItHappens:
          '`tuple` dəyişməz obyektdir (`\'tuple\' object does not support item assignment`). Dəyişməli məlumatdırsa `list` istifadə et və ya yeni `tuple` yarat.',
        correctedCode: code('koord = (40, 50)', 'koord = (41, koord[1])', 'print(koord)'),
      },
      {
        title: 'Xəta 2: çoxluğa indekslə müraciət etmək (TypeError)',
        description: '`set` sırasızdır — onun 0-cı və ya 1-ci elementi yoxdur.',
        wrongCode: code('s = {10, 20, 30}', 'print(s[0])'),
        expectedError: 'TypeError',
        whyItHappens:
          'Çoxluqda elementlərin sıra nömrəsi olmur (`\'set\' object is not subscriptable`). İndeks lazımdırsa `sorted(s)` və ya `list(s)` ilə siyahıya çevir.',
        correctedCode: code('s = {10, 20, 30}', 'sirali = sorted(s)', 'print(sirali[0])'),
      },
      {
        title: 'Xəta 3: boş çoxluq üçün {} yazmaq',
        description: '`{}` boş lüğət (`dict`) yaradır, onun `.add()` metodu yoxdur.',
        wrongCode: code('s = {}', 's.add(5)'),
        expectedError: 'AttributeError',
        whyItHappens:
          'Python-da `{}` tarixən lüğət (`dict`) üçün ayrılıb və `dict`-də `.add()` metodu yoxdur (`AttributeError`). Boş çoxluq həmişə `set()` ilə yaradılır.',
        correctedCode: code('s = set()', 's.add(5)', 'print(len(s))'),
      },
    ],
    exercises: [
      {
        title: 'Fərqli (unikal) sözlərin sayı',
        instructions:
          'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Bütün sözləri kiçik hərfə çevir (`.lower()`), `.split()` ilə ayır və neçə FƏRQLİ (unikal) söz olduğunu `set` vasitəsilə tapıb çap et.',
        starterCode: 'sozler = input().lower().split()\n# set() və len() ilə unikal söz sayını çap et\n',
        solutionCode: code(
          'sozler = input().lower().split()',
          'unikal = set(sozler)',
          'print(len(unikal))',
        ),
        solutionExplanation:
          '`set(sozler)` siyahıdakı bütün təkrarları avtomatik silir. `len(unikal)` isə qalan fərqli sözlərin sayını verir.',
        hints: [
          'Siyahını çoxluğa çevirmək üçün `unikal = set(sozler)` yaz.',
          'Elementlərin sayını `len(unikal)` verir.',
        ],
        testCases: [
          { label: 'Alma alma nar ALMA → 2', stdinInput: 'Alma alma nar ALMA', expectedStdout: '2' },
          { label: 'bir iki uc → 3', stdinInput: 'bir iki uc', expectedStdout: '3' },
          { label: 'eyni söz 4 dəfə → 1', stdinInput: 'kod kod KOD Kod', expectedStdout: '1', isHidden: true },
        ],
      },
      {
        title: 'İki siyahının ortaq elementləri',
        instructions:
          '1-ci sətirdə birinci qrupun adları, 2-ci sətirdə ikinci qrupun adları boşluqla ayrılaraq verilir. Hər iki qrupda olan ortaq adları əlifba sırası ilə (`sorted()`) tək sətirdə boşluqla ayrılmış şəkildə çap et. Ortaq ad yoxdursa `Yoxdur` çap et.',
        starterCode: 'qrup1 = set(input().split())\nqrup2 = set(input().split())\n# Kəsişməni (&) tap və çap et\n',
        solutionCode: code(
          'qrup1 = set(input().split())',
          'qrup2 = set(input().split())',
          'ortaq = sorted(qrup1 & qrup2)',
          'if len(ortaq) == 0:',
          '    print("Yoxdur")',
          'else:',
          '    print(" ".join(ortaq))',
        ),
        solutionExplanation:
          '`qrup1 & qrup2` hər iki çoxluqda olan adları tapır. `sorted(...)` onları əlifba sırası ilə siyahıya çevirir. Siyahı boşdursa `Yoxdur`, deyilsə `" ".join(ortaq)` çap edilir.',
        hints: [
          'Kəsişmə operatoru `&`-dir: `ortaq = sorted(qrup1 & qrup2)`.',
          '`if len(ortaq) == 0:` olduqda `"Yoxdur"`, əks halda `" ".join(ortaq)` çap et.',
        ],
        testCases: [
          { label: 'Aysel Murad Orxan / Orxan Ləman Aysel → Aysel Orxan', stdinInput: 'Aysel Murad Orxan\nOrxan Ləman Aysel', expectedStdout: 'Aysel Orxan' },
          { label: 'Ortaq yoxdur', stdinInput: 'Aysel Murad\nOrxan Ləman', expectedStdout: 'Yoxdur' },
          { label: 'Tək ortaq: Eli', stdinInput: 'Eli Veli\nEli', expectedStdout: 'Eli', isHidden: true },
        ],
      },
      {
        title: 'Kortej açılışı ilə ən uzaq nöqtə',
        instructions:
          'Əvvəl N (N ≥ 1), sonra N sətirdə `x y` koordinatları (boşluqla ayrılmış iki tam ədəd) verilir. Hər nöqtəni `(x, y)` korteji kimi siyahıya yığ. Sonra kortej açılışı (`for x, y in noqteler:`) ilə koordinat başlanğıcından kvadrat məsafəsi (`x*x + y*y`) ən böyük olan nöqtəni `(x, y)` kimi çap et.',
        starterCode: 'n = int(input())\nnoqteler = []\n# (x, y) kortejlərini yığ və x*x + y*y ən böyük olanı tap\n',
        solutionCode: code(
          'n = int(input())',
          'noqteler = []',
          'for i in range(n):',
          '    h = input().split()',
          '    noqteler.append((int(h[0]), int(h[1])))',
          'en_uzaq = noqteler[0]',
          'for x, y in noqteler:',
          '    ex, ey = en_uzaq',
          '    if x * x + y * y > ex * ex + ey * ey:',
          '        en_uzaq = (x, y)',
          'print(en_uzaq)',
        ),
        solutionExplanation:
          'Hər sətir `(int(h[0]), int(h[1]))` korteji kimi siyahıya əlavə olunur. Dövr `for x, y in noqteler:` ilə hər korteji birbaşa `x` və `y`-ə açır və `x*x + y*y` məsafəsini müqayisə edir.',
        hints: [
          'Korteji əlavə edərkən ikiqat mötərizəyə diqqət et: `noqteler.append((x, y))`.',
          '`for x, y in noqteler:` hər korteji avtomatik `x` və `y` dəyişənlərinə açır.',
        ],
        testCases: [
          { label: '(1,2), (3,4), (2,2) → (3, 4)', stdinInput: '3\n1 2\n3 4\n2 2', expectedStdout: '(3, 4)' },
          { label: 'Mənfi koordinat: (-5, 0) və (3, 3) → (-5, 0)', stdinInput: '2\n-5 0\n3 3', expectedStdout: '(-5, 0)' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Pangram yoxlayıcısı (bütün saitlər varmı?)',
      problem:
        'İstifadəçi bir cümlə daxil edir. Cümlədə Azərbaycan əlifbasının bütün 9 saitinin (`"aeəıioöuü"`) hamısının iştirak edib-etmədiyini çoxluqlar (`set`) ilə yoxla. Hamısı varsa `Hamısı var`, əks halda neçə saitin çatışmadığını `Çatışmır: <say>` formatında çap et. İpucu: `saitler = set("aeəıioöuü")` və `cumle_herfleri = set(input().lower())` qurub `saitler - cumle_herfleri` fərqinə bax!',
      verifyStdin: 'Azərbaycan dili gözəl və ümumi öyrənmə üçündür',
      solutionCode: code(
        'saitler = set("aeəıioöuü")',
        'herfler = set(input().lower())',
        'catismayan = saitler - herfler',
        'if len(catismayan) == 0:',
        '    print("Hamısı var")',
        'else:',
        '    print(f"Çatışmır: {len(catismayan)}")',
      ),
      solutionExplanation:
        '`set("aeəıioöuü")` 9 saitdən ibarət çoxluq yaradır. `saitler - herfler` fərqi saitlərdə olub cümlədə olmayan hərfləri verir. Fərqin uzunluğu 0-dırsa bütün saitlər işlənib.',
    },
    quiz: {
      title: 'Dərs 5.3 üzrə qısa test',
      description: 'Tuple və Set xüsusiyyətlərini yoxla.',
      questions: [
        q(
          '`list` və `tuple` arasındakı əsas fərq nədir?',
          '`list` dəyişəbiləndir (mutable), `tuple` isə dəyişməzdir (immutable)',
          ['`tuple` içində yalnız rəqəm saxlamaq olur', '`tuple`-da indeks 1-dən başlayır'],
          'Hər ikisi sıralı və indekslidir (0-dan başlayır), amma `tuple` yaradıldıqdan sonra dəyişdirilə bilmir.',
          0,
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          '3',
          ['5', 'Xəta verir'],
          'Çoxluq (`set`) təkrarlanan `2` və `3` elementlərini avtomatik silir, yalnız `{1, 2, 3}` qalır (`len` = 3).',
          1,
          's = {1, 2, 2, 3, 3}\nprint(len(s))',
        ),
        q(
          'Boş çoxluq (`set`) necə yaradılır?',
          '`s = set()`',
          ['`s = {}`', '`s = ()`'],
          '`{}` boş lüğət (`dict`), `()` isə boş kortej (`tuple`) yaradır. Boş çoxluq yalnız `set()` ilə yaradılır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`tuple` (`(a, b)`) dəyişməz ardıcıllıqdır; açılış (`x, y = t` və `a, b = b, a`) üçün çox rahatdır.',
      '`set` (`{a, b}` və ya `set()`) təkrarsız və sırasız elementlər toplusudur (`in` yoxlaması çox sürətlidir).',
      'İki çoxluq üçün `&` kəsişməni, `|` birləşməni, `-` isə fərqi verir.',
    ],
    completionCriteria: [
      'Nə vaxt `list`, nə vaxt `tuple`, nə vaxt `set` seçməli olduğumu bilirəm',
      'Kortej açılışı ilə dəyişənləri ayırır və yerini dəyişirəm',
      'Çoxluq əməliyyatları (`&`, `|`, `-`) ilə iki siyahını müqayisə edə bilirəm',
    ],
    nextLessonConnection:
      'Siyahı və kortejdə məlumata nömrə (indeks 0, 1, 2) ilə çatırıq. Bəs məlumata nömrə ilə yox, AD (açar) ilə çatmaq istəsək — məsələn `"Aysel"` yazanda onun telefon nömrəsini və ya balını tapmaq? Növbəti dərsdə Lüğətləri (`dict`) öyrənəcəyik.',
  };

  return [lesson51, lesson52, lesson53];
}
