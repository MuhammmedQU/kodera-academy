import type { LessonContentBlock } from '../../src/shared/types/domain.js';
import { deterministicUuid } from './pedagogicalBuilder.js';
import { PY_M1_IDS } from './pythonModule1.js';
import { PY_M2_IDS } from './pythonModule2.js';

/**
 * Pedagogical enhancements for the ORIGINAL Module 1 and Module 2 lessons.
 *
 * Rules:
 *  - Existing block IDs, lesson IDs and slugs are NEVER changed.
 *  - `patches` modify the content of an existing block (addressed by lesson + original sort_order).
 *  - `additions` insert NEW blocks (new deterministic IDs) after an original sort_order.
 *  - After weaving, sort_order is renumbered 1..n per lesson (IDs stay stable).
 *
 * Fields starting with `verify_` / `expected_error` are used only by tests
 * (tests/unit/python-content-examples.test.ts) to run the code in real Python.
 */

type Content = Record<string, unknown>;
interface Patch {
  lesson: string;
  sort: number;
  title?: string;
  merge: Content;
}
interface Addition {
  lesson: string;
  after: number;
  type: LessonContentBlock['block_type'];
  title: string | null;
  content: Content;
  exercise_id?: string | null;
}

const objectivesOf = (objectives: string[], prerequisites: string[]) => ({ objectives, prerequisites });

