import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module6LessonsPartA(moduleId: string): PedagogicalLessonSpec[] {
  const lesson61: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'funksiyalar-def-parametr-return',
    title: '6.1 Funksiyalar: def, parametrlər və return',
    summary:
      'def ilə funksiya yaratmaq, parametr qəbul etmək, return ilə nəticə qaytarmaq və print() ilə return arasındakı həlledici fərq.',
    estimatedMinutes: 35,
    whyWeLearn:
      'İndiyə qədər `print()`, `len()`, `sum()`, `int()` kimi hazır funksiyaları işlətdik. Bəs öz proqramında eyni hesablamanı (məsələn, vergi və ya endirim düsturunu) 10 fərqli yerdə yazmalı olsan? Həmin 5 sətri 10 dəfə kopyalamaq əvəzinə ona bir ad verib **funksiya** yaradırsan və lazım olan hər yerdə tək sətirlə çağırırsan!',
    learningObjectives: [
      '`def ad(parametr):` ilə funksiya təyin etmək və `ad(arqument)` ilə çağırmaq',
      'Funksiyanı təyin etməklə çağırmaq arasındakı icra sırasını izah etmək',
      '`return` ilə funksiyadan nəticə qaytarmaq və onu dəyişəndə saxlamaq',
      '`print()` (ekrana göstərmək) ilə `return` (dəyəri geri qaytarmaq) fərqini dəqiq ayırmaq',
      '`return` icra olunan kimi funksiyanın dərhal dayandığını bilmək',
    ],
    prerequisites: [
      'Dərs 1.2–2.2: hazır funksiyaların (`print`, `len`, `int`) çağırılması',
      'Dərs 4.1–5.5: dövrlər və kolleksiyalar',
    ],
    simpleExplanationHeading: 'Funksiya nədir və return niyə print() deyil?',
    simpleExplanation:
      '**Funksiya** — adı olan, təkrar istifadə edilə bilən kiçik kod blokudur. `def` ("define" — təyin et) açar sözü ilə yaradılır:\n```python\ndef kvadrat(x):\n    return x * x\n```\nBurada `x` funksiyanın qəbul etdiyi **parametr** (giriş qutusu), `return` isə funksiyanın hesablayıb çağırıldığı yerə geri göndərdiyi **nəticədir**.\n\n**Ən vacib qayda (`print` vs `return`):**\n- `print()` dəyəri yalnız ekrana yazır, amma proqramın içində heç nə qaytarmır (`None` qaytarır). Ekrana yazılan rəqəmi sonradan `2`-yə vura bilməzsən!\n- `return` isə dəyəri funksiyanı çağıran sətrə təhvil verir ki, onu dəyişəndə saxlayıb (`cavab = kvadrat(5)`) başqa hesablamalarda işlədə biləsən.',
    analogy: {
      title: 'Analogiya: şirəçəkən maşın (giriş → emal → çıxış)',
      scenario:
        'Şirəçəkən maşına yuxarıdan portağal atırsan (parametr). Maşın içəridə onu sıxır (funksiyanın bədəni) və aşağıdakı stəkana şirəni tökür (`return`). Əgər maşın şirəni stəkana tökmək əvəzinə sadəcə ekranda şirənin şəklini göstərsəydi (`print`), sən o şirəni içə və ya başqa kokteylə qata bilməzdin!',
      technicalNote:
        'Texniki fakt: içində `return` olmayan (və ya boş `return` olan) hər bir Python funksiyası avtomatik olaraq `None` ("heç nə") qaytarır.',
    },
    technicalHeading: 'Texniki izah: təyin etmə, çağırma və erkən return',
    technicalExplanation:
      '1) Python `def ...:` blokunu oxuyanda içəridəki sətirləri **icra etmir** — sadəcə funksiyanı yaddaşda qeydə alır. İçəridəki kod yalnız funksiya **çağırılanda** (`kvadrat(5)`) işləyir.\n2) Funksiya çağırılmazdan əvvəl (yuxarıdakı sətirlərdə) `def` ilə təyin edilmiş olmalıdır; əks halda `NameError` baş verir.\n3) `return` həm nəticəni qaytarır, həm də funksiyanın icrasını **həmin andaca bitirir** (eynilə dövrdəki `break` kimi). `return`-dən aşağıda qalan sətirlər işləmir.',
    syntaxExample: {
      title: 'Funksiya təyini və çağırışı',
      filename: 'func_sintaksis.py',
      code: code(
        'def topla(a, b):',
        '    cem = a + b',
        '    return cem',
        '',
        'netice = topla(3, 5)',
        'print("Nəticə:", netice)',
        'print("İki qatı:", topla(10, 20) * 2)',
      ),
      expectedOutput: 'Nəticə: 8\nİki qatı: 60',
    },
    examples: [
      {
        title: 'Nümunə 1: return və print() fərqi',
        filename: 'return_vs_print.py',
        code: code(
          'def yalnız_cap_et(x):',
          '    print("İçəridə print:", x * 2)',
          '',
          'def geri_qaytar(x):',
          '    return x * 2',
          '',
          'a = yalnız_cap_et(5)',
          'b = geri_qaytar(5)',
          'print("a dəyəri:", a)',
          'print("b dəyəri:", b, "b + 1:", b + 1)',
        ),
        expectedOutput: 'İçəridə print: 10\na dəyəri: None\nb dəyəri: 10 b + 1: 11',
        walkthroughIntro:
          'Birinci funksiya `return` etmədiyi üçün `a` dəyişəninə `None` düşür; ikinci funksiya isə `10` qaytarır.',
        steps: [
          { line: 7, note: '`yalnız_cap_et(5)` ekrana `10` yazır, amma `return` olmadığı üçün `a = None` olur.' },
          { line: 8, note: '`geri_qaytar(5)` ekrana heç nə yazmır, `10` dəyərini `b` dəyişəninə qaytarır.' },
          { line: 10, note: '`b` əsl ədəd (`10`) olduğu üçün üzərinə `1` gələ bilirik (`11`).' },
        ],
      },
      {
        title: 'Nümunə 2: şərtlə erkən return',
        filename: 'erken_return.py',
        code: code(
          'def qiymet_herfi(bal):',
          '    if bal >= 90:',
          '        return "A"',
          '    if bal >= 70:',
          '        return "B"',
          '    return "C"',
          '',
          'print(qiymet_herfi(95))',
          'print(qiymet_herfi(75))',
          'print(qiymet_herfi(50))',
        ),
        expectedOutput: 'A\nB\nC',
        walkthroughIntro:
          '`return` funksiyanı dərhal dayandırdığı üçün `bal >= 90` doğru olduqda aşağıdakı sətirlərə heç baxılmır.',
        steps: [
          { line: 3, note: '`qiymet_herfi(95)`: `95 >= 90` doğrudur → `"A"` qaytarılır və funksiya həmin anda bitir.' },
          { line: 5, note: '`qiymet_herfi(75)`: 1-ci şərt yalan, 2-ci doğrudur → `"B"` qaytarılır.' },
          { line: 6, note: '`qiymet_herfi(50)`: hər iki şərt yalandır, sonuncu `return "C"` işləyir.' },
        ],
      },
      {
        title: 'Nümunə 3: siyahı qəbul edən funksiya',
        filename: 'siyahi_funksiyasi.py',
        code: code(
          'def musbetlerin_cemi(siyahi):',
          '    cem = 0',
          '    for x in siyahi:',
          '        if x > 0:',
          '            cem = cem + x',
          '    return cem',
          '',
          'print(musbetlerin_cemi([10, -5, 20, -3]))',
          'print(musbetlerin_cemi([-1, -2]))',
        ),
        expectedOutput: '30\n0',
        walkthroughIntro:
          'Eyni funksiyanı istənilən siyahı üçün dəfələrlə çağıra bilirik.',
        steps: [
          { line: 1, note: '`siyahi` parametri funksiyaya ötürülən siyahını qəbul edir.' },
          { line: 6, note: 'Vacib: `return cem` dövrdən SONRA (4 boşluqla) yazılıb ki, bütün elementlər toplanandan sonra qayıtsın.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: return-u dövrün içinə salmaq (erkən dayanma)',
        description:
          '`return` dövrün içində qaldıqda funksiya elə 1-ci təkrarda dayanır və qalan elementləri yoxlamır!',
        wrongCode: code(
          'def cem_tap(siyahi):',
          '    cem = 0',
          '    for x in siyahi:',
          '        cem = cem + x',
          '        return cem',
          'print(cem_tap([10, 20, 30]))',
        ),
        whyItHappens:
          '`return cem` 8 boşluq girinti ilə `for`-un içində yazılıb. 1-ci element (`10`) toplanan kimi `return` funksiyanı bitirir və `60` əvəzinə `10` çıxır.',
        correctedCode: code(
          'def cem_tap(siyahi):',
          '    cem = 0',
          '    for x in siyahi:',
          '        cem = cem + x',
          '    return cem',
          'print(cem_tap([10, 20, 30]))',
        ),
      },
      {
        title: 'Xəta 2: funksiyanı təyin etməzdən əvvəl çağırmaq (NameError)',
        description: 'Python kodu yuxarıdan aşağı oxuyur; `def` çağırışdan əvvəl gəlməlidir.',
        wrongCode: code('print(kvadrat(4))', 'def kvadrat(x):', '    return x * x'),
        expectedError: 'NameError',
        whyItHappens:
          '1-ci sətir icra olunanda Python hələ `def kvadrat` sətrinə çatmayıb və `NameError: name \'kvadrat\' is not defined` verir.',
        correctedCode: code('def kvadrat(x):', '    return x * x', 'print(kvadrat(4))'),
      },
    ],
    exercises: [
      {
        title: 'Düzbucaqlının sahəsi funksiyası',
        instructions:
          '`sahe(en, uzunluq)` adlı funksiya yaz — iki ədədin hasilini `return` etsin (`print` yox, `return`!). Sonra istifadəçidən iki tam ədəd oxu və funksiyanı çağırıb nəticəsini çap et.',
        starterCode: 'def sahe(en, uzunluq):\n    # hasili return et\n\na = int(input())\nb = int(input())\nprint(sahe(a, b))\n',
        solutionCode: code(
          'def sahe(en, uzunluq):',
          '    return en * uzunluq',
          '',
          'a = int(input())',
          'b = int(input())',
          'print(sahe(a, b))',
        ),
        solutionExplanation:
          '`sahe` funksiyası `en * uzunluq` dəyərini `return` edir; aşağıda `print(sahe(a, b))` qaytarılan dəyəri çap edir.',
        hints: [
          'Funksiyanın içində `return en * uzunluq` yaz.',
          'Test həm çıxışı, həm də `sahe` funksiyasının özünü yoxlayır.',
        ],
        testCases: [
          {
            label: '4 və 5 → 20',
            stdinInput: '4\n5',
            expectedStdout: '20',
            assertionCode: 'assert sahe(3, 7) == 21',
          },
          {
            label: '10 və 0 → 0',
            stdinInput: '10\n0',
            expectedStdout: '0',
            assertionCode: 'assert sahe(6, 6) == 36',
          },
        ],
      },
      {
        title: 'Cütdürmü? (bool qaytaran funksiya)',
        instructions:
          '`cutdur(n)` adlı funksiya yaz: əgər `n` cüt ədəddirsə `True`, təkdirsə `False` `return` etsin. Sonra istifadəçidən bir tam ədəd oxu və `print(cutdur(x))` ilə nəticəni çap et.',
        starterCode: 'def cutdur(n):\n    # True və ya False return et\n\nx = int(input())\nprint(cutdur(x))\n',
        solutionCode: code(
          'def cutdur(n):',
          '    return n % 2 == 0',
          '',
          'x = int(input())',
          'print(cutdur(x))',
        ),
        solutionExplanation:
          '`n % 2 == 0` ifadəsinin nəticəsi artıq `True` və ya `False`-dur, ona görə birbaşa `return n % 2 == 0` yazmaq həm qısa, həm də aydın üsuldur.',
        hints: [
          '`return n % 2 == 0` və ya `if n % 2 == 0: return True else: return False` yaza bilərsən.',
        ],
        testCases: [
          { label: '8 → True', stdinInput: '8', expectedStdout: 'True', assertionCode: 'assert cutdur(14) is True and cutdur(7) is False' },
          { label: '5 → False', stdinInput: '5', expectedStdout: 'False' },
        ],
      },
      {
        title: 'Siyahıdakı cüt ədədlərin cəmi funksiyası',
        instructions:
          '`cut_cem(siyahi)` adlı funksiya yaz — siyahıdakı yalnız cüt ədədlərin cəmini hesablayıb `return` etsin. Sonra bir sətirdə boşluqla ayrılmış tam ədədləri oxu, ədəd siyahısına çevir və `print(cut_cem(ededler))` ilə çap et.',
        starterCode: 'def cut_cem(siyahi):\n    # cüt ədədlərin cəmini return et\n\nhisseler = input().split()\n# ədəd siyahısına çevir və cut_cem çağır\n',
        solutionCode: code(
          'def cut_cem(siyahi):',
          '    cem = 0',
          '    for x in siyahi:',
          '        if x % 2 == 0:',
          '            cem = cem + x',
          '    return cem',
          '',
          'ededler = []',
          'for h in input().split():',
          '    ededler.append(int(h))',
          'print(cut_cem(ededler))',
        ),
        solutionExplanation:
          '`cut_cem` dövrdə `x % 2 == 0` şərtini ödəyən elementləri `cem`-ə toplayır və dövrdən SONRA `return cem` edir.',
        hints: [
          '`return cem` mütləq `for` dövründən kənarda (4 boşluqla) olmalıdır.',
        ],
        testCases: [
          { label: '1 2 3 4 6 → 12', stdinInput: '1 2 3 4 6', expectedStdout: '12', assertionCode: 'assert cut_cem([2, 5, 8]) == 10' },
          { label: '1 3 5 → 0', stdinInput: '1 3 5', expectedStdout: '0' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Palindrom söz yoxlayıcısı funksiyası',
      problem:
        '`palindromdur(soz)` adlı funksiya yaz: söz böyük/kiçik hərf fərqinə baxmadan soldan-sağa və sağdan-sola eyni oxunursa (məsələn `"Ana"`, `"kələk"`, `"ütü"`) `True`, əks halda `False` qaytarsın. İstifadəçidən bir söz oxu və funksiyanın nəticəsini çap et.',
      verifyStdin: 'Ana',
      solutionCode: code(
        'def palindromdur(soz):',
        '    s = soz.lower()',
        '    return s == s[::-1]',
        '',
        'print(palindromdur(input()))',
      ),
      solutionExplanation:
        '`soz.lower()` hərfləri kiçildir, `s[::-1]` isə sözün tərsini verir. İkisi bərabərdirsə (`s == s[::-1]`) söz palindromdur.',
    },
    quiz: {
      title: 'Dərs 6.1 üzrə qısa test',
      description: 'def və return biliklərini yoxla.',
      questions: [
        q(
          'İçində `return` yazılmayan funksiya çağırıldıqda nə qaytarır?',
          '`None`',
          ['`0`', '`SyntaxError` xətası verir'],
          'Python-da `return` ifadəsi olmayan hər funksiya bitdikdə avtomatik `None` qaytarır.',
          0,
        ),
        q(
          'Bu kod ekrana nə çıxarır?',
          '10',
          ['10\n20', '30'],
          '`return 10` icra olunan kimi funksiya dərhal dayanır; ondan aşağıdakı `return 20` heç vaxt işləmir.',
          1,
          'def f():\n    return 10\n    return 20\nprint(f())',
        ),
        q(
          '`print()` və `return` arasındakı əsas fərq nədir?',
          '`print()` yalnız ekrana mətn çıxarır, `return` isə dəyəri çağırıldığı yerə qaytarır ki, hesablamada istifadə olunsun',
          ['Heç bir fərqi yoxdur, ikisi də eyni işi görür', '`return` yalnız dövrlərin içində işləyir'],
          '`return` funksiyanın çıxış dəyərini proqrama təhvil verir; `print()` isə sadəcə konsola göstərir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Funksiya `def ad(parametr):` ilə təyin olunur və yalnız `ad(arqument)` ilə çağırılanda işləyir.',
      '`return` hesablanmış nəticəni geri qaytarır və funksiyanı dərhal dayandırır.',
      'Dövrün içində yığım apararkən `return` dövrdən SONRA yazılmalıdır.',
    ],
    completionCriteria: [
      'Parametr qəbul edib `return` ilə nəticə qaytaran funksiya yaza bilirəm',
      '`print()` və `return` fərqini izah edə bilirəm',
      'Funksiyanı bir neçə fərqli arqumentlə çağırıb yoxlaya bilirəm',
    ],
    nextLessonConnection:
      'Növbəti dərsdə funksiyalara arqument ötürməyin daha çevik yollarını — mövqeyə görə, ada görə (`keyword`) və susmaya görə (`default`) parametrləri, həmçinin bir funksiyadan bir neçə dəyər qaytarmağı öyrənəcəyik.',
  };

  const lesson62: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'arqumentler-movqe-acar-soz-default',
    title: '6.2 Parametrlər və arqumentlər: mövqe, açar-söz (keyword) və default dəyərlər',
    summary:
      'Mövqeyə və ada görə arqument ötürmək, susmaya görə (default) parametr dəyərləri və bir funksiyadan kortejlə bir neçə dəyər qaytarmaq.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Dərs 4.4-də `print("A", end="")` yazanda əslində nə etdik? `print` funksiyasına birinci arqumenti mövqeyinə görə, `end=""` arqumentini isə **adına görə** ötürdük; `end` yazmayanda isə o, **susmaya görə (default)** yeni sətir (`"\\n"`) götürürdü. İndi öz funksiyalarımızda bu imkanları necə quracağımızı öyrənirik.',
    learningObjectives: [
      'Parametr (funksiya başlığındakı dəyişən) ilə arqument (çağırışda göndərilən dəyər) terminlərini fərqləndirmək',
      'Mövqeyə görə (`f(10, 20)`) və ada görə (`f(b=20, a=10)`) arqument ötürmək',
      'Susmaya görə (`def salamla(ad, dil="az"):`) default parametr təyin etmək',
      '`return min_x, max_x` ilə bir funksiyadan bir neçə dəyər qaytarıb açılışla (`a, b = f(...)`) qəbul etmək',
    ],
    prerequisites: [
      'Dərs 5.3: kortej açılışı (`a, b = ...`)',
      'Dərs 6.1: `def`, parametr və `return`',
    ],
    simpleExplanationHeading: 'Mövqe, ad (keyword) və susmaya görə (default) dəyər',
    simpleExplanation:
      '1) **Mövqeyə görə arqument:** `hesabla(100, 10)` yazanda 1-ci dəyər 1-ci parametrə, 2-ci dəyər 2-ci parametrə düşür. Sıranı səhv salsan, nəticə də səhv olar.\n\n2) **Ada görə (keyword) arqument:** `hesabla(endirim=10, qiymet=100)` yazanda parametrin adını açıq göstərirsən — sıra artıq önəmli deyil və kod daha oxunaqlı olur.\n\n3) **Susmaya görə (default) parametr:** `def salamla(ad, mesaj="Salam"):` yazsaq, çağırışda 2-ci arqumenti verməsək (`salamla("Aysel")`), `mesaj` avtomatik `"Salam"` olacaq; versək (`salamla("Aysel", "Xoş gəldin")`), bizim verdiyimiz dəyər işləyəcək.',
    analogy: {
      title: 'Analogiya: qəhvə sifarişi (susmaya görə şəkərsiz)',
      scenario:
        'Kafedə "Bir amerikano" deyirsən — barista susmaya görə (default) orta ölçü və şəkərsiz hazırlayır. Yalnız fərqli istəyəndə "böyük ölçü, 2 şəkərli" deyə əlavə arqument verirsən.',
      technicalNote:
        'Sintaksis qaydası: həm funksiyanı təyin edəndə (`def`), həm də çağıranda **adi (default-suz / mövqeli) elementlər həmişə əvvəldə**, default-lu / adlı elementlər isə **sonda** gəlməlidir.',
    },
    technicalHeading: 'Texniki izah: sıra qaydaları və çoxlu return',
    technicalExplanation:
      '1) `def f(a, b=10):` düzgündür, amma `def f(a=10, b):` `SyntaxError` verir (default-lu parametrdən sonra default-suz parametr gələ bilməz).\n2) Çağırışda da mövqeli arqumentlər adlı arqumentlərdən əvvəl yazılır: `f(5, b=20)` düzgündür, `f(a=5, 20)` isə `SyntaxError` verir.\n3) Bir funksiyadan bir neçə nəticə qaytarmaq üçün `return cem, orta` yazırıq. Python onları avtomatik `(cem, orta)` kortejinə bükür və çağıran tərəfdə `c, o = statistika(ballar)` ilə birbaşa iki dəyişənə açmaq olur.',
    syntaxExample: {
      title: 'Default parametr və çoxlu return',
      filename: 'args_sintaksis.py',
      code: code(
        'def qiymet_hesabla(mebleg, vergi=18):',
        '    yekun = mebleg + mebleg * vergi / 100',
        '    return yekun',
        '',
        'print(qiymet_hesabla(100))',
        'print(qiymet_hesabla(100, 10))',
        'print(qiymet_hesabla(vergi=5, mebleg=200))',
      ),
      expectedOutput: '118.0\n110.0\n210.0',
    },
    examples: [
      {
        title: 'Nümunə 1: default parametrlə salamlaşma',
        filename: 'default_param.py',
        code: code(
          'def salamla(ad, titul="Tələbə"):',
          '    return f"Salam, {titul} {ad}!"',
          '',
          'print(salamla("Aysel"))',
          'print(salamla("Murad", "Müəllim"))',
          'print(salamla(titul="Doktor", ad="Ləman"))',
        ),
        expectedOutput: 'Salam, Tələbə Aysel!\nSalam, Müəllim Murad!\nSalam, Doktor Ləman!',
        walkthroughIntro:
          '2-ci arqument verilməyəndə `"Tələbə"`, veriləndə isə göndərilən dəyər istifadə olunur.',
        steps: [
          { line: 4, note: '`salamla("Aysel")` — `titul` verilmədiyi üçün susmaya görə `"Tələbə"` götürülür.' },
          { line: 5, note: '`salamla("Murad", "Müəllim")` — `"Müəllim"` default dəyəri əvəz edir.' },
          { line: 6, note: 'Ada görə (`keyword`) ötürəndə sıranı dəyişmək mümkündür.' },
        ],
      },
      {
        title: 'Nümunə 2: funksiyadan bir neçə dəyər qaytarmaq (tuple unpacking)',
        filename: 'multi_return.py',
        code: code(
          'def min_ve_maks(siyahi):',
          '    return min(siyahi), max(siyahi)',
          '',
          'en_kicik, en_boyuk = min_ve_maks([40, 10, 90, 25])',
          'print(f"Min: {en_kicik}, Maks: {en_boyuk}")',
        ),
        expectedOutput: 'Min: 10, Maks: 90',
        walkthroughIntro:
          '`return min(siyahi), max(siyahi)` iki dəyəri kortej kimi qaytarır və çağırışda iki dəyişənə açılır.',
        steps: [
          { line: 2, note: 'Funksiya `(10, 90)` kortejini qaytarır.' },
          { line: 4, note: '`en_kicik` 10, `en_boyuk` isə 90 dəyərini alır.' },
        ],
      },
      {
        title: 'Nümunə 3: dərəcə funksiyası (susmaya görə kvadrat)',
        filename: 'quvvet_default.py',
        code: code(
          'def quvvet(eded, ust=2):',
          '    return eded ** ust',
          '',
          'print("5-in kvadratı:", quvvet(5))',
          'print("5-in kubu:", quvvet(5, 3))',
        ),
        expectedOutput: '5-in kvadratı: 25\n5-in kubu: 125',
        walkthroughIntro:
          'Ən çox kvadrat hesablandığı üçün `ust=2` default qoyulub; kub lazım olanda 2-ci arqument kimi `3` ötürülür.',
        steps: [
          { line: 4, note: '`quvvet(5)` → `ust` 2 götürülür: `5 ** 2 = 25`.' },
          { line: 5, note: '`quvvet(5, 3)` → `ust` 3 olur: `5 ** 3 = 125`.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: default parametrdən sonra adi parametr yazmaq (SyntaxError)',
        description: 'Funksiya başlığında default dəyəri olan parametrlər həmişə sonda gəlməlidir.',
        wrongCode: code('def f(a=1, b):', '    return a + b'),
        expectedError: 'SyntaxError',
        whyItHappens:
          'Python `f(5)` çağırılanda `5`-in `a`-ya, yoxsa `b`-yə aid olduğunu bilməzdi (`SyntaxError: parameter without a default follows parameter with a default`).',
        correctedCode: code('def f(b, a=1):', '    return a + b', 'print(f(5))'),
      },
      {
        title: 'Xəta 2: tələb olunan arqumenti ötürməmək (TypeError)',
        description: 'Default dəyəri olmayan parametr üçün arqument göndərilmədikdə `TypeError` yaranır.',
        wrongCode: code('def topla(a, b):', '    return a + b', 'print(topla(5))'),
        expectedError: 'TypeError',
        whyItHappens:
          '`b` parametrinin default dəyəri yoxdur və çağırışda verilməyib (`missing 1 required positional argument: \'b\'`).',
        correctedCode: code('def topla(a, b=0):', '    return a + b', 'print(topla(5))'),
      },
    ],
    exercises: [
      {
        title: 'Endirimli qiymət funksiyası (default parametr)',
        instructions:
          '`endirimli_qiymet(qiymet, faiz=10)` adlı funksiya yaz — `qiymet - qiymet * faiz / 100` dəyərini `return` etsin. İstifadəçidən bir qiymət (`float`) oxu; əvvəl funksiyanı yalnız `qiymet` ilə (10% default endirimlə), ikinci sətirdə isə `25` faiz endirimlə çağırıb çap et.',
        starterCode: 'def endirimli_qiymet(qiymet, faiz=10):\n    # hesabla və return et\n\nq = float(input())\nprint(endirimli_qiymet(q))\nprint(endirimli_qiymet(q, 25))\n',
        solutionCode: code(
          'def endirimli_qiymet(qiymet, faiz=10):',
          '    return qiymet - qiymet * faiz / 100',
          '',
          'q = float(input())',
          'print(endirimli_qiymet(q))',
          'print(endirimli_qiymet(q, 25))',
        ),
        solutionExplanation:
          '`faiz=10` default parametrdir: `endirimli_qiymet(q)` çağırışında 10%, `endirimli_qiymet(q, 25)` çağırışında isə 25% tətbiq edilir.',
        hints: [
          'Başlıq: `def endirimli_qiymet(qiymet, faiz=10):`.',
          'İçində `return qiymet - qiymet * faiz / 100` yaz.',
        ],
        testCases: [
          {
            label: '200 → 180.0 və 150.0',
            stdinInput: '200',
            expectedStdout: '180.0\n150.0',
            assertionCode: 'assert endirimli_qiymet(100) == 90.0 and endirimli_qiymet(100, 50) == 50.0',
          },
          { label: '80 → 72.0 və 60.0', stdinInput: '80', expectedStdout: '72.0\n60.0' },
        ],
      },
      {
        title: 'Tam bölmə və qalığı birlikdə qaytar',
        instructions:
          '`bol_ve_qaliq(a, b)` adlı funksiya yaz — `a // b` və `a % b` dəyərlərini birlikdə `return` etsin. İstifadəçidən iki tam ədəd oxu, funksiyanı çağır və `Tam: <tam>, Qalıq: <qalıq>` çap et.',
        starterCode: 'def bol_ve_qaliq(a, b):\n    # tam və qalığı return et\n\na = int(input())\nb = int(input())\n',
        solutionCode: code(
          'def bol_ve_qaliq(a, b):',
          '    return a // b, a % b',
          '',
          'a = int(input())',
          'b = int(input())',
          'tam, qaliq = bol_ve_qaliq(a, b)',
          'print(f"Tam: {tam}, Qalıq: {qaliq}")',
        ),
        solutionExplanation:
          '`return a // b, a % b` iki dəyəri kortej kimi qaytarır; `tam, qaliq = bol_ve_qaliq(a, b)` onları iki dəyişənə açır.',
        hints: [
          'Funksiyada `return a // b, a % b` yaz.',
          '`tam, qaliq = bol_ve_qaliq(a, b)` ilə qəbul et.',
        ],
        testCases: [
          {
            label: '17 və 5 → Tam: 3, Qalıq: 2',
            stdinInput: '17\n5',
            expectedStdout: 'Tam: 3, Qalıq: 2',
            assertionCode: 'assert bol_ve_qaliq(20, 6) == (3, 2)',
          },
          { label: '10 və 2 → Tam: 5, Qalıq: 0', stdinInput: '10\n2', expectedStdout: 'Tam: 5, Qalıq: 0' },
        ],
      },
      {
        title: 'Siyahı statistikası (cəm, min, maks)',
        instructions:
          '`statistika(siyahi)` funksiyası yaz — siyahının `(sum, min, max)` üçlüyünü `return` etsin. Bir sətirdə boşluqla ayrılmış tam ədədləri oxu, siyahıya çevir, funksiyadan qayıdan 3 dəyəri açılışla qəbul edib `<cəm> <min> <maks>` çap et.',
        starterCode: 'def statistika(siyahi):\n    # sum, min, max qaytar\n',
        solutionCode: code(
          'def statistika(siyahi):',
          '    return sum(siyahi), min(siyahi), max(siyahi)',
          '',
          'ededler = []',
          'for h in input().split():',
          '    ededler.append(int(h))',
          'c, mn, mx = statistika(ededler)',
          'print(c, mn, mx)',
        ),
        solutionExplanation:
          '`return sum(siyahi), min(siyahi), max(siyahi)` 3 elementli kortej qaytarır və `c, mn, mx` dəyişənlərinə açılır.',
        hints: [
          '`return sum(siyahi), min(siyahi), max(siyahi)` yaz.',
        ],
        testCases: [
          {
            label: '10 5 20 → 35 5 20',
            stdinInput: '10 5 20',
            expectedStdout: '35 5 20',
            assertionCode: 'assert statistika([1, 2, 3]) == (6, 1, 3)',
          },
          { label: '7 7 → 14 7 7', stdinInput: '7 7', expectedStdout: '14 7 7' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Çərçivəli başlıq funksiyası',
      problem:
        '`basliq_qur(metn, simvol="*", tekrar=3)` funksiyası yaz: mətnin sağında və solunda `simvol * tekrar` və bir boşluq olan sətir `return` etsin (məsələn `basliq_qur("Kodera")` → `"*** Kodera ***"`, `basliq_qur("Kodera", simvol="=", tekrar=2)` → `"== Kodera =="`). İstifadəçidən bir söz oxu, əvvəl default parametrlərlə, sonra `simvol="#"` və `tekrar=2` ilə çağırıb çap et.',
      verifyStdin: 'Python',
      solutionCode: code(
        'def basliq_qur(metn, simvol="*", tekrar=3):',
        '    kenar = simvol * tekrar',
        '    return f"{kenar} {metn} {kenar}"',
        '',
        's = input()',
        'print(basliq_qur(s))',
        'print(basliq_qur(s, simvol="#", tekrar=2))',
      ),
      solutionExplanation:
        '`simvol * tekrar` məsələn `"*" * 3 = "***"` yaradır. Default parametrlər sayəsində həm tək arqumentlə, həm də adlı arqumentlərlə çevik çağırılır.',
    },
    quiz: {
      title: 'Dərs 6.2 üzrə qısa test',
      description: 'Default və keyword arqument qaydalarını yoxla.',
      questions: [
        q(
          'Bu kod ekrana nə çıxarır?',
          '15',
          ['10', 'TypeError xətası'],
          '`b` verilmədiyi üçün onun default dəyəri (`5`) götürülür: `10 + 5 = 15`.',
          0,
          'def f(a, b=5):\n    return a + b\nprint(f(10))',
        ),
        q(
          'Aşağıdakı funksiya başlıqlarından hansı DÜZGÜNDÜR?',
          '`def hesabla(qiymet, vergi=18, endirim=0):`',
          ['`def hesabla(vergi=18, qiymet):`', '`def hesabla(qiymet=100, say, endirim=0):`'],
          'Default dəyəri olmayan parametrlər həmişə default dəyəri olanlardan əvvəl yazılmalıdır.',
          1,
        ),
        q(
          '`return a, b` ifadəsi əslində hansı məlumat növünü qaytarır?',
          '`tuple` (kortej)',
          ['`list` (siyahı)', '`dict` (lüğət)'],
          'Vergüllə ayrılmış `return a, b` ifadəsi `(a, b)` kortejini qaytarır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Default parametrlər (`def f(a, b=10):`) arqument verilmədikdə ehtiyat dəyər təmin edir və həmişə sonda yazılır.',
      'Adlı (`keyword`) arqumentlər (`f(b=20, a=10)`) sıradan asılılığı aradan qaldırır və oxunaqlılığı artırır.',
      '`return x, y` kortej qaytarır və `a, b = f()` ilə birbaşa açılır.',
    ],
    completionCriteria: [
      'Default parametrli funksiya yaza və həm default-la, həm də yeni dəyərlə çağıra bilirəm',
      'Funksiyadan 2-3 dəyəri birdən qaytarıb dəyişənlərə aça bilirəm',
    ],
    nextLessonConnection:
      'Funksiyanın içində yaratdığımız dəyişən funksiyadan çöldə görünürmü? Bəs çöldəki dəyişən funksiyanın içində necə davranır? Növbəti dərsdə Dəyişən Görünüş Sahəsini (`scope`), `lambda` funksiyalarını və Rekursiyanı öyrənəcəyik.',
  };

  return [lesson61, lesson62];
}
