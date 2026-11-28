import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module7LessonsPartB(moduleId: string): PedagogicalLessonSpec[] {
  const lesson73: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 3,
    slug: 'fayllarla-islemek-open-with-oxuma-yazma',
    title: '7.3 Fayllarla işləmək: with open(), oxuma ("r"), yazma ("w") və əlavə etmə ("a")',
    summary:
      'with open(..., encoding="utf-8") ilə mətn fayllarını təhlükəsiz yaratmaq, yazmaq ("w"), sonuna əlavə etmək ("a") və sətirbəsətir oxumaq ("r").',
    estimatedMinutes: 35,
    whyWeLearn:
      'Proqram işini bitirib bağlanan kimi dəyişənlərdəki və siyahılardakı bütün məlumatlar operativ yaddaşdan (RAM) silinir. Hesabatları, istifadəçi qeydlərini və ya oyun xallarını qalıcı olaraq diskdə saxlamaq üçün **fayllarla işləməyi** bilməliyik.',
    learningObjectives: [
      '`with open(fayl, rejim, encoding="utf-8") as f:` blokunun niyə ən təhlükəsiz yol olduğunu bilmək',
      '`"w"` (yenidən yazma), `"a"` (sona əlavə etmə) və `"r"` (oxuma) rejimlərinin fərqini izah etmək',
      '`f.write()` ilə fayla mətn yazmaq (`\\n` yeni sətir simvolunun vacibliyi)',
      '`f.read()` və `for setir in f:` ilə faylı oxuyub `.strip()` ilə təmizləmək',
    ],
    prerequisites: [
      'Dərs 3.1: `\\n`, `.strip()` və `.split()`',
      'Dərs 4.1: `for` dövrü',
    ],
    simpleExplanationHeading: 'Fayl açmaq, yazmaq və oxumaq',
    simpleExplanation:
      'Faylla işləmək 3 addımdan ibarətdir: **aç → oxu/yaz → bağla**. Faylı bağlamağı unutmamaq üçün Python-da **`with open(...) as f:`** konstruksiyası işlədilir: blok bitən kimi Python faylı özü avtomatik bağlayır.\n\n**3 əsas rejim:**\n- `"w"` (**write** — yaz): fayl yoxdursa yaradır; **varsa içini tam silib** sıfırdan yazır!\n- `"a"` (**append** — əlavə et): faylın köhnə məzmununa toxunmur, yeni mətni **sonuna** əlavə edir.\n- `"r"` (**read** — oxu): mövcud faylı oxuyur (fayl yoxdursa `FileNotFoundError` verir).\n\nAzərbaycan hərflərinin (`ə, ö, ü, ğ, ç, ş`) pozulmaması üçün həmişə `encoding="utf-8"` göstərilir.',
    analogy: {
      title: 'Analogiya: yazı lövhəsi ("w") vs. gündəlik dəftər ("a")',
      scenario:
        '`"w"` rejimi sinifdəki ağ lövhə kimidir: yeni dərs başlayanda əvvəl lövhəni təmiz silirsən, sonra yazırsan. `"a"` rejimi isə gündəlik dəftərdir: dünən yazdıqlarını silmirsən, növbəti boş sətirdən davam edirsən.',
      technicalNote:
        'Vacib fərq: `print()` funksiyası sonda özü avtomatik yeni sətrə (`\\n`) keçir, amma `f.write()` **keçmir**! Yeni sətir üçün mətnin sonuna `\\n` simvolunu özün yazmalısan: `f.write("Salam\\n")`.',
    },
    technicalHeading: 'Texniki izah: with kontekst meneceri və sətirbəsətir oxuma',
    technicalExplanation:
      '1) `with open("qeyd.txt", "w", encoding="utf-8") as f:` blokunda `f` fayl obyektidir. Blokdan çıxanda (hətta xəta baş versə belə) `f.close()` avtomatik çağırılır.\n2) Faylı oxuyarkən `for setir in f:` hər sətri sonundakı `\\n` simvolu ilə birlikdə gətirir. Ona görə sətri emal etməzdən əvvəl `setir = setir.strip()` yazmaq standart qaydadır.',
    syntaxExample: {
      title: 'Fayla yazmaq və dərhal oxumaq',
      filename: 'file_sintaksis.py',
      code: code(
        'with open("_kodera_sınaq.txt", "w", encoding="utf-8") as f:',
        '    f.write("Aysel 95\\n")',
        '    f.write("Murad 88\\n")',
        '',
        'with open("_kodera_sınaq.txt", "r", encoding="utf-8") as f:',
        '    for setir in f:',
        '        print(setir.strip())',
      ),
      expectedOutput: 'Aysel 95\nMurad 88',
    },
    examples: [
      {
        title: 'Nümunə 1: "w" (sıfırdan yazma) və "a" (sona əlavə etmə) fərqi',
        filename: 'file_w_vs_a.py',
        code: code(
          'with open("_kodera_log.txt", "w", encoding="utf-8") as f:',
          '    f.write("1-ci qeyd\\n")',
          '',
          'with open("_kodera_log.txt", "a", encoding="utf-8") as f:',
          '    f.write("2-ci qeyd\\n")',
          '',
          'with open("_kodera_log.txt", "r", encoding="utf-8") as f:',
          '    print(f.read().strip())',
        ),
        expectedOutput: '1-ci qeyd\n2-ci qeyd',
        walkthroughIntro:
          'Əvvəl `"w"` ilə faylı yaradıb 1-ci sətri yazırıq, sonra `"a"` ilə 1-ci sətri silmədən 2-ci sətri sonuna əlavə edirik.',
        steps: [
          { line: 1, note: '`"w"` rejimi `_kodera_log.txt` faylını sıfırdan yaradır.' },
          { line: 4, note: '`"a"` rejimi faylın sonuna keçir və `"2-ci qeyd\\n"` əlavə edir.' },
          { line: 8, note: '`f.read()` bütün faylı tək mətn kimi oxuyur.' },
        ],
      },
      {
        title: 'Nümunə 2: fayldakı ədədləri oxuyub cəmini hesablamaq',
        filename: 'file_cem.py',
        code: code(
          'with open("_kodera_ededler.txt", "w", encoding="utf-8") as f:',
          '    f.write("10\\n25\\n15\\n")',
          '',
          'cem = 0',
          'with open("_kodera_ededler.txt", "r", encoding="utf-8") as f:',
          '    for setir in f:',
          '        cem = cem + int(setir.strip())',
          'print("Fayldakı cəm:", cem)',
        ),
        expectedOutput: 'Fayldakı cəm: 50',
        walkthroughIntro:
          'Fayldan oxunan hər sətir `str` olduğu üçün `int(setir.strip())` ilə tam ədədə çevirib toplayırıq.',
        steps: [
          { line: 6, note: '`for setir in f:` faylı sətirbəsətir oxuyur (`"10\\n"`, `"25\\n"`, `"15\\n"`).' },
          { line: 7, note: '`int(setir.strip())` boşluğu/yeni sətri təmizləyib ədədə çevirir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: mövcud olmayan faylı "r" ilə açmaq (FileNotFoundError)',
        description: 'Oxuma (`"r"`) rejimində fayl diskdə yoxdursa Python xəta verir.',
        wrongCode: code('with open("_olmayan_fayl_999.txt", "r", encoding="utf-8") as f:', '    print(f.read())'),
        expectedError: 'FileNotFoundError',
        whyItHappens:
          '`"r"` rejimi yeni fayl yaratmır; fayl tapılmadıqda `FileNotFoundError` qaldırır.',
        correctedCode: code(
          'with open("_kodera_yeni.txt", "w", encoding="utf-8") as f:',
          '    f.write("Salam")',
          'with open("_kodera_yeni.txt", "r", encoding="utf-8") as f:',
          '    print(f.read())',
        ),
      },
      {
        title: 'Xəta 2: f.write() içində \\n unudulması',
        description: 'Ayrı `f.write()` çağırışları `\\n` olmadan bütün sözləri bir sətrə yapışdırır.',
        wrongCode: code(
          'with open("_kodera_bitisik.txt", "w", encoding="utf-8") as f:',
          '    f.write("Bir")',
          '    f.write("İki")',
          'with open("_kodera_bitisik.txt", "r", encoding="utf-8") as f:',
          '    print(f.read())',
        ),
        whyItHappens:
          '`f.write()` sonda yeni sətir əlavə etmir, ona görə faylda `"Birİki"` yazılır.',
        correctedCode: code(
          'with open("_kodera_bitisik.txt", "w", encoding="utf-8") as f:',
          '    f.write("Bir\\n")',
          '    f.write("İki\\n")',
          'with open("_kodera_bitisik.txt", "r", encoding="utf-8") as f:',
          '    print(f.read().strip())',
        ),
      },
    ],
    exercises: [
      {
        title: 'Fayla yaz və sətir sayını oxu',
        instructions:
          'İstifadəçi əvvəl N (N ≥ 1), sonra N sətir mətn daxil edir. Onları `"qeydler.txt"` adlı fayla hər biri ayrı sətirdə (`\\n` ilə) yaz. Sonra `"qeydler.txt"` faylını `"r"` rejimində açıb içindəki boş olmayan sətirlərin sayını və ilk sətri çap et.',
        starterCode: 'n = int(input())\n# 1) "qeydler.txt" faylına yaz\n# 2) "qeydler.txt" faylından oxu\n',
        solutionCode: code(
          'n = int(input())',
          'with open("qeydler.txt", "w", encoding="utf-8") as f:',
          '    for i in range(n):',
          '        f.write(input() + "\\n")',
          '',
          'setirler = []',
          'with open("qeydler.txt", "r", encoding="utf-8") as f:',
          '    for s in f:',
          '        setirler.append(s.strip())',
          'print(len(setirler))',
          'print(setirler[0])',
        ),
        solutionExplanation:
          '1-ci `with open("qeydler.txt", "w", ...)` blokunda `n` sətir fayla yazılır. 2-ci `with open("qeydler.txt", "r", ...)` blokunda sətirlər fayldan oxunub siyahıya yığılır.',
        hints: [
          'Yazarkən `f.write(input() + "\\n")` istifadə et.',
          'Oxuyarkən `for s in f:` ilə gəzib `s.strip()` et.',
        ],
        testCases: [
          { label: '2 sətir: Salam / Kodera', stdinInput: '2\nSalam\nKodera', expectedStdout: '2\nSalam' },
          { label: '3 sətir: A / B / C', stdinInput: '3\nA\nB\nC', expectedStdout: '3\nA' },
        ],
      },
      {
        title: 'Xərclər faylından ümumi məbləği hesabla',
        instructions:
          'Əvvəl N, sonra N sətirdə `<kateqoriya> <məbləğ>` (məsələn `Yemək 15`) verilir. Əvvəlcə bu sətirləri `"xercler.txt"` faylına yaz. Sonra `"xercler.txt"` faylını oxuyaraq bütün məbləğlərin cəmini hesablayıb çap et.',
        starterCode: 'n = int(input())\n# "xercler.txt" faylına yaz, sonra faylı oxuyub məbləğlərin cəmini çap et\n',
        solutionCode: code(
          'n = int(input())',
          'with open("xercler.txt", "w", encoding="utf-8") as f:',
          '    for i in range(n):',
          '        f.write(input() + "\\n")',
          '',
          'cem = 0',
          'with open("xercler.txt", "r", encoding="utf-8") as f:',
          '    for setir in f:',
          '        h = setir.strip().split()',
          '        cem = cem + int(h[1])',
          'print(cem)',
        ),
        solutionExplanation:
          'Fayldan oxunan hər sətir `.strip().split()` ilə iki hissəyə ayrılır (`h[0]` kateqoriya, `h[1]` məbləğ) və `int(h[1])` cəmə toplanır.',
        hints: [
          'Oxuma dövründə `h = setir.strip().split()` və `cem = cem + int(h[1])` yaz.',
        ],
        testCases: [
          { label: 'Yemək 15 + Yol 5 → 20', stdinInput: '2\nYemək 15\nYol 5', expectedStdout: '20' },
          { label: '3 xərc: 10, 20, 30 → 60', stdinInput: '3\nA 10\nB 20\nC 30', expectedStdout: '60' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Bal jurnalını fayla yaz və əlaçıları oxu',
      problem:
        'Əvvəl N, sonra N sətirdə `<ad> <bal>` verilir. Hamısını `"jurnal.txt"` faylına yaz. Sonra faylı `"r"` rejimində oxu və yalnız balı `90` və ya daha yüksək olan tələbələrin adlarını ayrı sətirlərdə çap et.',
      verifyStdin: '3\nAysel 95\nMurad 80\nLəman 90',
      solutionCode: code(
        'n = int(input())',
        'with open("jurnal.txt", "w", encoding="utf-8") as f:',
        '    for i in range(n):',
        '        f.write(input() + "\\n")',
        'with open("jurnal.txt", "r", encoding="utf-8") as f:',
        '    for setir in f:',
        '        ad, bal = setir.strip().split()',
        '        if int(bal) >= 90:',
        '            print(ad)',
      ),
      solutionExplanation:
        'Fayl yazıldıqdan sonra bağlanır, yenidən `"r"` rejimində açılıb sətirbəsətir oxunur və `int(bal) >= 90` filtrindən keçənlər çap olunur.',
    },
    quiz: {
      title: 'Dərs 7.3 üzrə qısa test',
      description: 'Fayl rejimləri və with open() biliklərini yoxla.',
      questions: [
        q(
          'Mövcud faylın köhnə məzmununu silmədən sonuna yeni sətir əlavə etmək üçün hansı rejim seçilir?',
          '`"a"` (append)',
          ['`"w"` (write)', '`"r"` (read)'],
          '`"w"` mövcud faylın içini silir, `"a"` isə sonuna əlavə edir.',
          0,
        ),
        q(
          '`with open(...) as f:` blokundan istifadə etməyin əsas üstünlüyü nədir?',
          'Blok bitdikdə (hətta xəta baş versə belə) faylı avtomatik bağlayır',
          ['Faylı 10 dəfə sürətli oxuyur', '`encoding` yazmağa ehtiyac qalmır'],
          '`with` kontekst meneceri fayl resursunun açıq qalmasının qarşısını alır.',
          1,
        ),
        q(
          '`f.write("Salam")` ilə `print("Salam")` arasında yeni sətir baxımından nə fərq var?',
          '`f.write()` sonda avtomatik yeni sətir (`\\n`) qoymur, onu özümüz yazmalıyıq',
          ['`f.write()` iki boş sətir qoyur', 'Heç bir fərq yoxdur'],
          'Fayla ayrı sətirlər yazmaq üçün `"Salam\\n"` şəklində `\\n` əlavə edilməlidir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Faylları həmişə `with open(ad, rejim, encoding="utf-8") as f:` ilə aç.',
      '`"w"` sıfırdan yazır (köhnəni silir!), `"a"` sona əlavə edir, `"r"` oxuyur.',
      '`f.write()` sonda `\\n` qoymur; oxuyarkən isə `.strip()` ilə `\\n`-i təmizlə.',
    ],
    completionCriteria: [
      'Məlumatları fayla yazıb yenidən oxuya bilirəm',
      '`"w"` və `"a"` rejimlərinin fərqini dəqiq bilirəm',
    ],
    nextLessonConnection:
      'İstifadəçi rəqəm yerinə hərf yazanda (`ValueError`), 0-a böləndə (`ZeroDivisionError`) və ya fayl tapılmayanda (`FileNotFoundError`) proqramımız çökür! Növbəti dərsdə **Xətaların İdarə Edilməsi (`try / except`) və Sazlama (Debugging)** üsullarını öyrənəcəyik.',
  };

  const lesson74: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 4,
    slug: 'istisnalar-try-except-ve-debugging',
    title: '7.4 İstisnalar (try / except), xəta mesajlarını oxumaq və Debugging',
    summary:
      'Sintaksis, icra (runtime) və məntiq xətaları; try / except / else / finally ilə proqramın çökməsinin qarşısını almaq və sistemli sazlama (debugging).',
    estimatedMinutes: 40,
    whyWeLearn:
      'Real istifadəçilər həmişə gözlənilməz şeylər yazır: yaş yerinə `"iyirmi"`, bölən yerinə `0`, fayl adı yerinə mövcud olmayan fayl. Peşəkar proqram belə anda qırmızı xəta ekranı ilə çökməməli — xətanı nəzakətlə tutub (`try / except`) istifadəçiyə aydın mesaj verməlidir.',
    learningObjectives: [
      '3 xəta növünü (Sintaksis `SyntaxError`, İcra `Runtime Exception`, Məntiq `Logic bug`) fərqləndirmək',
      'Python `Traceback` çıxışında sətir nömrəsini, xəta növünü və səbəbini oxumaq',
      '`try / except ValueError:` və `except ZeroDivisionError:` ilə konkret xətaları tutmaq',
      'Dövr içində `try / except` ilə istifadəçi düzgün ədəd yazana qədər təkrar soruşmaq',
      'Məntiq xətalarını aralıq `print()` izləməsi və sərhəd testləri ilə tapmaq (debugging)',
    ],
    prerequisites: [
      'Dərs 2.2: `int()` və `ValueError`',
      'Dərs 4.2–4.3: `while True:` və `break`',
      'Dərs 6.1: funksiyalar',
    ],
    simpleExplanationHeading: 'try / except nədir və xətalar necə sazlanır (Debugging)?',
    simpleExplanation:
      '**Proqramlaşdırmada 3 cür xəta olur:**\n1) **Sintaksis xətası (`SyntaxError`):** Qrammatika pozulub (məsələn `if`-in sonunda `:` unudulub) — proqram heç işə düşmür.\n2) **İcra xətası / İstisna (`Exception`):** Qrammatika düzdür, amma iş zamanı mümkün olmayan əməliyyat baş verir: `int("abc")` → `ValueError`, `10 / 0` → `ZeroDivisionError`, olmayan açar → `KeyError`.\n3) **Məntiq xətası (`Bug`):** Proqram çökmür, amma düstur və ya şərt səhv yazıldığı üçün yanlış cavab çıxarır.\n\n**`try / except` qoruyucu toru:**\n```python\ntry:\n    x = int(input())\nexcept ValueError:\n    print("Zəhmət olmasa rəqəm yazın!")\n```\nPython əvvəlcə `try` blokunu sınayır. Xəta olmasa `except` atlanır; `ValueError` baş versə proqram çökmür, birbaşa `except` blokuna düşür!',
    analogy: {
      title: 'Analogiya: sirk akrobatının altındakı qoruyucu tor',
      scenario:
        'Akrobat (`try` bloku) ipin üstündə hərəkət edir. Hər şey uğurlu keçsə, tora dəymədən çıxışını bitirir. Əgər ayağı sürüşsə (xəta baş versə), yerə dəyib xəsarət almır — altdakı qoruyucu tora (`except` blokuna) düşür və tamaşa davam edir.',
      technicalNote:
        'Peşəkar qayda: boş `except:` yazıb bütün xətaları kor-koranə gizlətmək əvəzinə, gözlədiyin konkret xəta adını (`except ValueError:` və ya `except ZeroDivisionError:`) yaz ki, öz kodundakı digər təsadüfi səhvlər (`NameError`) gizli qalmasın.',
    },
    technicalHeading: 'Texniki izah: try / except / else / finally və Debugging addımları',
    technicalExplanation:
      '1) Bir `try` blokunun altında bir neçə fərqli `except` ola bilər (`except ValueError:`, `except ZeroDivisionError:`).\n2) İstəyə görə `else:` bloku yalnız `try`-da **heç bir xəta baş vermədikdə**, `finally:` bloku isə xəta olsa da, olmasa da **həmişə sonda** işləyir.\n3) **Debugging (Sazlama) alqoritmi:**\n   - **Addım 1:** Xəta mesajının (`Traceback`) ən son sətrinə və sətir nömrəsinə (`line N`) bax.\n   - **Addım 2:** Məntiq xətasıdırsa, şübhəli dövr və ya şərtin içinə dəyişənlərin dəyərini göstərən `print(f"DEBUG: i={i}, cem={cem}")` əlavə et.\n   - **Addım 3:** Sərhəd dəyərləri (`0`, `1`, mənfi ədəd, boş siyahı) ilə yoxla.',
    syntaxExample: {
      title: 'try / except ilə təhlükəsiz bölmə',
      filename: 'try_sintaksis.py',
      code: code(
        'def tehlukesiz_bol(a, b):',
        '    try:',
        '        return a / b',
        '    except ZeroDivisionError:',
        '        return "Sıfıra bölmək olmaz"',
        '',
        'print(tehlukesiz_bol(10, 2))',
        'print(tehlukesiz_bol(10, 0))',
      ),
      expectedOutput: '5.0\nSıfıra bölmək olmaz',
    },
    examples: [
      {
        title: 'Nümunə 1: bir neçə fərqli xətanı ayrı-ayrı tutmaq',
        filename: 'multi_except.py',
        code: code(
          'def hesabla(metn_a, metn_b):',
          '    try:',
          '        a = int(metn_a)',
          '        b = int(metn_b)',
          '        return f"Nəticə: {a // b}"',
          '    except ValueError:',
          '        return "Xəta: ədəd daxil edilməyib"',
          '    except ZeroDivisionError:',
          '        return "Xəta: sıfıra bölmə"',
          '',
          'print(hesabla("20", "4"))',
          'print(hesabla("iyirmi", "4"))',
          'print(hesabla("20", "0"))',
        ),
        expectedOutput: 'Nəticə: 5\nXəta: ədəd daxil edilməyib\nXəta: sıfıra bölmə',
        walkthroughIntro:
          'Eyni funksiya həm düzgün girişi, həm hərf yazılmasını (`ValueError`), həm də 0-a bölməni (`ZeroDivisionError`) çöküb dayanmadan idarə edir.',
        steps: [
          { line: 11, note: '`"20"` və `"4"` → xəta yoxdur, `Nəticə: 5`.' },
          { line: 12, note: '`int("iyirmi")` `ValueError` verir → 1-ci `except` işləyir.' },
          { line: 13, note: '`20 // 0` `ZeroDivisionError` verir → 2-ci `except` işləyir.' },
        ],
      },
      {
        title: 'Nümunə 2: düzgün ədəd yazılana qədər soruşan dövr',
        filename: 'input_retry.py',
        code: code(
          'while True:',
          '    s = input()',
          '    try:',
          '        yas = int(s)',
          '        break',
          '    except ValueError:',
          '        print("Yanlışdır, rəqəm yazın")',
          'print("Qəbul edildi:", yas)',
        ),
        verifyStdin: 'abc\n20.5\n19',
        expectedOutput: 'abc\nYanlışdır, rəqəm yazın\n20.5\nYanlışdır, rəqəm yazın\n19\nQəbul edildi: 19',
        walkthroughIntro:
          'İstifadəçi `"abc"` və `"20.5"` yazanda proqram çökmür, xəbərdarlıq edib yenidən soruşur; `"19"` yazanda `break` ilə çıxır.',
        steps: [
          { line: 4, note: '`int("abc")` xəta verdiyi üçün `break` sətrinə çatmır, birbaşa `except`-ə düşür.' },
          { line: 5, note: '`int("19")` uğurlu olduqda növbəti sətir olan `break` dövrü dayandırır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: sıfıra bölməni qorumamaq (ZeroDivisionError)',
        description: 'İstifadəçidən gələn bölən `0` olduqda qorunmamış bölmə proqramı çökdürür.',
        wrongCode: code('a = 10', 'b = 0', 'print(a / b)'),
        expectedError: 'ZeroDivisionError',
        whyItHappens:
          'Riyaziyyatda və Python-da ədədi 0-a bölmək təyin olunmayıb və `ZeroDivisionError: division by zero` qaldırır.',
        correctedCode: code(
          'a = 10',
          'b = 0',
          'try:',
          '    print(a / b)',
          'except ZeroDivisionError:',
          '    print("Sıfıra bölmək olmaz")',
        ),
      },
      {
        title: 'Xəta 2: məntiq xətası — ortalamanı dövrün İÇİNDƏ bölmək',
        description:
          'Proqram çökmür, amma `cem / len(a)` dövrün içində hər addımda və ya yanlış dəyişənlə hesablanır.',
        wrongCode: code(
          'a = [10, 20, 30]',
          'cem = 0',
          'for x in a:',
          '    cem = x',
          'print(cem / len(a))',
        ),
        whyItHappens:
          '`cem = cem + x` əvəzinə `cem = x` yazılıb; nəticədə `cem` yalnız sonuncu elementi (`30`) saxlayır və orta `20.0` əvəzinə `10.0` çıxır.',
        correctedCode: code(
          'a = [10, 20, 30]',
          'cem = 0',
          'for x in a:',
          '    cem = cem + x',
          'print(cem / len(a))',
        ),
      },
    ],
    exercises: [
      {
        title: 'Təhlükəsiz tam ədəd oxuyucu',
        instructions:
          'İstifadəçi bir sətir daxil edir. `try / except ValueError:` istifadə edərək onu `int()`-ə çevir: uğurlu olarsa ədədin kvadratını (`x * x`), xəta baş verərsə `Ədəd deyil` çap et.',
        starterCode: 's = input()\n# try / except ValueError ilə yoxla\n',
        solutionCode: code(
          's = input()',
          'try:',
          '    x = int(s)',
          '    print(x * x)',
          'except ValueError:',
          '    print("Ədəd deyil")',
        ),
        solutionExplanation:
          '`int(s)` uğurlu keçdikdə `x * x` çap olunur, `ValueError` qalxdıqda isə `except` bloku `"Ədəd deyil"` çap edir.',
        hints: [
          '`try:` içində `x = int(s)` və `print(x * x)` yaz.',
          '`except ValueError:` içində `print("Ədəd deyil")` yaz.',
        ],
        testCases: [
          { label: '7 → 49', stdinInput: '7', expectedStdout: '49' },
          { label: 'salam → Ədəd deyil', stdinInput: 'salam', expectedStdout: 'Ədəd deyil' },
          { label: '-4 → 16', stdinInput: '-4', expectedStdout: '16', isHidden: true },
        ],
      },
      {
        title: 'Qarışıq siyahıdan yalnız yararlı ədədləri topla (Modul 7 Layihəsi)',
        instructions:
          'Real fayllarda bəzən rəqəmlərin arasına xətalı mətnlər qarışır (məsələn `10 xəta 25 yox 5`). İstifadəçi tək sətirdə boşluqla ayrılmış sözlər daxil edir. Hər sözü `try / except ValueError:` ilə tam ədədə çevirməyə çalış: çevrilənlərin cəmini və neçə xətalı söz ötürüldüyünü `Cəm: <cəm>, Xətalı: <say>` formatında çap et.',
        starterCode: 'hisseler = input().split()\ncem = 0\nxetali = 0\n# Hər hissəni try/except ilə yoxla\n',
        solutionCode: code(
          'hisseler = input().split()',
          'cem = 0',
          'xetali = 0',
          'for h in hisseler:',
          '    try:',
          '        cem = cem + int(h)',
          '    except ValueError:',
          '        xetali = xetali + 1',
          'print(f"Cəm: {cem}, Xətalı: {xetali}")',
        ),
        solutionExplanation:
          'Dövr hər `h` sözünü `try` içində `int(h)` ilə çevirir. Rəqəmdirsə `cem`-ə toplanır, deyilsə `ValueError` tutulur və proqram çökmədən `xetali` sayğacı 1 artır.',
        hints: [
          '`for h in hisseler:` dövrünün İÇİNDƏ `try / except ValueError:` qur.',
        ],
        testCases: [
          { label: '10 xəta 25 yox 5 → Cəm: 40, Xətalı: 2', stdinInput: '10 xəta 25 yox 5', expectedStdout: 'Cəm: 40, Xətalı: 2' },
          { label: 'Hamısı ədəd: 1 2 3 → Cəm: 6, Xətalı: 0', stdinInput: '1 2 3', expectedStdout: 'Cəm: 6, Xətalı: 0' },
          { label: 'Hamısı mətn: a b → Cəm: 0, Xətalı: 2', stdinInput: 'a b', expectedStdout: 'Cəm: 0, Xətalı: 2', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Səhv kodu sazla (Debug et) — təhlükəsiz kalkulyator',
      problem:
        'Bir sətirdə `<a_ədədi> <əməl> <b_ədədi>` verilir (məsələn `20 / 4`, `10 / 0`, `abc + 5`). Əməl `+`, `-`, `*` və ya `/` ola bilər. Əgər `a` və ya `b` tam ədəd deyilsə `Xəta: ədəd deyil`, əgər `0`-a bölmə cəhdi varsa `Xəta: sıfıra bölmə`, əks halda nəticəni (`/` üçün `a / b`) çap et.',
      verifyStdin: '10 / 0',
      solutionCode: code(
        'h = input().split()',
        'try:',
        '    a = int(h[0])',
        '    emel = h[1]',
        '    b = int(h[2])',
        '    if emel == "+":',
        '        print(a + b)',
        '    elif emel == "-":',
        '        print(a - b)',
        '    elif emel == "*":',
        '        print(a * b)',
        '    elif emel == "/":',
        '        print(a / b)',
        'except ValueError:',
        '    print("Xəta: ədəd deyil")',
        'except ZeroDivisionError:',
        '    print("Xəta: sıfıra bölmə")',
      ),
      solutionExplanation:
        'İki ayrı `except` bloku həm `int()` çevirmə xətasını (`ValueError`), həm də `a / b` sıfıra bölmə xətasını (`ZeroDivisionError`) dəqiq ayırır.',
    },
    quiz: {
      title: 'Dərs 7.4 üzrə qısa test',
      description: 'try/except və xəta növləri üzrə biliklərini yoxla.',
      questions: [
        q(
          '`int("salam")` və `10 / 0` ifadələri uyğun olaraq hansı istisnaları (xətaları) qaldırır?',
          '`ValueError` və `ZeroDivisionError`',
          ['`SyntaxError` və `KeyError`', '`TypeError` və `IndexError`'],
          'Formatı rəqəmə uyğun olmayan mətn `ValueError`, sıfıra bölmə isə `ZeroDivisionError` verir.',
          0,
        ),
        q(
          'Proqram heç bir xəta mesajı vermədən işləyir, amma düsturda `+` yerinə `-` yazıldığı üçün səhv nəticə çıxarır. Bu hansı xəta növüdür?',
          'Məntiq xətası (Logic bug)',
          ['Sintaksis xətası (`SyntaxError`)', 'İstisna (`Runtime Exception`)'],
          'Məntiq xətalarında Python qrammatik və ya icra problemi görmür; onları testlərlə və `print` izləməsi ilə tapırıq.',
          1,
        ),
        q(
          'Niyə boş `except:` əvəzinə `except ValueError:` kimi konkret xəta adını yazmaq tövsiyə olunur?',
          'Çünki boş `except:` gözlənilməz digər xətaları da (məsələn dəyişən adında hərf səhvi olan `NameError`-u) gizlədib sazlamanı çətinləşdirir',
          ['Python 3-də boş `except:` qadağandır', 'Konkret ad yazanda kod 2 dəfə az yaddaş tutur'],
          'Yalnız gözlədiyin və necə həll edəcəyini bildiyin xətanı tutmaq təmiz kod qaydasıdır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`try / except` gözlənilən icra xətalarını (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`) tutub proqramın çökməsinin qarşısını alır.',
      'Həmişə konkret istisna növünü (`except ValueError:`) göstər.',
      'Məntiq xətalarını tapmaq üçün aralıq dəyişənləri izlə və sərhəd hallarını test et.',
    ],
    completionCriteria: [
      '`try / except` ilə istifadəçi daxiletməsini və bölmə əməliyyatını qoruya bilirəm',
      '`Traceback` xəta mesajını oxuyub səhvin hansı sətirdə və niyə baş verdiyini tapıram',
    ],
    nextLessonConnection:
      'Təbriklər, Modul 7 tamamlandı! Artıq bütün təməl alətlərə sahibsən. Növbəti modulda (Modul 8) proqramçı kimi düşünməyin zirvəsi olan **Əsas Alqoritmləri (axtarış, sıralama, iki göstərici)** və **Obyekt-Yönümlü Proqramlaşdırmanı (OOP: `class`, `object`, `__init__`, irsiyyət)** öyrənəcəyik.',
  };

  return [lesson73, lesson74];
}