const patches: Patch[] = [
  // ---------------- 1.1 ----------------
  {
    lesson: PY_M1_IDS.LES_1_1,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        'Proqramın nə olduğunu öz sözlərinlə izah edə bilmək',
        'Alqoritm, kod və proqramlaşdırma dili sözlərinin mənasını bilmək',
        'Təlimatların ardıcıllığının nəticəni dəyişdiyini görmək',
      ],
      ['Heç bir əvvəlki bilik tələb olunmur'],
    ),
  },
  // ---------------- 1.2 ----------------
  {
    lesson: PY_M1_IDS.LES_1_2,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        '`print()` ilə mətni ekrana çıxarmaq',
        'Dırnaq işarələrinin nə üçün lazım olduğunu izah etmək',
        'Şərh (`#`) yazmaq və nə üçün lazım olduğunu bilmək',
        'Ən çox rast gəlinən 3 xətanı tanımaq və düzəltmək',
      ],
      ['Dərs 1.1: proqramın addım-addım təlimat olduğunu bilmək'],
    ),
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    sort: 7,
    title: 'Başlanğıcda ən çox edilən xətalar: böyük hərf və dırnaq',
    merge: {
      text: 'Birinci xəta: `Print("Salam")` — Python böyük və kiçik hərfi fərqləndirir, `Print` ilə `print` iki fərqli addır. İkinci xəta: `print(Salam)` — dırnaq yoxdur. Python `Salam` sözünü mətn kimi yox, dəyişən adı kimi axtarır. Hər iki halda Python `NameError` verir. Üçüncü xəta isə dırnağı açıb bağlamağı unutmaqdır (`SyntaxError`).',
      common_mistake: 'Print("Salam")',
      expected_error: 'NameError',
      why_it_happens:
        'Python `Print` adlı heç bir əmr tanımır, çünki əmrin adı kiçik hərflə `print` yazılır. Python böyük və kiçik hərfləri fərqli simvol sayır.',
      corrected_code: 'print("Salam")',
    },
  },
  // ---------------- 1.3 ----------------
  {
    lesson: PY_M1_IDS.LES_1_3,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        'Dəyişənin nə olduğunu və nə üçün lazım olduğunu izah etmək',
        '`=` ilə dəyişən yaratmaq və dəyərini dəyişmək',
        'Düzgün dəyişən adı seçmək',
        '`NameError` xətasının səbəbini tapmaq',
      ],
      ['Dərs 1.2: `print()` və dırnaq qaydası'],
    ),
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    sort: 3,
    title: 'Sadə analogiya: Etiketli qutu (və onun məhdudiyyəti)',
    merge: {
      text: 'Dəyişəni üzərində adı yazılmış bir qutu kimi düşünün. Qutunun üzərinə `ad` yazırıq və içinə `"Aysel"` qoyuruq. Sonra nə vaxt `ad` desək, Python həmin qutunu açır və içindəki `"Aysel"` dəyərini gətirir.\n\nDiqqət: bu sadələşdirilmiş analogiyadır. Texniki baxımdan Python-da dəyər yaddaşda ayrıca yaradılır, dəyişən adı isə ona yönələn etiketdir. `=` işarəsi dəyəri "köçürmür" — adı həmin dəyərə bağlayır. Bu fərq `y = x` yazdıqda nəyin baş verdiyini başa düşmək üçün vacibdir (aşağıdakı nümunəyə baxın).',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    sort: 7,
    title: 'Dəyişən adlandırma qaydaları və tez-tez edilən xətalar',
    merge: {
      common_mistake: '1ci_ad = "Ali"',
      expected_error: 'SyntaxError',
      why_it_happens:
        'Python dəyişən adının rəqəmlə başlamasına icazə vermir, çünki rəqəmlə başlayan yazını ədəd kimi oxumağa çalışır. Boşluq da qadağandır: `telebe adi` iki ayrı söz kimi oxunur.',
      corrected_code: 'ilk_ad = "Ali"\ntelebe_adi = "Ali"\nprint(ilk_ad, telebe_adi)',
    },
  },
  // ---------------- 1.4 ----------------
  {
    lesson: PY_M1_IDS.LES_1_4,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        '`str`, `int` və `float` növlərini fərqləndirmək',
        '`type()` ilə dəyərin növünü yoxlamaq',
        'Mətnləri `+` ilə birləşdirmək və niyə `"5" + "5"` nəticəsinin `55` olduğunu izah etmək',
        'Kəsr ədədlərin hesablamada nə üçün bəzən çox kiçik fərq verdiyini bilmək',
      ],
      ['Dərs 1.3: dəyişənlər'],
    ),
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    sort: 5,
    title: 'Real Nümunə: Market Çeki',
    merge: {
      scenario: '3 ədəd çörək alırıq, biri 0.50 AZN-dir. Ümumi məbləği hesablayaq:',
      code: 'mehsul = "Çörək"\nqiymet = 0.5\nsay = 3\ncem = qiymet * say\nprint(mehsul, "üçün ödəniş:", cem, "AZN")',
      expected_output: 'Çörək üçün ödəniş: 1.5 AZN',
      walkthrough:
        'Kəsr ədədi (`float`) tam ədədə (`int`) vurduqda nəticə `float` olur. `*` vurma işarəsidir. Nəticə `1.5` çıxır (`1.50` yox — Python lazımsız sıfırları yazmır).',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    sort: 6,
    title: 'Tez-tez edilən xəta: Mətnlə ədədi + ilə toplamaq',
    merge: {
      text: 'Python `"Yaşım: " + 20` yazdıqda xəta (`TypeError`) verir. Ən sadə düzəliş: mətni və ədədi `print()` daxilində vergüllə ayırmaq.',
      common_mistake: 'print("Yaşım: " + 20)',
      expected_error: 'TypeError',
      why_it_happens:
        'Python növləri öz-özünə çevirmir. `+` iki mətni birləşdirməyi və ya iki ədədi toplamağı bilir, amma mətnlə ədədi birlikdə nə edəcəyini bilmir. Siz hansını istədiyinizi qərar verməlisiniz.',
      corrected_code: 'print("Yaşım:", 20)',
    },
  },
  // ---------------- 2.1 ----------------
  {
    lesson: PY_M2_IDS.LES_2_1,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        '`input()` ilə istifadəçidən məlumat oxumaq',
        'Prompt (istifadəçiyə sual) yazmaq',
        '`input()`-un həmişə `str` qaytardığını bilmək və bunu `type()` ilə yoxlamaq',
      ],
      ['Dərs 1.3: dəyişənlər', 'Dərs 1.4: `str` növü və mətnlərin `+` ilə birləşdirilməsi'],
    ),
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    sort: 3,
    merge: { verify_stdin: 'Aysel' },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    sort: 5,
    merge: {
      text: 'İstifadəçi klaviaturadan `20` yazsa belə, Python bunu ədəd kimi yox, `"20"` mətni (`str`) kimi qəbul edir. Növbəti dərsdə onu ədədə çevirməyi öyrənəcəyik.',
      common_mistake: 'yas = input()\nprint(yas + 1)',
      verify_stdin: '20',
      expected_error: 'TypeError',
      why_it_happens:
        '`input()` hər şeyi mətn kimi oxuyur. `yas` içində ədəd `20` yox, mətn `"20"` var. Mətnlə ədəd `+` ilə toplanmır (Dərs 1.4).',
      corrected_code: 'yas = input()\nprint("Yaş:", yas)',
    },
  },
  // ---------------- 2.2 ----------------
  {
    lesson: PY_M2_IDS.LES_2_2,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        'Mətni `int()` və `float()` ilə ədədə çevirmək',
        '`+ - * / // % **` operatorlarının nə etdiyini bilmək',
        'Əməliyyat sırasını (vurma toplamadan əvvəl) bilmək',
        '`round()` ilə nəticəni yuvarlaqlaşdırmaq',
      ],
      ['Dərs 2.1: `input()` həmişə `str` qaytarır', 'Dərs 1.4: `int` və `float` növləri'],
    ),
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    sort: 4,
    merge: {
      code: 'km = float(input("Məsafə (km): "))\node = 2 + (km * 0.80)\nprint("Ödəniş:", ode, "AZN")',
      verify_stdin: '5',
      expected_output: 'Məsafə (km): 5\nÖdəniş: 6.0 AZN',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    sort: 5,
    merge: {
      text: '`int("salam")` yazdıqda Python `"salam"` sözünü rəqəmə çevirə bilmədiyi üçün `ValueError` verir. Eyni səbəbdən `int("3.5")` də xəta verir, çünki `"3.5"` tam ədəd formatında deyil — kəsr üçün `float("3.5")` istifadə olunur.',
      common_mistake: 'x = int("3.5")',
      expected_error: 'ValueError',
      why_it_happens:
        '`int()` yalnız `"42"` kimi tam ədəd formatlı mətni çevirə bilir. Nöqtəli yazı onun üçün tam ədəd deyil.',
      corrected_code: 'x = float("3.5")\nprint(x)',
    },
  },
  // ---------------- 2.3 ----------------
  {
    lesson: PY_M2_IDS.LES_2_3,
    sort: 2,
    title: 'Niyə bu mövzunu öyrənirik?',
    merge: objectivesOf(
      [
        'Müqayisənin `True` və ya `False` nəticə verdiyini bilmək',
        '`if`, `elif`, `else` ilə proqrama qərar verdirmək',
        'İki nöqtə `:` və içəridən yazılan blok (indentation) qaydasını tətbiq etmək',
        '`=` və `==` fərqini bilmək',
      ],
      ['Dərs 2.2: ədədlərlə müqayisə və hesablama', 'Dərs 2.1: `input()`'],
    ),
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    sort: 4,
    title: 'Kod necə icra olunur? (addım-addım)',
    merge: {
      text: 'Avtobus kartı kodunu Python bu qaydada icra edir:',
      steps: [
        { line: 1, note: '`balans` dəyişəninə `1.20` yazılır.' },
        {
          line: 2,
          note: 'Python `balans >= 0.50` şərtini hesablayır: `1.20 >= 0.50` doğrudur, nəticə `True`-dur. Sətrin sonundakı `:` göstərir ki, şərt doğru olsa hansı blok işləyəcək aşağıdadır.',
        },
        {
          line: 3,
          note: 'Şərt `True` olduğu üçün 4 boşluq içəridən yazılmış bu sətir icra olunur və ekrana `Keçid uğurludur!` çıxır.',
        },
        { line: 4, note: '`else:` — şərt `False` olsaydı işləyəcək hissə. Burada şərt doğru idi, ona görə `else` bloku atlanır.' },
        { line: 5, note: 'Bu sətir `else` blokuna aiddir və bu dəfə icra olunmur.' },
      ],
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    sort: 6,
    title: 'Ən çox edilən xəta: iki nöqtə və ya içəridən yazı unutmaq',
    merge: {
      text: 'İki nöqtəni (`:`) unutsanız Python `SyntaxError` verir. Şərtdən sonra gələn sətri içəridən (4 boşluq) yazmasanız `IndentationError` verir. Redaktorda Tab düyməsi adətən 4 boşluq qoyur, amma eyni faylda Tab və boşluğu qarışdırmayın.',
      common_mistake: 'if bal >= 51\n    print("Keçdiniz")',
      expected_error: 'SyntaxError',
      why_it_happens:
        'Python şərtin harada bitdiyini iki nöqtə ilə başa düşür. İki nöqtə olmadan sətrin nə demək istədiyini oxuya bilmir.',
      corrected_code: 'bal = 60\nif bal >= 51:\n    print("Keçdiniz")',
    },
  },
];

