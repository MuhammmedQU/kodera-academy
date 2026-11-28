import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module5LessonsPartB(moduleId: string): PedagogicalLessonSpec[] {
  const lesson54: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 4,
    slug: 'lugetler-dict-acar-deyer',
    title: '5.4 Lüğətlər (dict): açar-dəyər cütlükləri ilə işləmək',
    summary:
      'Lüğət (dict) yaratmaq, açar vasitəsilə dəyər oxumaq/yazmaq, get() ilə KeyError-dan qorunmaq, items() ilə dövr qurmaq və tezlik sayğacı şablonu.',
    estimatedMinutes: 40,
    whyWeLearn:
      'Telefon kitabçasında nömrəni "17-ci sətir" deyə axtarmırsan — dostunun ADINI (`"Aysel"`) yazırsan və qarşılığında nömrəsini görürsən. Məhsulun adına görə qiymətini, tələbənin adına görə balını, sözün mətndə neçə dəfə işləndiyini saxlamaq üçün Python-un ən güclü məlumat strukturu olan **lüğət (`dict`)** istifadə olunur.',
    learningObjectives: [
      '`{açar: dəyər}` sintaksisi ilə lüğət (`dict`) yaratmaq',
      '`d[acar]` ilə dəyəri oxumaq, yeniləmək və yeni açar əlavə etmək',
      'Mövcud olmayan açarda `KeyError` yarandığını bilmək və `acar in d` və ya `d.get(acar, default)` ilə qorunmaq',
      '`for acar, deyer in d.items():` ilə lüğətin bütün cütlüklərini gəzmək',
      'Lüğətdən istifadə edərək hərf və ya söz tezliyi sayğacı qurmaq',
    ],
    prerequisites: [
      'Dərs 5.1–5.3: siyahılar, kortej açılışı (`a, b = ...`) və `in` operatoru',
    ],
    simpleExplanationHeading: 'Lüğət (dict) nədir?',
    simpleExplanation:
      '**Lüğət (`dict`)** — fiqurlu mötərizə `{ }` içində saxlanılan **açar: dəyər (`key: value`)** cütlükləridir:\n`qiymetler = {"çay": 2, "qəhvə": 4}`.\n\nBurada `"çay"` **açardır (key)**, `2` isə onun **dəyəridir (value)**. Dəyəri oxumaq üçün kvadrat mötərizədə indeks yox, **açarın özünü** yazırıq: `qiymetler["çay"]` → `2`.\n\nYeni cütlük əlavə etmək və ya mövcud açarın dəyərini dəyişmək eyni cür yazılır: `qiymetler["su"] = 1`.',
    analogy: {
      title: 'Real həyat bənzətməsi: otel açar lövhəsi',
      scenario:
        'Otelin qəbul şöbəsində hər qutunun üzərində otaq adı/nömrəsi (açar) yazılıb, içində isə qonağın məlumatı (dəyər) var. Eyni adlı iki otaq ola bilməz (açarlar unikaldır). Qutunun içindəki məlumatı dəyişsən, köhnə məlumat yenisi ilə əvəz olunur.',
      technicalNote:
        'Texniki qayda: lüğətdə **açarlar unikal** və **dəyişməz** (`str`, `int`, `tuple`) olmalıdır; dəyərlər isə istənilən növdə (hətta siyahı və ya başqa lüğət) ola bilər və təkrarlana bilər.',
    },
    technicalHeading: 'Texniki izah: KeyError, .get(), .items() və tezlik sayğacı',
    technicalExplanation:
      '1) Boş lüğət `d = {}` kimi yaradılır. `d[acar] = deyer` açar yoxdursa əlavə edir, varsa dəyərini yeniləyir.\n2) Mövcud olmayan açarı `d["olmayan"]` ilə oxumaq `KeyError` verir. Təhlükəsiz oxumaq üçün ya əvvəl `if "olmayan" in d:` ilə yoxlayırıq, ya da `d.get("olmayan", 0)` çağırırıq (açar yoxdursa ikinci arqumenti — burada `0`-ı qaytarır).\n3) `acar in d` yalnız **açarların** içində axtarır, dəyərlərin içində yox!\n4) Dövr qurmaq: `for k in d:` açarları gəzir; `for k, v in d.items():` həm açarı, həm dəyəri kortej açılışı ilə verir.\n5) **Tezlik sayğacı şablonu:** `say[x] = say.get(x, 0) + 1` — `x` ilk dəfə gələndə `get` `0` verir və dəyər `1` olur; növbəti dəfələrdə mövcud sayın üzərinə `1` gəlir.',
    syntaxExample: {
      title: 'Lüğət (dict) sintaksisi',
      filename: 'dict_sintaksis.py',
      code: code(
        'bal = {"Aysel": 95, "Murad": 82}',
        'bal["Ləman"] = 90',
        'bal["Murad"] = 88',
        'print(bal["Aysel"])',
        'print(bal.get("Orxan", 0))',
        'for ad, xal in bal.items():',
        '    print(f"{ad}: {xal}")',
      ),
      expectedOutput: '95\n0\nAysel: 95\nMurad: 88\nLəman: 90',
    },
    examples: [
      {
        title: 'Nümunə 1: yaratmaq, yeniləmək, in və get()',
        filename: 'dict_esas.py',
        code: code(
          'menyu = {"çay": 2, "qəhvə": 4}',
          'menyu["tort"] = 6',
          'menyu["çay"] = 3',
          'print("Çay:", menyu["çay"])',
          'print("Tort varmı?", "tort" in menyu)',
          'print("Su qiyməti:", menyu.get("su", "Menyuda yoxdur"))',
        ),
        expectedOutput: 'Çay: 3\nTort varmı? True\nSu qiyməti: Menyuda yoxdur',
        walkthroughIntro:
          'Yeni `"tort"` açarı əlavə edirik, `"çay"` qiymətini 3-ə yeniləyirik və olmayan `"su"` açarını `.get()` ilə təhlükəsiz sorğulayırıq.',
        steps: [
          { line: 2, note: '`"tort"` açarı lüğətdə yox idi — yeni cütlük kimi əlavə olundu.' },
          { line: 3, note: '`"çay"` açarı artıq var idi — köhnə `2` dəyəri `3` ilə əvəz olundu.' },
          { line: 6, note: '`"su"` açarı olmadığı üçün `menyu.get(...)` xəta vermir, `"Menyuda yoxdur"` qaytarır.' },
        ],
      },
      {
        title: 'Nümunə 2: items() ilə dövr və ən yüksək balı tapmaq',
        filename: 'dict_items.py',
        code: code(
          'ballar = {"Aysel": 88, "Murad": 95, "Ləman": 91}',
          'en_yaxsi_ad = ""',
          'en_yaxsi_bal = -1',
          'for ad, bal in ballar.items():',
          '    if bal > en_yaxsi_bal:',
          '        en_yaxsi_bal = bal',
          '        en_yaxsi_ad = ad',
          'print(f"Birinci: {en_yaxsi_ad} ({en_yaxsi_bal})")',
        ),
        expectedOutput: 'Birinci: Murad (95)',
        walkthroughIntro:
          '`ballar.items()` hər təkrarda `(ad, bal)` cütlüyünü verir; həm ən böyük balı, həm də həmin balın sahibini yadda saxlayırıq.',
        steps: [
          { line: 4, note: '1-ci təkrar: `ad="Aysel"`, `bal=88` → `en_yaxsi_bal=88`, `en_yaxsi_ad="Aysel"`.' },
          { line: 5, note: '2-ci təkrar: `ad="Murad"`, `bal=95 > 88` → `en_yaxsi_bal=95`, `en_yaxsi_ad="Murad"`.' },
          { line: 6, note: '3-cü təkrar: `91 > 95` yalandır, qalib Murad qalır.' },
        ],
      },
      {
        title: 'Nümunə 3: söz tezliyi sayğacı (get şablonu)',
        filename: 'dict_tezlik.py',
        code: code(
          'sozler = "alma nar alma armud alma nar".split()',
          'say = {}',
          'for s in sozler:',
          '    say[s] = say.get(s, 0) + 1',
          'for mehsul, eded in say.items():',
          '    print(f"{mehsul}: {eded}")',
        ),
        expectedOutput: 'alma: 3\nnar: 2\narmud: 1',
        walkthroughIntro:
          'Bu 4 sətirlik şablon real proqramlaşdırmada ən çox işlədilən lüğət texnikasıdır.',
        steps: [
          { line: 2, note: '`say = {}` boş lüğət yaradır.' },
          { line: 4, note: 'İlk `"alma"` gələndə `say.get("alma", 0)` 0 verir, `0 + 1 = 1` yazılır. İkinci `"alma"` gələndə `get` 1 verir, `1 + 1 = 2` olur.' },
          { line: 5, note: 'Daxil edilmə sırası ilə hər söz və onun sayı çap olunur.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: olmayan açarı birbaşa d[acar] ilə oxumaq (KeyError)',
        description: 'Lüğətdə olmayan açara `[]` ilə müraciət etdikdə proqram dayanır.',
        wrongCode: code('d = {"a": 1}', 'print(d["b"])'),
        expectedError: 'KeyError',
        whyItHappens:
          '`"b"` açarı `d` lüğətində yoxdur və Python `KeyError: \'b\'` verir. Əmin deyilsənsə `d.get("b", 0)` və ya `if "b" in d:` işlət.',
        correctedCode: code('d = {"a": 1}', 'print(d.get("b", 0))'),
      },
      {
        title: 'Xəta 2: in operatorunun dəyərləri yoxladığını sanmaq',
        description: '`x in d` yalnız açarları yoxlayır, dəyərləri yox.',
        wrongCode: code(
          'qiymet = {"çay": 2}',
          'if 2 in qiymet:',
          '    print("Tapıldı")',
          'else:',
          '    print("Tapılmadı")',
        ),
        whyItHappens:
          '`2` burada açar deyil, dəyərdir (`"çay"` açarının dəyəri). `2 in qiymet` açarlar arasında `2` axtardığı üçün `False` verir. Dəyərlər arasında axtarmaq üçün `2 in qiymet.values()` yazılır.',
        correctedCode: code(
          'qiymet = {"çay": 2}',
          'if 2 in qiymet.values():',
          '    print("Tapıldı")',
        ),
      },
    ],
    exercises: [
      {
        title: 'Valyuta məzənnə sorğusu',
        instructions:
          'Məzənnə lüğəti verilib: `mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}`. İstifadəçi valyuta kodunu (məsələn `USD` və ya `GBP`) daxil edir. Kod lüğətdə varsa məzənnəsini, yoxdursa `Tapılmadı` çap et.',
        starterCode: 'mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}\nkod = input().strip()\n# get() və ya in ilə yoxla\n',
        solutionCode: code(
          'mez = {"USD": 1.7, "EUR": 1.85, "TRY": 0.05}',
          'kod = input().strip()',
          'print(mez.get(kod, "Tapılmadı"))',
        ),
        solutionExplanation:
          '`mez.get(kod, "Tapılmadı")` açar mövcuddursa onun dəyərini (`1.7`), mövcud deyilsə ikinci arqumenti (`"Tapılmadı"`) qaytarır.',
        hints: [
          '`mez.get(kod, "Tapılmadı")` bir sətirdə həm axtarır, həm də yoxdursa mesaj qaytarır.',
          'Alternativ olaraq `if kod in mez:` ilə də yaza bilərsən.',
        ],
        testCases: [
          { label: 'USD → 1.7', stdinInput: 'USD', expectedStdout: '1.7' },
          { label: 'GBP → Tapılmadı', stdinInput: 'GBP', expectedStdout: 'Tapılmadı' },
          { label: 'EUR → 1.85', stdinInput: 'EUR', expectedStdout: '1.85', isHidden: true },
        ],
      },
      {
        title: 'Söz tezliyi sayğacı',
        instructions:
          'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Hər sözün neçə dəfə təkrarlandığını lüğətdə hesabla və ilk rast gəlinmə sırası ilə hər sözü `<söz>: <say>` formatında ayrı sətirdə çap et.',
        starterCode: 'sozler = input().split()\nsay = {}\n# get(s, 0) + 1 ilə say və items() ilə çap et\n',
        solutionCode: code(
          'sozler = input().split()',
          'say = {}',
          'for s in sozler:',
          '    say[s] = say.get(s, 0) + 1',
          'for s, eded in say.items():',
          '    print(f"{s}: {eded}")',
        ),
        solutionExplanation:
          'Python 3.7+ lüğətdə açarların əlavə olunma sırasını qoruyur. `say[s] = say.get(s, 0) + 1` hər sözün sayını artırır, `say.items()` isə onları cütlük kimi çap edir.',
        hints: [
          '`for s in sozler:` içində `say[s] = say.get(s, 0) + 1` yaz.',
          '`for s, eded in say.items():` ilə nəticəni çap et.',
        ],
        testCases: [
          { label: 'a b a c b a', stdinInput: 'a b a c b a', expectedStdout: 'a: 3\nb: 2\nc: 1' },
          { label: 'kod kod', stdinInput: 'kod kod', expectedStdout: 'kod: 2' },
          { label: 'x y z', stdinInput: 'x y z', expectedStdout: 'x: 1\ny: 1\nz: 1', isHidden: true },
        ],
      },
      {
        title: 'Mağaza sifarişinin ümumi məbləği',
        instructions:
          'Qiymət cədvəli: `qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}`. İstifadəçi əvvəl N, sonra N sətirdə `<məhsul> <say>` (məsələn `alma 3`) daxil edir. Əgər məhsul cədvəldə varsa `qiymet[mehsul] * say` məbləğini ümumi cəmə əlavə et, yoxdursa ötür (`0` say). Sonda ümumi məbləği çap et.',
        starterCode: 'qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}\nn = int(input())\ncem = 0\n# N sətri oxu və cəmi hesabla\n',
        solutionCode: code(
          'qiymet = {"alma": 2, "çörək": 1, "pendir": 6, "süd": 3}',
          'n = int(input())',
          'cem = 0',
          'for i in range(n):',
          '    h = input().split()',
          '    ad = h[0]',
          '    miqdar = int(h[1])',
          '    cem = cem + qiymet.get(ad, 0) * miqdar',
          'print(cem)',
        ),
        solutionExplanation:
          'Hər sətir `.split()` ilə məhsul adına (`h[0]`) və miqdara (`int(h[1])`) bölünür. `qiymet.get(ad, 0)` məhsul cədvəldə yoxdursa `0` qaytarır, ona görə `0 * miqdar = 0` olur və xəta çıxmır.',
        hints: [
          '`h = input().split()` ilə sətri iki hissəyə ayır: `ad = h[0]`, `miqdar = int(h[1])`.',
          '`qiymet.get(ad, 0) * miqdar` ifadəsini `cem`-ə əlavə et.',
        ],
        testCases: [
          { label: 'alma 3 + pendir 1 → 12', stdinInput: '2\nalma 3\npendir 1', expectedStdout: '12' },
          { label: 'Olmayan məhsul ötürülür: çay 5 + süd 2 → 6', stdinInput: '2\nçay 5\nsüd 2', expectedStdout: '6' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Ən çox təkrarlanan sözü tap',
      problem:
        'İstifadəçi bir sətirdə boşluqla ayrılmış sözlər daxil edir. Lüğətlə hər sözün sayını hesabla, sonra ən çox təkrarlanan sözü və onun sayını `<söz> <say>` formatında çap et (bərabərlik olarsa ilk rast gəlinəni saxla).',
      verifyStdin: 'nar alma nar armud nar alma',
      solutionCode: code(
        'sozler = input().split()',
        'say = {}',
        'for s in sozler:',
        '    say[s] = say.get(s, 0) + 1',
        'lider_soz = ""',
        'lider_say = 0',
        'for s, eded in say.items():',
        '    if eded > lider_say:',
        '        lider_say = eded',
        '        lider_soz = s',
        'print(lider_soz, lider_say)',
      ),
      solutionExplanation:
        '1-ci dövr tezlik lüğətini qurur (`{"nar": 3, "alma": 2, "armud": 1}`). 2-ci dövr `.items()` üzərində gəzərək `eded > lider_say` şərti ilə maksimum dəyəri və onun açarını tapır.',
    },
    quiz: {
      title: 'Dərs 5.4 üzrə qısa test',
      description: 'Lüğət əməliyyatlarını yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '0',
          ['KeyError xətası', '5'],
          '`"b"` açarı lüğətdə yoxdur, amma `.get("b", 0)` xəta vermək əvəzinə göstərilən default dəyəri (`0`) qaytarır.',
          0,
          'd = {"a": 5}\nprint(d.get("b", 0))',
        ),
        q(
          'Bu kod işlədikdən sonra `d` lüğətində neçə cütlük olur?',
          '2 cütlük (`{"x": 9, "y": 2}`)',
          ['3 cütlük', '1 cütlük'],
          'Lüğətdə açarlar unikaldır: `d["x"] = 9` yeni cütlük yaratmır, mövcud `"x"` açarının dəyərini 9 edir.',
          1,
          'd = {"x": 1, "y": 2}\nd["x"] = 9\nprint(len(d))',
        ),
        q(
          'Lüğətin həm açarlarını, həm dəyərlərini eyni anda dövrlə gəzmək üçün hansı metod işlədilir?',
          '`for acar, deyer in d.items():`',
          ['`for acar, deyer in d.values():`', '`for acar, deyer in d.keys():`'],
          '`d.items()` hər cütlüyü `(acar, deyer)` korteji kimi qaytarır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Lüğət `{açar: dəyər}` cütlükləri saxlayır; açarlar unikal və dəyişməz olur.',
      '`d.get(acar, default)` mövcud olmayan açarda `KeyError` əvəzinə `default` dəyəri qaytarır.',
      '`d[x] = d.get(x, 0) + 1` tezlik sayğacı qurmağın standart yoludur.',
      '`for k, v in d.items():` bütün açar və dəyərləri birlikdə gəzir.',
    ],
    completionCriteria: [
      'Açar vasitəsilə lüğətdə məlumat saxlaya, oxuya və yeniləyə bilirəm',
      '`get()` ilə `KeyError`-dan qoruna bilirəm',
      'İstənilən siyahı və ya mətn üçün tezlik sayğacı qura bilirəm',
    ],
    nextLessonConnection:
      'Real tətbiqlərdə tək bir lüğət və ya tək bir siyahı nadir hallarda kifayət edir: məsələn, hər tələbə bir lüğətdir (`{"ad": "Aysel", "ballar": [90, 85]}`), bütün sinif isə bu lüğətlərdən ibarət siyahıdır. Modul 5-in son dərsində İç-içə Məlumat Strukturlarını və Sinif Jurnalı layihəsini işləyəcəyik.',
  };

  const lesson55: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 5,
    slug: 'ic-ice-melumat-strukturlari-ve-modul-5-layihe',
    title: '5.5 İç-içə məlumat strukturları və Modul 5 layihəsi: Sinif Jurnalı',
    summary:
      'Lüğətlərdən ibarət siyahılar, siyahı saxlayan lüğətlər, zəncirvari indeksləmə və Modul 5-in yekun layihəsi (Sinif Jurnalı analitikası).',
    estimatedMinutes: 45,
    whyWeLearn:
      'İnternetdə gördüyün hər məhsul kataloqu, tələbə bazası və ya JSON cavabı iç-içə qurulub: bir siyahının içində onlarla obyekt (lüğət), hər lüğətin içində isə siyahılar var. Bu strukturları oxuyub-emal etməyi öyrəndikdə artıq real verilənlərlə işləyə bilirsən.',
    learningObjectives: [
      'Lüğətlərdən ibarət siyahı (`[{"ad": "Aysel", "bal": 95}, ...]`) qurmaq və dövrlə gəzmək',
      'Dəyəri siyahı olan lüğət (`{"Aysel": [80, 90, 100]}`) qurmaq və yeni element `append()` etmək',
      'Zəncirvari müraciəti (`sinif[0]["ballar"][1]`) soldan sağa addım-addım oxumaq',
      'Modul 5 layihəsində tələbə qeydlərini qəbul edib statistika və lideri hesablamaq',
    ],
    prerequisites: [
      'Dərs 5.1–5.4: `list`, `tuple`, `set`, `dict` və iç-içə dövrlər',
    ],
    simpleExplanationHeading: 'İç-içə struktur: qutunun içində qutu',
    simpleExplanation:
      'Siyahının elementi başqa bir siyahı və ya lüğət ola bilər. Lüğətin dəyəri də siyahı və ya başqa bir lüğət ola bilər.\n\n**İki ən məşhur qəlib:**\n1) **Lüğətlər siyahısı (cədvəl kimi):** `telebeler = [{"ad": "Aysel", "bal": 95}, {"ad": "Murad", "bal": 82}]`.\n2) **Siyahılar lüğəti (qruplaşdırma kimi):** `jurnal = {"Aysel": [90, 100], "Murad": [75, 85]}`.\n\nZəncirvari müraciət `telebeler[0]["ad"]` soldan sağa oxunur: əvvəl `telebeler[0]` 0-cı lüğəti (`{"ad": "Aysel", "bal": 95}`) verir, sonra `["ad"]` həmin lüğətdən `"Aysel"` dəyərini götürür.',
    analogy: {
      title: 'Analogiya: məktəb şkafı → qovluq → vərəqlər',
      scenario:
        'Şkafda nömrələnmiş rəflər var (siyahı). Hər rəfdə üzərində etiketlər ("ad", "qiymətlər") olan tələbə qovluğu (lüğət) durur. "Qiymətlər" cibinin içində isə imtahan ballarının siyahısı var.',
      technicalNote:
        'Python-da `a[0]["ballar"][2]` yazdıqda hər `[...]` bir pillə içəri girir: `list` → `dict` → `list` → `int`. Hansı pillədə hansı növ olduğunu bilsən, heç vaxt çaşmazsan.',
    },
    technicalHeading: 'Texniki izah: zəncirvari müraciət və qruplaşdırma şablonu',
    technicalExplanation:
      '1) **Lüğətlər siyahısını gəzmək:** `for t in telebeler:` yazdıqda `t` hər təkrarda bir lüğət olur (`t["ad"]`, `t["bal"]`).\n2) **Lüğətin içindəki siyahıya əlavə etmək:** əgər `jurnal` lüğətində `"Aysel"` açarı hələ yoxdursa, əvvəl `if ad not in jurnal: jurnal[ad] = []` ilə boş siyahı yaradırıq, sonra `jurnal[ad].append(bal)` çağırırıq.\n3) **Modul 5 Layihəsi (Sinif Jurnalı):** N sətirdə `<ad> <bal>` qeydləri gəlir (eyni tələbənin bir neçə balı ola bilər!). Hər tələbənin ballarını lüğətdəki siyahıya yığırıq, sonra hər tələbənin orta balını və ən yüksək orta bala sahib tələbəni tapırıq.',
    syntaxExample: {
      title: 'İç-içə struktura zəncirvari müraciət',
      filename: 'nested_data_sintaksis.py',
      code: code(
        'sinif = [',
        '    {"ad": "Aysel", "ballar": [90, 100]},',
        '    {"ad": "Murad", "ballar": [70, 80]},',
        ']',
        'print(sinif[0]["ad"])',
        'print(sinif[1]["ballar"][0])',
      ),
      expectedOutput: 'Aysel\n70',
    },
    examples: [
      {
        title: 'Nümunə 1: lüğətlər siyahısı (məhsul kataloqu)',
        filename: 'kataloq.py',
        code: code(
          'mehsullar = [',
          '    {"ad": "Kitab", "qiymet": 12, "stok": 5},',
          '    {"ad": "Qələm", "qiymet": 2, "stok": 0},',
          '    {"ad": "Dəftər", "qiymet": 4, "stok": 10},',
          ']',
          'umumi_deyer = 0',
          'for m in mehsullar:',
          '    if m["stok"] > 0:',
          '        print(f"Stokda var: {m[\'ad\']}")',
          '        umumi_deyer = umumi_deyer + m["qiymet"] * m["stok"]',
          'print("Anbar dəyəri:", umumi_deyer)',
        ),
        expectedOutput: 'Stokda var: Kitab\nStokda var: Dəftər\nAnbar dəyəri: 100',
        walkthroughIntro:
          'Hər `m` bir məhsul lüğətidir; `m["stok"] > 0` olanları seçib anbardakı ümumi dəyəri hesablayırıq.',
        steps: [
          { line: 7, note: '1-ci təkrar: Kitab (`stok=5 > 0`), `12 * 5 = 60` əlavə olunur.' },
          { line: 8, note: '2-ci təkrar: Qələm (`stok=0`), `if` şərti yalandır, ötürülür.' },
          { line: 10, note: '3-cü təkrar: Dəftər (`4 * 10 = 40`), cəm `60 + 40 = 100` olur.' },
        ],
      },
      {
        title: 'Nümunə 2: siyahılar lüğəti (tələbə ballarını qruplaşdırmaq)',
        filename: 'jurnal_qrup.py',
        code: code(
          'qeydler = [("Aysel", 90), ("Murad", 80), ("Aysel", 100)]',
          'jurnal = {}',
          'for ad, bal in qeydler:',
          '    if ad not in jurnal:',
          '        jurnal[ad] = []',
          '    jurnal[ad].append(bal)',
          'for ad, ballar in jurnal.items():',
          '    orta = sum(ballar) / len(ballar)',
          '    print(f"{ad}: {ballar} -> orta {orta}")',
        ),
        expectedOutput: 'Aysel: [90, 100] -> orta 95.0\nMurad: [80] -> orta 80.0',
        walkthroughIntro:
          'Aysel iki dəfə gəldiyi üçün onun bütün balları `jurnal["Aysel"]` siyahısına yığılır.',
        steps: [
          { line: 4, note: '`"Aysel"` ilk dəfə gələndə `jurnal["Aysel"] = []` boş siyahısı yaradılır, sonra `90` append edilir.' },
          { line: 6, note: '`"Aysel"` ikinci dəfə gələndə açar artıq var; mövcud siyahıya `100` append edilir (`[90, 100]`).' },
          { line: 8, note: 'Hər tələbə üçün `sum(ballar) / len(ballar)` ilə orta bal hesablanır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: siyahıya açarla, lüğətə sıra indeksi ilə müraciət etmək',
        description:
          'Xarici struktur siyahı olduğu halda `sinif["ad"]` yazmaq (`TypeError: list indices must be integers`).',
        wrongCode: code(
          'sinif = [{"ad": "Aysel"}]',
          'print(sinif["ad"])',
        ),
        expectedError: 'TypeError',
        whyItHappens:
          '`sinif` lüğət deyil, siyahıdır! Əvvəl siyahının neçənci elementi olduğunu (`sinif[0]`) göstərməli, sonra həmin lüğətin `"ad"` açarına müraciət etməlisən.',
        correctedCode: code(
          'sinif = [{"ad": "Aysel"}]',
          'print(sinif[0]["ad"])',
        ),
      },
      {
        title: 'Xəta 2: lüğətdə siyahı yaratmadan append() çağırmaq (KeyError)',
        description: 'Açar hələ lüğətdə yox ikən `jurnal[ad].append(bal)` yazmaq.',
        wrongCode: code('jurnal = {}', 'jurnal["Aysel"].append(90)'),
        expectedError: 'KeyError',
        whyItHappens:
          '`jurnal["Aysel"]` əvvəlcə mövcud olan dəyəri oxumağa çalışır. Açar olmadığı üçün `KeyError` verir. Əvvəl `if ad not in jurnal: jurnal[ad] = []` yazılmalıdır.',
        correctedCode: code(
          'jurnal = {}',
          'if "Aysel" not in jurnal:',
          '    jurnal["Aysel"] = []',
          'jurnal["Aysel"].append(90)',
          'print(jurnal)',
        ),
      },
    ],
    exercises: [
      {
        title: '2x2 cədvəlin (matrisin) bütün ədədlərinin cəmi',
        instructions:
          '2 sətir verilir, hər sətirdə boşluqla ayrılmış 2 tam ədəd var. Onları iç-içə siyahı (`[[a, b], [c, d]]`) kimi yığ və bütün 4 ədədin cəmini çap et.',
        starterCode: 'matris = []\n# 2 sətri oxuyub matris-ə əlavə et və bütün elementlərin cəmini tap\n',
        solutionCode: code(
          'matris = []',
          'for i in range(2):',
          '    h = input().split()',
          '    matris.append([int(h[0]), int(h[1])])',
          'cem = 0',
          'for setir in matris:',
          '    for x in setir:',
          '        cem = cem + x',
          'print(cem)',
        ),
        solutionExplanation:
          '`matris` iki alt-siyahıdan ibarətdir. İç-içə `for` dövrü əvvəl hər sətri, sonra sətrin içindəki hər ədədi gəzib `cem`-ə toplayır.',
        hints: [
          'Hər sətri `[int(h[0]), int(h[1])]` kimi `matris.append(...)` et.',
          'İç-içə dövrlə (`for setir in matris:` → `for x in setir:`) cəmi hesabla.',
        ],
        testCases: [
          { label: '1 2 / 3 4 → 10', stdinInput: '1 2\n3 4', expectedStdout: '10' },
          { label: '10 -5 / 0 8 → 13', stdinInput: '10 -5\n0 8', expectedStdout: '13' },
        ],
      },
      {
        title: 'Modul 5 Layihəsi: Sinif Jurnalı və Əlaçı Tələbə',
        instructions:
          'Əvvəl N (N ≥ 1), sonra N sətirdə `<ad> <bal>` (məsələn `Aysel 90`) daxil edilir. Eyni tələbənin adı bir neçə dəfə gələ bilər!\n1) Hər tələbənin bütün ballarını `jurnal` lüğətindəki siyahıya yığ (`{"Aysel": [90, 100], ...}`).\n2) Hər tələbə üçün ilk gəliş sırası ilə `<ad>: <orta>` çap et (`orta = round(sum(ballar) / len(ballar), 1)`).\n3) Ən sonda `Lider: <ad>` formatında ən yüksək orta bala sahib tələbənin adını çap et.',
        starterCode:
          'n = int(input())\njurnal = {}\n# 1) Balları jurnal[ad] siyahısına yığ\n# 2) Hər tələbənin round(orta, 1) dəyərini çap et və lideri tap\n',
        solutionCode: code(
          'n = int(input())',
          'jurnal = {}',
          'for i in range(n):',
          '    h = input().split()',
          '    ad = h[0]',
          '    bal = int(h[1])',
          '    if ad not in jurnal:',
          '        jurnal[ad] = []',
          '    jurnal[ad].append(bal)',
          'lider_ad = ""',
          'lider_orta = -1.0',
          'for ad, ballar in jurnal.items():',
          '    orta = round(sum(ballar) / len(ballar), 1)',
          '    print(f"{ad}: {orta}")',
          '    if orta > lider_orta:',
          '        lider_orta = orta',
          '        lider_ad = ad',
          'print(f"Lider: {lider_ad}")',
        ),
        solutionExplanation:
          '1-ci dövr `if ad not in jurnal: jurnal[ad] = []` şablonu ilə hər tələbənin ballarını öz siyahısına yığır. 2-ci dövr `jurnal.items()` ilə hər tələbənin ortalamasını `round(..., 1)` ilə hesablayıb çap edir və eyni anda `orta > lider_orta` müqayisəsi ilə lideri müəyyənləşdirir.',
        hints: [
          '`if ad not in jurnal: jurnal[ad] = []` yazdıqdan sonra `jurnal[ad].append(bal)` et.',
          '`orta = round(sum(ballar) / len(ballar), 1)` ilə ortalamanı tap və `lider_orta` ilə müqayisə et.',
        ],
        testCases: [
          {
            label: 'Aysel (90,100) və Murad (80) → Lider Aysel',
            stdinInput: '3\nAysel 90\nMurad 80\nAysel 100',
            expectedStdout: 'Aysel: 95.0\nMurad: 80.0\nLider: Aysel',
          },
          {
            label: 'Ləman bir neçə balla keçir',
            stdinInput: '4\nOrxan 70\nLəman 85\nOrxan 80\nLəman 95',
            expectedStdout: 'Orxan: 75.0\nLəman: 90.0\nLider: Ləman',
          },
          {
            label: 'Tək tələbə',
            stdinInput: '2\nNigar 80\nNigar 85',
            expectedStdout: 'Nigar: 82.5\nLider: Nigar',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Şəhərlərə görə tələbələri qruplaşdır',
      problem:
        'Əvvəl N, sonra N sətirdə `<ad> <şəhər>` verilir. Hər şəhərdə hansı tələbələrin yaşadığını lüğətdəki siyahılara yığ və hər şəhəri `<şəhər>: <ad1>, <ad2>` formatında çap et (`", ".join(adlar)` işlət).',
      verifyStdin: '3\nAysel Bakı\nMurad Gəncə\nLəman Bakı',
      solutionCode: code(
        'n = int(input())',
        'seherler = {}',
        'for i in range(n):',
        '    ad, seher = input().split()',
        '    if seher not in seherler:',
        '        seherler[seher] = []',
        '    seherler[seher].append(ad)',
        'for seher, adlar in seherler.items():',
        '    print(f"{seher}: {\', \'.join(adlar)}")',
      ),
      solutionExplanation:
        'Açar şəhər adı, dəyər isə həmin şəhərdəki tələbələrin ad siyahısıdır. Sonda `", ".join(adlar)` siyahını vergül və boşluqla birləşdirir.',
    },
    quiz: {
      title: 'Dərs 5.5 üzrə qısa test',
      description: 'İç-içə məlumat strukturlarını yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '90',
          ['80', 'Aysel'],
          '`d["Aysel"]` `[80, 90]` siyahısını verir, onun `[1]` indeksi isə `90`-dır.',
          0,
          'd = {"Aysel": [80, 90]}\nprint(d["Aysel"][1])',
        ),
        q(
          '`sinif = [{"ad": "Murad", "bal": 85}]` olduqda `"Murad"` dəyərinə necə çatırıq?',
          '`sinif[0]["ad"]`',
          ['`sinif["ad"][0]`', '`sinif[0][0]`'],
          '`sinif` siyahıdır (`[0]` birinci lüğəti verir), həmin lüğətin açarı isə `"ad"`-dır.',
          1,
        ),
        q(
          '`jurnal = {}` boş lüğətində `jurnal[ad]` siyahısına ilk dəfə element əlavə etməzdən əvvəl nə etmək lazımdır?',
          '`if ad not in jurnal: jurnal[ad] = []` ilə boş siyahı yaratmaq',
          ['Heç nə, Python özü avtomatik siyahı yaradır', '`jurnal = []` yazmaq'],
          'Adi `dict`-də olmayan açara müraciət `KeyError` verir; əvvəl həmin açar üçün boş siyahı yaradılmalıdır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Lüğətlər siyahısı (`[{"ad": ...}, ...]`) cədvəl sətirlərini, siyahılar lüğəti (`{"Bakı": [...]}`) isə qruplaşdırmanı təmsil edir.',
      'Zəncirvari müraciət (`a[0]["k"][1]`) həmişə soldan sağa addım-addım oxunur.',
      'Lüğətin içindəki siyahıya `append()` etməzdən əvvəl açarın mövcudluğunu yoxlayıb `[]` ilə başlat.',
    ],
    completionCriteria: [
      'İstənilən iç-içə siyahı/lüğət strukturunda lazımi elementə zəncirvari müraciət edə bilirəm',
      'Sinif Jurnalı layihəsini müstəqil şəkildə qurub testlərdən keçirə bilirəm',
      'Modul 5-in 4 əsas kolleksiyasını (`list`, `tuple`, `set`, `dict`) birlikdə işlədə bilirəm',
    ],
    nextLessonConnection:
      'Təbriklər, Modul 5 tamamlandı! Kodlarımız böyüdükcə eyni hesablamaları təkrar-təkrar yazmamaq və proqramı səliqəli müstəqil hissələrə bölmək lazım gəlir. Növbəti modulda (Modul 6) öz **Funksiyalarımızı (`def`, `return`)** yaratmağı öyrənəcəyik.',
  };

  return [lesson54, lesson55];
}
