import {
  compilePedagogicalModule,
  type ModuleContentBundle,
  type PedagogicalLessonSpec,
} from './pedagogicalBuilder.js';
import { module4LessonsPartB } from './pythonModule4b.js';

/** Module 4 (loops). Module row id = existing loops module (SEED_IDS.MOD_PY_3). */
export const PY_M4_MODULE_ID = '20000000-0000-4000-8000-000000000003';
/** Existing stub lesson id/slug that MUST be kept (now becomes the real lesson 4.1). */
export const PY_M4_LESSON_1_ID = '30000000-0000-4000-8000-000000000009';

/** Joins code lines with newlines (keeps code readable inside TypeScript). */
const c = (...lines: string[]): string => lines.join('\n');

// ---------------------------------------------------------------------------
// 4.1 for dövrü və range()
// ---------------------------------------------------------------------------
const lesson1: PedagogicalLessonSpec = {
  id: PY_M4_LESSON_1_ID,
  moduleId: PY_M4_MODULE_ID,
  sortOrder: 1,
  slug: 'for-dovru-giris',
  title: '4.1 for dövrü və range(): təkrarlanan işləri avtomatlaşdırmaq',
  summary:
    'for dövrü ilə eyni işi dəfələrlə təkrar etməyi, range() ilə say aralığı yaratmağı, mətnin hərflərini gəzməyi və cəm yığmağı öyrənirik.',
  estimatedMinutes: 40,
  whyWeLearn:
    'Təsəvvür et ki, ekrana 100 dəfə "Salam" yazdırmaq lazımdır. print("Salam") sətrini 100 dəfə əllə yazmaq həm yorucudur, həm də səhv etmək asandır. Kompüterlər məhz təkrarlanan işləri sürətlə və yorulmadan görmək üçün yaradılıb. Dövr (loop) eyni kodu bir dəfə yazıb istədiyimiz qədər təkrar işlətməyə imkan verir. Bu dərsdə for dövrünü öyrənirik.',
  learningObjectives: [
    'Dövrün nə olduğunu və nə üçün lazım olduğunu öz sözlərinlə izah etmək',
    'for dövrünü range(stop), range(start, stop) və range(start, stop, step) ilə yazmaq',
    'range()-də son ədədin daxil olmadığını (stop xaric olunur) bilmək',
    'Dövr dəyişəninin hər təkrarda necə dəyişdiyini addım-addım izləmək',
    'Mətnin hərflərini for harf in metn ilə gəzmək',
    'Cəm yığmaq üçün cem = cem + i şablonundan istifadə etmək',
    'Dövrün bədənini düzgün girinti (indentation) ilə yazmaq',
  ],
  prerequisites: [
    'Dəyişənlər və print()',
    'int(), input() və riyazi əməllər',
    'if / else və müqayisə operatorları',
    'f-string və mətnin hərfləri (indeks) haqqında ilkin bilik',
  ],
  simpleExplanationHeading: 'for dövrü nədir? Çox sadə izah',
  simpleExplanation:
    '**Dövr (loop)** — eyni kod hissəsinin dəfələrlə təkrar işləməsidir. Hər təkrara **iterasiya** deyilir (iterasiya sadəcə "bir dövrə" deməkdir).\n\n**for dövrü** təkrarların sayı əvvəlcədən məlum olanda işlədilir. Məsələn: "5 dəfə təkrarla" və ya "1-dən 10-a qədər hər ədəd üçün bunu et".\n\nSay aralığı yaratmaq üçün **range()** işlədirik. **range(5)** "0, 1, 2, 3, 4" ədədlərini verir — yəni 0-dan başlayır, 5-ə çatmır. Bu, təəccüblü görünə bilər, amma qayda sadədir: **son ədəd (stop) daxil olmur**.\n\n**Dövr dəyişəni** — hər təkrarda yeni dəyər alan dəyişəndir. `for i in range(3):` yazanda `i` əvvəlcə 0, sonra 1, sonra 2 olur.\n\n**Bədən (body)** — dövrün içində təkrarlanan sətirlərdir. Python bədəni **girinti** (sətrin əvvəlində 4 boşluq) ilə tanıyır. Girinti olmasa, sətir dövrə aid sayılmır.\n\n**Akkumulyator (yığıcı)** — nəticəni yığmaq üçün dövrdən əvvəl yaradılan dəyişəndir. Məsələn `cem = 0` yazıb hər təkrarda ona ədəd əlavə edirik.',
  analogy: {
    title: 'Real həyat bənzətməsi: boşqabları yumaq',
    scenario:
      'Evdə 5 boşqab var və hamısını yumaq lazımdır. Sən "boşqabı götür, sabunla, yu, qurula" işini hər boşqab üçün təkrar edirsən. Hər boşqab üçün təlimatı yenidən oxumursan — eyni təlimatı 5 dəfə icra edirsən. Dövr də belədir: bir dəfə yazılmış təlimat bir neçə dəfə icra olunur. "Hazırkı boşqab" isə dövr dəyişəni kimidir: hər dəfə başqa boşqab olur.',
    technicalNote:
      'Bu, yalnız bənzətmədir. Python-da "boşqab" yoxdur: dövr dəyişəni sadəcə dəyər saxlayan dəyişəndir (məsələn 0, 1, 2...). Real fərq: Python hər təkrardan əvvəl dövr dəyişəninə növbəti dəyəri avtomatik mənimsədir, sən bunu əllə etmirsən. Dövr bitəndən sonra dəyişən sonuncu dəyərini saxlayır.',
  },
  diagram: {
    title: 'Diaqram: for dövrünün addım-addım icra izləmə cədvəli',
    url: '/diagrams/python-loops-trace.svg',
    alt: 'for i in range(1, 5) dövründə i və cem dəyişənlərinin hər addımda necə dəyişdiyini göstərən cədvəl',
    caption: 'Hər dövr addımında i növbəti dəyəri alır və cem dəyişəni üzərinə toplanır; 5 daxil olmadığı üçün dövr 4-dən sonra bitir.',
  },
  technicalHeading: 'Texniki izah: for, range() və girinti',
  technicalExplanation:
    '**Sintaksis:** `for dəyişən in ardıcıllıq:` sətri iki nöqtə ilə bitməlidir. Ondan sonrakı bədən sətirləri eyni miqdarda (adətən 4 boşluq) içəridən yazılır.\n\n**range() üç şəkildə yazılır:**\n- `range(stop)` — 0-dan başlayır, 1-1 artır, `stop`-a çatmadan dayanır. `range(4)` → 0, 1, 2, 3.\n- `range(start, stop)` — `start`-dan başlayır, `stop`-a çatmadan dayanır. `range(2, 6)` → 2, 3, 4, 5.\n- `range(start, stop, step)` — `step` qədər addımlayır. `range(0, 10, 3)` → 0, 3, 6, 9. Addım **mənfi** ola bilər: `range(5, 0, -1)` → 5, 4, 3, 2, 1 (geriyə sayım). Mənfi addımda start stop-dan böyük olmalıdır, yoxsa heç bir təkrar olmur.\n\nHər üç halda **stop heç vaxt daxil olmur**. Düz 1-dən 5-ə qədər saymaq üçün `range(1, 6)` yazılır.\n\nRange-in içindəki ədədlər tam ədəd olmalıdır. `input()` mətn qaytardığı üçün onu `int()` ilə ədədə çevirmək lazımdır.\n\n**Mətn üzərində dövr:** `for harf in metn:` yazanda mətnin hər simvolu soldan sağa bir-bir `harf` dəyişəninə düşür.\n\n**Cəm şablonu:** `cem = 0` (dövrdən əvvəl), sonra dövrün içində `cem = cem + i`. Bu sətir "cem-in köhnə dəyərinə i-ni əlavə et və nəticəni yenə cem-ə yaz" deməkdir.',
  syntaxExample: {
    title: 'for dövrünün ümumi forması',
    filename: 'for_sintaksis.py',
    code: c('for i in range(3):', '    print(i)'),
    expectedOutput: c('0', '1', '2'),
  },
  examples: [
    {
      title: 'Nümunə 1: range(5) ilə ən sadə dövr',
      filename: 'range_bir_arqument.py',
      code: c('for i in range(5):', '    print(i)', 'print("Dövr bitdi")'),
      expectedOutput: c('0', '1', '2', '3', '4', 'Dövr bitdi'),
      walkthroughIntro:
        'Bu, ən sadə for dövrüdür. Əvvəlcə sətirlərin nə etdiyinə, sonra isə i dəyişəninin hər təkrarda necə dəyişdiyinə baxaq.',
      steps: [
        { line: 1, note: 'Sətir 1: range(5) 0, 1, 2, 3, 4 ədədlərini hazırlayır. Dövr hər ədədi növbə ilə i dəyişəninə verir. Sətir iki nöqtə ilə bitir.' },
        { line: 2, note: 'Sətir 2: girintili olduğu üçün dövrün bədənidir. i hansı dəyər alıbsa onu çap edir.' },
        { line: 3, note: 'Sətir 3: girintisizdir, deməli dövrə aid deyil. Dövr tam bitəndən sonra yalnız bir dəfə işləyir.' },
        { line: 1, note: 'İcra izi: 1-ci təkrar i = 0 → print 0. 2-ci təkrar i = 1 → print 1. 3-cü təkrar i = 2 → print 2. 4-cü təkrar i = 3 → print 3. 5-ci təkrar i = 4 → print 4. Ədəd qalmadı, dövr bitir. Cəmi 5 təkrar oldu, amma 5 çap olunmadı.' },
      ],
    },
    {
      title: 'Nümunə 2: range(start, stop) ilə 1-dən 5-ə qədər',
      filename: 'range_start_stop.py',
      code: c('for i in range(1, 6):', '    print(f"{i} x 2 = {i * 2}")'),
      expectedOutput: c('1 x 2 = 2', '2 x 2 = 4', '3 x 2 = 6', '4 x 2 = 8', '5 x 2 = 10'),
      walkthroughIntro:
        'Burada 1-dən 5-ə qədər ədədlərin 2-yə vurulmasını çap edirik. 5 daxil olsun deyə stop kimi 6 yazırıq.',
      steps: [
        { line: 1, note: 'Sətir 1: range(1, 6) 1, 2, 3, 4, 5 verir. 6 daxil olmur.' },
        { line: 2, note: 'Sətir 2: f-string içində {i} dövr dəyişəninin hazırkı dəyərini, {i * 2} isə onun iki mislini göstərir.' },
        { line: 1, note: 'İcra izi: i = 1 → "1 x 2 = 2". i = 2 → "2 x 2 = 4". i = 3 → "3 x 2 = 6". i = 4 → "4 x 2 = 8". i = 5 → "5 x 2 = 10". Sonra dövr bitir.' },
      ],
    },
    {
      title: 'Nümunə 3: addım (step) və geriyə sayım',
      filename: 'range_step.py',
      code: c(
        'for i in range(0, 10, 3):',
        '    print(i)',
        'print("Geri sayım:")',
        'for i in range(5, 0, -1):',
        '    print(i)',
        'print("Start!")',
      ),
      expectedOutput: c('0', '3', '6', '9', 'Geri sayım:', '5', '4', '3', '2', '1', 'Start!'),
      walkthroughIntro:
        'Birinci dövr 3-3 irəliləyir, ikinci dövr isə mənfi addımla geriyə sayır.',
      steps: [
        { line: 1, note: 'Sətir 1: range(0, 10, 3) 0-dan başlayır, hər dəfə 3 artır: 0, 3, 6, 9. Sonrakı 12 olardı, o isə 10-dan böyükdür, ona görə dayanır.' },
        { line: 2, note: 'Sətir 2: i-ni çap edir. İcra izi: i = 0, 3, 6, 9.' },
        { line: 3, note: 'Sətir 3: girintisizdir, birinci dövr bitəndən sonra bir dəfə işləyir.' },
        { line: 4, note: 'Sətir 4: range(5, 0, -1) 5-dən başlayır, hər dəfə 1 azalır və 0-a çatmadan dayanır: 5, 4, 3, 2, 1. 0 daxil olmur.' },
        { line: 5, note: 'Sətir 5: İcra izi: i = 5, 4, 3, 2, 1.' },
        { line: 6, note: 'Sətir 6: sayım bitəndən sonra "Start!" çap olunur.' },
      ],
    },
    {
      title: 'Nümunə 4: cəm yığmaq (akkumulyator)',
      filename: 'cem_yigici.py',
      code: c(
        'cem = 0',
        'for i in range(1, 6):',
        '    cem = cem + i',
        '    print(f"i = {i}, cem = {cem}")',
        'print(f"Yekun cəm: {cem}")',
      ),
      expectedOutput: c(
        'i = 1, cem = 1',
        'i = 2, cem = 3',
        'i = 3, cem = 6',
        'i = 4, cem = 10',
        'i = 5, cem = 15',
        'Yekun cəm: 15',
      ),
      walkthroughIntro:
        '1+2+3+4+5 cəmini tapırıq. cem dəyişəni nəticəni yığır, ona görə dövrdən əvvəl 0 olaraq yaradılır.',
      steps: [
        { line: 1, note: 'Sətir 1: cem = 0. Hələ heç nə toplanmayıb, ona görə 0-dan başlayırıq. Bu sətir dövrdən kənardadır, yoxsa hər təkrarda cem sıfırlanardı.' },
        { line: 2, note: 'Sətir 2: i 1, 2, 3, 4, 5 dəyərlərini alacaq.' },
        { line: 3, note: 'Sətir 3: cem = cem + i. Python əvvəlcə sağ tərəfi hesablayır (köhnə cem + i), sonra nəticəni cem-ə yazır.' },
        { line: 4, note: 'Sətir 4: hər təkrarın sonunda i və cem çap olunur.' },
        { line: 3, note: 'İcra izi: i = 1: cem = 0 + 1 = 1. i = 2: cem = 1 + 2 = 3. i = 3: cem = 3 + 3 = 6. i = 4: cem = 6 + 4 = 10. i = 5: cem = 10 + 5 = 15.' },
        { line: 5, note: 'Sətir 5: girintisizdir, dövr bitəndən sonra bir dəfə işləyir və yekun cəmi çap edir.' },
      ],
    },
    {
      title: 'Nümunə 5: mətnin hərflərini gəzmək',
      filename: 'metn_uzerinde.py',
      code: c(
        'metn = "banan"',
        'say = 0',
        'for harf in metn:',
        '    if harf == "a":',
        '        say = say + 1',
        '    print(f"harf = {harf}, say = {say}")',
        'print(f"a hərfi {say} dəfə var")',
      ),
      expectedOutput: c(
        'harf = b, say = 0',
        'harf = a, say = 1',
        'harf = n, say = 1',
        'harf = a, say = 2',
        'harf = n, say = 2',
        'a hərfi 2 dəfə var',
      ),
      walkthroughIntro:
        'for dövrü təkcə ədədlərlə yox, mətnlə də işləyir. Burada "banan" sözündəki a hərflərini sayırıq.',
      steps: [
        { line: 1, note: 'Sətir 1: metn dəyişəninə "banan" yazılır.' },
        { line: 2, note: 'Sətir 2: say = 0. Hələ heç bir a görməmişik. Bu da bir akkumulyatordur.' },
        { line: 3, note: 'Sətir 3: harf dəyişəni mətnin hərflərini soldan sağa bir-bir alır: b, a, n, a, n.' },
        { line: 4, note: 'Sətir 4: if ilə yoxlayırıq: hazırkı hərf "a"-dırmı? Bu sətir də dövrün içindədir.' },
        { line: 5, note: 'Sətir 5: yalnız şərt doğru olanda işləyir (iki səviyyə girinti). say bir vahid artır.' },
        { line: 6, note: 'Sətir 6: if-dən kənardadır (bir səviyyə girinti), ona görə hər hərf üçün işləyir.' },
        { line: 3, note: 'İcra izi: harf = b → a deyil, say = 0. harf = a → say = 1. harf = n → say = 1. harf = a → say = 2. harf = n → say = 2.' },
        { line: 7, note: 'Sətir 7: dövrdən sonra yekun nəticəni çap edir.' },
      ],
    },
  ],
  extraNotes: [
    {
      title: 'Dövr dəyişəninin adı',
      text: 'Dövr dəyişəninin adını özün seçə bilərsən: `i`, `say`, `harf`, `gun`. Ədədlər üçün adətən `i` yazılır, amma mənalı ad kodu daha oxunaqlı edir. Əgər dəyişənin dəyərindən dövrün içində istifadə etmirsənsə, yenə də yazmalısan — sintaksis bunu tələb edir.',
    },
  ],
  mistakes: [
    {
      title: 'Xəta 1: sətrin sonunda iki nöqtəni unutmaq',
      description: 'for sətrinin sonunda `:` yazılmalıdır. Onsuz Python dövrün harada başladığını anlamır.',
      wrongCode: c('for i in range(3)', '    print(i)'),
      expectedError: 'SyntaxError',
      whyItHappens:
        'Python for sətrinin sonunda iki nöqtə gözləyir. O olmadığı üçün kodu oxuya bilmir və SyntaxError (yazılış qaydası xətası) verir.',
      correctedCode: c('for i in range(3):', '    print(i)'),
    },
    {
      title: 'Xəta 2: bədəni girintisiz yazmaq',
      description: 'Dövrün içində təkrarlanmalı sətir içəri çəkilməyibsə, Python bədənin harada olduğunu bilmir.',
      wrongCode: c('for i in range(3):', 'print(i)'),
      expectedError: 'IndentationError',
      whyItHappens:
        'Python dövrün bədənini yalnız girinti ilə tanıyır. for sətrindən sonra içəri çəkilmiş sətir gözləyir, tapmayanda IndentationError (girinti xətası) verir.',
      correctedCode: c('for i in range(3):', '    print(i)'),
    },
    {
      title: 'Xəta 3: bir vahid səhv (son ədəd daxil olmur)',
      description:
        'Bu xəta proqramı çökdürmür, amma səhv nəticə verir. 1-dən 5-ə qədər çap etmək istəyirik, lakin range(1, 5) yazırıq.',
      wrongCode: c('for i in range(1, 5):', '    print(i)'),
      whyItHappens:
        'range(1, 5) yalnız 1, 2, 3, 4 verir, çünki stop (5) daxil olmur. 5-i də almaq üçün stop-u bir vahid böyük yazmaq lazımdır. Belə xətalara "off-by-one" (bir vahid səhv) deyilir.',
      correctedCode: c('for i in range(1, 6):', '    print(i)'),
    },
    {
      title: 'Xəta 4: input() nəticəsini ədədə çevirməmək',
      description: 'range() tam ədəd tələb edir, input() isə həmişə mətn qaytarır.',
      wrongCode: c('n = input()', 'for i in range(n):', '    print(i)'),
      verifyStdin: '3',
      expectedError: 'TypeError',
      whyItHappens:
        'input() "3" kimi mətn qaytarır, 3 ədədini yox. range() isə mətnlə işləyə bilmir və TypeError verir. Həll: int(input()).',
      correctedCode: c('n = int(input())', 'for i in range(n):', '    print(i)'),
    },
  ],
  exercises: [
    {
      title: '1-dən N-ə qədər çap et',
      instructions:
        'İstifadəçi bir N ədədi daxil edir. for dövrü ilə 1-dən N-ə qədər (N daxil olmaqla) ədədləri hər biri ayrı sətirdə çap et.\n\nMəsələn N = 3 olsa:\n1\n2\n3',
      starterCode: c('n = int(input())', '# for dövrünü bura yaz'),
      solutionCode: c('n = int(input())', 'for i in range(1, n + 1):', '    print(i)'),
      solutionExplanation:
        'N daxil olsun deyə stop kimi n + 1 yazırıq, çünki range stop-u daxil etmir. Dövr dəyişəni i 1-dən n-ə qədər dəyər alır və hər dəfə çap olunur. n = 3 üçün: range(1, 4) → i = 1, 2, 3.',
      hints: [
        'range(1, ?) yaz. Sonuncu ədəd daxil olmur.',
        'Stop dəyəri n + 1 olmalıdır.',
      ],
      testCases: [
        { label: 'N = 3', stdinInput: '3', expectedStdout: '1\n2\n3' },
        { label: 'N = 1', stdinInput: '1', expectedStdout: '1' },
        { label: 'N = 5', stdinInput: '5', expectedStdout: '1\n2\n3\n4\n5' },
      ],
    },
    {
      title: 'Geriyə sayım',
      instructions:
        'İstifadəçi N ədədini daxil edir. N-dən 1-ə qədər geriyə say (hər biri ayrı sətirdə), sonda isə `Başladı!` çap et.\n\nMəsələn N = 3 olsa:\n3\n2\n1\nBaşladı!',
      starterCode: c('n = int(input())', '# geriyə sayan dövrü bura yaz', 'print("Başladı!")'),
      solutionCode: c('n = int(input())', 'for i in range(n, 0, -1):', '    print(i)', 'print("Başladı!")'),
      solutionExplanation:
        'Geriyə saymaq üçün addım -1 olmalıdır: range(n, 0, -1). n-dən başlayır, hər dəfə 1 azalır və 0-a çatmadan dayanır, yəni sonuncu ədəd 1 olur. "Başladı!" sətri girintisizdir, deməli dövr bitəndən sonra bir dəfə çap olunur.',
      hints: [
        'Mənfi addım işlət: range(start, stop, -1).',
        'Stop 0 olarsa 0 daxil olmur, sonuncu ədəd 1 olur.',
      ],
      testCases: [
        { label: 'N = 3', stdinInput: '3', expectedStdout: '3\n2\n1\nBaşladı!' },
        { label: 'N = 1', stdinInput: '1', expectedStdout: '1\nBaşladı!' },
      ],
    },
    {
      title: '1-dən N-ə qədər cüt ədədlərin cəmi',
      instructions:
        'İstifadəçi N ədədi daxil edir. 1-dən N-ə qədər olan cüt ədədlərin cəmini tap və yalnız həmin cəmi çap et.\n\nMəsələn N = 6 olsa, cüt ədədlər 2, 4, 6-dır və cavab 12 olmalıdır.',
      starterCode: c('n = int(input())', 'cem = 0', '# dövrü bura yaz', 'print(cem)'),
      solutionCode: c(
        'n = int(input())',
        'cem = 0',
        'for i in range(2, n + 1, 2):',
        '    cem = cem + i',
        'print(cem)',
      ),
      solutionExplanation:
        'range(2, n + 1, 2) 2-dən başlayır və 2-2 irəliləyir, yəni yalnız cüt ədədləri verir. n daxil olsun deyə stop n + 1 yazılır. cem = 0 dövrdən əvvəl yaradılır, hər təkrarda cem = cem + i ilə cüt ədəd əlavə olunur. n = 6 üçün: 0+2=2, 2+4=6, 6+6=12. n = 1 olanda range(2, 2, 2) boşdur, dövr heç işləmir və cem 0 qalır.',
      hints: [
        'Hər ədədi yoxlamaq əvəzinə step = 2 ilə birbaşa cüt ədədlərdən başla.',
        'Başlanğıc 2, stop n + 1, addım 2.',
      ],
      testCases: [
        { label: 'N = 6', stdinInput: '6', expectedStdout: '12' },
        { label: 'N = 1 (cüt ədəd yoxdur)', stdinInput: '1', expectedStdout: '0' },
        { label: 'N = 9', stdinInput: '9', expectedStdout: '20' },
      ],
    },
    {
      title: 'Sait hərfləri say',
      instructions:
        'İstifadəçi kiçik hərflərlə bir söz daxil edir. Sözdəki sait hərflərin (a, e, ə, ı, i, o, ö, u, ü) sayını for dövrü ilə tap və yalnız sayı çap et.\n\nİpucu: bir hərfin saitlər sırasında olub-olmadığını `harf in "aeəıioöuü"` ilə yoxlaya bilərsən.',
      starterCode: c('soz = input()', 'say = 0', '# dövrü bura yaz', 'print(say)'),
      solutionCode: c(
        'soz = input()',
        'say = 0',
        'for harf in soz:',
        '    if harf in "aeəıioöuü":',
        '        say = say + 1',
        'print(say)',
      ),
      solutionExplanation:
        'Dövr sözün hər hərfini harf dəyişəninə verir. if harf in "aeəıioöuü" hərfin saitlər mətninin içində olub-olmadığını yoxlayır. Doğrudursa say 1 artır. "kitab" üçün: k (yox), i (say=1), t (yox), a (say=2), b (yox) → 2. "mmm" üçün heç bir sait yoxdur, cavab 0.',
      hints: [
        'for harf in soz: yaz — hər hərf növbə ilə harf dəyişəninə düşəcək.',
        'Şərt doğru olanda say = say + 1 et.',
      ],
      testCases: [
        { label: 'kitab', stdinInput: 'kitab', expectedStdout: '2' },
        { label: 'sait yoxdur', stdinInput: 'mmm', expectedStdout: '0' },
        { label: 'azərbaycan', stdinInput: 'azərbaycan', expectedStdout: '4' },
      ],
    },
  ],
  challenge: {
    title: 'Çətin tapşırıq: faktorial',
    problem:
      'Müstəqil düşün. İstifadəçi N ədədi daxil edir (N ≥ 1). 1·2·3·…·N hasilini (N faktorial) tap və çap et.\n\nMəsələn N = 5 üçün 1·2·3·4·5 = 120.\n\nİpucu: cəm yığmağa bənzəyir, amma bu dəfə hasil yığırıq. Başlanğıc dəyər nə olmalıdır? Əgər 0 yazsan, nə baş verər?',
    verifyStdin: '5',
    solutionCode: c(
      'n = int(input())',
      'hasil = 1',
      'for i in range(1, n + 1):',
      '    hasil = hasil * i',
      'print(hasil)',
    ),
    solutionExplanation:
      'Hasil yığanda başlanğıc dəyər 1 olmalıdır, çünki 1 vurmada neytraldır (x * 1 = x). Başlanğıcı 0 yazsaq, 0 vurulan hər şey 0 olar. İcra izi (N = 5): hasil = 1. i = 1: 1·1 = 1. i = 2: 1·2 = 2. i = 3: 2·3 = 6. i = 4: 6·4 = 24. i = 5: 24·5 = 120. Dövr bitir və 120 çap olunur.',
  },
  quiz: {
    title: 'Dərs 4.1 üzrə qısa test',
    description: 'for dövrü və range() biliklərini yoxla.',
    questions: [
      {
        prompt: 'Bu kod nə çap edir? (Hər ədəd ayrı sətirdə)',
        codeSnippet: c('for i in range(4):', '    print(i)'),
        explanation: 'range(4) 0, 1, 2, 3 verir. Stop (4) daxil olmur və saymaq 0-dan başlayır.',
        options: [
          { text: '0, 1, 2, 3', isCorrect: true },
          { text: '1, 2, 3, 4', isCorrect: false },
          { text: '0, 1, 2, 3, 4', isCorrect: false },
        ],
      },
      {
        prompt: 'range(2, 8, 2) hansı ədədləri verir?',
        explanation: '2-dən başlayır, 2-2 artır: 2, 4, 6. Növbəti 8 olardı, amma stop daxil olmur.',
        options: [
          { text: '2, 4, 6', isCorrect: true },
          { text: '2, 4, 6, 8', isCorrect: false },
          { text: '4, 6, 8', isCorrect: false },
        ],
      },
      {
        prompt: 'range(5, 0, -1) hansı ədədləri verir?',
        explanation: 'Mənfi addım geriyə sayır: 5, 4, 3, 2, 1. 0 stop olduğu üçün daxil olmur.',
        options: [
          { text: '5, 4, 3, 2, 1', isCorrect: true },
          { text: '5, 4, 3, 2, 1, 0', isCorrect: false },
          { text: '4, 3, 2, 1, 0', isCorrect: false },
        ],
      },
      {
        prompt: 'Bu kod sonda nə çap edir?',
        codeSnippet: c('cem = 0', 'for i in range(1, 4):', '    cem = cem + i', 'print(cem)'),
        explanation: 'i = 1, 2, 3 olur. cem: 0+1=1, 1+2=3, 3+3=6. Sonda 6 çap olunur (print dövrdən kənardadır).',
        options: [
          { text: '6', isCorrect: true },
          { text: '3', isCorrect: false },
          { text: '10', isCorrect: false },
        ],
      },
    ],
  },
  keyTakeaways: [
    'for dövrü təkrarların sayı məlum olanda işlədilir.',
    'range(stop), range(start, stop), range(start, stop, step) — stop heç vaxt daxil olmur.',
    'Mənfi addım (məsələn -1) geriyə saymağa imkan verir.',
    'Dövrün bədəni girinti ilə təyin olunur və for sətri : ilə bitir.',
    'Cəm üçün cem = 0, hasil üçün hasil = 1 ilə başlayırıq və dövrdə yeniləyirik.',
    'for harf in metn ilə mətnin hərflərini gəzmək olar.',
  ],
  completionCriteria: [
    'range()-in üç formasını və hansı ədədləri verdiyini izah edə bilirəm.',
    'Dövr dəyişəninin hər təkrarda dəyərini kağız üzərində izləyə bilirəm.',
    'Cəm yığan dövr yaza bilirəm.',
    'Tapşırıqların hamısını yerinə yetirmişəm və testi keçmişəm.',
  ],
  nextLessonConnection:
    'for dövrü təkrarların sayı məlum olanda yaxşıdır. Bəs sayı əvvəlcədən bilmiriksə? Məsələn istifadəçi 0 yazana qədər ədəd oxumaq lazımdırsa. Növbəti dərsdə şərt doğru olduqca işləyən while dövrünü öyrənəcəyik.',
};