const additions: Addition[] = [
  // =============== 1.1 ===============
  {
    lesson: PY_M1_IDS.LES_1_1,
    after: 3,
    type: 'note',
    title: 'Yeni sözlərin sadə lüğəti',
    content: {
      text: '**Alqoritm** — məsələni həll etmək üçün addım-addım plan (məsələn, çay resepti).\n**Proqram** — alqoritmin kompüterə başa düşülən şəkildə yazılmış forması.\n**Kod** — proqramın yazılmış mətni.\n**Proqramlaşdırma dili** — kompüterə təlimat yazmaq üçün qaydalar toplusu. Python belə bir dildir.\n**İnterpreter (tərcüməçi)** — Python kodunu oxuyub kompüterin icra edə biləcəyi əmrlərə çevirən proqramdır. Python-u kompüterə quraşdıranda interpreter də onunla gəlir.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_1,
    after: 7,
    type: 'code',
    title: 'Ardıcıllıq nəticəni dəyişir',
    content: {
      language: 'python',
      filename: 'ardicilliq.py',
      code: 'print("1) Çaydana su tök")\nprint("2) Suyu qaynat")\nprint("3) Çayı dəmlə")',
      expected_output: '1) Çaydana su tök\n2) Suyu qaynat\n3) Çayı dəmlə',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_1,
    after: 7,
    type: 'note',
    title: 'Sıranın əhəmiyyəti',
    content: {
      text: 'Python bu üç sətri yuxarıdan aşağı, yazıldığı ardıcıllıqla icra edir. Əgər 2-ci və 3-cü sətrin yerini dəyişsəniz, ekranda da sıra dəyişəcək — kompüter "axı çay qaynadılmamış dəmlənməz" deyə düşünmür. Ardıcıllığı düzgün qurmaq sizin işinizdir.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_1,
    after: 8,
    type: 'explanation',
    title: 'Çətinlik: Öz alqoritmini yaz (kod yazmadan)',
    content: {
      text: 'Kağız və qələm götür. "Dişləri fırçalamaq" üçün robota təlimat yaz. Robot heç nəyi təxmin etmir: fırçanın harada olduğunu, pastanı necə açacağını da sən yazmalısan. Ən azı 6 addım yaz. Sonra özündən soruş: hər hansı addımı atlasam, robot nə edər?',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə alqoritmi göstər',
      reveal_explanation:
        'Nümunə: 1) Fırçanı götür. 2) Pasta tubunun qapağını aç. 3) Fırçaya noxud boyda pasta sıx. 4) Qapağı bağla. 5) Fırçanı 2 dəqiqə dişlərində hərəkət etdir. 6) Ağzı su ilə yaxala. 7) Fırçanı yerinə qoy.\n\nNiyə bu vacibdir? 2-ci addımı atlasan, 3-cü addımda robot pasta çıxarmağa çalışıb uğursuz olacaq. Proqramlaşdırmada da bir addımı unutmaq nəticəni pozur. Yaxşı proqramçı əvvəl məsələni addımlara bölür, sonra kod yazır.',
    },
  },
  // =============== 1.2 ===============
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 5,
    type: 'code',
    title: 'Bir print() ilə bir neçə dəyər və boş sətir',
    content: {
      language: 'python',
      filename: 'bir_neche_deyer.py',
      code: 'print("Çay", 2, "AZN")\nprint("Birinci hissə")\nprint()\nprint("İkinci hissə")',
      expected_output: 'Çay 2 AZN\nBirinci hissə\n\nİkinci hissə',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 5,
    type: 'note',
    title: 'Vergül və boş print() nə edir?',
    content: {
      text: 'Mötərizənin içində dəyərləri vergüllə ayırsaq, `print()` onları ekranda aralarına bir boşluq qoyaraq çıxarır. Ədədi dırnaq içinə almaq lazım deyil (`2`), mətn isə dırnaq tələb edir. İçi boş `print()` heç nə yazmır, sadəcə boş sətir buraxır. Qeyd: `print` əslində funksiyadır — mötərizədə ona ötürülən dəyərlərlə iş görən hazır kod parçasıdır. Funksiyaları sonrakı modullarda özümüz də yaradacağıq.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 6,
    type: 'code',
    title: 'Şərh nümunəsi',
    content: {
      language: 'python',
      filename: 'sherh.py',
      code: '# Bu sətir yalnız insan üçündür, Python onu oxumur\nprint("Salam")  # sətrin sonunda da şərh yazmaq olar',
      expected_output: 'Salam',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 7,
    type: 'warning',
    title: 'Dırnaqsız yazı: print(Salam)',
    content: {
      text: 'Mətni dırnaqsız yazsanız Python onu dəyişən adı sanır. Biz dəyişənləri növbəti dərsdə öyrənəcəyik, amma indi qaydanı bilin: mətn həmişə dırnaq içində olmalıdır.',
      common_mistake: 'print(Salam)',
      expected_error: 'NameError',
      why_it_happens:
        'Python `Salam` sözünü dəyişən adı kimi axtarır, amma belə ad yaradılmayıb.',
      corrected_code: 'print("Salam")',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 8,
    type: 'explanation',
    title: 'Çətinlik: Vizit kartı',
    content: {
      text: 'Yalnız `print()` istifadə edərək ekrana aşağıdakı 4 sətri çıxar (3-cü sətir boşdur):\n\nAd: Aysel\nŞəhər: Bakı\n(boş sətir)\nPython öyrənirəm\n\nİpucu: boş sətir üçün hansı əmri öyrəndik?',
      language: 'python',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code: 'print("Ad: Aysel")\nprint("Şəhər: Bakı")\nprint()\nprint("Python öyrənirəm")',
      reveal_explanation:
        'Hər `print()` bir sətir yazır. İçi boş `print()` boş sətir buraxır. Yoxlayın: ad və şəhər sətirlərində `:` işarəsindən sonra bir boşluq olmalıdır.',
    },
  },
  // =============== 1.3 ===============
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 6,
    type: 'code',
    title: 'Bir dəyişəndən digərinə: y = x nə edir?',
    content: {
      language: 'python',
      filename: 'ikinci_deyisen.py',
      code: 'x = 5\ny = x\nx = 7\nprint(x, y)',
      expected_output: '7 5',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 6,
    type: 'explanation',
    title: 'Bu kod addım-addım necə işləyir?',
    content: {
      text: 'Nəticə `7 5` çıxdı. Çoxları `7 7` gözləyir. Səbəbi addımlarda görək:',
      steps: [
        { line: 1, note: '`x` adı `5` dəyərinə bağlanır.' },
        { line: 2, note: '`y = x` — `y` adı da `x`-in hazırda göstərdiyi dəyərə (`5`) bağlanır. Bu, "y həmişə x-i izləsin" demək deyil.' },
        { line: 3, note: '`x` indi `7` dəyərinə bağlanır. `y` isə dəyişmir, hələ də `5`-dir.' },
        { line: 4, note: '`print(x, y)` — `7 5` yazır.' },
      ],
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 7,
    type: 'warning',
    title: 'Dəyişəni yaratmamışdan istifadə etmək',
    content: {
      text: 'Python kodu yuxarıdan aşağı oxuyur. Dəyişən yaradılmamışdan əvvəl istifadə edilsə `NameError` verir.',
      common_mistake: 'print(sayi)\nsayi = 5',
      expected_error: 'NameError',
      why_it_happens:
        '`print(sayi)` icra olunanda Python hələ `sayi = 5` sətrinə çatmayıb, ona görə `sayi` adını tanımır.',
      corrected_code: 'sayi = 5\nprint(sayi)',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 7,
    type: 'warning',
    title: 'Böyük və kiçik hərf fərqi: ad ≠ Ad',
    content: {
      text: '`ad` və `Ad` Python üçün iki fərqli dəyişən adıdır.',
      common_mistake: 'ad = "Aysel"\nprint(Ad)',
      expected_error: 'NameError',
      why_it_happens: 'Python böyük və kiçik hərfləri fərqləndirir. `Ad` adlı dəyişən heç vaxt yaradılmayıb.',
      corrected_code: 'ad = "Aysel"\nprint(ad)',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 8,
    type: 'explanation',
    title: 'Çətinlik: İki dəyişənin yerini dəyiş',
    content: {
      text: '`a = 3` və `b = 7` verilib. Elə kod yaz ki, sonunda `a` içində `7`, `b` içində `3` olsun və `print(a, b)` ekrana `7 3` çıxarsın. Şərt: yalnız `=` və əlavə dəyişənlərdən istifadə et. İpucu: iki stəkanın içindəkilərini dəyişmək üçün üçüncü boş stəkan lazım olar.',
      language: 'python',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code: 'a = 3\nb = 7\nmuveqqeti = a\na = b\nb = muveqqeti\nprint(a, b)',
      reveal_explanation:
        'Əgər birbaşa `a = b` yazsaq, `a`-nın köhnə dəyəri (3) itər — `a` artıq `7`-ə bağlıdır və `b = a` yazsaq `b` də 7 olar. Ona görə köhnə dəyəri əvvəlcə `muveqqeti` dəyişəninə saxlayırıq. Addımlar: (1) `muveqqeti` = 3. (2) `a` = 7. (3) `b` = `muveqqeti` = 3. Nəticə: `7 3`.',
    },
  },
  // =============== 1.4 ===============
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 3,
    type: 'code',
    title: 'type() ilə dəyərin növünü yoxlamaq',
    content: {
      language: 'python',
      filename: 'type_yoxla.py',
      code: 'print(type("Salam"))\nprint(type(21))\nprint(type(3.5))',
      expected_output: "<class 'str'>\n<class 'int'>\n<class 'float'>",
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 4,
    type: 'code',
    title: 'Mətnləri birləşdirmək (+)',
    content: {
      language: 'python',
      filename: 'metn_birlesdirme.py',
      code: 'ad = "Aysel"\nprint("Salam, " + ad + "!")',
      expected_output: 'Salam, Aysel!',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 4,
    type: 'note',
    title: 'Boşluğu özünüz əlavə edirsiniz',
    content: {
      text: 'Mətnləri `+` ilə birləşdirdikdə Python aralarına boşluq qoymur. Ona görə `"Salam, "` sözündə vergüldən sonra boşluğu özümüz yazdıq. Vergüllə çap etdikdə (`print("Salam,", ad)`) isə boşluğu `print()` avtomatik qoyur. Bu iki üsul fərqli işləyir.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 5,
    type: 'code',
    title: 'Dəyişənin dəyərini hesablama ilə yeniləmək',
    content: {
      language: 'python',
      filename: 'xal_artimi.py',
      code: 'xal = 10\nxal = xal + 5\nprint(xal)',
      expected_output: '15',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 5,
    type: 'note',
    title: '`xal = xal + 5` riyaziyyatda səhv görünür, Python-da yox',
    content: {
      text: 'Proqramlaşdırmada `=` "bərabərdir" yox, "yaz" deməkdir. Python əvvəl sağ tərəfi hesablayır (`10 + 5 = 15`), sonra nəticəni `xal` adına yazır. Beləliklə `xal` indi `15` olur.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 5,
    type: 'note',
    title: 'Diqqət: kəsr ədədlərdə çox kiçik fərq ola bilər',
    content: {
      text: 'Python-da `print(0.1 + 0.2)` yazsanız nəticə `0.30000000000000004` çıxır. Bu Python-un xətası deyil: kompüter kəsr ədədləri ikilik say sistemində saxlayır və `0.1` kimi bəzi ədədləri ikilik sistemdə tam dəqiq yazmaq mümkün olmur. Bu bütün proqramlaşdırma dillərində belədir. Növbəti modulda `round()` ilə nəticəni lazımi qədər yuvarlaqlaşdırmağı öyrənəcəyik.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 7,
    type: 'explanation',
    title: 'Çətinlik: Kafe hesabı',
    content: {
      text: 'Çayın qiyməti 1.5 AZN, sən 4 çay alırsan. Qəhvənin qiyməti 2.5 AZN, sən 2 qəhvə alırsan. Hər biri üçün ayrıca dəyişən yarat. Ümumi məbləği hesabla və ekrana `Cəmi: 11.0 AZN` çıxar. Düşün: qiymətlər üçün hansı növ lazımdır, saylar üçün hansı?',
      language: 'python',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code:
        'cay_qiymeti = 1.5\ncay_sayi = 4\nqehve_qiymeti = 2.5\nqehve_sayi = 2\ncemi = cay_qiymeti * cay_sayi + qehve_qiymeti * qehve_sayi\nprint("Cəmi:", cemi, "AZN")',
      reveal_explanation:
        'Qiymətlər kəsr olduğu üçün `float`, saylar isə tam olduğu üçün `int`-dir. `cay_qiymeti * cay_sayi` = `6.0`, `qehve_qiymeti * qehve_sayi` = `5.0`. Python hesablamada vurmanı toplamadan əvvəl yerinə yetirir, ona görə ayrıca mötərizə lazım deyil. Cəmi: `6.0 + 5.0 = 11.0`. Nəticədə `11.0` (kəsr) çap olunur, çünki `float` ilə hesablama `float` verir.',
    },
  },
  // =============== 2.1 ===============
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 4,
    type: 'note',
    title: 'Prompt nədir və ekranda nə görünür?',
    content: {
      text: '`input("Adınız nədir? ")` içindəki mətn **prompt** adlanır — istifadəçiyə verilən sualdır. Proqram həmin sualı yazır, dayanır və istifadəçi cavabı yazıb Enter düyməsinə basana qədər gözləyir. Yuxarıdakı nümunədə `Aysel` sözünü istifadəçi yazıb; kod yazmır. Prompt-un sonunda boşluq qoymaq cavabın sualdan ayrı görünməsi üçündür.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 4,
    type: 'code',
    title: 'input() həqiqətən str qaytarır',
    content: {
      language: 'python',
      filename: 'input_tipi.py',
      code: 'yas = input("Yaş: ")\nprint(type(yas))',
      verify_stdin: '20',
      expected_output: "Yaş: 20\n<class 'str'>",
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 4,
    type: 'code',
    title: 'İki ayrı input()',
    content: {
      language: 'python',
      filename: 'ad_soyad.py',
      code: 'ad = input("Ad: ")\nsoyad = input("Soyad: ")\nprint(ad + " " + soyad)',
      verify_stdin: 'Aysel\nMəmmədova',
      expected_output: 'Ad: Aysel\nSoyad: Məmmədova\nAysel Məmmədova',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 6,
    type: 'explanation',
    title: 'Çətinlik: Tanışlıq proqramı',
    content: {
      text: 'İstifadəçidən əvvəl adını, sonra yaşadığı şəhəri soruş. Sonra bir cümlə çıxar: `Salam, Aysel! Bakı şəhərində yaşayırsan.` (ad və şəhər istifadəçinin yazdığı olsun). Yalnız bu dərsdə və əvvəlkilərdə öyrəndiklərindən istifadə et.',
      language: 'python',
      verify_stdin: 'Aysel\nBakı',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code:
        'ad = input("Adınız: ")\nseher = input("Şəhər: ")\nprint("Salam, " + ad + "! " + seher + " şəhərində yaşayırsan.")',
      reveal_explanation:
        'İki `input()` iki ayrı dəyişənə yazılır. Sonra mətnlər `+` ilə birləşdirilir. Boşluqları özümüz mətnin içinə yazırıq: `"! "` və `" şəhərində..."`. Əgər `+` əvəzinə vergül istifadə etsəniz, `print()` boşluğu özü qoyar, amma `!` işarəsindən əvvəl də boşluq əmələ gələr (`Aysel !`).',
    },
  },
  // =============== 2.2 ===============
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 3,
    type: 'code',
    title: 'Daha 3 operator: //, % və **',
    content: {
      language: 'python',
      filename: 'operatorlar.py',
      code: 'print(15 / 4)\nprint(15 // 4)\nprint(15 % 4)\nprint(2 ** 5)\nprint(10 / 2)',
      expected_output: '3.75\n3\n3\n32\n5.0',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 3,
    type: 'note',
    title: 'Operatorların mənası',
    content: {
      text: '`/` — adi bölmə, nəticə həmişə kəsr (`float`) olur, hətta tam bölünsə də: `10 / 2` → `5.0`.\n`//` — tam bölmə: kəsr hissəni atır (`15 // 4` → `3`, çünki 15-də 4 üç dəfə sığır).\n`%` — qalıq: bölmədən sonra qalan (`15 % 4` → `3`, çünki 15 = 4·3 + 3).\n`**` — qüvvət (`2 ** 5` = 2·2·2·2·2 = 32).',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 3,
    type: 'code',
    title: 'Əməliyyat sırası',
    content: {
      language: 'python',
      filename: 'sira.py',
      code: 'print(2 + 3 * 4)\nprint((2 + 3) * 4)',
      expected_output: '14\n20',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 3,
    type: 'note',
    title: 'Riyaziyyatdakı kimi: əvvəl vurma, sonra toplama',
    content: {
      text: 'Python riyaziyyatdakı qaydaya əməl edir: əvvəl mötərizə, sonra `**`, sonra `*`, `/`, `//`, `%`, ən sonda `+` və `-`. Şübhə edirsinizsə mötərizə qoyun — həm sıranı dəqiqləşdirir, həm də kodu oxunaqlı edir.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 4,
    type: 'code',
    title: 'int(), float(), str() və round()',
    content: {
      language: 'python',
      filename: 'cevirmeler.py',
      code: 'print(int("42") + 1)\nprint(float("3.5") * 2)\nprint(int(3.9))\nprint("Yaş: " + str(20))\nprint(round(3.14159, 2))\nprint(round(0.1 + 0.2, 2))',
      expected_output: '43\n7.0\n3\nYaş: 20\n3.14\n0.3',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 4,
    type: 'note',
    title: 'Hər çevirmə nə edir?',
    content: {
      text: '`int("42")` — mətni tam ədədə çevirir. `float("3.5")` — mətni kəsr ədədə çevirir. `int(3.9)` — kəsr ədədi tam ədədə çevirir, amma **yuvarlaqlaşdırmır**, kəsr hissəni atır (`3`). `str(20)` — ədədi mətnə çevirir, beləcə `+` ilə mətnlə birləşdirmək olar (Dərs 1.4-dəki xətanın düzəlişi). `round(x, 2)` — ədədi 2 onluq rəqəmə yuvarlaqlaşdırır; Dərs 1.4-də gördüyümüz `0.30000000000000004` kimi nəticələri səliqəyə salmaq üçün də istifadə olunur.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 5,
    type: 'warning',
    title: 'Xəta mesajı yoxdur, amma nəticə səhvdir',
    content: {
      text: '`input()` mətn qaytardığı üçün `yas * 2` ədədi iki dəfə artırmır — mətni iki dəfə təkrarlayır. Python bunu xəta saymır, ona görə daha təhlükəlidir: proqram işləyir, amma səhv nəticə verir.',
      common_mistake: 'yas = input("Yaş: ")\nprint(yas * 2)',
      verify_stdin: '20',
      why_it_happens:
        '`yas` içində mətn `"20"` var. Mətni `2`-yə vurduqda Python onu iki dəfə yan-yana yazır: `"2020"`. İstədiyimiz `40` deyil.',
      corrected_code: 'yas = int(input("Yaş: "))\nprint(yas * 2)',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 6,
    type: 'explanation',
    title: 'Çətinlik: Dəqiqələri saata çevir',
    content: {
      text: 'İstifadəçidən dəqiqə sayını (tam ədəd) al. Ekrana neçə saat və neçə dəqiqə olduğunu çıxar. Məsələn, `135` daxil edildikdə `2 saat 15 dəqiqə` çıxsın. İpucu: 135 dəqiqədə neçə tam saat var? Qalan neçə dəqiqədir? Bu dərsdə öyrəndiyin iki operatoru düşün.',
      language: 'python',
      verify_stdin: '135',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code:
        'deqiqe = int(input("Dəqiqə: "))\nsaat = deqiqe // 60\nqalan = deqiqe % 60\nprint(saat, "saat", qalan, "dəqiqə")',
      reveal_explanation:
        '`135 // 60` = `2` (tam saat sayı). `135 % 60` = `15` (60-a bölündükdən sonra qalan dəqiqə). Test: `60` daxil etsək `1 saat 0 dəqiqə`, `59` daxil etsək `0 saat 59 dəqiqə` çıxır — hər ikisi düzgündür. `int()` lazımdır, çünki `input()` mətn qaytarır.',
    },
  },
  // =============== 2.3 ===============
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 2,
    type: 'code',
    title: 'Müqayisənin nəticəsi: True və False',
    content: {
      language: 'python',
      filename: 'muqayise.py',
      code: 'print(5 > 3)\nprint(5 == 3)\nprint(type(5 > 3))',
      expected_output: "True\nFalse\n<class 'bool'>",
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 2,
    type: 'note',
    title: 'Müqayisə sualdır, cavab isə True və ya False',
    content: {
      text: 'Python-da müqayisə bir sual kimidir: "5 üçdən böyükdürmü?" Cavab yalnız iki ola bilər: `True` (doğru) və ya `False` (yanlış). Bu iki dəyər `bool` növünə aiddir. `if` bu cavaba baxır: `True` olarsa içəridəki blok işləyir. Qeyd: müqayisə üçün `==` iki bərabərlik işarəsi ilə yazılır, çünki tək `=` artıq "dəyişənə yaz" mənasını daşıyır (Dərs 1.3).',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 4,
    type: 'note',
    title: 'Müqayisə işarələri',
    content: {
      text: '`==` bərabərdir, `!=` bərabər deyil, `>` böyükdür, `<` kiçikdir, `>=` böyük və ya bərabərdir, `<=` kiçik və ya bərabərdir. Sərhəd dəyərlərə diqqət edin: `51 >= 51` doğrudur, `51 > 51` isə yanlışdır.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 5,
    type: 'warning',
    title: 'Məntiq xətası: şərtlərin sırası',
    content: {
      text: 'Python `elif` şərtlərini yuxarıdan aşağı yoxlayır və ilk doğru olanı icra edib dayanır. Əgər geniş şərti əvvələ yazsanız, dar şərt heç vaxt işləməyəcək. Xəta mesajı yoxdur, proqram işləyir, amma yanlış nəticə verir.',
      common_mistake:
        'temp = 30\nif temp >= 15:\n    print("Mülayim")\nelif temp >= 25:\n    print("İsti")',
      why_it_happens:
        '`30 >= 15` doğrudur, ona görə Python birinci blokun işini görüb dayanır. `elif temp >= 25` yoxlanmır belə. Şərtləri ən dardan (ən xüsusidən) ən genişə doğru yazmaq lazımdır.',
      corrected_code:
        'temp = 30\nif temp >= 25:\n    print("İsti")\nelif temp >= 15:\n    print("Mülayim")\nelse:\n    print("Soyuq")',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 6,
    type: 'warning',
    title: 'Bərabərlik üçün = yox, == yazın',
    content: {
      text: '`if yas = 18:` yazsanız Python `SyntaxError` verir, çünki tək `=` dəyər mənimsətmək üçündür, müqayisə üçün deyil.',
      common_mistake: 'yas = 18\nif yas = 18:\n    print("Tam 18 yaş")',
      expected_error: 'SyntaxError',
      why_it_happens: 'Python şərt yerində müqayisə gözləyir. Tək `=` müqayisə deyil, dəyər yazmaqdır.',
      corrected_code: 'yas = 18\nif yas == 18:\n    print("Tam 18 yaş")',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 6,
    type: 'warning',
    title: 'Bloku içəridən yazmamaq (IndentationError)',
    content: {
      text: 'Şərtdən sonra gələn sətir 4 boşluq içəridən yazılmalıdır. Bu, Python-a həmin sətrin şərtə aid olduğunu bildirir.',
      common_mistake: 'bal = 60\nif bal >= 51:\nprint("Keçdiniz")',
      expected_error: 'IndentationError',
      why_it_happens:
        'Python blokun harada başlayıb harada bitdiyini içəridən yazılmış sətirlərlə müəyyən edir. İçəri yazılmayan sətir blokun daxilində hesab edilmir, ona görə blok boş qalır.',
      corrected_code: 'bal = 60\nif bal >= 51:\n    print("Keçdiniz")',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 7,
    type: 'explanation',
    title: 'Çətinlik: Cüt, yoxsa tək?',
    content: {
      text: 'İstifadəçidən tam ədəd al. Ədəd cütdürsə `Cüt`, əks halda `Tək` yazdır. İpucu: cüt ədəd 2-yə qalıqsız bölünür. Qalığı tapmaq üçün hansı operatoru öyrəndin? Sonra qalığın nəyə bərabər olduğunu `==` ilə yoxla.',
      language: 'python',
      verify_stdin: '7',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code:
        'n = int(input("Ədəd: "))\nif n % 2 == 0:\n    print("Cüt")\nelse:\n    print("Tək")',
      reveal_explanation:
        '`n % 2` ədədin 2-yə bölünməsindən qalan hissəni verir: cüt ədəddə `0`, tək ədəddə `1`. Şərt `n % 2 == 0` cüt ədədlərdə `True` olur. Yoxlayın: `0` cütdür (`0 % 2 == 0`), `7` təkdir (`7 % 2 == 1`).',
    },
  },
  // =============== 2.4 ===============
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 5,
    type: 'explanation',
    title: 'Layihənin nümunə həlli (özün cəhd etdikdən sonra bax)',
    content: {
      text: 'Əvvəlcə öz həllini yaz və testlərlə yoxla. Ancaq ilişəndə həll nümunəsinə bax və öz kodunla müqayisə et.',
      language: 'python',
      verify_stdin: '25\n3',
      reveal_title: 'Nümunə həlli və izahı göstər',
      reveal_code:
        'yas = int(input())\nsay = int(input())\n\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\n\ncem = qiymet * say\nprint("Ödəniş:", cem, "AZN")',
      reveal_explanation:
        'Əvvəl hər iki məlumat `int(input())` ilə ədədə çevrilir. Sonra `if/elif/else` yaşa görə bir biletin qiymətini `qiymet` dəyişəninə yazır: `yas < 12` → 5; əks halda `yas < 65` → 10; qalan hər şey (65 və yuxarı) → 6. `elif`-də `yas >= 12` yoxlamasını ayrıca yazmırıq, çünki `elif` yalnız birinci şərt yanlış olanda yoxlanır. Sonda `cem = qiymet * say` və nəticə çap olunur. Sərhəd testləri: `yas = 12` → 10 AZN (12 uşaq deyil), `yas = 65` → 6 AZN. Nə üçün şərtlər bu sırada yazılıb? Şərtlərin sırası Dərs 2.3-dəki kimi vacibdir.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 5,
    type: 'explanation',
    title: 'Əlavə çətinlik: Qrup endirimi',
    content: {
      text: 'Layihəni genişləndir: 5 və ya daha çox bilet alanlara hər bilet 1 AZN ucuz olsun. İpucu: əvvəl bir biletin qiymətini tap, sonra ayrıca bir `if` ilə bilet sayını yoxla. Bu `if` əvvəlki `if/elif/else`-in içində olmalıdırmı, yoxsa ondan sonra?',
      language: 'python',
      verify_stdin: '25\n5',
      reveal_title: 'Əvvəlcə özün cəhd et — Nümunə həlli göstər',
      reveal_code:
        'yas = int(input())\nsay = int(input())\n\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\n\nif say >= 5:\n    qiymet = qiymet - 1\n\ncem = qiymet * say\nprint("Ödəniş:", cem, "AZN")',
      reveal_explanation:
        'Qrup endirimi yaşdan asılı deyil, ona görə ayrıca `if` yazırıq və onu yaş şərtlərindən sonra qoyuruq: o, artıq tapılmış `qiymet`-i 1 azaldır. Əgər onu `elif`-ə birləşdirsəydik, yalnız yaş şərtlərindən biri işləyərdi və endirim tətbiq olunmazdı. Test: `25` yaş, `5` bilet → `9 * 5 = 45 AZN`.',
    },
  },
  // =============== PHASE A ADDITIONS (M1–M2 Diagrams, Examples, Exercises, Lesson 2.4 Overhaul) ===============
  // 1.1: Guided beginner exercise right before Quiz (block 9)
  {
    lesson: PY_M1_IDS.LES_1_1,
    after: 8,
    type: 'exercise',
    title: 'İlk praktika: 3 addımlı alqoritmi çap et',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_1_A,
  },
  // 1.2: 2 additional progressive exercises right after EX_1_2 (block 8)
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 8,
    type: 'exercise',
    title: 'Praktika 2: Dırnaq içində dırnaq və vizit kartı',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_2_B,
  },
  {
    lesson: PY_M1_IDS.LES_1_2,
    after: 8,
    type: 'exercise',
    title: 'Praktika 3: print() və sep ayırıcısı',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_2_C,
  },
  // 1.3: Educational SVG diagram (variables & memory references) + 2 additional exercises
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 3,
    type: 'image',
    title: 'Diaqram: Dəyişənlər və Yaddaş İstinadları',
    content: {
      url: '/diagrams/python-variables-memory.svg',
      alt: 'Python-da x = 10, y = x və x = 25 addımlarında yaddaş istinadlarını göstərən diaqram',
      caption: 'Python-da dəyişən adı dəyəri kopyalamır — yaddaşdakı obyektə yönələn etiketdir.',
    },
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 8,
    type: 'exercise',
    title: 'Praktika 2: Oyun xalının yenilənməsi',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_3_B,
  },
  {
    lesson: PY_M1_IDS.LES_1_3,
    after: 8,
    type: 'exercise',
    title: 'Praktika 3: İki dəyişənin yerini dəyişmək (Swap)',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_3_C,
  },
  // 1.4: 2 additional exercises right after EX_1_4 (block 7)
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 7,
    type: 'exercise',
    title: 'Praktika 2: Mətn ədədləri int() və float() ilə çevir',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_4_B,
  },
  {
    lesson: PY_M1_IDS.LES_1_4,
    after: 7,
    type: 'exercise',
    title: 'Praktika 3: Kafe çeki və f-string formatlama',
    content: { display_mode: 'inline' },
    exercise_id: PY_M1_IDS.EX_1_4_C,
  },
  // 2.1: Practical real-life example + browser Pyodide input() note + 2nd exercise
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 4,
    type: 'example',
    title: 'Real Nümunə: İki məlumatla qeydiyyat kartı',
    content: {
      scenario: 'İstifadəçidən ardıcıl olaraq adını və sevdiyi proqramlaşdırma dilini alıb qısa profil sətri çıxaraq:',
      language: 'python',
      code: 'ad = input()\ndil = input()\nprint(f"{ad} hazırda {dil} öyrənir!")',
      verify_stdin: 'Nigar\nPython',
      expected_output: 'Nigar\nPython\nNigar hazırda Python öyrənir!',
      walkthrough: 'Hər `input()` çağırışı növbəti giriş sətrini oxuyur; 1-ci sətir `ad`, 2-ci sətir `dil` dəyişəninə düşür.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 4,
    type: 'note',
    title: 'Brauzer test mühitində input() qeydi',
    content: {
      text: 'Avtomatik testlərdə `input()` yazarkən içinə əlavə sual mətni yazmağa ehtiyac yoxdur (yazsanız belə Kodera-nın brauzer icraçısı test çıxışını çirkləndirməmək üçün sual mətnini ekrana çap etmir).',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_1,
    after: 6,
    type: 'exercise',
    title: 'Praktika 2: İki məlumatla tələbə təqdimatı',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_1_B,
  },
  // 2.2: 2 additional exercises after EX_2_2 (block 6)
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 6,
    type: 'exercise',
    title: 'Praktika 2: Düzbucaqlının sahəsi və perimetri',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_2_B,
  },
  {
    lesson: PY_M2_IDS.LES_2_2,
    after: 6,
    type: 'exercise',
    title: 'Praktika 3: Dəqiqəni saat və dəqiqəyə çevir (// və %)',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_2_C,
  },
  // 2.3: Educational SVG flowchart + 2 additional exercises after EX_2_3 (block 7)
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 2,
    type: 'image',
    title: 'Diaqram: if / elif / else Qərar Zənciri',
    content: {
      url: '/diagrams/python-if-elif-else-flow.svg',
      alt: 'Python if elif else qərar zəncirinin yuxarıdan aşağıya necə işlədiyini göstərən axın diaqramı',
      caption: 'Python şərtləri yuxarıdan aşağıya yoxlayır və yalnız ilk True olan budağı icra edib zəncirdən çıxır.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 7,
    type: 'exercise',
    title: 'Praktika 2: Ədədin işarəsini təyin et',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_3_B,
  },
  {
    lesson: PY_M2_IDS.LES_2_3,
    after: 7,
    type: 'exercise',
    title: 'Praktika 3: İmtahan qiymət şkalası (A / B / C)',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_3_C,
  },
  // 2.4: Major Mini-Project Overhaul (worked examples, walkthrough, 2 warnings, warm-up exercise)
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 2,
    type: 'example',
    title: 'Layihəyə yanaşma: Oxşar sadə nümunə (Muzey bileti)',
    content: {
      scenario: 'Əsas kino kalkulyatorunu yazmazdan əvvəl daha sadə 2 tarifli muzey bileti modelinə baxaq: 18 yaşdan kiçiklər 3 AZN, qalanlar 7 AZN ödəyir.',
      language: 'python',
      code: 'yas = 15\nsay = 2\nif yas < 18:\n    bir_bilet = 3\nelse:\n    bir_bilet = 7\ncem = bir_bilet * say\nprint("Ödəniş:", cem, "AZN")',
      expected_output: 'Ödəniş: 6 AZN',
      walkthrough: 'Diqqət edin: `cem = bir_bilet * say` və `print(...)` əmrlərini hər `if`/`else` budağının içində təkrarlamaq əvəzinə bir dəfə sonda yazırıq — buna təkrarın qarşısını almaq (DRY) deyilir.',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 3,
    type: 'code',
    title: 'İşlək prototip: 3 pilləli tarifin sınaq yoxlaması',
    content: {
      language: 'python',
      filename: 'tarif_sinaq.py',
      code: 'for sinanan_yas in [8, 12, 25, 64, 65, 70]:\n    if sinanan_yas < 12:\n        tarif = 5\n    elif sinanan_yas < 65:\n        tarif = 10\n    else:\n        tarif = 6\n    print(sinanan_yas, "yaş ->", tarif, "AZN")',
      expected_output: '8 yaş -> 5 AZN\n12 yaş -> 10 AZN\n25 yaş -> 10 AZN\n64 yaş -> 10 AZN\n65 yaş -> 6 AZN\n70 yaş -> 6 AZN',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 3,
    type: 'warning',
    title: 'Layihədə ən çox edilən xəta 1: Şərt sırasının qarışması',
    content: {
      text: 'Əgər `if yas < 65:` şərtini `if yas < 12:` şərtindən əvvəl yazsanız, 8 yaşlı uşaq da `8 < 65` şərtini ödədiyi üçün səhvən 10 AZN ödəyəcək!',
      common_mistake: 'yas = 8\nif yas < 65:\n    qiymet = 10\nelif yas < 12:\n    qiymet = 5\nprint(qiymet)  # 5 əvəzinə 10 çıxır!',
      why_it_happens: '`if / elif` zəncirində ilk doğru şərt seçilir və sonrakı `elif` heç yoxlanmır. Daha dar aralıq (`yas < 12`) əvvəl yazılmalıdır.',
      corrected_code: 'yas = 8\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\nprint(qiymet)',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 3,
    type: 'warning',
    title: 'Layihədə ən çox edilən xəta 2: Sərhəd işarəsində <= əvəzinə < qarışıqlığı',
    content: {
      text: 'Qayda deyir: 12-dən kiçik (`yas < 12`), 12-dən 64-ə qədər (`yas < 65`), 65 və yuxarı (`else`). Əgər `yas <= 12` yazsanız, tam 12 yaşlı izləyici yanlış tarifə düşəcək.',
      common_mistake: 'yas = 12\nif yas <= 12:\n    print("Uşaq (5 AZN)")  # Səhv: 12 yaş Standart olmalıdır!',
      why_it_happens: '`12 <= 12` True verir, amma şərt "12-dən kiçik" dediyi üçün ciddi bərabərsizlik (`<`) lazımdır.',
      corrected_code: 'yas = 12\nif yas < 12:\n    print("Uşaq (5 AZN)")\nelse:\n    print("Standart (10 AZN)")',
    },
  },
  {
    lesson: PY_M2_IDS.LES_2_4,
    after: 4,
    type: 'exercise',
    title: 'İsinmə tapşırığı: Kuryer çatdırılma haqqı',
    content: { display_mode: 'inline' },
    exercise_id: PY_M2_IDS.EX_2_4_WARMUP,
  },
];

function patchKey(lesson: string, sort: number): string {
  return `${lesson}#${sort}`;
}

/**
 * Applies the pedagogical patches/additions to the original Module 1 & 2 blocks.
 * Existing block IDs never change; sort_order is renumbered per lesson.
 */
export function enhanceLegacyBlocks(original: LessonContentBlock[]): LessonContentBlock[] {
  const patchMap = new Map<string, Patch[]>();
  for (const p of patches) {
    const k = patchKey(p.lesson, p.sort);
    patchMap.set(k, [...(patchMap.get(k) ?? []), p]);
  }

  const used = new Set<string>();
  type Entry = { block: LessonContentBlock; order: number };
  const entries: Entry[] = [];

  for (const b of original) {
    const k = patchKey(b.lesson_id, b.sort_order);
    const ps = patchMap.get(k);
    let block = b;
    if (ps) {
      used.add(k);
      for (const p of ps) {
        block = {
          ...block,
          title: p.title ?? block.title,
          content: { ...block.content, ...p.merge },
        };
      }
    }
    entries.push({ block, order: b.sort_order });
  }

  for (const k of patchMap.keys()) {
    if (!used.has(k)) throw new Error(`Enhancement patch target not found: ${k}`);
  }

  const counters = new Map<string, number>();
  additions.forEach((a, idx) => {
    const n = (counters.get(a.lesson) ?? 0) + 1;
    counters.set(a.lesson, n);
    entries.push({
      block: {
        id: deterministicUuid(`legacy-enh:${a.lesson}:${n}`),
        lesson_id: a.lesson,
        locale: 'az',
        block_type: a.type,
        sort_order: 0,
        title: a.title,
        content: a.content,
        exercise_id: a.exercise_id ?? null,
        quiz_id: null,
        is_published: true,
      },
      // fractional so it lands after block `after` but before `after + 1`, keeping array order
      order: a.after + 0.001 * (idx + 1),
    });
  });

  const byLesson = new Map<string, Entry[]>();
  for (const e of entries) {
    byLesson.set(e.block.lesson_id, [...(byLesson.get(e.block.lesson_id) ?? []), e]);
  }
  const result: LessonContentBlock[] = [];
  for (const list of byLesson.values()) {
    list.sort((x, y) => x.order - y.order);
    list.forEach((e, i) => result.push({ ...e.block, sort_order: i + 1 }));
  }
  return result;
}

/** Fixes small pedagogical inaccuracies in the original exercise hints (IDs unchanged). */
export function fixLegacyExerciseHints(hint: string): string {
  return hint.replace(
    'if və else altındakı print() sətri 4 boşluq içəridən (Tab ilə) başlamalıdır.',
    'if və else altındakı print() sətri 4 boşluq içəridən başlamalıdır (redaktorda Tab düyməsi adətən bunu edir).',
  );
}
