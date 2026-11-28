import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module3LessonsPartA(moduleId: string): PedagogicalLessonSpec[] {
  const lesson31: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'metnlerle-isleyirik-indeks-dilim-metodlar',
    title: '3.1 Mətnlərlə işləmək: uzunluq, indeks, dilimləmə və metodlar',
    summary:
      'Mətn (str) simvolların sırasıdır. Uzunluğu tapmaq, hərfə nömrə ilə çatmaq, mətnin hissəsini kəsmək, böyük/kiçik hərfə çevirmək və f-string ilə mətn qurmaq.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Ad, e-poçt, parol, mesaj, ünvan — real proqramların böyük hissəsi mətnlə işləyir. İstifadəçinin yazdığı adı səliqəyə salmaq, parolun uzunluğunu yoxlamaq, e-poçtda @ işarəsi olub-olmadığına baxmaq üçün mətnin içinə baxa bilməliyik.',
    learningObjectives: [
      '`len()` ilə mətnin uzunluğunu tapmaq',
      'İndeks ilə (`soz[0]`, `soz[-1]`) mətndəki konkret simvola çatmaq',
      'Dilimləmə ilə (`soz[1:4]`) mətnin hissəsini götürmək',
      '`upper()`, `lower()`, `strip()`, `replace()` metodlarını işlətmək',
      '`in` ilə mətnin içində axtarış aparmaq',
      'f-string ilə dəyişənləri mətnin içinə yerləşdirmək',
      'Mətnin dəyişməz olduğunu və bunun nəticələrini anlamaq',
    ],
    prerequisites: [
      'Dərs 1.4: `str` növü və `+` ilə birləşdirmə',
      'Dərs 2.1: `input()` və dəyişənlər',
      'Dərs 2.3: `if` ilə şərt',
    ],
    simpleExplanationHeading: 'Mətn simvollar sırasıdır',
    simpleExplanation:
      'Mətn (`str`) bir-birinin ardınca düzülmüş simvollardır: hərflər, rəqəmlər, boşluq, durğu işarələri. `"Kodera"` mətnində 6 simvol var: K-o-d-e-r-a. Python hər simvola bir **indeks** (yer nömrəsi) verir. Diqqət: saymağa 1-dən yox, 0-dan başlayırıq! Yəni birinci simvolun indeksi 0, ikincinin 1-dir. **Metod** isə mətnin özünə bağlı hazır əməliyyatdır; nöqtə ilə çağırılır: `mətn.upper()`.',
    analogy: {
      title: 'Analogiya: qatar vaqonları',
      scenario:
        'Mətni vaqonlardan ibarət qatar kimi təsəvvür edin. Hər vaqonda bir simvol oturub. Vaqonlar 0-dan nömrələnir: 0-cı vaqon, 1-ci vaqon... `"Kodera"` qatarında 0-cı vaqonda `K`, 5-ci vaqonda `a` var. Sondan saymaq da olar: -1 sonuncu vaqondur.',
      technicalNote:
        'Analogiyanın məhdudiyyəti: qatarda vaqonu dəyişdirmək olar, Python mətnində isə olmaz. Mətn dəyişməzdir (immutable): hazır mətnin içindəki simvolu yerində dəyişmək mümkün deyil, yalnız dəyişdirilmiş YENİ mətn yaratmaq olar.',
    },
    technicalHeading: 'Mətnlər Python-da necə işləyir?',
    technicalExplanation:
      '1) `len(mətn)` simvolların sayını verir; boşluqlar da simvoldur. 2) `mətn[i]` — i indeksli simvolu verir. İndeks `0`-dan `len(mətn) - 1`-ə qədərdir; mənfi indeks sondan sayır (`-1` sonuncu). Mövcud olmayan indeks `IndexError` verir. 3) Dilimləmə `mətn[a:b]` a-dan başlayıb b-dən ƏVVƏLƏ qədər (b daxil deyil) olan hissəni verir; `a` buraxılsa başlanğıcdan, `b` buraxılsa sona qədər götürür. 4) Metodlar mətni dəyişmir, yeni mətn qaytarır: `s.upper()`, `s.lower()`, `s.strip()` (baş və sondakı boşluqları silir), `s.replace(köhnə, yeni)`. Qaytarılan nəticəni dəyişənə yazmasanız itir. 5) `"@" in email` — `True` və ya `False` verir (mətnin içində həmin hissə varmı). 6) f-string (Python 3.6+): mətnin qarşısına `f` qoyub dəyişənləri `{}` içində yazırıq: `f"Salam, {ad}!"`.',
    syntaxExample: {
      title: 'Əsas sintaksis',
      filename: 'sintaksis_metn.py',
      code: code(
        'metn = "Python"',
        'print(len(metn))',
        'print(metn[0])',
        'print(metn[-1])',
        'print(metn[1:4])',
        'print(metn.upper())',
      ),
      expectedOutput: '6\nP\nn\nyth\nPYTHON',
    },
    examples: [
      {
        title: 'Nümunə 1: uzunluq və indeks',
        filename: 'indeks.py',
        code: code(
          'soz = "Python"',
          'print(len(soz))',
          'print(soz[0])',
          'print(soz[5])',
          'print(soz[-1])',
        ),
        expectedOutput: '6\nP\nn\nn',
        walkthroughIntro:
          '`"Python"` mətninin simvolları və indeksləri: P(0) y(1) t(2) h(3) o(4) n(5).',
        steps: [
          { line: 1, note: '`soz` dəyişəninə `"Python"` yazılır.' },
          { line: 2, note: '`len(soz)` simvolları sayır: 6. Ekrana `6` çıxır.' },
          { line: 3, note: '`soz[0]` — 0-cı indeks, yəni birinci simvol: `P`.' },
          { line: 4, note: '`soz[5]` — son simvol (6 simvol var, ona görə son indeks 5-dir): `n`.' },
          { line: 5, note: '`soz[-1]` — sondan birinci simvol: yenə `n`. Sonuncunu tapmaq üçün uzunluğu bilmək lazım deyil.' },
        ],
      },
      {
        title: 'Nümunə 2: dilimləmə',
        filename: 'dilim.py',
        code: code(
          'soz = "Kodera"',
          'print(soz[0:3])',
          'print(soz[3:])',
          'print(soz[:2])',
          'print(soz[1:4])',
        ),
        expectedOutput: 'Kod\nera\nKo\node',
        walkthroughIntro: '`K(0) o(1) d(2) e(3) r(4) a(5)`. Dilimdə sağ sərhəd daxil olmur.',
        steps: [
          { line: 2, note: '`soz[0:3]` — 0, 1, 2 indeksli simvollar (3 daxil deyil): `Kod`.' },
          { line: 3, note: '`soz[3:]` — 3-cü indeksdən sona qədər: `era`.' },
          { line: 4, note: '`soz[:2]` — başlanğıcdan 2-yə qədər (2 daxil deyil): `Ko`.' },
          { line: 5, note: '`soz[1:4]` — 1, 2, 3 indeksli simvollar: `ode`.' },
        ],
      },
      {
        title: 'Nümunə 3: metodlar və nəticənin saxlanması',
        filename: 'metodlar.py',
        code: code(
          'ad = "  aYsEl  "',
          'print(len(ad))',
          'temiz = ad.strip()',
          'print(temiz)',
          'print(temiz.lower())',
          'print(temiz.upper())',
          'print("salam dünya".replace("dünya", "Kodera"))',
          'print(ad)',
        ),
        expectedOutput: '9\naYsEl\naysel\nAYSEL\nsalam Kodera\n  aYsEl  ',
        walkthroughIntro:
          'Metodlar mətni dəyişmir, yeni mətn qaytarır. Sonuncu sətir bunu sübut edir.',
        steps: [
          { line: 2, note: 'Başda 2, sonda 2 boşluq və 5 hərf var: `2 + 5 + 2 = 9`.' },
          { line: 3, note: '`strip()` baş və sondakı boşluqları silir və YENİ mətn qaytarır. Biz onu `temiz`-ə yazırıq.' },
          { line: 5, note: '`lower()` bütün hərfləri kiçik edir: `aysel`.' },
          { line: 6, note: '`upper()` bütün hərfləri böyük edir: `AYSEL`.' },
          { line: 7, note: '`replace` mətnin içində `dünya` sözünü `Kodera` ilə əvəz edir.' },
          { line: 8, note: '`ad` dəyişməyib: hələ də boşluqlu və qarışıq hərflidir. Metodlar köhnə mətni dəyişmir.' },
        ],
      },
      {
        title: 'Nümunə 4: in və f-string',
        filename: 'in_fstring.py',
        code: code(
          'email = "aysel@mail.az"',
          'print("@" in email)',
          'print("#" in email)',
          'ad = "Aysel"',
          'yas = 19',
          'print(f"{ad} {yas} yaşındadır.")',
          'print(f"{ad.upper()} gələn il {yas + 1} yaşında olacaq.")',
        ),
        expectedOutput: 'True\nFalse\nAysel 19 yaşındadır.\nAYSEL gələn il 20 yaşında olacaq.',
        walkthroughIntro:
          'f-string mətni `+` ilə birləşdirməkdən daha rahatdır: ədədi `str()` ilə çevirmək lazım olmur.',
        steps: [
          { line: 2, note: '`"@" in email` — email mətnində `@` var, nəticə `True`.' },
          { line: 3, note: '`#` yoxdur, nəticə `False`.' },
          { line: 6, note: '`f"..."` içində `{ad}` və `{yas}` yerinə dəyişənlərin dəyərləri yazılır. `yas` ədəd olsa da çevirməyə ehtiyac yoxdur.' },
          { line: 7, note: 'Fiqurlu mötərizənin içində ifadə də yaza bilərik: `ad.upper()` və `yas + 1` əvvəl hesablanır, sonra mətnə yazılır.' },
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Python versiyası haqqında',
        text: 'f-string Python 3.6-dan işləyir. Bu kursda Python 3.12 istifadə olunur. Köhnə kodlarda `"%s" % ad` və `.format()` kimi üsullara rast gələ bilərsiniz — onlar da işləyir, amma yeni kodda f-string üstün tutulur.',
      },
      {
        title: 'Mətnin içində boşluq da simvoldur',
        text: '`len("a b")` nəticəsi `3`-dür: `a`, boşluq və `b`. Parol uzunluğunu yoxlayanda bunu nəzərə alın.',
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: mövcud olmayan indeks (IndexError)',
        description: '6 simvollu mətndə `soz[6]` yazmaq.',
        wrongCode: code('soz = "Python"', 'print(soz[6])'),
        expectedError: 'IndexError',
        whyItHappens:
          'Saymağa 0-dan başladığımız üçün 6 simvollu mətnin indekslər 0-dan 5-ə qədərdir. 6-cı indeks mövcud deyil. Sonuncu simvol üçün `soz[-1]` və ya `soz[len(soz) - 1]` yazın.',
        correctedCode: code('soz = "Python"', 'print(soz[5])', 'print(soz[-1])'),
      },
      {
        title: 'Xəta 2: mətnin içindəki hərfi dəyişmək (TypeError)',
        description: 'Mətnin birinci hərfini yerində dəyişməyə çalışmaq.',
        wrongCode: code('soz = "salam"', 'soz[0] = "S"'),
        expectedError: 'TypeError',
        whyItHappens:
          'Mətn dəyişməzdir. Python mətnin içindəki simvolu yerində dəyişməyə icazə vermir. Əvəzinə dəyişdirilmiş yeni mətn yaradıb dəyişənə yazırıq.',
        correctedCode: code('soz = "salam"', 'soz = "S" + soz[1:]', 'print(soz)'),
      },
      {
        title: 'Xəta 3: metodun nəticəsini saxlamamaq',
        description:
          'Xəta mesajı çıxmır, amma nəticə düzgün deyil: `strip()` çağırıldı, amma istifadə edilmədi.',
        wrongCode: code('ad = "  Aysel  "', 'ad.strip()', 'print(len(ad))'),
        whyItHappens:
          '`strip()` yeni mətn qaytarır, `ad`-ı dəyişmir. Qaytarılan mətn heç yerə yazılmadığı üçün itir. `ad` hələ də boşluqludur və `len(ad)` 9 çıxır (5 yox).',
        correctedCode: code('ad = "  Aysel  "', 'ad = ad.strip()', 'print(len(ad))'),
      },
      {
        title: 'Xəta 4: f hərfini unutmaq',
        description: '`f` olmadan fiqurlu mötərizə sadəcə mətn kimi çap olunur.',
        wrongCode: code('ad = "Aysel"', 'print("Salam, {ad}!")'),
        whyItHappens:
          'Python yalnız `f` ilə başlayan mətndə `{...}` içini dəyişənin dəyəri ilə əvəz edir. Adi mətndə `{ad}` olduğu kimi qalır.',
        correctedCode: code('ad = "Aysel"', 'print(f"Salam, {ad}!")'),
      },
    ],
    exercises: [
      {
        title: 'Birinci hərf, sonuncu hərf, uzunluq',
        instructions:
          'İstifadəçidən bir söz oxuyun (`input()`, sual mətni yazmayın). Üç sətirdə çap edin: sözün birinci hərfi, sonuncu hərfi və uzunluğu.',
        starterCode: 'soz = input()\n\n# 1-ci hərf, sonuncu hərf, uzunluq (3 ayrı print)\n',
        solutionCode: code('soz = input()', 'print(soz[0])', 'print(soz[-1])', 'print(len(soz))'),
        solutionExplanation:
          'Birinci hərf üçün indeks `0`, sonuncu hərf üçün `-1` istifadə olunur ki, uzunluğu əvvəlcədən bilmək lazım olmasın. `len(soz)` simvol sayını verir. `Kodera` üçün: `K`, `a`, `6`.',
        hints: [
          'Birinci simvolun indeksi 0-dır.',
          'Sonuncu simvol üçün `soz[-1]` yazın, `len()` isə uzunluğu verir.',
        ],
        testCases: [
          { label: 'Kodera → K, a, 6', stdinInput: 'Kodera', expectedStdout: 'K\na\n6' },
          { label: 'Salam → S, m, 5', stdinInput: 'Salam', expectedStdout: 'S\nm\n5' },
          { label: 'tək hərf: x → x, x, 1', stdinInput: 'x', expectedStdout: 'x\nx\n1', isHidden: true },
        ],
      },
      {
        title: 'Adı səliqəyə sal',
        instructions:
          'İstifadəçi adı qarışıq hərflərlə və başda/sonda boşluqlarla yaza bilər, məsələn `  eLNUR  `. Adı oxuyun, boşluqları silin və yalnız birinci hərfi böyük, qalanını kiçik edib çap edin (`Elnur`).',
        starterCode: 'ad = input()\n\n# Boşluqları silin, birinci hərfi böyük, qalanı kiçik\n',
        solutionCode: code(
          'ad = input()',
          'ad = ad.strip()',
          'duzgun_ad = ad[0].upper() + ad[1:].lower()',
          'print(duzgun_ad)',
        ),
        solutionExplanation:
          'Əvvəl `strip()` ilə boşluqlar silinir və nəticə yenə `ad`-a yazılır (metod nəticəsini saxlamaq lazımdır). Sonra `ad[0].upper()` birinci hərfi böyüdür, `ad[1:].lower()` qalan hissəni (1-ci indeksdən sona) kiçildir. İki hissə `+` ilə birləşdirilir. Dərsdə öyrəndiyiniz üç vasitə birləşir: `strip`, indeks və dilimləmə.',
        hints: [
          'Əvvəl `ad = ad.strip()`. Metodun nəticəsini dəyişənə yazmağı unutmayın.',
          'Birinci hərf: `ad[0].upper()`, qalanı: `ad[1:].lower()`. İkisini `+` ilə birləşdirin.',
        ],
        testCases: [
          { label: '  eLNUR  → Elnur', stdinInput: '  eLNUR  ', expectedStdout: 'Elnur' },
          { label: 'aysel → Aysel', stdinInput: 'aysel', expectedStdout: 'Aysel' },
          { label: 'ORXAN → Orxan', stdinInput: 'ORXAN', expectedStdout: 'Orxan', isHidden: true },
        ],
      },
      {
        title: 'Tarixi hissələrə ayır',
        instructions:
          'İstifadəçi tarixi `GG.AA.İİİİ` formatında yazır, məsələn `27.11.2026`. Dilimləmə ilə gün, ay və ili ayırın və `Gün: 27, Ay: 11, İl: 2026` formatında çap edin. Tarix həmişə bu formatdadır (gün və ay 2 rəqəmlidir).',
        starterCode: 'tarix = input()\n\n# gun, ay, il dəyişənlərini dilimləmə ilə tapın və çap edin\n',
        solutionCode: code(
          'tarix = input()',
          'gun = tarix[0:2]',
          'ay = tarix[3:5]',
          'il = tarix[6:]',
          'print(f"Gün: {gun}, Ay: {ay}, İl: {il}")',
        ),
        solutionExplanation:
          '`27.11.2026` simvolları: indeks 0-1 gün (`27`), 2 nöqtə, 3-4 ay (`11`), 5 nöqtə, 6-9 il. Buna görə `tarix[0:2]`, `tarix[3:5]`, `tarix[6:]`. Sağ sərhəd daxil olmadığı üçün `[0:2]` 0 və 1 indekslərini götürür. Nəticə f-string ilə düzülür. Burada indekslərin kağız üzərində yazılması məsələni asanlaşdırır.',
        hints: [
          'Simvolları indekslərlə yazın: 2-ci və 5-ci indekslər nöqtədir.',
          'Gün `tarix[0:2]`-dir. Ay və ili özünüz tapın; ilin sonuna qədər getmək üçün `[6:]` kifayətdir.',
        ],
        testCases: [
          { label: '27.11.2026', stdinInput: '27.11.2026', expectedStdout: 'Gün: 27, Ay: 11, İl: 2026' },
          { label: '01.05.1999', stdinInput: '01.05.1999', expectedStdout: 'Gün: 01, Ay: 05, İl: 1999' },
          { label: '31.12.2000', stdinInput: '31.12.2000', expectedStdout: 'Gün: 31, Ay: 12, İl: 2000', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Baş hərflər (inisiallar)',
      problem:
        'İstifadəçidən əvvəl adını, sonra soyadını oxuyun (hərflər kiçik də ola bilər). Ekrana baş hərfləri böyük və nöqtə ilə çap edin: `aysel` və `məmmədova` üçün `A.M.`. Düşünün: birinci hərfi necə götürürsünüz? Böyük hərfə necə çevirirsiniz? Nöqtələri hara qoyursunuz? Müxtəlif ad və soyadlarla yoxlayın.',
      verifyStdin: 'aysel\nməmmədova',
      solutionCode: code(
        'ad = input()',
        'soyad = input()',
        'print(ad[0].upper() + "." + soyad[0].upper() + ".")',
      ),
      solutionExplanation:
        '`ad[0]` adın birinci hərfidir, `.upper()` onu böyüdür. Soyad üçün də eyni. Sonra dörd hissə `+` ilə birləşdirilir: böyük hərf, nöqtə, böyük hərf, nöqtə. Alternativ olaraq f-string yaza bilərsiniz: `print(f"{ad[0].upper()}.{soyad[0].upper()}.")`. Test: `orxan` və `əliyev` üçün `O.Ə.` çıxır — Python azərbaycan hərflərini də düzgün böyüdür.',
    },
    quiz: {
      title: '3.1 Bilik yoxlaması: mətnlər',
      description: 'İndeks, dilimləmə və metodların nəticəsini proqnozlaşdırın.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          'y',
          ['P', 'h'],
          '`"Python"[0]` `P`-dir, `[1]` isə ikinci simvoldur: `y`. Saymaq 0-dan başlayır.',
          1,
          'print("Python"[1])',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'ode',
          ['Kod', 'oder'],
          '`[1:4]` 1, 2 və 3 indeksli simvolları götürür (4 daxil deyil): `o`, `d`, `e`.',
          0,
          'print("Kodera"[1:4])',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          '9',
          ['5', 'Aysel'],
          '`strip()` nəticəsi `ad` dəyişəninə yazılmayıb, ona görə `ad` dəyişməyib. `"  Aysel  "` mətnində 5 hərf + 4 boşluq = 9 simvol var.',
          2,
          'ad = "  Aysel  "\nad.strip()\nprint(len(ad))',
        ),
      ],
    },
    keyTakeaways: [
      'İndeks 0-dan başlayır; `-1` sonuncu simvoldur.',
      '`soz[a:b]` a-dan b-yə qədər götürür, b daxil deyil.',
      'Metodlar mətni dəyişmir, yeni mətn qaytarır: nəticəni dəyişənə yazın.',
      'Mətn dəyişməzdir: `soz[0] = "S"` xəta verir.',
      'f-string: `f"Salam, {ad}!"` — dəyişənləri mətnə rahat yerləşdirir.',
    ],
    completionCriteria: [
      'Bir sözün istənilən simvoluna indekslə çata bilirəm',
      'Dilimləmənin sağ sərhədinin daxil olmadığını bilirəm',
      '`strip()`, `lower()`, `upper()` nəticəsini dəyişənə yazmağın vacibliyini bilirəm',
    ],
    nextLessonConnection:
      'Növbəti dərsdə `in` və müqayisələrin nəticəsi olan `True` / `False` dəyərlərini dərindən öyrənəcək, `and`, `or`, `not` ilə şərtləri birləşdirəcəyik. Parol və ad yoxlamaları üçün məhz bu lazımdır.',
  };

  const lesson32: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'bool-muqayise-ve-mentiqi-operatorlar',
    title: '3.2 True/False və məntiqi operatorlar: and, or, not',
    summary:
      'Müqayisənin nəticəsi olan bool dəyərləri, `and`, `or`, `not` ilə şərtləri birləşdirmək, əməliyyat sırası və ən çox rast gəlinən məntiq xətaları.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Real qərarlar nadir hallarda tək şərtlə verilir: "18 yaşdan böyük VƏ bileti var", "istifadəçi adı admin VƏ ya moderator". Şərtləri birləşdirməyi bilməsəniz çox şeyi ya uzun yazmalı, ya da düzgün yaza bilməyəcəksiniz.',
    learningObjectives: [
      '`bool` növünü və onun yalnız iki dəyər (`True`, `False`) aldığını bilmək',
      'Ədəd və mətn müqayisələrinin nəticəsini proqnozlaşdırmaq',
      '`and`, `or`, `not` operatorlarının nə vaxt `True` verdiyini izah etmək',
      'Əməliyyat sırasını (`not` → `and` → `or`) bilmək və mötərizə ilə dəqiqləşdirmək',
      '`18 <= yas < 65` kimi zəncirvari müqayisə yazmaq',
      '`yas == 18 or 20` kimi tipik məntiq xətasını tanımaq',
    ],
    prerequisites: [
      'Dərs 2.3: müqayisə işarələri və `if`',
      'Dərs 3.1: mətn müqayisəsi və `in`',
    ],
    simpleExplanationHeading: 'Bool: yalnız iki cavab',
    simpleExplanation:
      'Müqayisə bir suala bənzəyir: "yaş 18-dən böyükdürmü?" Cavab yalnız ya **bəli** (`True`), ya **xeyr** (`False`)-dır. Bu iki dəyərə **bool** deyilir. Məntiqi operatorlar bu cavabları birləşdirir: `and` (VƏ) — hər ikisi doğru olmalıdır, `or` (VƏ YA) — ən azı biri doğru olmalıdır, `not` (DEYİL) — cavabı tərsinə çevirir.',
    analogy: {
      title: 'Analogiya: kluba giriş',
      scenario:
        'Klub girişi: "yaşın 18+ OLSUN VƏ biletin OLSUN" (`and`): ikisi də lazımdır. VIP qaydası: "ya VIP kartın var, YA DA dəvətin var" (`or`): biri kifayətdir. "Qadağan edilmiş siyahıda DEYİLSƏN" (`not`): siyahıda olmamaq lazımdır.',
      technicalNote:
        'Analogiyada hər şərt insan dili ilə yazılıb. Python-da hər şərt tam müqayisə olmalıdır: `yas >= 18 and bileti_var`. Yarımçıq yazı (`yas >= 18 and < 65`) xətadır.',
    },
    technicalHeading: 'Bool və məntiqi operatorların texniki qaydaları',
    technicalExplanation:
      '`==`, `!=`, `<`, `>`, `<=`, `>=` müqayisələri `bool` qaytarır. Mətn müqayisəsi böyük/kiçik hərfə həssasdır: `"a" == "A"` `False`-dur. Fərqli növlər `==` ilə bərabər sayılmır: `5 == "5"` `False`-dur. `A and B` yalnız hər ikisi `True` olanda `True`-dur. `A or B` yalnız hər ikisi `False` olanda `False`-dur. `not A` tərs dəyəri verir. Əməliyyat sırası: əvvəl müqayisələr, sonra `not`, sonra `and`, sonra `or`. Şübhə edəndə mötərizə qoyun. Python-da `18 <= yas < 65` yazmaq olar — bu "yas 18 ilə 65 arasındadır" mənasını verir. Xəbərdarlıq: `if` içində `0`, boş mətn `""` kimi dəyərlər "yalan", digər ədəd və mətnlər "doğru" sayılır, buna görə `yas == 18 or 20` kimi yazılar həmişə doğru olur (aşağıda göstərilir).',
    syntaxExample: {
      title: 'Əsas sintaksis',
      filename: 'sintaksis_bool.py',
      code: code(
        'yas = 20',
        'bileti_var = True',
        'print(yas >= 18 and bileti_var)',
        'print(yas < 18 or bileti_var)',
        'print(not bileti_var)',
      ),
      expectedOutput: 'True\nTrue\nFalse',
    },
    examples: [
      {
        title: 'Nümunə 1: müqayisələr bool qaytarır',
        filename: 'muqayiseler.py',
        code: code(
          'yas = 20',
          'print(yas >= 18)',
          'print(yas == 20)',
          'print(yas != 20)',
          'print("a" == "A")',
          'print(5 == "5")',
        ),
        expectedOutput: 'True\nTrue\nFalse\nFalse\nFalse',
        walkthroughIntro: 'Hər `print` bir suala `True` və ya `False` cavabı yazır.',
        steps: [
          { line: 2, note: '`20 >= 18` doğrudur: `True`.' },
          { line: 3, note: '`20 == 20` doğrudur: `True`.' },
          { line: 4, note: '`20 != 20` yanlışdır (`!=` "bərabər deyil" deməkdir): `False`.' },
          { line: 5, note: 'Mətnlərdə kiçik `a` ilə böyük `A` fərqlidir: `False`.' },
          { line: 6, note: '`5` ədəddir, `"5"` mətndir — növləri fərqli olduğu üçün bərabər deyil: `False`.' },
        ],
      },
      {
        title: 'Nümunə 2: and, or, not',
        filename: 'and_or_not.py',
        code: code(
          'yas = 20',
          'bileti_var = True',
          'print(yas >= 18 and bileti_var)',
          'print(yas < 18 and bileti_var)',
          'print(yas < 18 or bileti_var)',
          'print(not bileti_var)',
        ),
        expectedOutput: 'True\nFalse\nTrue\nFalse',
        walkthroughIntro: 'Hər ifadənin sol və sağ tərəfini ayrıca qiymətləndirin, sonra birləşdirin.',
        steps: [
          { line: 3, note: '`yas >= 18` → `True`; `bileti_var` → `True`. `True and True` → `True`.' },
          { line: 4, note: '`yas < 18` → `False`. `False and True` → `False` (`and`-də biri yalan olsa, hamısı yalandır).' },
          { line: 5, note: '`False or True` → `True` (`or`-da biri doğru olsa kifayətdir).' },
          { line: 6, note: '`not True` → `False`.' },
        ],
      },
      {
        title: 'Nümunə 3: əməliyyat sırası və zəncirvari müqayisə',
        filename: 'sira_zencir.py',
        code: code(
          'print(True or False and False)',
          'print((True or False) and False)',
          'print(not True or True)',
          'yas = 30',
          'print(18 <= yas < 65)',
        ),
        expectedOutput: 'True\nFalse\nTrue\nTrue',
        walkthroughIntro: '`and` `or`-dan əvvəl hesablanır (vurmanın toplamadan əvvəl hesablanması kimi).',
        steps: [
          { line: 1, note: 'Əvvəl `False and False` → `False`. Sonra `True or False` → `True`.' },
          { line: 2, note: 'Mötərizə sırası dəyişir: `(True or False)` → `True`, sonra `True and False` → `False`.' },
          { line: 3, note: '`not` əvvəl: `not True` → `False`. Sonra `False or True` → `True`.' },
          { line: 5, note: '`18 <= yas < 65` iki şərtin birləşməsidir: `18 <= 30` və `30 < 65`, hər ikisi doğrudur: `True`.' },
        ],
      },
      {
        title: 'Nümunə 4: if içində məntiqi operatorlar',
        filename: 'gezinti.py',
        code: code(
          'temp = 22',
          'yagis = False',
          'if temp >= 20 and not yagis:',
          '    print("Gəzintiyə çıx")',
          'else:',
          '    print("Evdə qal")',
        ),
        expectedOutput: 'Gəzintiyə çıx',
        walkthroughIntro: 'Şərti hissə-hissə qiymətləndirək.',
        steps: [
          { line: 3, note: '`temp >= 20` → `True`. `not yagis` → `not False` → `True`. `True and True` → `True`, ona görə `if` bloku işləyir.' },
          { line: 4, note: 'Ekrana `Gəzintiyə çıx` çıxır.' },
          { line: 5, note: '`else` bloku atlanır.' },
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Həqiqət cədvəli',
        text: '`and`: True and True → True; True and False → False; False and True → False; False and False → False.\n`or`: True or True → True; True or False → True; False or True → True; False or False → False.\n`not`: not True → False; not False → True.',
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: yarımçıq müqayisə (SyntaxError)',
        description: '`and`-dən sonra müqayisənin yalnız yarısını yazmaq.',
        wrongCode: code('yas = 30', 'if yas >= 18 and < 65:', '    print("Uyğundur")'),
        expectedError: 'SyntaxError',
        whyItHappens:
          'Hər tərəfdə tam müqayisə olmalıdır. `< 65` özbaşına başa düşülmür, çünki hansı dəyişənin 65-dən kiçik olduğu bilinmir.',
        correctedCode: code(
          'yas = 30',
          'if yas >= 18 and yas < 65:',
          '    print("Uyğundur")',
          'if 18 <= yas < 65:',
          '    print("Eyni nəticə")',
        ),
      },
      {
        title: 'Xəta 2: yas == 18 or 20 həmişə doğrudur',
        description:
          'Xəta mesajı yoxdur, proqram işləyir, amma `yas` 30 olduqda da "18 və ya 20" yazır.',
        wrongCode: code('yas = 30', 'if yas == 18 or 20:', '    print("18 və ya 20 yaş")'),
        whyItHappens:
          '`or` iki tam müqayisəni birləşdirir. Sağ tərəfdə sadəcə `20` yazılıb — bu müqayisə deyil, ədəddir. Python şərtdə 0-dan fərqli ədədi "doğru" sayır, ona görə `yas == 18 or 20` həmişə doğrudur.',
        correctedCode: code(
          'yas = 30',
          'if yas == 18 or yas == 20:',
          '    print("18 və ya 20 yaş")',
          'else:',
          '    print("Başqa yaş")',
        ),
      },
      {
        title: 'Xəta 3: input() mətnini ədədlə müqayisə etmək (TypeError)',
        description: '`input()` mətn qaytarır, mətni ədədlə `>=` ilə müqayisə etmək olmaz.',
        wrongCode: code('yas = input("Yaş: ")', 'if yas >= 18:', '    print("Böyüksünüz")'),
        verifyStdin: '20',
        expectedError: 'TypeError',
        whyItHappens:
          '`yas` mətndir (`"20"`), `18` ədəddir. Python mətnlə ədədin böyük-kiçikliyini müqayisə edə bilmir. Əvvəl `int()` ilə çevirmək lazımdır.',
        correctedCode: code('yas = int(input("Yaş: "))', 'if yas >= 18:', '    print("Böyüksünüz")'),
      },
      {
        title: 'Xəta 4: böyük/kiçik hərf fərqi',
        description: 'İstifadəçi `Bəli` yazır, kod isə `bəli` gözləyir. Xəta yoxdur, amma cavab yanlışdır.',
        wrongCode: code(
          'cavab = input("Razısınız? ")',
          'if cavab == "bəli":',
          '    print("Razılıq alındı")',
          'else:',
          '    print("Razılıq yoxdur")',
        ),
        verifyStdin: 'Bəli',
        whyItHappens:
          'Mətn müqayisəsi böyük/kiçik hərfə həssasdır: `"Bəli" == "bəli"` `False`-dur. İstifadəçi cavabını müqayisədən əvvəl `lower()` ilə kiçik hərfə çevirmək lazımdır.',
        correctedCode: code(
          'cavab = input("Razısınız? ")',
          'if cavab.lower() == "bəli":',
          '    print("Razılıq alındı")',
          'else:',
          '    print("Razılıq yoxdur")',
        ),
      },
    ],
    exercises: [
      {
        title: 'Ədəd 1-dən 100-ə qədərdirmi?',
        instructions:
          'Tam ədəd oxuyun (`int(input())`). Ədəd 1 ilə 100 arasındadırsa (hər ikisi daxil) `True`, əks halda `False` çap edin. Yalnız bool dəyərini çap edin.',
        starterCode: 'n = int(input())\n\n# 1 <= n <= 100 nəticəsini çap edin\n',
        solutionCode: code('n = int(input())', 'print(1 <= n <= 100)'),
        solutionExplanation:
          '`1 <= n <= 100` zəncirvari müqayisədir: eyni zamanda `1 <= n` və `n <= 100` olmalıdır. Nəticə bool olduğu üçün birbaşa `print` ilə çap edilir. Sərhəd testləri: `1` və `100` daxildir (`<=`), `0` və `101` isə yox. Eyni şeyi `n >= 1 and n <= 100` ilə də yaza bilərdiniz.',
        hints: [
          'Müqayisənin nəticəsi artıq `True` və ya `False`-dur, `if` yazmaq vacib deyil.',
          '`1 <= n <= 100` və ya `n >= 1 and n <= 100`.',
        ],
        testCases: [
          { label: '50 → True', stdinInput: '50', expectedStdout: 'True' },
          { label: '0 → False', stdinInput: '0', expectedStdout: 'False' },
          { label: '100 → True (sərhəd)', stdinInput: '100', expectedStdout: 'True' },
          { label: '101 → False', stdinInput: '101', expectedStdout: 'False', isHidden: true },
        ],
      },
      {
        title: 'Uzun il, yoxsa adi il?',
        instructions:
          'İl daxil edin. Qayda: il 4-ə bölünür VƏ (100-ə bölünmür VƏ YA 400-ə bölünür) isə `Uzun il`, əks halda `Adi il` çap edin. Məsələn 2024 → Uzun il, 1900 → Adi il, 2000 → Uzun il.',
        starterCode: 'il = int(input())\n\n# Qaydanı and/or və mötərizə ilə yazın\n',
        solutionCode: code(
          'il = int(input())',
          'if il % 4 == 0 and (il % 100 != 0 or il % 400 == 0):',
          '    print("Uzun il")',
          'else:',
          '    print("Adi il")',
        ),
        solutionExplanation:
          'Bölünməni `%` ilə yoxlayırıq: `il % 4 == 0` — 4-ə qalıqsız bölünür. Mötərizə vacibdir: `(il % 100 != 0 or il % 400 == 0)` birlikdə qiymətləndirilir. Mötərizəsiz yazsanız `and` əvvəl hesablanar və məna dəyişər. Yoxlama: 1900 — 4-ə bölünür, amma 100-ə də bölünür və 400-ə bölünmür, mötərizənin içi `False` olur → Adi il. 2000 — 400-ə bölünür → Uzun il.',
        hints: [
          '`il % 4 == 0` 4-ə bölünməni yoxlayır.',
          'İkinci hissəni mötərizəyə alın: `(il % 100 != 0 or il % 400 == 0)`.',
        ],
        testCases: [
          { label: '2024 → Uzun il', stdinInput: '2024', expectedStdout: 'Uzun il' },
          { label: '1900 → Adi il', stdinInput: '1900', expectedStdout: 'Adi il' },
          { label: '2000 → Uzun il', stdinInput: '2000', expectedStdout: 'Uzun il' },
          { label: '2023 → Adi il', stdinInput: '2023', expectedStdout: 'Adi il', isHidden: true },
        ],
      },
      {
        title: 'Üçbucaq mümkündürmü?',
        instructions:
          'Üç tərəf uzunluğu daxil edilir (hər biri ayrı sətirdə, tam ədəd). Üçbucaq qaydası: istənilən iki tərəfin cəmi üçüncüdən böyük olmalıdır. Mümkündürsə `Üçbucaq mümkündür`, deyilsə `Üçbucaq mümkün deyil` çap edin.',
        starterCode: 'a = int(input())\nb = int(input())\nc = int(input())\n\n# Üç şərti and ilə birləşdirin\n',
        solutionCode: code(
          'a = int(input())',
          'b = int(input())',
          'c = int(input())',
          'if a + b > c and a + c > b and b + c > a:',
          '    print("Üçbucaq mümkündür")',
          'else:',
          '    print("Üçbucaq mümkün deyil")',
        ),
        solutionExplanation:
          'Üç ayrı şərt eyni anda doğru olmalıdır, ona görə `and` ilə birləşdirilir. Tək bir şərt kifayət deyil: `1, 2, 3` üçün `1 + 2 > 3` yalandır (3 > 3 deyil), yəni üçbucaq alınmır. Sərhəd halı olan `1, 2, 3` xüsusilə vacibdir: böyük `>` işarəsi düz xətt alınan halı rədd edir.',
        hints: [
          'Üç şərt: `a + b > c`, `a + c > b`, `b + c > a`.',
          'Hamısı eyni anda doğru olmalıdır — hansı operator lazımdır?',
        ],
        testCases: [
          { label: '3, 4, 5 → mümkündür', stdinInput: '3\n4\n5', expectedStdout: 'Üçbucaq mümkündür' },
          { label: '1, 2, 3 → mümkün deyil', stdinInput: '1\n2\n3', expectedStdout: 'Üçbucaq mümkün deyil' },
          { label: '10, 2, 3 → mümkün deyil', stdinInput: '10\n2\n3', expectedStdout: 'Üçbucaq mümkün deyil' },
          { label: '5, 5, 5 → mümkündür', stdinInput: '5\n5\n5', expectedStdout: 'Üçbucaq mümkündür', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Giriş yoxlayıcısı',
      problem:
        'İstifadəçi adı və parol oxuyun. İstifadəçi adı (boşluqlar silindikdən və kiçik hərfə çevrildikdən sonra) `admin` olarsa VƏ parol dəqiq `1234` olarsa `Xoş gəldin`, əks halda `Giriş rədd edildi` çap edin. Düşünün: adı necə normallaşdırırsınız? Parolu da kiçik hərfə çevirmək düzgündürmü? Niyə?',
      verifyStdin: '  Admin \n1234',
      solutionCode: code(
        'ad = input()',
        'parol = input()',
        'if ad.strip().lower() == "admin" and parol == "1234":',
        '    print("Xoş gəldin")',
        'else:',
        '    print("Giriş rədd edildi")',
      ),
      solutionExplanation:
        'Ad üçün `strip()` və `lower()` zəncirvari çağırılır: əvvəl boşluqlar silinir, sonra hərflər kiçildilir. `"  Admin "` → `"admin"`. Parolu isə normallaşdırmırıq: parol böyük/kiçik hərfə həssas olmalıdır, əks halda `ABC` və `abc` eyni parol sayılar və təhlükəsizlik zəifləyər. `and` iki şərtin hər ikisini tələb edir.',
    },
    quiz: {
      title: '3.2 Bilik yoxlaması: məntiq',
      description: 'Məntiqi ifadələrin nəticəsini proqnozlaşdırın.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          'True',
          ['False', 'Xəta verir'],
          '`not` əvvəl hesablanır: `not True` → `False`. Sonra `False or True` → `True`.',
          0,
          'print(not True or True)',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'False',
          ['True', 'Xəta verir'],
          '`and` yalnız hər iki tərəf doğru olduqda `True` verir. `2 > 4` yalandır, ona görə nəticə `False`-dur.',
          2,
          'print(5 > 3 and 2 > 4)',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'False',
          ['True', 'Xəta verir'],
          '`10` ədəddir, `"10"` mətndir. Python fərqli növləri bərabər saymır, xəta da vermir — sadəcə `False` qaytarır.',
          1,
          'print(10 == "10")',
        ),
      ],
    },
    keyTakeaways: [
      'Müqayisələr `True` və ya `False` (`bool`) qaytarır.',
      '`and` — hər ikisi doğru; `or` — ən azı biri doğru; `not` — tərsinə çevirir.',
      'Sıra: müqayisələr → `not` → `and` → `or`. Şübhədə mötərizə qoyun.',
      'Hər tərəfdə tam müqayisə yazın: `yas == 18 or yas == 20`.',
      'İstifadəçi mətnini müqayisədən əvvəl lazım olsa `strip()` və `lower()` ilə normallaşdırın.',
    ],
    completionCriteria: [
      '`and`, `or`, `not` nəticələrini kağız üzərində hesablaya bilirəm',
      '`yas == 18 or 20` xətasının nə üçün baş verdiyini izah edə bilirəm',
      'Mürəkkəb şərti mötərizə ilə düzgün yaza bilirəm',
    ],
    nextLessonConnection:
      'Növbəti dərsdə şərtləri bir-birinin içinə yerləşdirməyi (daxili şərtlər) və `if/elif` zəncirində şərtlərin sırasını necə düzgün seçməyi öyrənəcəyik.',
  };

  return [lesson31, lesson32];
}
