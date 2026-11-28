import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module4LessonsPartB(moduleId: string): PedagogicalLessonSpec[] {
  const lesson3: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'break-ve-continue',
    title: '4.3 break və continue: dövrü idarə etmək',
    summary:
      'break ilə dövrü vaxtından əvvəl dayandırmağı, continue ilə cari təkrarı atlamağı və while True + break şablonunu öyrənirik.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Təsəvvür et ki, 1000 açardan hansının qapını açdığını yoxlayırsan. 3-cü açar qapını açdısa, qalan 997 açarı yoxlamağın mənası varmı? Xeyr, dərhal dayanmalısan! Və ya siyahıda bəzi yararsız sətirləri ötürüb növbətiyə keçməlisən. Python-da dövrün normal axışını dəyişmək üçün break (dayan, çıx) və continue (bu təkrarı ötür, növbətiyə keç) açar sözləri var.',
    learningObjectives: [
      '`break` ilə dövrü dərhal dayandırıb dövrdən sonrakı sətrə keçmək',
      '`continue` ilə cari təkrarın qalan hissəsini atlayıb növbəti təkrara keçmək',
      '`break` və `continue` arasındakı fərqi izləmə cədvəli ilə göstərmək',
      '`while True:` və `break` şablonunu təhlükəsiz şəkildə yazmaq',
      '`while` içində `continue` yazarkən sayğacı artırmağı unutmamaq',
    ],
    prerequisites: [
      'Dərs 4.1: `for` dövrü və `range()`',
      'Dərs 4.2: `while` dövrü və şərtlər',
    ],
    simpleExplanationHeading: 'break və continue nədir?',
    simpleExplanation:
      '**break** — "dövrü dərhal sındır və tamamilə çıx" deməkdir. Python `break` görən kimi dövrün qalan təkrarlarını ləğv edir və birbaşa dövrdən sonrakı ilk sətrə düşür.\n\n**continue** — "bu təkrarın qalan sətirlərini ötür, amma dövrdən çıxma — növbəti təkrara keç" deməkdir.\n\n**while True: + break şablonu** — bəzən dayanma şərtini dövrün başlığında yox, dövrün ortasında (`input()` oxuyandan sonra) yoxlamaq daha rahat olur. Onda `while True:` yazırıq və uyğun anda `if ...: break` ilə çıxırıq.',
    analogy: {
      title: 'Real həyat bənzətməsi: konveyer lentində yoxlama',
      scenario:
        'Fabrikdə konveyer lenti ilə 10 alma gəlir. Əgər çürük alma görsən, onu kənara qoyub növbəti almaya baxırsan — bu **continue**-dur (lenti dayandırmırsan, sadəcə o almanı qablaşdırmırsan). Əgər lentdə daş görsən və maşın xarab ola bilərsə, təcili STOP düyməsini basıb lenti tam dayandırırsan — bu **break**-dir.',
      technicalNote:
        'Texniki fərq: həm `break`, həm də `continue` yalnız öz olduğu dövrün cari təkrarında özündən aşağıda qalan sətirləri icra etmir. Fərq ondadır ki, `break` dövrü tam bitirir, `continue` isə dövrün başlığına qayıdır (`for`-da növbəti elementə keçir, `while`-da şərti yenidən yoxlayır).',
    },
    technicalHeading: 'Texniki izah: icra axışı və təhlükəsizlik',
    technicalExplanation:
      '1) `break` yalnız `for` və ya `while` dövrünün içində yazıla bilər (dövrdən kənarda yazılması `SyntaxError` verir). İcra olunduqda dövr dərhal dayanır.\n2) `continue` də yalnız dövrün içində yazılır. `for` dövründə `continue` işləyəndə dövr dəyişəni avtomatik növbəti dəyəri alır. **Diqqət:** `while` dövründə sayğacı `continue`-dan aşağıda artırsanız, `continue` həmin artırma sətrini atlayacaq və sayğac dəyişmədiyi üçün **sonsuz dövr** yaranacaq!\n3) `while True:` yazılışında şərt həmişə `True` olduğu üçün dövr öz-özünə dayanmır; içəridə mütləq əlçatan bir `break` olmalıdır. Bu üsul Dərs 4.2-dəki `input()` təkrarını (bir dəfə dövrdən əvvəl, bir dəfə dövrün sonunda) aradan qaldırır.',
    syntaxExample: {
      title: 'break və continue müqayisəsi',
      filename: 'break_vs_continue.py',
      code: code(
        'print("--- break ---")',
        'for i in range(1, 5):',
        '    if i == 3:',
        '        break',
        '    print(i)',
        'print("--- continue ---")',
        'for i in range(1, 5):',
        '    if i == 3:',
        '        continue',
        '    print(i)',
      ),
      expectedOutput: '--- break ---\n1\n2\n--- continue ---\n1\n2\n4',
    },
    examples: [
      {
        title: 'Nümunə 1: break ilə ilk uyğun ədəddə dayanmaq',
        filename: 'break_axtaris.py',
        code: code(
          'for eded in range(10, 20):',
          '    if eded % 7 == 0:',
          '        print(f"Tapıldı: {eded}")',
          '        break',
          '    print(f"Yoxlanıldı: {eded}")',
          'print("Axtarış bitdi")',
        ),
        expectedOutput:
          'Yoxlanıldı: 10\nYoxlanıldı: 11\nYoxlanıldı: 12\nYoxlanıldı: 13\nTapıldı: 14\nAxtarış bitdi',
        walkthroughIntro:
          '10-dan 19-a qədər 7-yə tam bölünən ilk ədədi axtarırıq. Tapılan kimi dayanırıq.',
        steps: [
          { line: 1, note: '`eded` 10, 11, 12, 13 aldıqda `eded % 7 == 0` yalandır, ona görə `if` bloku işləmir və 5-ci sətir ("Yoxlanıldı: ...") çap olunur.' },
          { line: 2, note: '`eded = 14` olduqda `14 % 7 == 0` doğrudur.' },
          { line: 3, note: '"Tapıldı: 14" çap olunur.' },
          { line: 4, note: '`break` dövrü dərhal dayandırır: nə 5-ci sətir ("Yoxlanıldı: 14"), nə də 15..19 ədədləri işləyir.' },
          { line: 6, note: 'İcra birbaşa dövrdən sonrakı 6-cı sətrə keçir.' },
        ],
      },
      {
        title: 'Nümunə 2: continue ilə mənfi ədədləri ötürmək',
        filename: 'continue_filtr.py',
        code: code(
          'cem = 0',
          'for i in range(4):',
          '    x = int(input())',
          '    if x < 0:',
          '        print("Mənfi ədəd ötürüldü")',
          '        continue',
          '    cem = cem + x',
          'print(f"Müsbətlərin cəmi: {cem}")',
        ),
        verifyStdin: '10\n-5\n20\n-3',
        expectedOutput: '10\n-5\nMənfi ədəd ötürüldü\n20\n-3\nMənfi ədəd ötürüldü\nMüsbətlərin cəmi: 30',
        walkthroughIntro:
          '4 ədəd oxuyuruq, amma yalnız müsbət (və sıfır) olanları cəmə əlavə edirik.',
        steps: [
          { line: 2, note: '1-ci təkrar (`i = 0`): `x = 10`. `10 < 0` yalandır, `cem = 10`.' },
          { line: 4, note: '2-ci təkrar (`i = 1`): `x = -5`. `-5 < 0` doğrudur: mesaj çap olunur və `continue` 7-ci sətri (`cem = cem + x`) atlayıb növbəti təkrara (`i = 2`) keçir.' },
          { line: 7, note: '3-cü təkrar (`i = 2`): `x = 20`, `cem = 10 + 20 = 30`. 4-cü təkrar (`i = 3`): `x = -3` ötürülür.' },
          { line: 8, note: 'Dövr bitir, yekun cəm 30 çap olunur.' },
        ],
      },
      {
        title: 'Nümunə 3: while True + break şablonu',
        filename: 'while_true_break.py',
        code: code(
          'cem = 0',
          'while True:',
          '    s = input("Ədəd (çıxış üçün stop): ")',
          '    if s == "stop":',
          '        break',
          '    cem = cem + int(s)',
          'print(f"Cəm: {cem}")',
        ),
        verifyStdin: '4\n6\nstop',
        expectedOutput:
          'Ədəd (çıxış üçün stop): 4\nƏdəd (çıxış üçün stop): 6\nƏdəd (çıxış üçün stop): stop\nCəm: 10',
        walkthroughIntro:
          '`input()` yalnız bir yerdə yazılır və `"stop"` gələn kimi `int(s)` sətrinə çatmadan dövrdən çıxılır.',
        steps: [
          { line: 2, note: '`while True:` dövrü başlayır.' },
          { line: 3, note: '1-ci təkrar: `s = "4"`. `"stop"` deyil, ona görə 6-cı sətirdə `int("4")` cəmə əlavə olunur (`cem = 4`).' },
          { line: 4, note: '2-ci təkrar: `s = "6"`, `cem = 10`. 3-cü təkrar: `s = "stop"` → `if` şərti doğrudur.' },
          { line: 5, note: '`break` dərhal dövrdən çıxır; 6-cı sətirdə `int("stop")` heç vaxt çağırılmır (çağırılsaydı `ValueError` verərdi).' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: break və ya continue-nu dövrdən kənarda yazmaq',
        description: 'Bu əmrlər yalnız dövrün içində mənalıdır.',
        wrongCode: code('x = 5', 'if x == 5:', '    break'),
        expectedError: 'SyntaxError',
        whyItHappens:
          'Python `break` görəndə hansı dövrdən çıxacağını axtarır. Əgər `if` heç bir `for` və ya `while` dövrünün içində deyilsə, `SyntaxError: \'break\' outside loop` xətası verir.',
        correctedCode: code(
          'for x in range(10):',
          '    if x == 5:',
          '        break',
          '    print(x)',
        ),
      },
      {
        title: 'Xəta 2: while içində continue-dan əvvəl sayğacı artırmamaq',
        description:
          '`continue` özündən aşağıdakı sətirləri atladığı üçün sayğac artmır və sonsuz dövr yaranır (aşağıda donmamaq üçün qoruyucu limit qoyulub).',
        wrongCode: code(
          'i = 0',
          'addim = 0',
          'while i < 4 and addim < 6:',
          '    addim = addim + 1',
          '    if i == 2:',
          '        continue',
          '    print(i)',
          '    i = i + 1',
        ),
        whyItHappens:
          '`i = 2` olduqda `continue` işləyir və `i = i + 1` sətrini atlayır. Növbəti təkrarda `i` yenə 2 qalır və eyni şey sonsuz təkrarlanır. Həll: sayğacı `continue`-dan əvvəl artırmaq və ya `for` işlətmək.',
        correctedCode: code(
          'i = 0',
          'while i < 4:',
          '    i = i + 1',
          '    if i == 2:',
          '        continue',
          '    print(i)',
        ),
      },
      {
        title: 'Xəta 3: break-dən əvvəl deyil, sonra yoxlamaq',
        description: 'Gözətçi dəyəri (məsələn -1) əvvəl cəmə əlavə edib, sonra `break` etmək.',
        wrongCode: code(
          'cem = 0',
          'while True:',
          '    x = int(input())',
          '    cem = cem + x',
          '    if x == -1:',
          '        break',
          'print(cem)',
        ),
        verifyStdin: '5\n10\n-1',
        whyItHappens:
          '`cem = cem + x` sətri `if x == -1: break` yoxlamasından əvvəl yazılıb. Nəticədə dayanma siqnalı olan `-1` də cəmə qarışır (15 əvəzinə 14 çıxır).',
        correctedCode: code(
          'cem = 0',
          'while True:',
          '    x = int(input())',
          '    if x == -1:',
          '        break',
          '    cem = cem + x',
          'print(cem)',
        ),
      },
    ],
    exercises: [
      {
        title: '3-ə bölünənləri ötür',
        instructions:
          'İstifadəçi N ədədi daxil edir (N ≥ 1). 1-dən N-ə qədər (N daxil) ədədləri çap et, amma 3-ə tam bölünən ədədləri `continue` ilə ötür.',
        starterCode: 'n = int(input())\n# for və continue ilə yaz\n',
        solutionCode: code(
          'n = int(input())',
          'for i in range(1, n + 1):',
          '    if i % 3 == 0:',
          '        continue',
          '    print(i)',
        ),
        solutionExplanation:
          '`i % 3 == 0` olduqda `continue` işləyir və `print(i)` sətrini atlayıb növbəti `i`-yə keçir. N = 5 üçün 3 ötürülür, 1, 2, 4, 5 çap olunur.',
        hints: [
          '`range(1, n + 1)` ilə 1-dən N-ə qədər gəz.',
          '`if i % 3 == 0:` daxilində `continue` yaz, `print(i)` isə `if`-dən sonra olsun.',
        ],
        testCases: [
          { label: 'N = 5', stdinInput: '5', expectedStdout: '1\n2\n4\n5' },
          { label: 'N = 7', stdinInput: '7', expectedStdout: '1\n2\n4\n5\n7' },
          { label: 'N = 2', stdinInput: '2', expectedStdout: '1\n2', isHidden: true },
        ],
      },
      {
        title: 'İlk mənfi ədəddə dayan',
        instructions:
          'İstifadəçi alt-alta tam ədədlər daxil edir. İlk mənfi ədəd (`< 0`) gələn kimi dövrü `break` ilə dayandır (mənfi ədəd cəmə daxil edilmir). O vaxta qədər oxunan ədədlərin cəmini çap et.',
        starterCode: 'cem = 0\nwhile True:\n    # ədədi oxu, mənfidirsə break et, deyilsə cəmə əlavə et\n',
        solutionCode: code(
          'cem = 0',
          'while True:',
          '    x = int(input())',
          '    if x < 0:',
          '        break',
          '    cem = cem + x',
          'print(cem)',
        ),
        solutionExplanation:
          '`while True:` daxilində əvvəl ədəd oxunur, dərhal `if x < 0: break` ilə yoxlanılır. Mənfi deyilsə `cem`-ə əlavə olunur. İlk ədəd mənfi olduqda `cem` 0 qalır.',
        hints: [
          'Yoxlamanı `cem = cem + x` sətrindən ƏVVƏL yaz.',
          '`if x < 0:` olduqda `break` et.',
        ],
        testCases: [
          { label: '4, 6, -1 → 10', stdinInput: '4\n6\n-1', expectedStdout: '10' },
          { label: 'Dərhal mənfi: -5 → 0', stdinInput: '-5', expectedStdout: '0' },
          { label: '0 dayandırmır: 5, 0, 3, -2 → 8', stdinInput: '5\n0\n3\n-2', expectedStdout: '8', isHidden: true },
        ],
      },
      {
        title: 'Sadə, yoxsa mürəkkəb ədəd?',
        instructions:
          'İstifadəçi N tam ədədi daxil edir (N ≥ 2). Əgər N sadə ədəddirsə (1-dən və özündən başqa böləni yoxdursa) `Sadə`, əks halda `Mürəkkəb` çap et. Bölən tapılan kimi `break` ilə dövrü dayandır.',
        starterCode: 'n = int(input())\nsade = True\n# 2-dən n-1-ə qədər bölən axtar\n',
        solutionCode: code(
          'n = int(input())',
          'sade = True',
          'for i in range(2, n):',
          '    if n % i == 0:',
          '        sade = False',
          '        break',
          'if sade:',
          '    print("Sadə")',
          'else:',
          '    print("Mürəkkəb")',
        ),
        solutionExplanation:
          '`sade = True` bayraq (flag) dəyişənidir: əvvəlcə ədədi sadə fərz edirik. 2-dən `n - 1`-ə qədər hər hansı `i` ədədi `n`-i tam bölürsə (`n % i == 0`), deməli sadə deyil: `sade = False` qoyub `break` ilə çıxırıq. `n = 2` olduqda `range(2, 2)` boş olur, dövr heç işləmir və `sade` `True` qalır (`Sadə`).',
        hints: [
          '`sade = True` dəyişəni saxla. `range(2, n)` içində `n % i == 0` olarsa `sade = False` və `break` yaz.',
          'Dövrdən sonra `if sade:` ilə nəticəni çap et.',
        ],
        testCases: [
          { label: '7 → Sadə', stdinInput: '7', expectedStdout: 'Sadə' },
          { label: '12 → Mürəkkəb', stdinInput: '12', expectedStdout: 'Mürəkkəb' },
          { label: '2 → Sadə (sərhəd)', stdinInput: '2', expectedStdout: 'Sadə' },
          { label: '9 → Mürəkkəb', stdinInput: '9', expectedStdout: 'Mürəkkəb', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: 3 cəhdli PIN yoxlaması',
      problem:
        'Düzgün PIN `"4321"`-dir. İstifadəçiyə maksimum 3 cəhd ver (1-dən 3-ə qədər dövr). Hər cəhddə PIN oxu: əgər düzgündürsə `Giriş uğurludur` çap et və `break` ilə dövrü dayandır; səhvdirsə `Yanlış PIN` çap et. Əgər 3 cəhdin hamısı səhv olarsa, sonda əlavə olaraq `Kart bloklandı` çap olunsun. İpucu: girişin uğurlu olub-olmadığını yadda saxlamaq üçün `ugurlu = False` kimi bool dəyişəni işlət.',
      verifyStdin: '0000\n4321',
      solutionCode: code(
        'ugurlu = False',
        'for cehd in range(3):',
        '    pin = input()',
        '    if pin == "4321":',
        '        print("Giriş uğurludur")',
        '        ugurlu = True',
        '        break',
        '    print("Yanlış PIN")',
        'if not ugurlu:',
        '    print("Kart bloklandı")',
      ),
      solutionExplanation:
        '`ugurlu = False` bayrağı dövrdən əvvəl yaradılır. Dövr maksimum 3 dəfə işləyir. PIN düz olduqda `ugurlu = True` edilir və `break` ilə dövrdən çıxılır (`Yanlış PIN` çap olunmur). Dövrdən sonra `if not ugurlu:` yalnız 3 cəhdin heç birində düzgün PIN yazılmadıqda işləyir.',
    },
    quiz: {
      title: 'Dərs 4.3 üzrə qısa test',
      description: 'break və continue əmrlərinin davranışını yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '0\n1',
          ['0\n1\n2', '0\n1\n3'],
          '`i = 2` olduqda `break` dövrü tam dayandırır, ona görə yalnız 0 və 1 çap olunur.',
          0,
          'for i in range(4):\n    if i == 2:\n        break\n    print(i)',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          '0\n1\n3',
          ['0\n1', '0\n1\n2\n3'],
          '`i = 2` olduqda `continue` yalnız həmin təkrardakı `print(i)`-ni atlayır, dövr `i = 3` ilə davam edir.',
          1,
          'for i in range(4):\n    if i == 2:\n        continue\n    print(i)',
        ),
        q(
          '`while True:` dövrünün sonsuz olmaması üçün nə lazımdır?',
          'Dövrün içində müəyyən şərtdə işləyən `break` olmalıdır',
          ['Heç nə, Python özü 100 təkrardan sonra dayandırır', 'Sonunda `continue` yazılmalıdır'],
          '`while True:` şərti həmişə doğrudur; dövrdən çıxmağın yeganə normal yolu içəridə `break` icra olunmasıdır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`break` dövrü dərhal və tamamilə bitirir.',
      '`continue` cari təkrarın qalan sətirlərini atlayıb növbəti təkrara keçir.',
      '`while True:` + `if ...: break` istifadəçi daxiletməsi dövrlərini qısa və təmiz yazmağa kömək edir.',
      '`while` içində `continue` işlədəndə sayğacın `continue`-dan əvvəl yeniləndiyinə əmin ol.',
    ],
    completionCriteria: [
      '`break` və `continue` fərqini kod üzərində izah edə bilirəm',
      '`while True:` ilə gözətçi dəyərli dövr yaza bilirəm',
      'Bayraq (`sade = True`) dəyişəni ilə axtarış dövrü qura bilirəm',
    ],
    nextLessonConnection:
      'İndiyə qədər hər məsələdə tək bir dövr var idi. Növbəti dərsdə bir dövrün içinə başqa bir dövr qoymağı — iç-içə dövrləri (cədvəllər, vurma cədvəli, fiqurlar) öyrənəcəyik.',
  };

  const lesson4: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 4,
    slug: 'ic-ice-dovrler',
    title: '4.4 İç-içə dövrlər (nested loops)',
    summary:
      'Dövrün içində dövr yazmağı, xarici və daxili dövr dəyişənlərini izləməyi, print(..., end="") ilə eyni sətirdə çap etməyi və vurma cədvəli/fiqur qurmağı öyrənirik.',
    estimatedMinutes: 40,
    whyWeLearn:
      'Saatın əqrəblərini düşün: saat əqrəbi 1 addım irəliləyənə qədər dəqiqə əqrəbi tam 60 addım dövr edir. Və ya sinif jurnalını düşün: hər sətir bir şagirddir, hər sütun isə bir fənn. Cədvəl, təqvim, oyun taxtası, vurma cədvəli kimi ikiölçülü (sətir və sütunlu) işlərdə bir dövrün içində başqa bir dövr işlədirik.',
    learningObjectives: [
      'Xarici (outer) və daxili (inner) dövrün işləmə qaydasını izah etmək',
      'Xarici dövrün 1 addımında daxili dövrün tam başdan-sona işlədiyini izləmək',
      'Ümumi təkrar sayını (`xarici_say * daxili_say`) hesablamaq',
      '`print(..., end="")` ilə yeni sətrə keçmədən eyni sətirdə çap etmək',
      'İç-içə dövrlə ulduz/ədəd fiqurları və vurma cədvəli qurmaq',
      'Daxili dövrdəki `break`-in yalnız daxili dövrü dayandırdığını bilmək',
    ],
    prerequisites: [
      'Dərs 4.1: `for` dövrü və `range()`',
      'Dərs 4.3: `break` və `continue`',
    ],
    simpleExplanationHeading: 'Dövrün içində dövr necə işləyir?',
    simpleExplanation:
      'Bir dövrün bədəninin içində başqa bir dövr yazdıqda buna **iç-içə dövr (nested loop)** deyilir. Çöldəkinə **xarici dövr**, içəridəkinə **daxili dövr** deyirik.\n\nƏsas qayda çox sadədir: **xarici dövrün hər 1 təkrarında daxili dövr əvvəldən axıra qədər TAM işləyib bitir.**\n\nHəm də yeni bir `print()` imkanı öyrənirik: adətən hər `print()` sonda yeni sətrə keçir. Əgər mötərizənin sonunda `end=""` və ya `end=" "` yazsaq (`print("*", end="")`), Python yeni sətrə keçmir — növbəti `print()` həmin sətrin davamına yazır. Sətri bitirib aşağı düşmək üçün isə daxili dövrdən sonra boş `print()` çağırırıq.',
    analogy: {
      title: 'Real həyat bənzətməsi: kitabın səhifələri və sətirləri',
      scenario:
        '3 səhifəlik qısa hekayə oxuyursan, hər səhifədə 4 sətir var. Əvvəl 1-ci səhifəni açırsan (xarici dövr: səhifə = 1) və onun 1, 2, 3, 4-cü sətirlərini oxuyursan (daxili dövr tam bitdi). Sonra 2-ci səhifəyə keçirsən (xarici dövr: səhifə = 2) və yenə sətir 1, 2, 3, 4-ü oxuyursan. Cəmi 3 × 4 = 12 sətir oxumuş olursan.',
      technicalNote:
        'Texniki olaraq daxili dövr adi bir bədən əmridir: xarici dövr növbəti addıma keçəndə daxili dövr sıfırdan yenidən başlayır və onun dövr dəyişəni yenə ilk dəyərini alır.',
    },
    technicalHeading: 'Texniki izah: dəyişənlər, end="" və break',
    technicalExplanation:
      '1) Xarici və daxili dövr üçün **fərqli dəyişən adları** seçilməlidir (məsələn `setir` və `sutun`, və ya `i` və `j`). Eyni adı yazsanız, daxili dövr xarici dəyişənin dəyərini əzər.\n2) Xarici dövr $N$ dəfə, daxili dövr $M$ dəfə işləyirsə, daxili dövrün bədəni cəmi $N \\times M$ dəfə icra olunur.\n3) `print(x, end=" ")` ifadəsində `end` adlı parametr çapdan sonra yeni sətir (`\\n`) əvəzinə boşluq qoyur. Daxili dövr bitəndən sonra xarici dövrün içində yazılan boş `print()` növbəti sətrə keçidi təmin edir.\n4) Daxili dövrün içində yazılan `break` **yalnız daxili dövrü** dayandırır; xarici dövr öz növbəti təkrarı ilə davam edir.',
    syntaxExample: {
      title: 'İç-içə dövr və end="" sintaksisi',
      filename: 'nested_sintaksis.py',
      code: code(
        'for setir in range(1, 3):',
        '    for sutun in range(1, 4):',
        '        print(f"({setir},{sutun})", end=" ")',
        '    print()',
      ),
      expectedOutput: '(1,1) (1,2) (1,3) \n(2,1) (2,2) (2,3) ',
    },
    examples: [
      {
        title: 'Nümunə 1: xarici və daxili dəyişənin addım-addım izi',
        filename: 'iz_cedveli.py',
        code: code(
          'for i in range(1, 3):',
          '    for j in range(1, 4):',
          '        print(f"i={i}, j={j}")',
        ),
        expectedOutput: 'i=1, j=1\ni=1, j=2\ni=1, j=3\ni=2, j=1\ni=2, j=2\ni=2, j=3',
        walkthroughIntro:
          'Xarici dövr 2 dəfə (1..2), daxili dövr 3 dəfə (1..3) işləyir: cəmi 2 × 3 = 6 sətir çap olunur.',
        steps: [
          { line: 1, note: 'Xarici dövr başlayır: `i = 1`.' },
          { line: 2, note: '`i = 1` sabit qalarkən daxili dövr `j = 1, 2, 3` üçün tam işləyir: (1,1), (1,2), (1,3).' },
          { line: 1, note: 'Daxili dövr bitdi. Xarici dövr növbəti dəyərə keçir: `i = 2`.' },
          { line: 2, note: 'Daxili dövr YENİDƏN `j = 1`-dən başlayır: (2,1), (2,2), (2,3).' },
        ],
      },
      {
        title: 'Nümunə 2: ulduzlardan düzbucaqlı və üçbucaq',
        filename: 'ulduz_fiqurlari.py',
        code: code(
          'print("Düzbucaqlı 2x4:")',
          'for s in range(2):',
          '    for k in range(4):',
          '        print("*", end="")',
          '    print()',
          'print("Üçbucaq:")',
          'for s in range(1, 4):',
          '    for k in range(s):',
          '        print("*", end="")',
          '    print()',
        ),
        expectedOutput: 'Düzbucaqlı 2x4:\n****\n****\nÜçbucaq:\n*\n**\n***',
        walkthroughIntro:
          'Daxili dövr bir sətrin ulduzlarını yan-yana düzür (`end=""`), xarici dövrdəki boş `print()` isə yeni sətrə keçir.',
        steps: [
          { line: 3, note: 'Düzbucaqlıda hər sətirdə daxili dövr sabit 4 dəfə işləyir → `****`.' },
          { line: 5, note: 'Boş `print()` daxili dövrdən SONRA (4 boşluq girinti ilə) yazılıb, ona görə hər 4 ulduzdan sonra bir dəfə yeni sətrə keçir.' },
          { line: 8, note: 'Üçbucaqda daxili dövr `range(s)` qədər işləyir: 1-ci sətirdə (`s=1`) 1 ulduz, 2-cidə (`s=2`) 2 ulduz, 3-cüdə (`s=3`) 3 ulduz.' },
        ],
      },
      {
        title: 'Nümunə 3: kiçik vurma cədvəli və daxili break',
        filename: 'vurma_ve_break.py',
        code: code(
          'for a in range(1, 4):',
          '    for b in range(1, 4):',
          '        if a * b > 4:',
          '            break',
          '        print(f"{a}x{b}={a*b}", end=" ")',
          '    print()',
        ),
        expectedOutput: '1x1=1 1x2=2 1x3=3 \n2x1=2 2x2=4 \n3x1=3 ',
        walkthroughIntro:
          'Hasil 4-ü keçən kimi daxili dövrü `break` ilə kəsirik. Göründüyü kimi xarici dövr dayanmır, növbəti `a` ilə davam edir.',
        steps: [
          { line: 1, note: '`a = 1`: hasillər 1, 2, 3 — heç biri 4-dən böyük deyil, hamısı çap olunur.' },
          { line: 3, note: '`a = 2`: `b = 1` (2), `b = 2` (4) çap olunur. `b = 3` olduqda `2 * 3 = 6 > 4` → `break` yalnız daxili dövrü bitirir.' },
          { line: 6, note: 'Boş `print()` yeni sətrə keçir və xarici dövr `a = 3` ilə davam edir (`3x1=3`, sonra `3x2=6 > 4` → `break`).' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: hər iki dövrdə eyni dəyişən adını işlətmək',
        description:
          'Xarici və daxili dövrdə eyni `i` adını yazdıqda daxili dövr xarici `i`-ni dəyişdirir və qarışıq nəticə alınır.',
        wrongCode: code(
          'for i in range(1, 3):',
          '    for i in range(1, 4):',
          '        print(i, end=" ")',
          '    print("-> sətir:", i)',
        ),
        whyItHappens:
          'Daxili dövr bitəndə `i` artıq 3 olub. Ona görə 4-cü sətirdə xarici sətrin nömrəsi (1 və 2) əvəzinə hər dəfə 3 çap olunur.',
        correctedCode: code(
          'for i in range(1, 3):',
          '    for j in range(1, 4):',
          '        print(j, end=" ")',
          '    print("-> sətir:", i)',
        ),
      },
      {
        title: 'Xəta 2: boş print()-i daxili dövrün içinə salmaq',
        description:
          'Sətrin sonunda yeni sətrə keçmək üçün yazılan `print()` səhvən 8 boşluqla (daxili dövrün içində) yazılıb.',
        wrongCode: code(
          'for s in range(2):',
          '    for k in range(3):',
          '        print("*", end="")',
          '        print()',
        ),
        whyItHappens:
          'Boş `print()` daxili dövrün içində olduğu üçün hər ulduzdan dərhal sonra yeni sətrə keçir və 2×3 düzbucaqlı əvəzinə alt-alta 6 tək ulduz çıxır.',
        correctedCode: code(
          'for s in range(2):',
          '    for k in range(3):',
          '        print("*", end="")',
          '    print()',
        ),
      },
    ],
    exercises: [
      {
        title: 'Ulduz kvadratı',
        instructions:
          'İstifadəçi N tam ədədi daxil edir (N ≥ 1). İç-içə dövr ilə N sətir və hər sətirdə N ədəd `*` olan kvadrat çap et.',
        starterCode: 'n = int(input())\n# İç-içə for dövrü ilə N x N ulduz çap et\n',
        solutionCode: code(
          'n = int(input())',
          'for s in range(n):',
          '    for k in range(n):',
          '        print("*", end="")',
          '    print()',
        ),
        solutionExplanation:
          'Xarici dövr `n` sətir yaradır. Hər sətirdə daxili dövr `n` dəfə `print("*", end="")` ilə ulduzları yan-yana düzür, sonra xarici dövrdəki boş `print()` yeni sətrə keçir.',
        hints: [
          'Daxili dövrdə `print("*", end="")` yaz.',
          'Daxili dövrdən sonra (4 boşluq girinti ilə) boş `print()` yaz.',
        ],
        testCases: [
          { label: 'N = 3', stdinInput: '3', expectedStdout: '***\n***\n***' },
          { label: 'N = 1', stdinInput: '1', expectedStdout: '*' },
          { label: 'N = 4', stdinInput: '4', expectedStdout: '****\n****\n****\n****', isHidden: true },
        ],
      },
      {
        title: 'Ədəd pilləkəni',
        instructions:
          'İstifadəçi N ədədi daxil edir (N ≥ 1). 1-ci sətirdə `1`, 2-ci sətirdə `12`, 3-cü sətirdə `123`, ..., N-ci sətirdə `12...N` çap et (boşluqsuz).',
        starterCode: 'n = int(input())\n# Xarici dövr 1..n, daxili dövr 1..s\n',
        solutionCode: code(
          'n = int(input())',
          'for s in range(1, n + 1):',
          '    for k in range(1, s + 1):',
          '        print(k, end="")',
          '    print()',
        ),
        solutionExplanation:
          '`s` sətrin nömrəsidir (1-dən `n`-ə qədər). Hər `s`-ci sətirdə daxili dövr `range(1, s + 1)` ilə 1-dən `s`-ə qədər ədədləri `end=""` ilə yan-yana çap edir, sonra `print()` yeni sətrə keçir.',
        hints: [
          'Xarici dövr: `for s in range(1, n + 1):`.',
          'Daxili dövr: `for k in range(1, s + 1):` və içində `print(k, end="")`.',
        ],
        testCases: [
          { label: 'N = 3', stdinInput: '3', expectedStdout: '1\n12\n123' },
          { label: 'N = 4', stdinInput: '4', expectedStdout: '1\n12\n123\n1234' },
          { label: 'N = 1', stdinInput: '1', expectedStdout: '1', isHidden: true },
        ],
      },
      {
        title: 'Cəmi hədəfə bərabər olan cütlüklər',
        instructions:
          'İki tam ədəd oxunur: `n` və `hedef`. 1-dən `n`-ə qədər (n daxil) bütün `(a, b)` cütlüklərini iç-içə dövrlə yoxla və `a + b == hedef` olan hər cütlüyü `a b` formatında (aralarında boşluqla) ayrı sətirdə çap et.',
        starterCode: 'n = int(input())\nhedef = int(input())\n# a və b üçün 1..n aralığında iç-içə dövr yaz\n',
        solutionCode: code(
          'n = int(input())',
          'hedef = int(input())',
          'for a in range(1, n + 1):',
          '    for b in range(1, n + 1):',
          '        if a + b == hedef:',
          '            print(a, b)',
        ),
        solutionExplanation:
          'Xarici dövr `a`-nı 1..n, daxili dövr `b`-ni 1..n aralığında dəyişir. Bütün $n \\times n$ cütlük yoxlanılır və yalnız `a + b == hedef` şərtini ödəyənlər çap olunur.',
        hints: [
          'Hər iki dövr `range(1, n + 1)` olmalıdır.',
          'Daxili dövrün içində `if a + b == hedef:` olduqda `print(a, b)` yaz.',
        ],
        testCases: [
          { label: 'n=3, hedef=4 → (1,3),(2,2),(3,1)', stdinInput: '3\n4', expectedStdout: '1 3\n2 2\n3 1' },
          { label: 'n=2, hedef=4 → (2,2)', stdinInput: '2\n4', expectedStdout: '2 2' },
          { label: 'n=4, hedef=3 → (1,2),(2,1)', stdinInput: '4\n3', expectedStdout: '1 2\n2 1', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: 1-dən N-ə qədər bütün sadə ədədlər',
      problem:
        'İstifadəçi N ədədi daxil edir (N ≥ 2). 2-dən N-ə qədər (N daxil) olan bütün SADƏ ədədləri ayrı sətirlərdə çap et. İpucu: Dərs 4.3-də tək bir ədədin sadə olub-olmadığını yoxlamağı öyrəndin. İndi həmin yoxlamanı xarici `for eded in range(2, n + 1):` dövrünün içinə yerləşdir!',
      verifyStdin: '10',
      solutionCode: code(
        'n = int(input())',
        'for eded in range(2, n + 1):',
        '    sade = True',
        '    for bolen in range(2, eded):',
        '        if eded % bolen == 0:',
        '            sade = False',
        '            break',
        '    if sade:',
        '        print(eded)',
      ),
      solutionExplanation:
        'Xarici dövr 2-dən `n`-ə qədər hər `eded`-i götürür. Vacib nöqtə: `sade = True` xarici dövrün İÇİNDƏ (daxili dövrdən əvvəl) sıfırlanmalıdır ki, hər yeni ədəd üçün yenidən `True` ilə başlasın. Daxili dövr `2..eded-1` aralığında bölən taparsa `sade = False` qoyub `break` ilə yalnız daxili dövrdən çıxır.',
    },
    quiz: {
      title: 'Dərs 4.4 üzrə qısa test',
      description: 'İç-içə dövrlərin təkrar sayını və çıxışını yoxla.',
      questions: [
        q(
          'Bu kodda `print("*")` cəmi neçə dəfə icra olunur?',
          '12 dəfə',
          ['7 dəfə', '3 dəfə'],
          'Xarici dövr 3 dəfə, hər dəfəsində daxili dövr 4 dəfə işləyir: 3 × 4 = 12.',
          1,
          'for i in range(3):\n    for j in range(4):\n        print("*")',
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          'AB',
          ['A\nB', 'AABB'],
          '`end=""` yeni sətrə keçmənin qarşısını alır, ona görə `A` və `B` yan-yana `AB` kimi çap olunur.',
          0,
          'print("A", end="")\nprint("B")',
        ),
        q(
          'Daxili dövrün içində yazılmış `break` nəyi dayandırır?',
          'Yalnız daxili dövrü; xarici dövr növbəti təkrarı ilə davam edir',
          ['Həm daxili, həm də xarici dövrü tam dayandırır', 'Yalnız xarici dövrü dayandırır'],
          '`break` həmişə yalnız bilavasitə içində olduğu ən yaxın dövrü dayandırır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Xarici dövrün hər 1 addımında daxili dövr tam başdan-sona işləyir.',
      'Ümumi daxili təkrar sayı xarici və daxili təkrar saylarının hasilinə bərabərdir.',
      '`print(x, end="")` eyni sətirdə davam etməyə, boş `print()` isə yeni sətrə keçməyə imkan verir.',
      'Xarici və daxili dövr dəyişənlərinə həmişə fərqli adlar ver.',
    ],
    completionCriteria: [
      'İç-içə dövrün çıxışını kağız üzərində addım-addım yaza bilirəm',
      '`end=""` və boş `print()` ilə sətir/sütun fiqurları qura bilirəm',
      'Xarici dövrün içində akkumulyator/bayraq dəyişənini düzgün yerdə sıfırlaya bilirəm',
    ],
    nextLessonConnection:
      'İndi Modul 4-ün bütün alətlərini (`for`, `while`, `break`, sayğaclar və şərtlər) birləşdirib tam interaktiv "Gizli ədədi tap" oyununu quracağıq.',
  };

  const lesson5: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 5,
    slug: 'modul-4-layihe-gizli-eded',
    title: '4.5 Modul layihəsi: Gizli ədədi tap oyunu',
    summary:
      'Modul 4-ün yekun layihəsi: while dövrü, sayğac, if/elif/else və break ilə cəhd sayını hesablayan "Gizli ədədi tap" oyunu.',
    estimatedMinutes: 45,
    whyWeLearn:
      'Ayrı-ayrı mövzuları bilmək kifayət deyil — əsl proqramçı olmaq üçün onları birləşdirib sıfırdan işlək proqram qurmağı bacarmalısan. Bu layihədə dövrləri, şərtləri, sayğacı və istifadəçi ilə dialoqu birləşdirib klassik "Gizli ədədi tap" oyununu yazacaqsan.',
    learningObjectives: [
      'Oyunun tələblərini kiçik, ardıcıl addımlara bölmək',
      '`while` dövrü ilə istifadəçi düzgün təxmin edənə qədər təkrar soruşmaq',
      'Hər cəhddə sayğacı artırmaq və `Çox kiçik` / `Çox böyük` ipucu vermək',
      'Düzgün təxmində `Tapdın! Cəhd sayı: <say>` çap edib dövrü dayandırmaq',
      'Layihəni cəhd limiti (maksimum 5 cəhd) ilə genişləndirmək',
    ],
    prerequisites: [
      'Dərs 2.3 və 3.3: `if / elif / else` şərtləri',
      'Dərs 4.2: `while` dövrü və sayğac',
      'Dərs 4.3: `while True:` və `break`',
    ],
    simpleExplanationHeading: 'Layihənin məsələsi və qaydaları',
    simpleExplanation:
      '**Məsələ:** Proqramda gizli ədəd saxlanılır: `gizli = 42`. Oyunçu hər sətirdə bir tam ədəd (təxmin) daxil edir. Proqram hər təxmini yoxlayır:\n- təxmin gizli ədəddən kiçikdirsə → `Çox kiçik` çap edir;\n- təxmin gizli ədəddən böyükdürsə → `Çox böyük` çap edir;\n- təxmin gizli ədədə bərabərdirsə → `Tapdın! Cəhd sayı: <cehd>` çap edir və oyun dayanır.\n\nHər daxil edilən təxmin (uğurlu olan da daxil) 1 cəhd sayılır.',
    analogy: {
      title: 'Analogiya: "İsti, yoxsa soyuq?" oyunu',
      scenario:
        'Dostun otaqda bir əşya gizlədib. Sən hər dəfə bir yer göstərirsən (bir təkrar), dostun isə "daha yuxarı bax" və ya "daha aşağı bax" deyir. Tapanda "Tapdın, 4-cü cəhddə!" deyir və oyun bitir.',
      technicalNote:
        'Proqramda dostunun rolunu `while` dövrünün içindəki `if / elif / else` bloku oynayır, neçənci cəhd olduğunu isə `cehd = cehd + 1` sayğacı yadda saxlayır.',
    },
    technicalHeading: 'Məsələni addımlara bölək (təklif olunan yanaşma)',
    technicalExplanation:
      '**Lazım olan anlayışlar:** dəyişənlər (`gizli`, `cehd`, `texmin`), `int(input())`, `while True:`, `if / elif / else`, `break`, f-string.\n\n**Addım-addım plan:**\n1. Dövrdən əvvəl `gizli = 42` və `cehd = 0` yarat.\n2. `while True:` dövrünü başlat (çünki oyunçunun neçə cəhddə tapacağını əvvəlcədən bilmirik).\n3. Dövrün içində `texmin = int(input())` ilə növbəti təxmini oxu və dərhal `cehd = cehd + 1` et.\n4. `if texmin < gizli:` → `print("Çox kiçik")`.\n5. `elif texmin > gizli:` → `print("Çox böyük")`.\n6. `else:` → `print(f"Tapdın! Cəhd sayı: {cehd}")` və `break` ilə dövrdən çıx.',
    syntaxExample: {
      title: 'Oyunun skelet quruluşu',
      filename: 'oyun_skelet.py',
      code: code(
        'gizli = 42',
        'cehd = 0',
        '# nümunə: tək bir təxminin yoxlanması',
        'texmin = 30',
        'cehd = cehd + 1',
        'if texmin < gizli:',
        '    print("Çox kiçik")',
      ),
      expectedOutput: 'Çox kiçik',
    },
    examples: [
      {
        title: 'Nümunə 1: 3 cəhddə tapılan oyun izi',
        filename: 'oyun_numune.py',
        code: code(
          'gizli = 42',
          'cehd = 0',
          'while True:',
          '    texmin = int(input())',
          '    cehd = cehd + 1',
          '    if texmin < gizli:',
          '        print("Çox kiçik")',
          '    elif texmin > gizli:',
          '        print("Çox böyük")',
          '    else:',
          '        print(f"Tapdın! Cəhd sayı: {cehd}")',
          '        break',
        ),
        verifyStdin: '20\n50\n42',
        expectedOutput: '20\nÇox kiçik\n50\nÇox böyük\n42\nTapdın! Cəhd sayı: 3',
        walkthroughIntro:
          'Oyunçu ardıcıl olaraq 20, 50 və 42 daxil edir. Hər təkrarda dəyişənləri izləyək.',
        steps: [
          { line: 4, note: '1-ci təkrar: `texmin = 20`, `cehd = 1`. `20 < 42` doğrudur → `Çox kiçik`.' },
          { line: 8, note: '2-ci təkrar: `texmin = 50`, `cehd = 2`. `50 > 42` doğrudur → `Çox böyük`.' },
          { line: 10, note: '3-cü təkrar: `texmin = 42`, `cehd = 3`. `else` bloku işləyir: `Tapdın! Cəhd sayı: 3` və `break` dövrü bitirir.' },
        ],
      },
      {
        title: 'Nümunə 2: cəhd limiti olan oyun (maksimum 3 cəhd)',
        filename: 'oyun_limitli.py',
        code: code(
          'gizli = 42',
          'cehd = 0',
          'tapildi = False',
          'while cehd < 3:',
          '    texmin = int(input())',
          '    cehd = cehd + 1',
          '    if texmin == gizli:',
          '        print(f"Tapdın! Cəhd sayı: {cehd}")',
          '        tapildi = True',
          '        break',
          '    elif texmin < gizli:',
          '        print("Çox kiçik")',
          '    else:',
          '        print("Çox böyük")',
          'if not tapildi:',
          '    print("Uduzdun! Cəhdlər bitdi.")',
        ),
        verifyStdin: '10\n20\n30',
        expectedOutput: '10\nÇox kiçik\n20\nÇox kiçik\n30\nÇox kiçik\nUduzdun! Cəhdlər bitdi.',
        walkthroughIntro:
          '`while cehd < 3:` şərti və `tapildi` bayrağı ilə həm tapanda erkən çıxırıq, həm də cəhdlər bitəndə uduzma mesajı veririk.',
        steps: [
          { line: 4, note: 'Dövr `cehd < 3` olduqca işləyir (0, 1, 2 → cəmi 3 cəhd).' },
          { line: 7, note: 'Heç bir cəhddə 42 yazılmadığı üçün `tapildi` `False` qalır.' },
          { line: 15, note: 'Dövr bitəndən sonra `if not tapildi:` doğrudur və uduzma mesajı çap olunur.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: cehd = 0 sətrini dövrün içinə yazmaq',
        description: 'Sayğac hər təkrarda sıfırlanır və cəhd sayı həmişə 1 çıxır.',
        wrongCode: code(
          'gizli = 42',
          'while True:',
          '    cehd = 0',
          '    texmin = int(input())',
          '    cehd = cehd + 1',
          '    if texmin == gizli:',
          '        print(f"Tapdın! Cəhd sayı: {cehd}")',
          '        break',
        ),
        verifyStdin: '10\n20\n42',
        whyItHappens:
          '`cehd = 0` dövrün içində olduğu üçün hər yeni təxmində `cehd` yenidən 0 olur, sonra 1 artır. Nəticədə 3-cü cəhddə tapsaq belə `Cəhd sayı: 1` yazır.',
        correctedCode: code(
          'gizli = 42',
          'cehd = 0',
          'while True:',
          '    texmin = int(input())',
          '    cehd = cehd + 1',
          '    if texmin == gizli:',
          '        print(f"Tapdın! Cəhd sayı: {cehd}")',
          '        break',
        ),
      },
      {
        title: 'Xəta 2: tapıldıqdan sonra break yazmamaq',
        description:
          'Oyunçu düzgün ədədi tapır, amma dövr dayanmadığı üçün proqram yenidən `input()` gözləyir.',
        wrongCode: code(
          'gizli = 42',
          'for i in range(2):',
          '    texmin = int(input())',
          '    if texmin == gizli:',
          '        print("Tapdın!")',
        ),
        verifyStdin: '42\n42',
        whyItHappens:
          '1-ci cəhddə 42 tapılsa da `break` olmadığı üçün dövr dayanmır və 2-ci dəfə də ədəd tələb edir (`while True:` olsaydı `EOFError` və ya sonsuz gözləmə baş verərdi).',
        correctedCode: code(
          'gizli = 42',
          'for i in range(2):',
          '    texmin = int(input())',
          '    if texmin == gizli:',
          '        print("Tapdın!")',
          '        break',
        ),
      },
    ],
    exercises: [
      {
        title: 'Layihə: Gizli ədədi tap (gizli = 42)',
        instructions:
          'Gizli ədəd `42`-dir. İstifadəçi tapana qədər hər sətirdə bir tam ədəd oxu (`input()` içində sual mətni yazma). Hər təxmində cəhd sayını 1 artır:\n- təxmin < 42 olarsa `Çox kiçik` çap et;\n- təxmin > 42 olarsa `Çox böyük` çap et;\n- təxmin == 42 olarsa `Tapdın! Cəhd sayı: <say>` çap et və dövrü dayandır.',
        starterCode:
          'gizli = 42\ncehd = 0\n\n# while dövrünü və if / elif / else yoxlamasını yaz\n',
        solutionCode: code(
          'gizli = 42',
          'cehd = 0',
          'while True:',
          '    texmin = int(input())',
          '    cehd = cehd + 1',
          '    if texmin < gizli:',
          '        print("Çox kiçik")',
          '    elif texmin > gizli:',
          '        print("Çox böyük")',
          '    else:',
          '        print(f"Tapdın! Cəhd sayı: {cehd}")',
          '        break',
        ),
        solutionExplanation:
          '`cehd = 0` dövrdən əvvəl yaradılır. Hər təxmində `cehd` 1 artırılır (uğurlu cəhd də sayılır). `if / elif / else` üç halı ayırır və `else` (yəni `texmin == gizli`) qolunda həm yekun mesaj çap olunur, həm də `break` ilə dövr dayandırılır.',
        hints: [
          '`cehd = 0` dövrdən əvvəl, `cehd = cehd + 1` isə `texmin = int(input())`-dan dərhal sonra olmalıdır.',
          'Düzgün tapıldıqda `print(f"Tapdın! Cəhd sayı: {cehd}")` və `break` yaz.',
        ],
        testCases: [
          {
            label: 'İlk cəhddə tapılır (42)',
            stdinInput: '42',
            expectedStdout: 'Tapdın! Cəhd sayı: 1',
          },
          {
            label: 'Bir neçə cəhd (20, 50, 42)',
            stdinInput: '20\n50\n42',
            expectedStdout: 'Çox kiçik\nÇox böyük\nTapdın! Cəhd sayı: 3',
          },
          {
            label: 'Sərhəd ədədlər (41, 43, 42)',
            stdinInput: '41\n43\n42',
            expectedStdout: 'Çox kiçik\nÇox böyük\nTapdın! Cəhd sayı: 3',
          },
          {
            label: '5 cəhddə tapılır',
            stdinInput: '10\n90\n30\n45\n42',
            expectedStdout: 'Çox kiçik\nÇox böyük\nÇox kiçik\nÇox böyük\nTapdın! Cəhd sayı: 5',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Maksimum 5 cəhd limiti əlavə et',
      problem:
        'Layihəni genişləndir: gizli ədəd yenə `42`-dir, amma oyunçunun maksimum 5 cəhdi var (`while cehd < 5:`). Əgər 5 cəhd ərzində tapsa `Tapdın! Cəhd sayı: <say>` çap edib dayanır. Əgər 5-ci cəhddə də tapa bilməsə, `Çox kiçik`/`Çox böyük` mesajından sonra sonda `Oyun bitdi! Gizli ədəd: 42` çap olunsun.',
      verifyStdin: '10\n20\n30\n40\n50',
      solutionCode: code(
        'gizli = 42',
        'cehd = 0',
        'tapildi = False',
        'while cehd < 5:',
        '    texmin = int(input())',
        '    cehd = cehd + 1',
        '    if texmin < gizli:',
        '        print("Çox kiçik")',
        '    elif texmin > gizli:',
        '        print("Çox böyük")',
        '    else:',
        '        print(f"Tapdın! Cəhd sayı: {cehd}")',
        '        tapildi = True',
        '        break',
        'if not tapildi:',
        '    print(f"Oyun bitdi! Gizli ədəd: {gizli}")',
      ),
      solutionExplanation:
        '`while cehd < 5:` dövrü ən çoxu 5 dəfə işləyir. Oyunçu tapdıqda `tapildi = True` edilir və `break` ilə dövrdən çıxılır. Əgər 5 cəhd bitibsə və `tapildi` hələ də `False`-dursa, dövrdən sonrakı `if not tapildi:` bloku uduzma mesajını çap edir.',
    },
    quiz: {
      title: 'Dərs 4.5 Layihə testi',
      description: 'Gizli ədəd oyununun məntiqini yoxla.',
      questions: [
        q(
          'Niyə `cehd = 0` sətri `while` dövründən əvvəl yazılmalıdır?',
          'Dövrün içində yazılsa hər təkrarda sıfırlanar və cəhdləri düzgün saymaz',
          ['Python dövrün içində dəyişən yaratmağa icazə vermir', '`while` yalnız `cehd = 0` olduqda işləyir'],
          'Akkumulyator və sayğac dəyişənləri dövrdən əvvəl bir dəfə başlanğıc dəyər almalı, dövrün içində isə yalnız artırılmalıdır.',
          0,
        ),
        q(
          'Oyunçu 1-ci cəhddə 42 yazdıqda `cehd = cehd + 1` sətri `if`-dən əvvəl yazılıbsa, ekrana nə çıxır?',
          'Tapdın! Cəhd sayı: 1',
          ['Tapdın! Cəhd sayı: 0', 'Çox kiçik'],
          '`cehd` əvvəl 0 idi, `input()`-dan dərhal sonra 1 oldu və `else` qolunda 1 kimi çap edildi.',
          1,
        ),
        q(
          'Cəhd limiti olan oyunda dövrdən sonra `if not tapildi:` nə vaxt işləyir?',
          'Yalnız bütün cəhdlər bitdikdə və oyunçu gizli ədədi heç bir cəhddə tapmadıqda',
          ['Oyunçu ilk cəhddə tapdıqda', 'Hər cəhddən sonra'],
          '`if not tapildi:` dövrdən kənardadır (girintisizdir) və yalnız `tapildi` dəyişəni `False` qaldıqda icra olunur.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'İnteraktiv oyun dövrü üçün `while True:` + `break` və ya `while cehd < limit:` şablonu idealdır.',
      'Sayğac (`cehd = 0`) dövrdən əvvəl yaradılır, hər cəhddə `cehd = cehd + 1` ilə artırılır.',
      'Bayraq dəyişəni (`tapildi = False`) dövrün `break` ilə, yoxsa limit bitdiyi üçün dayandığını ayırd etməyə kömək edir.',
    ],
    completionCriteria: [
      'Gizli ədəd oyununu sıfırdan özüm yaza bilirəm',
      'Cəhd limitli versiyanı `tapildi` bayrağı ilə qura bilirəm',
      'Modul 4-ün bütün dövr alətlərini (`for`, `while`, `range`, `break`, `continue`, iç-içə dövrlər) sərbəst tətbiq edirəm',
    ],
    nextLessonConnection:
      'Təbriklər, Modul 4 tamamlandı! İndiyə qədər hər dəyişəndə yalnız tək bir dəyər saxlayırdıq. Növbəti modulda (Modul 5) bir dəyişəndə onlarla məlumatı birlikdə saxlamağı — Siyahıları (list), Kortejləri (tuple), Çoxluqları (set) və Lüğətləri (dict) öyrənəcəyik.',
  };

  return [lesson3, lesson4, lesson5];
}