// ---------------------------------------------------------------------------
// 4.2 while dövrü
// ---------------------------------------------------------------------------
const lesson2: PedagogicalLessonSpec = {
  moduleId: PY_M4_MODULE_ID,
  sortOrder: 2,
  slug: 'while-dovru',
  title: '4.2 while dövrü: şərt doğru olduqca təkrarla',
  summary:
    'while dövrü ilə şərt doğru qaldıqca kodu təkrar etməyi, sayğac və akkumulyator dövrlərini, input ilə idarə olunan dövrləri və sonsuz dövrdən necə qaçmağı öyrənirik.',
  estimatedMinutes: 45,
  whyWeLearn:
    'Həyatda çox işin neçə dəfə təkrarlanacağını əvvəlcədən bilmirik. "Şorba qaynayana qədər qarışdır", "istifadəçi düzgün parol yazana qədər soruş" — burada təkrarların sayı məlum deyil, yalnız dayanma şərti məlumdur. Məhz belə hallar üçün while dövrü var.',
  learningObjectives: [
    'while dövrünün necə işlədiyini izah etmək: şərt hər təkrardan əvvəl yoxlanılır',
    'Sayğaclı while dövrü yazmaq',
    'Akkumulyator (cəm) ilə while dövrü yazmaq',
    'İstifadəçi daxil etməsi ilə idarə olunan dövr yazmaq (məsələn 0 və ya "bitdi" yazanda dayanmaq)',
    'Sonsuz dövrün niyə yaranlığını bilmək və ondan qaçmaq',
    'for və while arasında düzgün seçim etmək',
  ],
  prerequisites: [
    'Dərs 4.1: for dövrü və range()',
    'Müqayisə operatorları (<, <=, ==, !=) və True/False',
    'input() və int()',
  ],
  simpleExplanationHeading: 'while dövrü nədir? Çox sadə izah',
  simpleExplanation:
    '**while** sözü "…olduqca" deməkdir. While dövrü belə işləyir: Python şərtə baxır. Şərt **True** (doğru) olsa, bədəni bir dəfə icra edir və yenidən şərtə qayıdır. Şərt **False** (yalan) olanda dövr bitir və proqram dövrdən sonrakı sətirlə davam edir.\n\n**Şərt** — nəticəsi True və ya False olan ifadədir, məsələn `sayac <= 5`.\n\n**Sayğac (counter)** — neçənci təkrarda olduğumuzu saxlayan dəyişəndir, məsələn `sayac = 1`. Hər təkrarda onu özümüz artırmalıyıq: `sayac = sayac + 1`.\n\n**Sonsuz dövr** — heç vaxt bitməyən dövrdür. Şərt həmişə True qalanda baş verir. Ən çox səbəb: şərtdə iştirak edən dəyişəni dövrün içində dəyişməyi unutmaq.\n\n**Gözətçi (sentinel) dəyər** — istifadəçinin "bitirmək istəyirəm" demək üçün yazdığı xüsusi dəyərdir (məsələn 0 və ya "bitdi").',
  analogy: {
    title: 'Real həyat bənzətməsi: stəkanı doldurmaq',
    scenario:
      'Stəkana su tökürsən. Hər dəfə soruşursan: "Stəkan hələ dolmayıb?" Dolmayıbsa, bir az da tökürsən və yenə baxırsan. Dolanda dayanırsan. Neçə dəfə tökəcəyini əvvəlcədən bilmirsən — yalnız "dolana qədər" qaydasını bilirsən.',
    technicalNote:
      'Bu bənzətmədir. Real fərq: Python "stəkanın dolduğunu" özü görmür. Sən şərtdə istifadə olunan dəyişəni dövrün içində özün yeniləməlisən. Əgər dəyişən dəyişmirsə, şərt heç vaxt False olmur və dövr sonsuz davam edir. Həmçinin şərt yalnız bədənin əvvəlində yoxlanılır: bədənin ortasında şərt False olsa belə, bədənin qalan sətirləri sona qədər icra olunur.',
  },
  technicalHeading: 'Texniki izah: while-ın icra qaydası',
  technicalExplanation:
    '**Sintaksis:** `while şərt:` sətri iki nöqtə ilə bitir, bədən girintili yazılır.\n\n**İcra qaydası:**\n1. Şərt yoxlanılır.\n2. True-dursa, bədənin hamısı icra olunur, sonra 1-ci addıma qayıdılır.\n3. False-dursa, dövr bitir.\n\nƏgər şərt ilk yoxlamada False-dursa, bədən **heç bir dəfə** işləmir.\n\n**Sayğaclı while üçün üç hissə lazımdır:**\n- dövrdən əvvəl başlanğıc dəyər (`sayac = 1`),\n- şərt (`while sayac <= 5:`),\n- bədənin içində yeniləmə (`sayac = sayac + 1`).\nBu üçündən biri çatışmasa, ya NameError, ya sonsuz dövr, ya da yanlış say alınır.\n\n**Input ilə idarə olunan dövr:** ilk dəyəri dövrdən əvvəl oxuyuruq, dövrün sonunda isə yenisini oxuyuruq. Beləliklə şərt həmişə ən son daxil edilmiş dəyərə baxır.\n\n**for yoxsa while?** Təkrarların sayı əvvəlcədən məlumdursa (1-dən 10-a qədər, mətnin hər hərfi) — **for**. Sayı məlum deyil, dayanma şərti məlumdur (istifadəçi 0 yazana qədər, ədəd 1-ə düşənə qədər) — **while**.\n\n**Sonsuz dövrdən çıxış:** əgər proqram donubsa, redaktorda dayandırma düyməsini bas. Yazarkən isə həmişə özündən soruş: "Dövrün içində şərtə təsir edən nəsə dəyişirmi?"',
  syntaxExample: {
    title: 'while dövrünün ümumi forması',
    filename: 'while_sintaksis.py',
    code: c('sayac = 1', 'while sayac <= 3:', '    print(sayac)', '    sayac = sayac + 1'),
    expectedOutput: c('1', '2', '3'),
  },
  examples: [
    {
      title: 'Nümunə 1: sayğaclı dövr',
      filename: 'while_sayac.py',
      code: c(
        'sayac = 1',
        'while sayac <= 5:',
        '    print(f"Sayğac: {sayac}")',
        '    sayac = sayac + 1',
        'print("Dövr bitdi")',
      ),
      expectedOutput: c('Sayğac: 1', 'Sayğac: 2', 'Sayğac: 3', 'Sayğac: 4', 'Sayğac: 5', 'Dövr bitdi'),
      walkthroughIntro:
        'Bu, while dövrünün ən sadə forması: başlanğıc dəyər, şərt və yeniləmə.',
      steps: [
        { line: 1, note: 'Sətir 1: sayac 1-dən başlayır. Bu sətir dövrdən kənardadır və yalnız bir dəfə işləyir.' },
        { line: 2, note: 'Sətir 2: hər təkrardan əvvəl sayac <= 5 yoxlanılır.' },
        { line: 3, note: 'Sətir 3: bədən — sayğacın dəyərini çap edir.' },
        { line: 4, note: 'Sətir 4: sayac-ı 1 artırır. Bu sətir olmasa sayac həmişə 1 qalar və dövr sonsuz olar.' },
        { line: 2, note: 'İcra izi: sayac = 1 → şərt True → çap 1, sayac = 2. sayac = 2 → True → çap 2, sayac = 3. sayac = 3 → çap 3, sayac = 4. sayac = 4 → çap 4, sayac = 5. sayac = 5 → 5 <= 5 True → çap 5, sayac = 6. sayac = 6 → 6 <= 5 False → dövr bitir.' },
        { line: 5, note: 'Sətir 5: dövr bitəndən sonra işləyir.' },
      ],
    },
    {
      title: 'Nümunə 2: cəm yığan while dövrü',
      filename: 'while_cem.py',
      code: c(
        'cem = 0',
        'eded = 1',
        'while cem < 20:',
        '    cem = cem + eded',
        '    print(f"eded = {eded}, cem = {cem}")',
        '    eded = eded + 1',
        'print(f"Son cəm: {cem}")',
      ),
      expectedOutput: c(
        'eded = 1, cem = 1',
        'eded = 2, cem = 3',
        'eded = 3, cem = 6',
        'eded = 4, cem = 10',
        'eded = 5, cem = 15',
        'eded = 6, cem = 21',
        'Son cəm: 21',
      ),
      walkthroughIntro:
        '1, 2, 3... ədədlərini cəmi 20-ni keçənə qədər toplayırıq. Neçə ədəd lazım olacağını əvvəlcədən bilmirik, ona görə while münasibdir.',
      steps: [
        { line: 1, note: 'Sətir 1: cem = 0, yığıcı.' },
        { line: 2, note: 'Sətir 2: eded = 1, növbəti toplanacaq ədəd.' },
        { line: 3, note: 'Sətir 3: cem 20-dən kiçik olduqca təkrarla.' },
        { line: 4, note: 'Sətir 4: cem-ə hazırkı eded əlavə olunur.' },
        { line: 5, note: 'Sətir 5: hazırkı eded və cem çap olunur.' },
        { line: 6, note: 'Sətir 6: eded 1 artır. Bu yeniləmə olmasa həmişə 1 toplanardı.' },
        { line: 3, note: 'İcra izi: (cem=0) 0<20 True: cem=1, eded→2. (1<20): cem=3, eded→3. (3<20): cem=6, eded→4. (6<20): cem=10, eded→5. (10<20): cem=15, eded→6. (15<20): cem=21, eded→7. (21<20) False → dövr bitir. Diqqət: cem 20-də dayanmadı, 21 oldu, çünki şərt yalnız təkrarın əvvəlində yoxlanılır.' },
        { line: 7, note: 'Sətir 7: son cəm 21 çap olunur.' },
      ],
    },
    {
      title: 'Nümunə 3: istifadəçi 0 yazana qədər ədədləri topla',
      filename: 'while_sentinel_eded.py',
      code: c(
        'cem = 0',
        'eded = int(input("Ədəd (bitirmək üçün 0): "))',
        'while eded != 0:',
        '    cem = cem + eded',
        '    eded = int(input("Ədəd (bitirmək üçün 0): "))',
        'print(f"Cəm: {cem}")',
      ),
      verifyStdin: '5\n3\n2\n0',
      expectedOutput: c(
        'Ədəd (bitirmək üçün 0): 5',
        'Ədəd (bitirmək üçün 0): 3',
        'Ədəd (bitirmək üçün 0): 2',
        'Ədəd (bitirmək üçün 0): 0',
        'Cəm: 10',
      ),
      walkthroughIntro:
        'Burada təkrarların sayı istifadəçidən asılıdır. 0 yazılması "bitirmək" siqnalıdır (gözətçi dəyər). Çıxışdakı hər sətirdə sual mətni və istifadəçinin yazdığı ədəd birlikdə görünür.',
      steps: [
        { line: 1, note: 'Sətir 1: cem = 0.' },
        { line: 2, note: 'Sətir 2: ilk ədəd dövrdən əvvəl oxunur ki, şərt yoxlanılanda eded artıq mövcud olsun.' },
        { line: 3, note: 'Sətir 3: eded 0-dan fərqli olduqca təkrarla (!= "bərabər deyil" deməkdir).' },
        { line: 4, note: 'Sətir 4: ədəd cem-ə əlavə olunur.' },
        { line: 5, note: 'Sətir 5: yeni ədəd oxunur. Bu, "yeniləmə" addımıdır. Bunsuz eded dəyişməz və dövr sonsuz olardı.' },
        { line: 3, note: 'İcra izi (yazılanlar 5, 3, 2, 0): eded = 5 → cem = 5, oxu 3. eded = 3 → cem = 8, oxu 2. eded = 2 → cem = 10, oxu 0. eded = 0 → şərt False → dövr bitir.' },
        { line: 6, note: 'Sətir 6: Cəm: 10 çap olunur. 0 cəmə daxil edilmədi, çünki dövr bədənə girmədi.' },
      ],
    },
    {
      title: 'Nümunə 4: "bitdi" sözünə qədər söz qəbul et',
      filename: 'while_sentinel_soz.py',
      code: c(
        'say = 0',
        'soz = input("Söz yaz (dayandırmaq üçün bitdi): ")',
        'while soz != "bitdi":',
        '    say = say + 1',
        '    print(f"Qəbul edildi: {soz.upper()}")',
        '    soz = input("Söz yaz (dayandırmaq üçün bitdi): ")',
        'print(f"Cəmi {say} söz yazdınız")',
      ),
      verifyStdin: 'alma\nnar\nbitdi',
      expectedOutput: c(
        'Söz yaz (dayandırmaq üçün bitdi): alma',
        'Qəbul edildi: ALMA',
        'Söz yaz (dayandırmaq üçün bitdi): nar',
        'Qəbul edildi: NAR',
        'Söz yaz (dayandırmaq üçün bitdi): bitdi',
        'Cəmi 2 söz yazdınız',
      ),
      walkthroughIntro: 'Eyni ideya, amma gözətçi dəyər mətndir. Sözlərin sayını da hesablayırıq.',
      steps: [
        { line: 1, note: 'Sətir 1: say = 0 — qəbul edilən sözlərin sayğacı.' },
        { line: 2, note: 'Sətir 2: ilk söz dövrdən əvvəl oxunur.' },
        { line: 3, note: 'Sətir 3: söz "bitdi"-dən fərqli olduqca davam et.' },
        { line: 4, note: 'Sətir 4: say 1 artır.' },
        { line: 5, note: 'Sətir 5: söz böyük hərflərlə çap olunur (upper() mətni böyük hərflərə çevirir).' },
        { line: 6, note: 'Sətir 6: növbəti söz oxunur.' },
        { line: 3, note: 'İcra izi: soz = "alma" → say = 1, çap ALMA, oxu "nar". soz = "nar" → say = 2, çap NAR, oxu "bitdi". soz = "bitdi" → şərt False → dövr bitir.' },
        { line: 7, note: 'Sətir 7: "bitdi" sayılmadı, ona görə nəticə 2-dir.' },
      ],
    },
    {
      title: 'Nümunə 5: while nə vaxt for-dan yaxşıdır? Neçə dəfə yarıya bölmək olar?',
      filename: 'while_yariya_bol.py',
      code: c(
        'eded = 100',
        'addim = 0',
        'while eded > 1:',
        '    eded = eded // 2',
        '    addim = addim + 1',
        '    print(f"addim = {addim}, eded = {eded}")',
      ),
      expectedOutput: c(
        'addim = 1, eded = 50',
        'addim = 2, eded = 25',
        'addim = 3, eded = 12',
        'addim = 4, eded = 6',
        'addim = 5, eded = 3',
        'addim = 6, eded = 1',
      ),
      walkthroughIntro:
        '100-ü 1-ə düşənə qədər tam bölmə (//) ilə yarıya bölürük. Neçə addım lazım olacağını əvvəlcədən bilmirik — bu, while üçün tipik haldır.',
      steps: [
        { line: 1, note: 'Sətir 1: başlanğıc ədəd 100.' },
        { line: 2, note: 'Sətir 2: addım sayğacı.' },
        { line: 3, note: 'Sətir 3: ədəd 1-dən böyük olduqca təkrarla.' },
        { line: 4, note: 'Sətir 4: // tam bölmədir, nəticənin kəsr hissəsi atılır (25 // 2 = 12). Bu sətir eded-i dəyişir, ona görə dövr bir gün bitəcək.' },
        { line: 5, note: 'Sətir 5: addım sayğacı artır.' },
        { line: 6, note: 'Sətir 6: addım və yeni ədəd çap olunur.' },
        { line: 3, note: 'İcra izi: 100 → 50 → 25 → 12 → 6 → 3 → 1. Ədəd 1 olanda 1 > 1 False olur və dövr dayanır. Cəmi 6 addım. for istifadə etsək, 6-nı əvvəlcədən bilməli idik.' },
      ],
    },
  ],
  extraNotes: [
    {
      title: 'Sonsuz dövr: nə baş verir və necə qaçmaq olar',
      text: 'Sonsuz dövrün ən tipik halı: `sayac = 1` yazıb `while sayac <= 3:` ilə dövr qurmaq, amma bədəndə `sayac = sayac + 1` yazmamaq. Onda sayac həmişə 1 qalır, `1 <= 3` həmişə True olur və proqram dayanmır. Qaçmaq üçün üç qayda: (1) başlanğıc dəyəri dövrdən əvvəl ver, (2) şərtdəki dəyişəni bədənin içində yenilə, (3) yenilənmənin şərti nəhayət False edəcəyinə əmin ol (məsələn sayğac artırırsansa, şərt "kiçikdir" yox, "böyükdür" olmasın).',
    },
  ],
  mistakes: [
    {
      title: 'Xəta 1: sayğacı yeniləməyi unutmaq (sonsuz dövr səbəbi)',
      description:
        'Sayğac dəyişmirsə, şərt həmişə True qalır və dövr heç vaxt bitmir. Proqramı donmasın deyə aşağıda yalnız nümayiş üçün "təhlükəsizlik" sayğacı əlavə olunub: o, dövrü 5 təkrardan sonra zorla dayandırır. Real proqramda bu olmasa dövr sonsuz davam edərdi.',
      wrongCode: c(
        'sayac = 1',
        'tehlukesizlik = 0',
        'while sayac <= 3 and tehlukesizlik < 5:',
        '    print(sayac)',
        '    tehlukesizlik = tehlukesizlik + 1',
      ),
      whyItHappens:
        'sayac dövrün içində heç dəyişmir, həmişə 1-dir. Ona görə sayac <= 3 hər dəfə True olur və 1 dəfələrlə çap olunur. Yalnız nümayiş üçün qoyulmuş tehlukesizlik sayğacı dövrü 5 təkrardan sonra dayandırdı. Əsl səhv: sayac = sayac + 1 sətri yoxdur.',
      correctedCode: c(
        'sayac = 1',
        'while sayac <= 3:',
        '    print(sayac)',
        '    sayac = sayac + 1',
      ),
    },
    {
      title: 'Xəta 2: dəyişəni əvvəlcədən yaratmamaq',
      description: 'Şərtdə istifadə olunan dəyişən dövrdən əvvəl mövcud olmalıdır.',
      wrongCode: c('while sayac <= 3:', '    print(sayac)', '    sayac = sayac + 1'),
      expectedError: 'NameError',
      whyItHappens:
        'Python şərti yoxlayanda sayac adlı dəyişəni axtarır, amma onu heç yerdə yaratmamısan. Bu NameError verir. Həll: dövrdən əvvəl sayac = 1 yaz.',
      correctedCode: c('sayac = 1', 'while sayac <= 3:', '    print(sayac)', '    sayac = sayac + 1'),
    },
    {
      title: 'Xəta 3: input() nəticəsini ədədlə müqayisə etmək',
      description: 'input() mətn qaytarır. Mətni ədədlə < ilə müqayisə etmək olmaz.',
      wrongCode: c('eded = input()', 'while eded < 10:', '    print(eded)'),
      verifyStdin: '5',
      expectedError: 'TypeError',
      whyItHappens:
        'eded burada "5" mətnidir, 5 ədədi deyil. Python mətnlə ədədi < ilə müqayisə edə bilmir və TypeError verir. Həll: int(input()).',
      correctedCode: c(
        'eded = int(input())',
        'while eded < 10:',
        '    print(eded)',
        '    eded = eded + 3',
      ),
    },
    {
      title: 'Xəta 4: şərtdə == əvəzinə tək = yazmaq',
      description: '= mənimsətmədir, müqayisə üçün isə == işlədilir.',
      wrongCode: c('eded = 5', 'while eded = 0:', '    print(eded)'),
      expectedError: 'SyntaxError',
      whyItHappens:
        'Tək = dəyişənə dəyər yazır, şərt kimi istifadə olunmur. Python bunu başa düşmür və SyntaxError verir. Bərabərlik yoxlamaq üçün == yaz, "bərabər deyil" üçün !=.',
      correctedCode: c('eded = 5', 'while eded != 0:', '    print(eded)', '    eded = eded - 1'),
    },
  ],
  exercises: [
    {
      title: 'while ilə geriyə sayım',
      instructions:
        'İstifadəçi N ədədini daxil edir (N ≥ 1). while dövrü ilə N-dən 1-ə qədər geriyə say (hər biri ayrı sətirdə), sonda `Start` çap et.',
      starterCode: c('n = int(input())', '# while dövrünü bura yaz', 'print("Start")'),
      solutionCode: c('n = int(input())', 'while n >= 1:', '    print(n)', '    n = n - 1', 'print("Start")'),
      solutionExplanation:
        'Şərt n >= 1: n 1 və ya daha böyük olduqca çap et və n-i 1 azalt. n = 3 üçün: 3 çap, n=2. 2 çap, n=1. 1 çap, n=0. İndi 0 >= 1 False, dövr bitir və Start çap olunur. n = n - 1 sətri olmasa dövr sonsuz olardı.',
      hints: ['Şərt: n >= 1.', 'Hər təkrarda n = n - 1 yaz ki, dövr bitsin.'],
      testCases: [
        { label: 'N = 3', stdinInput: '3', expectedStdout: '3\n2\n1\nStart' },
        { label: 'N = 1', stdinInput: '1', expectedStdout: '1\nStart' },
      ],
    },
    {
      title: '0 yazılana qədər ədədləri topla',
      instructions:
        'İstifadəçi ədədlər daxil edir. 0 daxil edəndə proqram dayanır. Daxil edilmiş ədədlərin cəmini çap et (0 cəmə təsir etmir). `input()` içinə mətn yazma.',
      starterCode: c('cem = 0', 'eded = int(input())', '# dövrü bura yaz', 'print(cem)'),
      solutionCode: c(
        'cem = 0',
        'eded = int(input())',
        'while eded != 0:',
        '    cem = cem + eded',
        '    eded = int(input())',
        'print(cem)',
      ),
      solutionExplanation:
        'İlk ədəd dövrdən əvvəl oxunur. Dövr eded 0 olmadıqca işləyir: ədədi cem-ə əlavə edir və yenisini oxuyur. Test "5, 3, 2, 0": cem = 5, 8, 10; sonra 0 oxunur və dövr bitir. Yalnız 0 yazılanda dövr heç işləmir və cavab 0 olur. Mənfi ədədlər də cəmə düşür: -4 + 4 + 7 = 7.',
      hints: [
        'İlk ədədi dövrdən əvvəl oxu.',
        'Dövrün sonunda yeni ədədi oxumağı unutma, əks halda dövr bitməz.',
      ],
      testCases: [
        { label: 'Adi hal', stdinInput: '5\n3\n2\n0', expectedStdout: '10' },
        { label: 'Dərhal 0', stdinInput: '0', expectedStdout: '0' },
        { label: 'Mənfi ədədlərlə', stdinInput: '-4\n4\n7\n0', expectedStdout: '7' },
      ],
    },
    {
      title: 'Ədədin rəqəmlərini say',
      instructions:
        'İstifadəçi müsbət tam ədəd daxil edir. Ədədin neçə rəqəmdən ibarət olduğunu while dövrü ilə tap və çap et (len() və ya str() istifadə etmə).\n\nİpucu: bir ədədi `// 10` ilə bölsən, son rəqəm silinir (123 // 10 = 12).',
      starterCode: c('n = int(input())', 'say = 0', '# dövrü bura yaz', 'print(say)'),
      solutionCode: c(
        'n = int(input())',
        'say = 0',
        'while n > 0:',
        '    n = n // 10',
        '    say = say + 1',
        'print(say)',
      ),
      solutionExplanation:
        'Hər təkrarda ədədin son rəqəmini silirik (n // 10) və sayğacı artırırıq. Ədəd 0 olanda dayanırıq. 12345: 1234 (say=1), 123 (2), 12 (3), 1 (4), 0 (5) → 5. Bir rəqəmli 7: 7 // 10 = 0, say = 1 → 1. 1000: 100, 10, 1, 0 → 4.',
      hints: [
        'n // 10 ədədin son rəqəmini atır.',
        'Ədəd 0 olana qədər davam et: while n > 0.',
      ],
      testCases: [
        { label: '12345', stdinInput: '12345', expectedStdout: '5' },
        { label: 'Bir rəqəm', stdinInput: '7', expectedStdout: '1' },
        { label: '1000', stdinInput: '1000', expectedStdout: '4' },
      ],
    },
    {
      title: 'Ən böyük ədədi tap',
      instructions:
        'İstifadəçi müsbət ədədlər daxil edir və sonda 0 yazır. Daxil edilən ədədlər arasında ən böyüyünü çap et. Ən azı bir müsbət ədəd daxil ediləcək. Əgər ilk ədəd dərhal 0-dırsa, 0 çap et.',
      starterCode: c('eded = int(input())', 'en_boyuk = eded', '# dövrü bura yaz', 'print(en_boyuk)'),
      solutionCode: c(
        'eded = int(input())',
        'en_boyuk = eded',
        'while eded != 0:',
        '    if eded > en_boyuk:',
        '        en_boyuk = eded',
        '    eded = int(input())',
        'print(en_boyuk)',
      ),
      solutionExplanation:
        'Başlanğıcda ilk ədədi ən böyük hesab edirik. Dövrdə hər yeni ədəd hazırkı en_boyuk-dan böyükdürsə, en_boyuk-u yeniləyirik. Test "3, 9, 4, 0": en_boyuk = 3, 9 > 3 → 9, 4 > 9 deyil. Cavab 9. Dərhal 0 olanda dövr işləmir və en_boyuk = 0 çap olunur. en_boyuk-u 0 ilə başlatmaq da işləyərdi (müsbət ədədlər üçün), amma ilk ədədlə başlamaq ümumi və daha etibarlı üsuldur.',
      hints: [
        'Başlanğıc en_boyuk dəyəri ilk ədəd olsun.',
        'if eded > en_boyuk: ilə yenilə, sonra növbəti ədədi oxu.',
      ],
      testCases: [
        { label: 'Adi hal', stdinInput: '3\n9\n4\n0', expectedStdout: '9' },
        { label: 'Bir ədəd', stdinInput: '5\n0', expectedStdout: '5' },
        { label: 'Eyni ədədlər', stdinInput: '7\n7\n0', expectedStdout: '7' },
        { label: 'Dərhal 0', stdinInput: '0', expectedStdout: '0' },
      ],
    },
  ],
  challenge: {
    title: 'Çətin tapşırıq: qiymətlərin ortası',
    problem:
      'Müstəqil düşün. İstifadəçi qiymətlər daxil edir və sonda -1 yazır. Proqram `Orta: ...` şəklində qiymətlərin ədədi ortasını (cəm / say) çap etməlidir. -1 qiymət sayılmır. Heç bir qiymət daxil edilməyibsə `Qiymət daxil edilmədi` çap et (0-a bölmə xətası olmasın!).\n\nİpucu: iki akkumulyator lazımdır — cəm üçün və say üçün.',
    verifyStdin: '80\n90\n70\n-1',
    solutionCode: c(
      'cem = 0',
      'say = 0',
      'qiymet = int(input())',
      'while qiymet != -1:',
      '    cem = cem + qiymet',
      '    say = say + 1',
      '    qiymet = int(input())',
      'if say == 0:',
      '    print("Qiymət daxil edilmədi")',
      'else:',
      '    print(f"Orta: {cem / say}")',
    ),
    solutionExplanation:
      'İki akkumulyator işlədirik: cem və say. Dövr -1 olmadıqca qiyməti cəmə əlavə edir, sayı 1 artırır və yeni qiymət oxuyur. Dövrdən sonra əvvəlcə say == 0 yoxlayırıq, çünki 0-a bölmək ZeroDivisionError verərdi. Test 80, 90, 70: cem = 240, say = 3, 240 / 3 = 80.0 (/ həmişə float qaytarır, ona görə 80.0 çap olunur).',
  },
  quiz: {
    title: 'Dərs 4.2 üzrə qısa test',
    description: 'while dövrü biliklərini yoxla.',
    questions: [
      {
        prompt: 'Bu kod nə çap edir? (Hər ədəd ayrı sətirdə)',
        codeSnippet: c('i = 3', 'while i > 0:', '    print(i)', '    i = i - 1'),
        explanation: 'i = 3 → çap 3, i = 2; çap 2, i = 1; çap 1, i = 0. İndi 0 > 0 False olur və dövr bitir.',
        options: [
          { text: '3, 2, 1', isCorrect: true },
          { text: '3, 2, 1, 0', isCorrect: false },
          { text: '2, 1, 0', isCorrect: false },
        ],
      },
      {
        prompt: 'Bu kodda bədən neçə dəfə işləyir?',
        codeSnippet: c('x = 10', 'while x < 10:', '    print("a")', '    x = x + 1'),
        explanation: 'Şərt ilk yoxlamada 10 < 10 yəni False-dur. Bədən heç bir dəfə işləmir.',
        options: [
          { text: 'Heç bir dəfə', isCorrect: true },
          { text: 'Bir dəfə', isCorrect: false },
          { text: 'Sonsuz dəfə', isCorrect: false },
        ],
      },
      {
        prompt: 'Aşağıdakı kod niyə sonsuz dövrdür?',
        codeSnippet: c('sayac = 1', 'while sayac <= 3:', '    print(sayac)'),
        explanation: 'sayac dövrün içində heç dəyişmir, həmişə 1-dir. 1 <= 3 həmişə True olduğu üçün dövr bitmir.',
        options: [
          { text: 'sayac dövrün içində artırılmır', isCorrect: true },
          { text: 'print() dövrdə işləmir', isCorrect: false },
          { text: 'while həmişə sonsuzdur', isCorrect: false },
        ],
      },
      {
        prompt: 'İstifadəçi 0 yazana qədər ədəd oxumaq lazımdır. Hansı dövr daha uyğundur?',
        explanation: 'Təkrarların sayı əvvəlcədən məlum deyil, yalnız dayanma şərti məlumdur. Belə hallarda while istifadə olunur.',
        options: [
          { text: 'while', isCorrect: true },
          { text: 'for range(10)', isCorrect: false },
          { text: 'heç biri olmaz', isCorrect: false },
        ],
      },
    ],
  },
  keyTakeaways: [
    'while şərt True olduqca bədəni təkrarlayır; şərt hər təkrardan əvvəl yoxlanılır.',
    'Sayğaclı while üçün başlanğıc dəyər, şərt və yeniləmə lazımdır.',
    'Şərtdəki dəyişən bədəndə dəyişməzsə, dövr sonsuz olur.',
    'Input ilə idarə olunan dövrdə ilk dəyər dövrdən əvvəl, növbəti dəyərlər dövrün sonunda oxunur.',
    'Sayı məlum olanda for, sayı məlum olmayanda (şərtə görə) while seçilir.',
  ],
  completionCriteria: [
    'while dövrünün icra qaydasını (yoxla → icra et → yenidən yoxla) izah edə bilirəm.',
    'Sonsuz dövrün səbəbini tapa və düzəldə bilirəm.',
    'Gözətçi dəyərlə dayanan dövr yaza bilirəm.',
    'Tapşırıqları və testi tamamlamışam.',
  ],
  nextLessonConnection:
    'Bəzən dövrü şərtin dəyişməsini gözləmədən ortadan dayandırmaq (break) və ya cari təkrarı atlayıb növbətiyə keçmək (continue) lazım olur. Növbəti dərsdə bunları öyrənəcəyik.',
};

export function buildPythonModule4(): ModuleContentBundle {
  return compilePedagogicalModule([lesson1, lesson2, ...module4LessonsPartB(PY_M4_MODULE_ID)]);
}


