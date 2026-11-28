import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module3LessonsPartB(moduleId: string): PedagogicalLessonSpec[] {
  const lesson33: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'daxili-sertler-ve-sertlerin-sirasi',
    title: '3.3 Daxili şərtlər və şərtlərin düzgün sırası',
    summary:
      'Şərtin içində şərt yazmaq, daxili `if` ilə `and`-in fərqi, `elif` zəncirinin işləmə qaydası və ən çox rast gəlinən sətir-boşluq (indentation) xətaları.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Real qərarlar pilləlidir: əvvəl PIN-i yoxlayırsınız, PIN düzgündürsə balansı yoxlayırsınız. Hər pillənin ayrı cavabı var. Bunu yazmaq üçün şərtin içində şərt (daxili şərt) lazımdır.',
    learningObjectives: [
      'Daxili (nested) `if` yazmaq və hansı `else`-in hansı `if`-ə aid olduğunu görmək',
      'Daxili `if` ilə `and`-in nə vaxt eyni, nə vaxt fərqli nəticə verdiyini bilmək',
      'Ayrı `if`-lər ilə `if/elif/else` zəncirinin fərqini izah etmək',
      'Şərtləri düzgün sırada yazmaq',
      'Məsələni şərt cədvəli ilə planlaşdırmaq',
    ],
    prerequisites: [
      'Dərs 2.3: `if`, `elif`, `else` və 4 boşluqlu blok',
      'Dərs 3.2: `and`, `or`, `not`',
    ],
    simpleExplanationHeading: 'Şərtin içində şərt',
    simpleExplanation:
      'Bəzi qərarlar bir neçə pillədən ibarətdir. Məsələn bankomatda əvvəl **PIN düzgündürmü?** — düzgündürsə, sonra **balans kifayətdirmi?** Birinci sualın cavabı "xeyr" olarsa, ikinci sualı verməyin mənası yoxdur. Python-da bunu `if`-in içinə başqa `if` yazaraq edirik. Buna **daxili şərt** (nested if) deyilir. Daxili blok daha çox içəridən (8 boşluq) yazılır.',
    analogy: {
      title: 'Analogiya: hava limanında yoxlama',
      scenario:
        'Əvvəl pasportunuz yoxlanır. Pasport düzgün deyilsə, daha irəli keçmirsiniz. Pasport düzgündürsə, sonra bilet yoxlanır. Bilet də düzgündürsə, təyyarəyə minirsiniz. Hər yoxlama əvvəlkinin içindədir.',
      technicalNote:
        'Analogiyada yoxlamalar ardıcıl baş verir. Python-da isə daxili `if` yalnız xarici şərt `True` olduqda belə yoxlanılır; xarici şərt `False` olarsa daxili şərt heç hesablanmır.',
    },
    technicalHeading: 'Daxili şərtlər Python-da necə işləyir?',
    technicalExplanation:
      'Daxili `if` xarici `if` blokunun içində, daha çox içəridən yazılır. Python blokları yalnız içəri yazılış səviyyəsinə görə ayırır. Hər `else` və `elif` özündən əvvəl eyni səviyyədə yazılmış ən yaxın `if`-ə aiddir; buna görə `else`-in boşluq sayı çox vacibdir. Əgər yalnız iki şərtin hər ikisi doğru olanda nə isə etmək lazımdırsa, daxili `if` əvəzinə `if A and B:` yazmaq olar — nəticə eynidir. Amma hər şərtin pozulması üçün AYRI mesaj lazımdırsa (PIN səhvdir / balans yoxdur), daxili `if` və ya `elif` zənciri daha uyğundur. `if/elif/else` zəncirində isə Python yuxarıdan aşağı yoxlayır, ilk `True` şərtin blokunu işlədir və qalanını atlayır. Ayrı yazılmış `if`-lər isə hər biri müstəqil yoxlanır.',
    syntaxExample: {
      title: 'Daxili şərtin sintaksisi',
      filename: 'sintaksis_daxili.py',
      code: code(
        'yas = 20',
        'bilet_var = True',
        'if yas >= 18:',
        '    if bilet_var:',
        '        print("Daxil ola bilərsiniz")',
        '    else:',
        '        print("Bilet alın")',
        'else:',
        '    print("18 yaşdan kiçiklər daxil ola bilməz")',
      ),
      expectedOutput: 'Daxil ola bilərsiniz',
    },
    examples: [
      {
        title: 'Nümunə 1: daxili şərt addım-addım',
        filename: 'daxili_1.py',
        code: code(
          'yas = 20',
          'bilet_var = False',
          'if yas >= 18:',
          '    if bilet_var:',
          '        print("Daxil ola bilərsiniz")',
          '    else:',
          '        print("Bilet alın")',
          'else:',
          '    print("18 yaşdan kiçiklər daxil ola bilməz")',
        ),
        expectedOutput: 'Bilet alın',
        walkthroughIntro: 'Burada bilet yoxdur. Python hansı yolla gedir?',
        steps: [
          { line: 3, note: '`yas >= 18` → `True`. Xarici `if` bloku işləyir.' },
          { line: 4, note: 'Daxili şərt: `bilet_var` → `False`. Daxili `if` bloku (5-ci sətir) atlanır.' },
          { line: 6, note: 'Daxili `else` işləyir (4 boşluqla yazılıb, ona görə daxili `if`-ə aiddir): ekrana `Bilet alın` çıxır.' },
          { line: 8, note: 'Xarici `else` atlanır, çünki xarici şərt `True` idi.' },
        ],
      },
      {
        title: 'Nümunə 2: ayrı if-lər və elif fərqi',
        filename: 'if_elif_ferqi.py',
        code: code(
          'bal = 85',
          'print("Ayrı if-lər:")',
          'if bal >= 50:',
          '    print("Keçdi")',
          'if bal >= 80:',
          '    print("Əla")',
          'print("if/elif:")',
          'if bal >= 80:',
          '    print("Əla")',
          'elif bal >= 50:',
          '    print("Keçdi")',
        ),
        expectedOutput: 'Ayrı if-lər:\nKeçdi\nƏla\nif/elif:\nƏla',
        walkthroughIntro: 'Eyni `bal` ilə iki yazılış fərqli nəticə verir.',
        steps: [
          { line: 3, note: 'Ayrı `if`: `85 >= 50` doğrudur, `Keçdi` yazılır.' },
          { line: 5, note: 'Ayrı ikinci `if` müstəqil yoxlanır: `85 >= 80` doğrudur, `Əla` da yazılır. İki mesaj çıxdı.' },
          { line: 8, note: '`if/elif` zənciri: `85 >= 80` doğrudur, `Əla` yazılır.' },
          { line: 10, note: '`elif` yoxlanmır, çünki zəncirdə artıq bir blok işləyib. Yalnız bir mesaj çıxdı.' },
        ],
      },
      {
        title: 'Nümunə 3: qiymət pilləsi (elif zənciri)',
        filename: 'qiymet.py',
        code: code(
          'bal = 85',
          'if bal >= 90:',
          '    qiymet = "A"',
          'elif bal >= 80:',
          '    qiymet = "B"',
          'elif bal >= 70:',
          '    qiymet = "C"',
          'elif bal >= 50:',
          '    qiymet = "D"',
          'else:',
          '    qiymet = "F"',
          'print(f"Bal: {bal}, qiymət: {qiymet}")',
        ),
        expectedOutput: 'Bal: 85, qiymət: B',
        walkthroughIntro: 'Şərtlər ən yüksək pillədən başlayır; `85` üçün hansı blok işləyir?',
        steps: [
          { line: 2, note: '`85 >= 90` yalandır, keçirik.' },
          { line: 4, note: '`85 >= 80` doğrudur: `qiymet = "B"` yazılır. Zəncirin qalanı (70, 50, else) yoxlanmır.' },
          { line: 12, note: 'f-string `bal` və `qiymet` dəyərlərini mətnə yazır.' },
        ],
      },
      {
        title: 'Nümunə 4: bankomat — pilləli yoxlama',
        filename: 'bankomat.py',
        code: code(
          'duzgun_pin = "1234"',
          'daxil_edilen = "1234"',
          'balans = 100',
          'mebleg = 150',
          'if daxil_edilen == duzgun_pin:',
          '    if mebleg <= balans:',
          '        balans = balans - mebleg',
          '        print("Pul verildi. Qalıq:", balans)',
          '    else:',
          '        print("Balans kifayət etmir")',
          'else:',
          '    print("PIN səhvdir")',
        ),
        expectedOutput: 'Balans kifayət etmir',
        walkthroughIntro: 'PIN düzgündür, amma məbləğ balansdan çoxdur.',
        steps: [
          { line: 5, note: 'PIN-lər bərabərdir (`"1234" == "1234"`) → `True`, xarici blok işləyir.' },
          { line: 6, note: '`150 <= 100` yalandır, daxili `if` bloku (7–8-ci sətir) atlanır.' },
          { line: 10, note: 'Daxili `else` işləyir: `Balans kifayət etmir`.' },
          { line: 12, note: 'Xarici `else` (PIN səhvdir) işləmir, çünki PIN düzgün idi.' },
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Şərt cədvəli ilə planlaşdırın',
        text: 'Kod yazmazdan əvvəl kağıza yazın: hansı hallar var və hər birində nə çap olunmalıdır? Bankomat üçün: PIN səhv → "PIN səhvdir"; PIN düzgün və məbləğ ≤ balans → "Pul verildi"; PIN düzgün və məbləğ > balans → "Balans kifayət etmir". Hər hal üçün bir test seçin və kodu onlarla yoxlayın.',
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: else-in yanlış səviyyədə yazılması',
        description:
          'Xəta mesajı çıxmır, amma 15 yaşlı istifadəçiyə "Bilet alın" yazılır, halbuki o ümumiyyətlə daxil ola bilməz.',
        wrongCode: code(
          'yas = 15',
          'bilet_var = True',
          'if yas >= 18:',
          '    if bilet_var:',
          '        print("Daxil ola bilərsiniz")',
          'else:',
          '    print("Bilet alın")',
        ),
        whyItHappens:
          'Bu `else` heç boşluqsuz yazılıb, yəni xarici `if yas >= 18:`-ə aiddir, daxili `if bilet_var:`-a yox. Yaş 15 olduğu üçün xarici şərt yalandır və `else` işləyir. Niyyət isə `else`-in daxili `if`-ə aid olması idi.',
        correctedCode: code(
          'yas = 15',
          'bilet_var = True',
          'if yas >= 18:',
          '    if bilet_var:',
          '        print("Daxil ola bilərsiniz")',
          '    else:',
          '        print("Bilet alın")',
          'else:',
          '    print("18 yaşdan kiçiklər daxil ola bilməz")',
        ),
      },
      {
        title: 'Xəta 2: blokun içində uyğunsuz boşluq (IndentationError)',
        description: 'Eyni blokun sətirləri müxtəlif sayda boşluqla yazılıb.',
        wrongCode: code('x = 5', 'if x > 3:', '    print("a")', '  print("b")'),
        expectedError: 'IndentationError',
        whyItHappens:
          'Python blokun sətirlərinin eyni səviyyədə olmasını tələb edir. 4 boşluqdan sonra 2 boşluqla yazılan sətir heç bir əvvəlki səviyyəyə uyğun gəlmir.',
        correctedCode: code('x = 5', 'if x > 3:', '    print("a")', '    print("b")'),
      },
      {
        title: 'Xəta 3: elif əvəzinə ayrı if yazmaq',
        description: '95 bal üçün həm A, həm B çıxır — xəta mesajı yoxdur, amma nəticə yanlışdır.',
        wrongCode: code(
          'bal = 95',
          'if bal >= 90:',
          '    print("A")',
          'if bal >= 80:',
          '    print("B")',
        ),
        whyItHappens:
          'Ayrı yazılmış `if`-lər bir-birindən asılı deyil, hər biri yoxlanır. `95 >= 90` də, `95 >= 80` də doğrudur. Yalnız bir cavab lazım olanda `elif` istifadə edin.',
        correctedCode: code(
          'bal = 95',
          'if bal >= 90:',
          '    print("A")',
          'elif bal >= 80:',
          '    print("B")',
        ),
      },
    ],
    exercises: [
      {
        title: 'Müsbət, mənfi, yoxsa sıfır?',
        instructions:
          'Tam ədəd oxuyun. Ədəd 0-dan böyükdürsə `Müsbət`, 0-dan kiçikdirsə `Mənfi`, əks halda `Sıfır` çap edin.',
        starterCode: 'n = int(input())\n\n# if / elif / else ilə yazın\n',
        solutionCode: code(
          'n = int(input())',
          'if n > 0:',
          '    print("Müsbət")',
          'elif n < 0:',
          '    print("Mənfi")',
          'else:',
          '    print("Sıfır")',
        ),
        solutionExplanation:
          'Üç hal var və biri-birini istisna edir, ona görə `if/elif/else` uyğundur. Sonuncu hal üçün şərt yazmaq lazım deyil: ədəd nə müsbət, nə mənfi deyilsə, deməli sıfırdır — `else` bunu tutur.',
        hints: ['`if n > 0` ilə başlayın.', 'Sıfır üçün ayrıca şərt yazmayın, `else` kifayətdir.'],
        testCases: [
          { label: '5 → Müsbət', stdinInput: '5', expectedStdout: 'Müsbət' },
          { label: '-3 → Mənfi', stdinInput: '-3', expectedStdout: 'Mənfi' },
          { label: '0 → Sıfır', stdinInput: '0', expectedStdout: 'Sıfır' },
        ],
      },
      {
        title: 'Kino bileti: yaş və tələbə kartı',
        instructions:
          'Əvvəl yaş (tam ədəd), sonra tələbə kartı barədə cavab (`beli` və ya `xeyr`) oxuyun (hər biri ayrı sətirdə). Qayda: yaş 12-dən kiçikdirsə bilet 5 AZN; əks halda tələbə kartı varsa 7 AZN, yoxdursa 10 AZN. `Qiymət: <məbləğ> AZN` çap edin.',
        starterCode: 'yas = int(input())\nkart = input()\n\n# Daxili şərt istifadə edin\n',
        solutionCode: code(
          'yas = int(input())',
          'kart = input()',
          'if yas < 12:',
          '    qiymet = 5',
          'else:',
          '    if kart == "beli":',
          '        qiymet = 7',
          '    else:',
          '        qiymet = 10',
          'print("Qiymət:", qiymet, "AZN")',
        ),
        solutionExplanation:
          'Əvvəl yaşa baxırıq: uşaq üçün kart sualı əhəmiyyətsizdir, ona görə kart yalnız `else` bloku daxilində yoxlanır — bu daxili şərtdir. `qiymet` dəyişəni hər halda dəyər alır və sonda bir yerdə çap olunur; belə yazmaq `print`-i təkrarlamaqdan yaxşıdır.',
        hints: [
          'Əvvəl `yas < 12` yoxlayın. Qalan halda ikinci sualı daxili `if` ilə verin.',
          'Hər halda `qiymet` dəyişəninə dəyər yazın, sonda bir `print` ilə çıxarın.',
        ],
        testCases: [
          { label: '8 yaş → 5 AZN', stdinInput: '8\nxeyr', expectedStdout: 'Qiymət: 5 AZN' },
          { label: '20 yaş, kart var → 7 AZN', stdinInput: '20\nbeli', expectedStdout: 'Qiymət: 7 AZN' },
          { label: '30 yaş, kart yox → 10 AZN', stdinInput: '30\nxeyr', expectedStdout: 'Qiymət: 10 AZN' },
          { label: '8 yaş, kart var → 5 AZN (kart əhəmiyyətsiz)', stdinInput: '8\nbeli', expectedStdout: 'Qiymət: 5 AZN', isHidden: true },
        ],
      },
      {
        title: 'Bankomat',
        instructions:
          'Düzgün PIN `1234`-dür. Üç sətir oxuyun: daxil edilən PIN (mətn), balans (tam ədəd), çəkiləcək məbləğ (tam ədəd). Qaydalar: PIN səhvdirsə `PIN səhvdir`; məbləğ 0 və ya mənfidirsə `Məbləğ düzgün deyil`; məbləğ balansdan çoxdursa `Balans kifayət etmir`; əks halda `Pul verildi. Qalıq: <qalıq>`.',
        starterCode: 'pin = input()\nbalans = int(input())\nmebleg = int(input())\n\n# Əvvəl PIN-i, sonra məbləği yoxlayın\n',
        solutionCode: code(
          'pin = input()',
          'balans = int(input())',
          'mebleg = int(input())',
          'if pin != "1234":',
          '    print("PIN səhvdir")',
          'elif mebleg <= 0:',
          '    print("Məbləğ düzgün deyil")',
          'elif mebleg > balans:',
          '    print("Balans kifayət etmir")',
          'else:',
          '    print("Pul verildi. Qalıq:", balans - mebleg)',
        ),
        solutionExplanation:
          'Şərtlər sıra ilə yoxlanır: əvvəl PIN, sonra məbləğin özü düzgündürmü (mənfi məbləğ mənasızdır), sonra balans. Sıra əhəmiyyətlidir: məbləğ mənfi olduqda `mebleg > balans` doğru olmazdı və səhv şəkildə pul verilə bilərdi. Burada daxili şərt əvəzinə düz `elif` zənciri istifadə etdik — hər halın şərti əvvəlkilərin yalan olduğunu artıq bildiyi üçün bu qısa və oxunaqlıdır. Dərsdəki daxili şərt versiyası da düzgün olardı; seçim oxunaqlılıqdan asılıdır.',
        hints: [
          'Şərtlərin sırası vacibdir: əvvəl PIN, sonra məbləğin müsbət olması, sonra balans.',
          'Qalığı `balans - mebleg` ilə hesablayın.',
        ],
        testCases: [
          { label: 'Düzgün: PIN 1234, 100, 40 → qalıq 60', stdinInput: '1234\n100\n40', expectedStdout: 'Pul verildi. Qalıq: 60' },
          { label: 'PIN səhv', stdinInput: '0000\n100\n40', expectedStdout: 'PIN səhvdir' },
          { label: 'Balans az', stdinInput: '1234\n100\n150', expectedStdout: 'Balans kifayət etmir' },
          { label: 'Mənfi məbləğ', stdinInput: '1234\n100\n-5', expectedStdout: 'Məbləğ düzgün deyil', isHidden: true },
          { label: 'Bütün balans', stdinInput: '1234\n100\n100', expectedStdout: 'Pul verildi. Qalıq: 0', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Üçbucağın növü',
      problem:
        'Üç tərəf oxuyun (tam ədədlər). Əvvəl üçbucağın mümkün olub-olmadığını yoxlayın (3.2-dəki qayda): mümkün deyilsə `Mümkün deyil` çap edin. Mümkündürsə növünü müəyyən edin: üç tərəf bərabərdirsə `Bərabərtərəfli`, iki tərəf bərabərdirsə `Bərabəryanlı`, heç biri bərabər deyilsə `Müxtəlifyanlı`. Düşünün: hansı yoxlamanı əvvəl etmək lazımdır və niyə? Daxili şərt, yoxsa `elif` zənciri?',
      verifyStdin: '3\n4\n5',
      solutionCode: code(
        'a = int(input())',
        'b = int(input())',
        'c = int(input())',
        'if a + b > c and a + c > b and b + c > a:',
        '    if a == b and b == c:',
        '        print("Bərabərtərəfli")',
        '    elif a == b or b == c or a == c:',
        '        print("Bərabəryanlı")',
        '    else:',
        '        print("Müxtəlifyanlı")',
        'else:',
        '    print("Mümkün deyil")',
      ),
      solutionExplanation:
        'Mümkünlük yoxlaması xaricdə olmalıdır, çünki mümkün olmayan üçbucağın növü barədə danışmaq mənasızdır — bu daxili şərt üçün klassik səbəbdir. Daxili hissədə `elif` zənciri sıraya görə işləyir: əvvəl ən dar hal (üç bərabər), sonra daha geniş hal (hər hansı iki bərabər). Sıranı dəyişsək, `5, 5, 5` bərabəryanlı kimi çıxardı, çünki iki tərəfin bərabərliyi şərti də doğrudur. Testlər: `3,4,5` → Müxtəlifyanlı; `5,5,5` → Bərabərtərəfli; `5,5,8` → Bərabəryanlı; `1,2,3` → Mümkün deyil.',
    },
    quiz: {
      title: '3.3 Bilik yoxlaması: daxili şərtlər',
      description: 'Daxili şərtlərin və şərt zəncirinin nəticəsini izləyin.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          'Bilet alın',
          ['Daxil ola bilərsiniz', 'Heç nə çıxarmır'],
          'Xarici şərt (`yas >= 18`) doğrudur, daxili şərt isə (`bilet_var`) yalandır. Daxili `else` işləyir.',
          0,
          'yas = 20\nbilet_var = False\nif yas >= 18:\n    if bilet_var:\n        print("Daxil ola bilərsiniz")\n    else:\n        print("Bilet alın")',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'B',
          ['A', 'A və B ikisi də'],
          '`bal = 85` olduğu üçün `85 >= 90` yalandır, ona görə `A` çap olunmur. `elif bal >= 80` doğrudur, `B` çap olunur. `elif` zəncirində ilk doğru şərtdən sonra qalanları yoxlanmır.',
          1,
          'bal = 85\nif bal >= 90:\n    print("A")\nelif bal >= 80:\n    print("B")',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'Keçdi\nƏla',
          ['Keçdi', 'Əla'],
          'Ayrı yazılmış `if`-lər müstəqildir: `85 >= 50` və `85 >= 80` ikisi də doğrudur, ona görə iki mesaj çıxır.',
          2,
          'bal = 85\nif bal >= 50:\n    print("Keçdi")\nif bal >= 80:\n    print("Əla")',
        ),
      ],
    },
    keyTakeaways: [
      'Daxili `if` yalnız xarici şərt doğru olduqda yoxlanılır.',
      '`else` özündən əvvəl eyni səviyyədə olan `if`-ə aiddir: boşluq sayı mənanı dəyişir.',
      'Yalnız bir cavab lazımdırsa `if/elif/else`, bir neçə müstəqil yoxlama lazımdırsa ayrı `if`-lər yazın.',
      'Şərtləri dardan genişə doğru düzün və kağız üzərində şərt cədvəli çəkin.',
    ],
    completionCriteria: [
      'Hər `else`-in hansı `if`-ə aid olduğunu göstərə bilirəm',
      'Ayrı `if` ilə `elif` fərqini nümunə ilə izah edə bilirəm',
      'Pilləli yoxlamanı (PIN → balans) özüm yaza bilirəm',
    ],
    nextLessonConnection:
      'Növbəti dərs bu modulun layihəsidir: mətn metodları, `len()`, `and/or`, `in` və `elif` zəncirini bir yerə yığıb qeydiyyat formasının parol yoxlayıcısını yazacaqsınız.',
  };

  const lesson34: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 4,
    slug: 'modul-3-layihe-qeydiyyat-yoxlayicisi',
    title: '3.4 Modul layihəsi: Qeydiyyat formasının yoxlayıcısı',
    summary:
      'Modul 3-ün layihəsi: istifadəçi adı və parolu yoxlayan proqram. Məsələni addımlara bölmək, qaydaları düzgün sırada yoxlamaq, sərhəd hallarını test etmək.',
    estimatedMinutes: 40,
    whyWeLearn:
      'Hər sayt qeydiyyatda istifadəçi adı və parolu yoxlayır. Bu layihədə indiyə qədər öyrəndiyiniz mətn metodlarını və şərtləri real bir məsələdə birləşdirirsiniz. Daha vacibi: məsələni özünüz kiçik addımlara bölməyi və planlamağı məşq edirsiniz.',
    learningObjectives: [
      'Uzun məsələni sıralı qaydalara bölmək',
      '`strip()`, `lower()`, `len()`, `in`, `!=` və `elif` zəncirini birlikdə istifadə etmək',
      'Qaydaların sırasının nəticəyə təsirini izah etmək',
      'Sərhəd hallarını (tam 8 simvol, boş ad) test etmək',
    ],
    prerequisites: [
      'Dərs 3.1: mətn metodları, `len()`, `in`',
      'Dərs 3.2: `and`, `or`, `not`',
      'Dərs 3.3: `elif` zənciri',
    ],
    simpleExplanationHeading: 'Layihənin məsələsi',
    simpleExplanation:
      'Qeydiyyat formasına üç məlumat daxil edilir: istifadəçi adı, parol və parolun təkrarı. Proqram bu məlumatları qaydalar üzrə yoxlayır və ilk pozulan qaydanı bildirir. Hamısı düzgündürsə qeydiyyat uğurlu olur. Bu mürəkkəb görünə bilər, amma əslində beş sadə qaydadır — hər birini ayrıca həll edib birləşdirəcəyik.',
    analogy: {
      title: 'Analogiya: təhlükəsizlik yoxlama xətti',
      scenario:
        'Hava limanında yoxlama məntəqələri ardıcıl düzülüb. Birinci məntəqədə problem tapılsa, sizi dərhal saxlayırlar, qalan məntəqələrə keçməzsiniz. Bizim proqramda da qaydalar ardıcıl yoxlanır və ilk pozulan qayda barədə mesaj verilir.',
      technicalNote:
        'Bu `if/elif/else` zənciri ilə tam üst-üstə düşür: Python ilk doğru şərtdə dayanır. Fərq: analogiyada məntəqələr "keçir", bizdə isə şərt "pozuntu varmı?" sualına cavab verir.',
    },
    technicalHeading: 'Layihənin tələbləri və yanaşma',
    technicalExplanation:
      '**Tələblər.** Üç sətir oxunur: `ad`, `parol`, `tekrar`. İstifadəçi adı əvvəl `strip()` ilə təmizlənir. Qaydalar bu sırayla yoxlanır, ilk pozulan qayda üçün mesaj çap olunur: (1) ad boşdursa `Xəta: ad boş ola bilməz`; (2) parol 8 simvoldan qısadırsa `Xəta: parol ən azı 8 simvol olmalıdır`; (3) parolun içində istifadəçi adı (böyük/kiçik hərfə baxmadan) varsa `Xəta: parol istifadəçi adını ehtiva etməməlidir`; (4) parol ilə təkrar eyni deyilsə `Xəta: parollar uyğun gəlmir`; (5) hamısı düzgündürsə `Qeydiyyat uğurludur: <ad>`. **Yanaşma.** Hər qaydanı bir şərt kimi yazın: (1) `len(ad) == 0`; (2) `len(parol) < 8`; (3) `ad.lower() in parol.lower()`; (4) `parol != tekrar`. Sonra bunları `elif` zənciri ilə birləşdirin. **Niyə bu sıra?** Boş ad yoxlaması 3-cü qaydadan əvvəl olmalıdır: boş mətn `""` istənilən mətnin içində var sayılır (`"" in "abc"` `True`-dur), ona görə sıranı dəyişsək boş ad səhv mesajla nəticələnərdi.',
    syntaxExample: {
      title: 'İpucu: qaydaların ayrı-ayrı yoxlanması',
      filename: 'ayri_qaydalar.py',
      code: code(
        'ad = "Aysel"',
        'parol = "MyAyselPass1"',
        'print(len(ad) == 0)',
        'print(len(parol) < 8)',
        'print(ad.lower() in parol.lower())',
        'print("" in "abc")',
      ),
      expectedOutput: 'False\nFalse\nTrue\nTrue',
    },
    examples: [
      {
        title: 'Nümunə: tək qayda — parolun uzunluğu',
        filename: 'uzunluq_qaydasi.py',
        code: code(
          'parol = "abc123"',
          'if len(parol) < 8:',
          '    print("Xəta: parol ən azı 8 simvol olmalıdır")',
          'else:',
          '    print("Uzunluq qaydası keçdi")',
        ),
        expectedOutput: 'Xəta: parol ən azı 8 simvol olmalıdır',
        walkthroughIntro: 'Layihəni bir qaydadan başlayaraq böyüdürük.',
        steps: [
          { line: 1, note: '`"abc123"` mətnində 6 simvol var.' },
          { line: 2, note: '`len(parol) < 8` → `6 < 8` → `True`. Birinci blok işləyir.' },
          { line: 3, note: 'Xəta mesajı çap olunur.' },
        ],
      },
      {
        title: 'Nümunə: iki qaydanı elif ilə birləşdirmək',
        filename: 'iki_qayda.py',
        code: code(
          'ad = "Ali"',
          'parol = "12345678"',
          'if len(ad) == 0:',
          '    print("Xəta: ad boş ola bilməz")',
          'elif len(parol) < 8:',
          '    print("Xəta: parol ən azı 8 simvol olmalıdır")',
          'else:',
          '    print("Hələlik düzgün")',
        ),
        expectedOutput: 'Hələlik düzgün',
        walkthroughIntro: '`12345678` tam 8 simvoldur — sərhəd halı.',
        steps: [
          { line: 3, note: '`len("Ali") == 0` → `3 == 0` → `False`.' },
          { line: 5, note: '`len(parol) < 8` → `8 < 8` → `False`. Tam 8 simvol qəbul olunur, çünki qayda "8-dən az" deyil, "ən azı 8" idi.' },
          { line: 7, note: 'Heç bir xəta yoxdur, `else` işləyir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: qaydaların sırası',
        description: 'Boş ad yoxlamasını sona qoymaq.',
        wrongCode: code(
          'ad = ""',
          'parol = "abcdefgh"',
          'if ad.lower() in parol.lower():',
          '    print("Xəta: parol istifadəçi adını ehtiva etməməlidir")',
          'elif len(ad) == 0:',
          '    print("Xəta: ad boş ola bilməz")',
        ),
        whyItHappens:
          'Boş mətn `""` istənilən mətnin içində var sayılır, ona görə `"" in "abcdefgh"` `True`-dur. Boş ad səhv mesajla ("parol adı ehtiva edir") nəticələnir. Daha spesifik və əsas qaydanı əvvəl yoxlamaq lazımdır.',
        correctedCode: code(
          'ad = ""',
          'parol = "abcdefgh"',
          'if len(ad) == 0:',
          '    print("Xəta: ad boş ola bilməz")',
          'elif ad.lower() in parol.lower():',
          '    print("Xəta: parol istifadəçi adını ehtiva etməməlidir")',
        ),
      },
      {
        title: 'Xəta 2: adı təmizləməmək',
        description: 'İstifadəçi adın sonuna təsadüfən boşluq qoyur.',
        wrongCode: code('ad = "Aysel "', 'parol = "MyAyselPass1"', 'print(ad.lower() in parol.lower())'),
        whyItHappens:
          '`"aysel "` (sonunda boşluq) parolda tapılmır, çünki parolda həmin boşluq yoxdur. Nəticə `False` çıxır və pozuntu aşkarlanmır. Ad əvvəl `strip()` ilə təmizlənməlidir.',
        correctedCode: code('ad = "Aysel "', 'ad = ad.strip()', 'parol = "MyAyselPass1"', 'print(ad.lower() in parol.lower())'),
      },
    ],
    exercises: [
      {
        title: 'Layihə: Qeydiyyat yoxlayıcısı',
        instructions:
          'Üç sətir oxuyun (`input()`, sual mətni olmadan): istifadəçi adı, parol, parolun təkrarı. İstifadəçi adını `strip()` ilə təmizləyin. Qaydaları BU SIRA ilə yoxlayın və yalnız ilk pozulan qaydanın mesajını çap edin: (1) ad boşdur → `Xəta: ad boş ola bilməz`; (2) parol 8 simvoldan qısadır → `Xəta: parol ən azı 8 simvol olmalıdır`; (3) ad (böyük/kiçik hərfə baxmadan) parolun içindədir → `Xəta: parol istifadəçi adını ehtiva etməməlidir`; (4) parol təkrardan fərqlidir → `Xəta: parollar uyğun gəlmir`; (5) hər şey düzgündür → `Qeydiyyat uğurludur: <təmizlənmiş ad>`.',
        starterCode: 'ad = input().strip()\nparol = input()\ntekrar = input()\n\n# Qaydaları elif zənciri ilə yazın\n',
        solutionCode: code(
          'ad = input().strip()',
          'parol = input()',
          'tekrar = input()',
          'if len(ad) == 0:',
          '    print("Xəta: ad boş ola bilməz")',
          'elif len(parol) < 8:',
          '    print("Xəta: parol ən azı 8 simvol olmalıdır")',
          'elif ad.lower() in parol.lower():',
          '    print("Xəta: parol istifadəçi adını ehtiva etməməlidir")',
          'elif parol != tekrar:',
          '    print("Xəta: parollar uyğun gəlmir")',
          'else:',
          '    print("Qeydiyyat uğurludur:", ad)',
        ),
        solutionExplanation:
          'Plan: dörd pozuntu şərti və bir uğur halı → `elif` zənciri. `input().strip()` birinci sətri oxuyub dərhal təmizləyir (metod zənciri). (1) `len(ad) == 0` ən əvvəldə olmalıdır, çünki boş mətn hər mətnin içində var sayılır. (2) `len(parol) < 8` — tam 8 simvol keçir (sərhəd). (3) `ad.lower() in parol.lower()` böyük/kiçik hərfi nəzərə almır. (4) `parol != tekrar` — parollar məhz eyni olmalıdır, burada hərf həssaslığı qalır. `else` yalnız bütün qaydalar keçəndə işləyir. Ən çox yanılan yer: sərhəd (8 simvol) və sıra.',
        hints: [
          'Hər qaydanı ayrıca şərt kimi yazın, sonra `if ... elif ... elif ... else` ilə birləşdirin.',
          'Şərtlər: `len(ad) == 0`, `len(parol) < 8`, `ad.lower() in parol.lower()`, `parol != tekrar`.',
          'Boş ad yoxlaması ən əvvəldə olmalıdır. Niyə? `"" in "abc"` nə verir?',
        ],
        testCases: [
          { label: 'Boş ad', stdinInput: '\nabcdefgh\nabcdefgh', expectedStdout: 'Xəta: ad boş ola bilməz' },
          { label: 'Qısa parol', stdinInput: 'Aysel\nabc123\nabc123', expectedStdout: 'Xəta: parol ən azı 8 simvol olmalıdır' },
          { label: 'Parol adı ehtiva edir', stdinInput: 'Aysel\nMyAyselPass1\nMyAyselPass1', expectedStdout: 'Xəta: parol istifadəçi adını ehtiva etməməlidir' },
          { label: 'Parollar uyğun gəlmir', stdinInput: 'Aysel\nGizli2026X\ngizli2026x', expectedStdout: 'Xəta: parollar uyğun gəlmir' },
          { label: 'Uğurlu (adda boşluqlar silinir)', stdinInput: '  Aysel \nGizli2026X\nGizli2026X', expectedStdout: 'Qeydiyyat uğurludur: Aysel' },
          { label: 'Sərhəd: tam 8 simvol', stdinInput: 'Ali\n12345678\n12345678', expectedStdout: 'Qeydiyyat uğurludur: Ali', isHidden: true },
          { label: 'Sərhəd: 7 simvol', stdinInput: 'Ali\n1234567\n1234567', expectedStdout: 'Xəta: parol ən azı 8 simvol olmalıdır', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Əlavə çətinlik: parolun gücü',
      problem:
        'Layihəni genişləndirin: bütün qaydalar keçdikdən sonra parolun gücünü də bildirin. Parol 12 və ya daha çox simvoldursa `Güclü parol`, 10–11 simvoldursa `Orta parol`, əks halda (8–9) `Zəif parol` yazın. Bu mesaj `Qeydiyyat uğurludur: <ad>` sətrindən sonra ayrıca sətirdə çıxsın. Düşünün: bu yeni yoxlama hansı şərtin içində olmalıdır — `else` blokunun içində, yoxsa ondan sonra? Niyə?',
      verifyStdin: 'Aysel\nGizli2026XYZ\nGizli2026XYZ',
      solutionCode: code(
        'ad = input().strip()',
        'parol = input()',
        'tekrar = input()',
        'if len(ad) == 0:',
        '    print("Xəta: ad boş ola bilməz")',
        'elif len(parol) < 8:',
        '    print("Xəta: parol ən azı 8 simvol olmalıdır")',
        'elif ad.lower() in parol.lower():',
        '    print("Xəta: parol istifadəçi adını ehtiva etməməlidir")',
        'elif parol != tekrar:',
        '    print("Xəta: parollar uyğun gəlmir")',
        'else:',
        '    print("Qeydiyyat uğurludur:", ad)',
        '    if len(parol) >= 12:',
        '        print("Güclü parol")',
        '    elif len(parol) >= 10:',
        '        print("Orta parol")',
        '    else:',
        '        print("Zəif parol")',
      ),
      solutionExplanation:
        'Güc yoxlaması yalnız qeydiyyat UĞURLU olduqda mənalıdır, ona görə `else` blokunun daxilində (daxili şərt kimi) yazılır. Xəta halında parolun gücündən danışmağa ehtiyac yoxdur. Daxili hissədə yenə `elif` zənciri istifadə olunur və şərtlər ən genişdən dara doğru yazılıb: `>= 12`, sonra `>= 10`, qalan hamısı zəif. Yoxlama: 12 simvol → Güclü, 10 → Orta, 9 → Zəif.',
    },
    quiz: {
      title: '3.4 Layihə yoxlaması',
      description: 'Layihənin məntiqini yoxlayın.',
      questions: [
        q(
          'Niyə boş ad yoxlaması `ad.lower() in parol.lower()` yoxlamasından əvvəl yazılmalıdır?',
          'Çünki boş mətn hər mətnin içində var sayılır',
          ['Çünki `in` boş mətnlə işləmir', 'Çünki Python şərtləri aşağıdan yuxarı yoxlayır'],
          '`"" in "abc"` nəticəsi `True`-dur. Boş adı əvvəl tutmasaq, o səhv mesajla nəticələnər. Python şərtləri yuxarıdan aşağı yoxlayır.',
          0,
        ),
        q(
          'Parol tam 8 simvoldursa, `len(parol) < 8` nəticəsi nədir?',
          'False — parol qəbul olunur',
          ['True — parol rədd olunur', 'Xəta verir'],
          '`8 < 8` yalandır. Qayda "ən azı 8" olduğundan tam 8 simvol qəbul edilir. Bu sərhəd halı olduğu üçün mütləq test edilməlidir.',
          1,
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'False',
          ['True', 'Xəta verir'],
          '`strip()` nəticəsi `ad`-a yazılmadığı üçün `ad` sonunda boşluqla qalır: `"aysel "`. Parolda `"aysel "` yoxdur, nəticə `False`.',
          2,
          'ad = "Aysel "\nad.strip()\nprint(ad.lower() in "ayselpass1")',
        ),
      ],
    },
    keyTakeaways: [
      'Böyük məsələni sıralı kiçik qaydalara bölün, hər birini ayrıca yoxlayın.',
      'Qaydaların sırası nəticəni dəyişə bilər: spesifik və əsas yoxlamalar əvvəl gəlir.',
      'Sərhəd hallarını (8 simvol, boş mətn) həmişə test edin.',
      'İstifadəçi girişini yoxlamazdan əvvəl `strip()` ilə təmizləyin.',
    ],
    completionCriteria: [
      'Layihəni kömək olmadan sıfırdan yaza bilirəm',
      'Qaydaların sırasının niyə vacib olduğunu izah edə bilirəm',
      'Sərhəd hallarını özüm seçib test edə bilirəm',
    ],
    nextLessonConnection:
      'Növbəti modulda proqramlarınız təkrarlama qabiliyyəti qazanacaq: `for` və `while` dövrləri ilə eyni işi yüzlərlə dəfə sətir-sətir yazmadan icra edəcəksiniz. Məsələn, parol səhv olduqda istifadəçidən təkrar-təkrar soruşa biləcəksiniz.',
  };

  return [lesson33, lesson34];
}
