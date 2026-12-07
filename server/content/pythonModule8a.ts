import type { PedagogicalLessonSpec } from './pedagogicalBuilder.js';
import { code, q } from './pythonModuleHelpers.js';

export function module8LessonsPartA(moduleId: string): PedagogicalLessonSpec[] {
  const lesson81: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 1,
    slug: 'esas-alqoritmler-ve-mesele-helli',
    title: '8.1 Əsas alqoritmlər və məsələ həlli: xətti/ikilik axtarış və sürət düşüncəsi',
    summary:
      'Məsələ həlli metodologiyası, xətti axtarış (linear search), sıralı siyahıda ikilik axtarış (binary search), sadə seçmə sıralaması (selection sort) və addım sayı müqayisəsi.',
    estimatedMinutes: 40,
    whyWeLearn:
      '10 elementli siyahıda axtarış etmək üçün istənilən kod saniyənin milyonda birində işləyir. Bəs siyahıda 1 milyon müştəri varsa? Tək-tək əvvəldən axıra baxsan (`xətti axtarış`), 1.000.000 addım lazım olar; amma siyahı sıralıdırsa və ortadan bölərək axtarsan (`ikilik axtarış`), cəmi **20 addıma** taparsan! Yaxşı proqramçı təkcə işləyən kod yox, ağıllı alqoritm quran insandır.',
    learningObjectives: [
      '4 addımlı məsələ həlli planını (Anla → Kiçik nümunə ilə əllə həll et → Alqoritm qur → Sərhəd hallarını yoxla) tətbiq etmək',
      'Xətti axtarış (`linear search`) funksiyasını yazmaq və neçə addım atdığını hesablamaq',
      'Sıralı siyahıda İkilik axtarış (`binary search`) alqoritmini `sol` və `sag` göstəriciləri ilə yazmaq',
      'Xətti (N addım) və ikilik (log₂(N) addım) axtarışın sürət fərqini izah etmək',
    ],
    prerequisites: [
      'Dərs 4.1–4.4: `for`, `while` və iç-içə dövrlər',
      'Dərs 5.1–5.2: siyahılar və indekslər',
      'Dərs 6.1: funksiyalar və `return`',
    ],
    simpleExplanationHeading: 'Xətti axtarış vs. İkilik (Binary) axtarış',
    simpleExplanation:
      '**1) Xətti axtarış (Linear Search):** Siyahının 0-cı elementindən başlayıb axtardığımız dəyəri tapana qədər bir-bir sağa gedirik. Siyahı qarışıq (sırasız) olduqda yeganə yol budur. Ən pis halda N elementin hamısına baxırıq.\n\n**2) İkilik axtarış (Binary Search):** Yalnız **SIRALI** siyahıda işləyir! Dərs 4.5-dəki "Gizli ədədi tap" oyununu xatırla: 1..100 arasında ədəd tapmaq üçün həmişə tam **ortanı** (`50`) deyirsən. `"Çox kiçik"` deyilirsə sol yarını, `"Çox böyük"` deyilirsə sağ yarını bir həmlədə tullayırsan! Hər addımda axtarış sahəsi 2 dəfə kiçilir (`sol = orta + 1` və ya `sag = orta - 1`).',
    analogy: {
      title: 'Analogiya: qalın lüğətdə söz axtarmaq',
      scenario:
        '1000 səhifəlik kağız lüğətdə `"Python"` sözünü axtaranda 1-ci səhifədən başlayıb tək-tək vərəqləmirsən (xətti axtarış). Kitabı təxminən ortadan açırsan (`500-cü səhifə, "M"` hərfi). `"P"` hərfi `"M"`-dən sonra gəldiyi üçün ilk 500 səhifəni bir anda kənara qoyub qalan hissənin ortasını açırsan (ikilik axtarış).',
      technicalNote:
        'Texniki şərt: İkilik axtarış yalnız elementlər artan (və ya azalan) sıra ilə düzüldükdə doğru işləyir. Sırasız siyahıda ortadakı elementə baxıb sağ və ya sol tərəfi atmaq mümkün deyil.',
    },
    technicalHeading: 'Texniki izah: sol, sag, orta göstəriciləri',
    technicalExplanation:
      'İkilik axtarışda iki indeks saxlayırıq: `sol = 0` və `sag = len(a) - 1`.\n`while sol <= sag:` dövründə:\n1) Orta indeks: `orta = (sol + sag) // 2`.\n2) `if a[orta] == hedef:` → tapıldı, `return orta`.\n3) `elif a[orta] < hedef:` → hədəf sağ tərəfdədir, `sol = orta + 1`.\n4) `else:` → hədəf sol tərəfdədir, `sag = orta - 1`.\nDövr bitibsə və tapılmayıbsa `return -1`.',
    syntaxExample: {
      title: 'İkilik axtarış (Binary Search) funksiyası',
      filename: 'binary_search.py',
      code: code(
        'def ikilik_axtar(a, hedef):',
        '    sol = 0',
        '    sag = len(a) - 1',
        '    while sol <= sag:',
        '        orta = (sol + sag) // 2',
        '        if a[orta] == hedef:',
        '            return orta',
        '        elif a[orta] < hedef:',
        '            sol = orta + 1',
        '        else:',
        '            sag = orta - 1',
        '    return -1',
        '',
        'ededler = [10, 20, 35, 50, 75, 90]',
        'print("75-in indeksi:", ikilik_axtar(ededler, 75))',
        'print("40-ın indeksi:", ikilik_axtar(ededler, 40))',
      ),
      expectedOutput: '75-in indeksi: 4\n40-ın indeksi: -1',
    },
    examples: [
      {
        title: 'Nümunə 1: xətti və ikilik axtarışın addım sayını müqayisə etmək',
        filename: 'addim_muqayise.py',
        code: code(
          'def ikilik_addim_sayi(a, hedef):',
          '    sol = 0',
          '    sag = len(a) - 1',
          '    addim = 0',
          '    while sol <= sag:',
          '        addim = addim + 1',
          '        orta = (sol + sag) // 2',
          '        if a[orta] == hedef:',
          '            return addim',
          '        elif a[orta] < hedef:',
          '            sol = orta + 1',
          '        else:',
          '            sag = orta - 1',
          '    return addim',
          '',
          'a = list(range(1, 1025))',
          'print("1024 elementdə 1024-ü tapmaq (ikilik):", ikilik_addim_sayi(a, 1024), "addım")',
        ),
        expectedOutput: '1024 elementdə 1024-ü tapmaq (ikilik): 11 addım',
        walkthroughIntro:
          '1024 elementli siyahının ən sonundakı ədədi xətti axtarış 1024 addıma, ikilik axtarış isə cəmi 11 addıma tapır!',
        steps: [
          { line: 16, note: '`list(range(1, 1025))` 1-dən 1024-ə qədər sıralı siyahı qurur.' },
          { line: 17, note: 'Hər addımda siyahı yarıya bölündüyü üçün 2^10 = 1024 üzrə 11 yoxlama kifayət edir.' },
        ],
      },
      {
        title: 'Nümunə 2: seçmə sıralaması (Selection Sort) — sıralama necə işləyir?',
        filename: 'selection_sort.py',
        code: code(
          'a = [29, 10, 14, 37]',
          'n = len(a)',
          'for i in range(n):',
          '    min_ind = i',
          '    for j in range(i + 1, n):',
          '        if a[j] < a[min_ind]:',
          '            min_ind = j',
          '    a[i], a[min_ind] = a[min_ind], a[i]',
          'print("Sıralanmış:", a)',
        ),
        expectedOutput: 'Sıralanmış: [10, 14, 29, 37]',
        walkthroughIntro:
          'Hər `i` addımında qalan hissədəki ən kiçik elementin indeksini (`min_ind`) tapıb `i`-ci yerə qoyuruq.',
        steps: [
          { line: 4, note: '`i = 0`: qalan hissədə ən kiçik `10`-dur (`min_ind = 1`), `29` ilə `10` yer dəyişir: `[10, 29, 14, 37]`.' },
          { line: 8, note: '`i = 1`: qalan hissədə ən kiçik `14`-dür, `29` ilə yer dəyişir: `[10, 14, 29, 37]`.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: ikilik axtarışı sırasız siyahıda işlətmək',
        description: 'Siyahı sıralı deyilsə ikilik axtarış yanlış tərəfi atır və mövcud elementi tapmır (`-1` qaytarır).',
        wrongCode: code(
          'a = [50, 10, 40, 20]',
          'sol, sag = 0, len(a) - 1',
          'orta = (sol + sag) // 2',
          'print("Orta:", a[orta])',
        ),
        whyItHappens:
          'Sırasız siyahıda ortadakı `10`-a baxıb `50`-nin sağda olduğunu düşünmək səhvdir, çünki `50` 0-cı indeksdədir. Əvvəl `a = sorted(a)` lazımdır.',
        correctedCode: code(
          'a = sorted([50, 10, 40, 20])',
          'sol, sag = 0, len(a) - 1',
          'orta = (sol + sag) // 2',
          'print("Sıralıda orta:", a[orta])',
        ),
      },
      {
        title: 'Xəta 2: ikilik axtarışda sol = orta yazmaq (sonsuz dövr təhlükəsi)',
        description: '`sol = orta + 1` əvəzinə `sol = orta` yazdıqda aralıq kiçilmir.',
        wrongCode: code(
          'sol = 0',
          'sag = 1',
          'orta = (sol + sag) // 2',
          'sol = orta',
          'print("sol dəyişmədi:", sol)',
        ),
        whyItHappens:
          '`sol = 0, sag = 1` olduqda `(0 + 1) // 2 = 0` verir. `sol = orta` yazsaq `sol` yenə `0` qalır! `a[orta]` artıq yoxlandığı üçün mütləq `orta + 1` və ya `orta - 1` yazılmalıdır.',
        correctedCode: code(
          'sol = 0',
          'sag = 1',
          'orta = (sol + sag) // 2',
          'sol = orta + 1',
          'print("sol irəlilədi:", sol)',
        ),
      },
    ],
    exercises: [
      {
        title: 'Xətti axtarış: hədəfin ilk indeksini tap',
        instructions:
          '`xetti_axtar(siyahi, hedef)` funksiyası yaz: siyahını 0-cı indeksdən gəzsin, `hedef`-ə bərabər olan İLK elementin indeksini `return` etsin, tapılmasa `-1` qaytarsın. 1-ci sətirdə boşluqla ayrılmış tam ədədləri, 2-ci sətirdə `hedef`-i oxu və nəticəni çap et.',
        starterCode: 'def xetti_axtar(siyahi, hedef):\n    # for i in range(len(siyahi)): ilə axtar\n',
        solutionCode: code(
          'def xetti_axtar(siyahi, hedef):',
          '    for i in range(len(siyahi)):',
          '        if siyahi[i] == hedef:',
          '            return i',
          '    return -1',
          '',
          'a = [int(h) for h in input().split()]',
          'hedef = int(input())',
          'print(xetti_axtar(a, hedef))',
        ),
        solutionExplanation:
          '`range(len(siyahi))` indeksləri 0-dan sona qədər verir. Uyğunluq tapılan kimi `return i` funksiyanı bitirir; dövr bitənə qədər tapılmasa `return -1` işləyir.',
        hints: [
          '`for i in range(len(siyahi)):` daxilində `if siyahi[i] == hedef: return i` yaz.',
          '`return -1` mütləq dövrdən SONRA olmalıdır!',
        ],
        testCases: [
          {
            label: '10 50 30 50 / 50 → 1',
            stdinInput: '10 50 30 50\n50',
            expectedStdout: '1',
            assertionCode: 'assert xetti_axtar([4, 8, 15], 15) == 2 and xetti_axtar([4, 8], 99) == -1',
          },
          { label: 'Tapılmır → -1', stdinInput: '1 2 3\n9', expectedStdout: '-1' },
        ],
      },
      {
        title: 'İkilik axtarışda neçə yoxlama addımı atıldı?',
        instructions:
          'Artan sıra ilə düzülmüş tam ədədlər siyahısı (1-ci sətir) və `hedef` (2-ci sətir) verilir. İkilik axtarışla `hedef`-i axtar və `<indeks> <addım_sayı>` formatında çap et (tapılmasa indeks `-1` olsun, amma yenə də neçə orta-yoxlama addımı atıldığını göstər).',
        starterCode: 'a = [int(h) for h in input().split()]\nhedef = int(input())\n# sol, sag, addim ilə ikilik axtarış yaz\n',
        solutionCode: code(
          'a = [int(h) for h in input().split()]',
          'hedef = int(input())',
          'sol = 0',
          'sag = len(a) - 1',
          'addim = 0',
          'tapilan = -1',
          'while sol <= sag:',
          '    addim = addim + 1',
          '    orta = (sol + sag) // 2',
          '    if a[orta] == hedef:',
          '        tapilan = orta',
          '        break',
          '    elif a[orta] < hedef:',
          '        sol = orta + 1',
          '    else:',
          '        sag = orta - 1',
          'print(tapilan, addim)',
        ),
        solutionExplanation:
          'Hər `while sol <= sag:` təkrarında `orta` hesablanmazdan əvvəl `addim` 1 artırılır. Tapıldıqda `tapilan = orta` qoyulub `break` edilir.',
        hints: [
          '`orta = (sol + sag) // 2` hər təkrarda hesablanır.',
          '`a[orta] < hedef` olduqda `sol = orta + 1`, əks halda `sag = orta - 1`.',
        ],
        testCases: [
          { label: '10 20 30 40 50 / 30 → indeks 2, 1 addım', stdinInput: '10 20 30 40 50\n30', expectedStdout: '2 1' },
          { label: '10 20 30 40 50 / 50 → indeks 4, 3 addım', stdinInput: '10 20 30 40 50\n50', expectedStdout: '4 3' },
          { label: 'Tapılmır: 10 20 30 / 25 → -1 2', stdinInput: '10 20 30\n25', expectedStdout: '-1 2', isHidden: true },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Sıralı siyahıda cəmi hədəf olan iki ədəd (İki göstərici alqoritmi)',
      problem:
        'Artan sıralı siyahı (1-ci sətir) və `hedef` cəm (2-ci sətir) verilir. İç-içə dövr İŞLƏTMƏDƏN, `sol = 0` və `sag = len(a) - 1` iki göstəricisi ilə `a[sol] + a[sag] == hedef` olan cütlüyü tap: cəm hədəfdən kiçikdirsə `sol`-u 1 artır, böyükdürsə `sag`-ı 1 azalt! Tapıldıqda `<a[sol]> <a[sag]>` çap et, yoxdursa `Yoxdur` çap et.',
      verifyStdin: '2 4 7 11 15\n15',
      solutionCode: code(
        'a = [int(h) for h in input().split()]',
        'hedef = int(input())',
        'sol = 0',
        'sag = len(a) - 1',
        'tapildi = False',
        'while sol < sag:',
        '    cem = a[sol] + a[sag]',
        '    if cem == hedef:',
        '        print(a[sol], a[sag])',
        '        tapildi = True',
        '        break',
        '    elif cem < hedef:',
        '        sol = sol + 1',
        '    else:',
        '        sag = sag - 1',
        'if not tapildi:',
        '    print("Yoxdur")',
      ),
      solutionExplanation:
        'Siyahı sıralı olduğu üçün cəm kiçikdirsə onu böyütməyin yeganə yolu `sol` göstəricisini sağa çəkməkdir; böyükdürsə `sag` göstəricisini sola çəkirik. Bu üsul N² əvəzinə cəmi N addıma işləyir!',
    },
    quiz: {
      title: 'Dərs 8.1 üzrə qısa test',
      description: 'Xətti və ikilik axtarış alqoritmlərini yoxla.',
      questions: [
        q(
          'İkilik axtarış (Binary Search) alqoritminin düzgün işləməsi üçün hansı ilkin şərt MƏCBURİDİR?',
          'Siyahı əvvəlcədən sıralanmış (məsələn artan sıra ilə) olmalıdır',
          ['Siyahıda yalnız cüt sayda element olmalıdır', 'Siyahıda mənfi ədəd olmamalıdır'],
          'Sıralı olmayan siyahıda ortadakı elementə baxıb hədəfin sağda və ya solda olduğuna qərar vermək mümkün deyil.',
          0,
        ),
        q(
          '1024 elementli sıralı siyahıda ikilik axtarış ən pis halda təxminən neçə addım atır?',
          'Təxminən 10–11 addım (hər addımda siyahı yarıya bölündüyü üçün)',
          ['1024 addım', '512 addım'],
          '2^10 = 1024 olduğu üçün 10–11 yarıya bölmə kifayət edir.',
          1,
        ),
      ],
    },
    keyTakeaways: [
      'Xətti axtarış istənilən siyahıda işləyir (N addım); İkilik axtarış yalnız sıralı siyahıda işləyir və hər addımda sahəni yarıya bölür (log₂(N) addım).',
      'Kod yazmazdan əvvəl məsələni kiçik nümunə üzərində kağızda əllə həll et və sərhəd hallarını yoxla.',
    ],
    completionCriteria: [
      'Xətti və ikilik axtarış funksiyalarını sıfırdan yaza bilirəm',
      'İkilik axtarışın niyə sıralı siyahı tələb etdiyini izah edə bilirəm',
    ],
    nextLessonConnection:
      'İndiyə qədər məlumatları (lüğət, siyahı) bir yerdə, onlarla işləyən funksiyaları isə başqa yerdə saxlayırdıq. Növbəti dərsdə məlumatı və davranışı vahid bir qəlibdə birləşdirən **Obyekt-Yönümlü Proqramlaşdırmaya (OOP: `class`, `object`, `__init__`, `self`)** qədəm qoyuruq!',
  };

  const lesson82: PedagogicalLessonSpec = {
    moduleId,
    sortOrder: 2,
    slug: 'oop-sinifler-obyektler-init-metodlar',
    title: '8.2 Obyekt-Yönümlü Proqramlaşdırma (OOP): Sinif (class), Obyekt, __init__ və Metodlar',
    summary:
      'class ilə sinif (çertyoj) yaratmaq, __init__ konstruktoru, self anlayışı, atributlar və metodlarla real obyektləri modelləşdirmək.',
    estimatedMinutes: 45,
    whyWeLearn:
      'Böyük oyunlarda, bank sistemlərində və veb tətbiqlərdə `Tələbə`, `BankHesabı`, `Sifariş`, `Oyunçu` kimi varlıqlar olur. Hər `BankHesabı`-nın öz məlumatları (**atributları**: `sahib`, `balans`) və öz hərəkətləri (**metodları**: `pul_yatir()`, `pul_cek()`) var. Məlumatı və onun funksiyalarını tək bir səliqəli qəlibdə birləşdirməyə **Obyekt-Yönümlü Proqramlaşdırma (OOP)** deyilir.',
    learningObjectives: [
      '**Sinif (`class`)** (çertyoj/qəlib) ilə **Obyekt (`instance`)** (həmin qəlibdən yaradılmış konkret nümunə) fərqini izah etmək',
      '`__init__(self, ...)` konstruktoru ilə obyektə başlanğıc atributlar (`self.ad = ad`) vermək',
      '`self` parametrinin nə üçün lazım olduğunu ("hazırkı obyektin özü") anlamaq',
      'Sinfin içində metodlar yazıb obyekt üzərindən (`hesab.pul_yatir(50)`) çağırmaq',
    ],
    prerequisites: [
      'Dərs 5.4: lüğətlər',
      'Dərs 6.1–6.2: funksiyalar, parametrlər və `return`',
    ],
    simpleExplanationHeading: 'Sinif (class), Obyekt, __init__ və self nədir?',
    simpleExplanation:
      '- **Sinif (`class`):** Peçenye qəlibi və ya evin memarlıq çertyojudur. Məsələn, `class Telebe:` "hər tələbənin adı və balı olacaq" qaydasını təyin edir.\n- **Obyekt (`object` / `instance`):** Həmin qəlibdən bişirilmiş konkret peçenyedir (`t1 = Telebe("Aysel", 95)` və `t2 = Telebe("Murad", 82)`). Bir qəlibdən yüzlərlə müstəqil obyekt yaratmaq olar.\n- **`__init__` (Konstruktor):** Obyekt yaradılan anda (`Telebe(...)` çağırılanda) Python tərəfindən avtomatik işə salınan başlanğıc quraşdırma funksiyasıdır.\n- **`self`:** "Həmin obyektin özü" deməkdir! `t1` yaradılanda `self.ad = "Aysel"` məlumatı `t1`-in içinə, `t2` yaradılanda isə `t2`-nin içinə yazır ki, obyektlər bir-birinə qarışmasın.\n- **Atribut və Metod:** Obyektin içindəki dəyişənə **atribut** (`t1.ad`), sinfin içindəki funksiyaya isə **metod** (`t1.melumat_ver()`) deyilir.',
    analogy: {
      title: 'Analogiya: avtomobil zavodundakı çertyoj (class) və yoldakı maşınlar (objects)',
      scenario:
        'Mühəndisin çəkdiyi çertyoj (`class Avtomobil`) sinifdir — çertyojun özünə minib sürmək olmaz! Zavod həmin çertyoj əsasında göy rəngli bir maşın (`m1 = Avtomobil("Göy")`) və qırmızı rəngli ikinci maşın (`m2 = Avtomobil("Qırmızı")`) istehsal edir. Bunlar obyektlərdir. `m1.suretlendir(20)` yalnız göy maşının sürətini artırır, qırmızı maşın dayanmış qalır (`self` məhz hansı maşının qaz pedalına basıldığını bildirir).',
      technicalNote:
        'Adlandırma qaydası (PEP 8): dəyişən və funksiyalar `snake_case` ilə yazılırdısa, sinif adları həmişə Böyük Hərflə (**`PascalCase`**) yazılır: `class BankHesabi:`, `class Telebe:`.',
    },
    diagram: {
      title: 'Diaqram: OOP Sinif (Class) Çertyoju və Müstəqil Obyektlər (Instances)',
      url: '/diagrams/python-oop-class-instance.svg',
      alt: 'class Telebe qəlibindən t1 və t2 adlı iki müstəqil obyektin necə yaradıldığını göstərən OOP diaqramı',
      caption: 'Hər yaradılan obyekt (t1, t2) öz müstəqil atribut yaddaşına malikdir; self həmin konkret obyekti göstərir.',
    },
    technicalHeading: 'Texniki izah: __init__ və metod çağırışı necə işləyir?',
    technicalExplanation:
      '1) `t1 = Telebe("Aysel", 95)` yazdıqda Python yaddaşda yeni boş obyekt yaradır və onu birinci arqument (`self`) kimi `__init__(self, "Aysel", 95)` metoduna ötürür.\n2) Sinfin içindəki hər adi metodun **birinci parametri mütləq `self`** olmalıdır (`def melumat(self):`), amma metodu çağıranda `t1.melumat()` yazırıq — `self`-i Python mötərizənin içinə özü avtomatik qoyur!\n3) Metodun içində həmin obyektin atributuna çatmaq üçün həmişə `self.atribut_adi` yazılır (sadəcə `atribut_adi` yazsan `NameError` olar).',
    syntaxExample: {
      title: 'Sinif və Obyekt sintaksisi',
      filename: 'oop_sintaksis.py',
      code: code(
        'class Telebe:',
        '    def __init__(self, ad, bal):',
        '        self.ad = ad',
        '        self.bal = bal',
        '',
        '    def kecdimi(self):',
        '        return self.bal >= 51',
        '',
        't1 = Telebe("Aysel", 95)',
        't2 = Telebe("Murad", 40)',
        'print(t1.ad, t1.kecdimi())',
        'print(t2.ad, t2.kecdimi())',
      ),
      expectedOutput: 'Aysel True\nMurad False',
    },
    examples: [
      {
        title: 'Nümunə 1: iki müstəqil obyekt yaratmaq və atributlarını dəyişmək',
        filename: 'iki_obyekt.py',
        code: code(
          'class Oyunçu:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '        self.xal = 0',
          '',
          '    def xal_qazan(self, miqdar):',
          '        self.xal = self.xal + miqdar',
          '',
          'p1 = Oyunçu("Aysel")',
          'p2 = Oyunçu("Orxan")',
          'p1.xal_qazan(10)',
          'p1.xal_qazan(5)',
          'p2.xal_qazan(20)',
          'print(f"{p1.ad}: {p1.xal}")',
          'print(f"{p2.ad}: {p2.xal}")',
        ),
        expectedOutput: 'Aysel: 15\nOrxan: 20',
        walkthroughIntro:
          '`p1` və `p2` eyni `Oyunçu` sinfindən yaradılsa da, hər birinin öz `self.xal` yaddaşı var.',
        steps: [
          { line: 9, note: '`p1` yaradılır: `p1.ad = "Aysel"`, `p1.xal = 0`.' },
          { line: 11, note: '`p1.xal_qazan(10)` çağırılanda `self` → `p1` olur, yalnız `p1.xal` 10-a qalxır.' },
          { line: 13, note: '`p2.xal_qazan(20)` çağırılanda `self` → `p2` olur.' },
        ],
      },
      {
        title: 'Nümunə 2: obyektlər siyahısı ilə işləmək',
        filename: 'obyekt_siyahisi.py',
        code: code(
          'class Mehsul:',
          '    def __init__(self, ad, qiymet, say):',
          '        self.ad = ad',
          '        self.qiymet = qiymet',
          '        self.say = say',
          '',
          '    def umumi_deyer(self):',
          '        return self.qiymet * self.say',
          '',
          'sebet = [Mehsul("Kitab", 10, 2), Mehsul("Qələm", 2, 5)]',
          'cem = 0',
          'for m in sebet:',
          '    cem = cem + m.umumi_deyer()',
          'print("Səbət cəmi:", cem)',
        ),
        expectedOutput: 'Səbət cəmi: 30',
        walkthroughIntro:
          'Obyektləri adi ədəd və ya lüğət kimi siyahının içinə qoyub `for` dövrü ilə gəzə bilirik.',
        steps: [
          { line: 10, note: '`sebet` siyahısında 2 ədəd `Mehsul` obyekti saxlanılır.' },
          { line: 13, note: 'Hər `m` obyekti öz `m.umumi_deyer()` metodunu hesablayır (`20` və `10`).' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Xəta 1: metodun içində self. yazmağı unutmaq (NameError)',
        description: 'Metodun içində atributa `self.ad` əvəzinə sadəcə `ad` kimi müraciət etmək.',
        wrongCode: code(
          'class Telebe:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '    def salam(self):',
          '        return f"Salam, {ad}"',
          't = Telebe("Aysel")',
          'print(t.salam())',
        ),
        expectedError: 'NameError',
        whyItHappens:
          '`ad` yalnız `__init__` metodunun lokal parametri idi. `salam` metodunda həmin obyektin atributunu oxumaq üçün `self.ad` yazılmalıdır.',
        correctedCode: code(
          'class Telebe:',
          '    def __init__(self, ad):',
          '        self.ad = ad',
          '    def salam(self):',
          '        return f"Salam, {self.ad}"',
          't = Telebe("Aysel")',
          'print(t.salam())',
        ),
      },
      {
        title: 'Xəta 2: metodun başlığında self parametrini unutmaq (TypeError)',
        description: '`def salam():` yazıb `t.salam()` çağıranda Python obyekti 1-ci arqument kimi ötürür və xəta çıxır.',
        wrongCode: code(
          'class Telebe:',
          '    def salam():',
          '        return "Salam"',
          't = Telebe()',
          'print(t.salam())',
        ),
        expectedError: 'TypeError',
        whyItHappens:
          '`t.salam()` çağırışı əslində `Telebe.salam(t)` deməkdir. Metod 0 parametr gözlədiyi halda 1 arqument (`t`) aldığı üçün `TypeError: Telebe.salam() takes 0 positional arguments but 1 was given` verir.',
        correctedCode: code(
          'class Telebe:',
          '    def salam(self):',
          '        return "Salam"',
          't = Telebe()',
          'print(t.salam())',
        ),
      },
    ],
    exercises: [
      {
        title: 'Duzbucaqli sinfi (sahe və perimetr metodları)',
        instructions:
          '`Duzbucaqli` adlı sinif yarat:\n- `__init__(self, en, uzunluq)` konstruktorunda `self.en` və `self.uzunluq` atributlarını saxla;\n- `sahe(self)` metodu `self.en * self.uzunluq` qaytarsın;\n- `perimetr(self)` metodu `2 * (self.en + self.uzunluq)` qaytarsın.\nİstifadəçidən iki tam ədəd oxu, obyekti yarat və bir sətirdə `<sahə> <perimetr>` çap et.',
        starterCode: 'class Duzbucaqli:\n    # __init__, sahe və perimetr metodlarını yaz\n',
        solutionCode: code(
          'class Duzbucaqli:',
          '    def __init__(self, en, uzunluq):',
          '        self.en = en',
          '        self.uzunluq = uzunluq',
          '',
          '    def sahe(self):',
          '        return self.en * self.uzunluq',
          '',
          '    def perimetr(self):',
          '        return 2 * (self.en + self.uzunluq)',
          '',
          'a = int(input())',
          'b = int(input())',
          'd = Duzbucaqli(a, b)',
          'print(d.sahe(), d.perimetr())',
        ),
        solutionExplanation:
          '`__init__` tərəfləri `self.en` və `self.uzunluq`-da saxlayır. `sahe` və `perimetr` metodları əlavə parametr istəmir, birbaşa `self` üzərindən hesablayır.',
        hints: [
          'Hər üç metodun ilk parametri `self` olmalıdır.',
          'Metodların içində `self.en` və `self.uzunluq` istifadə et.',
        ],
        testCases: [
          {
            label: '4 və 5 → 20 18',
            stdinInput: '4\n5',
            expectedStdout: '20 18',
            assertionCode: 'r = Duzbucaqli(3, 7); assert r.sahe() == 21 and r.perimetr() == 20',
          },
          { label: '10 və 2 → 20 24', stdinInput: '10\n2', expectedStdout: '20 24' },
        ],
      },
      {
        title: 'Sayğac (Counter) sinfi',
        instructions:
          '`Saygac` sinfi yarat:\n- `__init__(self, baslangic=0)` konstruktoru `self.deyer = baslangic` təyin etsin;\n- `artir(self)` metodu `self.deyer`-i 1 artırsın;\n- `sifirla(self)` metodu `self.deyer = 0` etsin.\nİstifadəçidən N tam ədədi oxu, `s = Saygac()` yarat, N dəfə `s.artir()` çağır və `s.deyer`-i çap et.',
        starterCode: 'class Saygac:\n    # __init__, artir, sifirla yaz\n',
        solutionCode: code(
          'class Saygac:',
          '    def __init__(self, baslangic=0):',
          '        self.deyer = baslangic',
          '',
          '    def artir(self):',
          '        self.deyer = self.deyer + 1',
          '',
          '    def sifirla(self):',
          '        self.deyer = 0',
          '',
          'n = int(input())',
          's = Saygac()',
          'for i in range(n):',
          '    s.artir()',
          'print(s.deyer)',
        ),
        solutionExplanation:
          '`Saygac` öz daxili vəziyyətini (`self.deyer`) saxlayır və metodlar həmin vəziyyəti idarə edir.',
        hints: [
          '`self.deyer = self.deyer + 1` ilə atributu yenilə.',
        ],
        testCases: [
          {
            label: 'N = 5 → 5',
            stdinInput: '5',
            expectedStdout: '5',
            assertionCode: 'c = Saygac(10); c.artir(); assert c.deyer == 11; c.sifirla(); assert c.deyer == 0',
          },
          { label: 'N = 0 → 0', stdinInput: '0', expectedStdout: '0' },
        ],
      },
    ],
    challenge: {
      title: 'Çətinlik: Kitabxana Kitabı sinfi (icarəyə götür və qaytar)',
      problem:
        '`Kitab` sinfi yarat: `__init__(self, ad)` içində `self.ad = ad` və `self.mövcuddur = True` olsun. `gotur(self)` metodu kitab mövcuddursa `self.mövcuddur = False` edib `"Verildi"` qaytarsın, artıq götürülübsə `"Artıq icarədədir"` qaytarsın. `qaytar(self)` metodu `self.mövcuddur = True` edib `"Qaytarıldı"` qaytarsın. `"Python"` kitabı yarat, ardıcıl `gotur()`, `gotur()`, `qaytar()`, `gotur()` nəticələrini çap et.',
      solutionCode: code(
        'class Kitab:',
        '    def __init__(self, ad):',
        '        self.ad = ad',
        '        self.movcuddur = True',
        '',
        '    def gotur(self):',
        '        if self.movcuddur:',
        '            self.movcuddur = False',
        '            return "Verildi"',
        '        return "Artıq icarədədir"',
        '',
        '    def qaytar(self):',
        '        self.movcuddur = True',
        '        return "Qaytarıldı"',
        '',
        'k = Kitab("Python")',
        'print(k.gotur())',
        'print(k.gotur())',
        'print(k.qaytar())',
        'print(k.gotur())',
      ),
      solutionExplanation:
        'Obyekt öz `self.movcuddur` vəziyyətini yadda saxladığı üçün ikinci `gotur()` çağırışı kitabın artıq icarədə olduğunu bilir.',
    },
    quiz: {
      title: 'Dərs 8.2 üzrə qısa test',
      description: 'class, object, __init__ və self anlayışlarını yoxla.',
      questions: [
        q(
          'Sinif (`class`) və Obyekt (`object`) arasındakı fərq nədir?',
          'Sinif ümumi qəlib/çertyojdur, obyekt isə həmin qəlib əsasında yaradılmış konkret nümunədir',
          ['Obyekt qəlibdir, sinif onun nümunəsidir', 'İkisi də tamamilə eyni şeydir'],
          'Bir sinifdən (`Telebe`) istənilən sayda müstəqil obyekt (`t1`, `t2`) yaratmaq olar.',
          0,
        ),
        q(
          '`__init__` metodu nə vaxt işə düşür?',
          'Yeni obyekt yaradılan anda (`Telebe("Aysel")` çağırılanda) avtomatik olaraq',
          ['Proqram bağlananda', 'Yalnız `t.__init__()` əllə çağırılanda'],
          '`__init__` konstruktordur — obyekt yaddaşda yaranan kimi onun başlanğıc atributlarını qurur.',
          1,
        ),
        q(
          'Sinfin metodlarında birinci parametr olan `self` nəyi təmsil edir?',
          'Metodun üzərində çağırıldığı konkret obyektin özünü',
          ['Bütün proqramdakı qlobal dəyişənləri', 'Sinfin adını mətn kimi'],
          '`t1.salam()` çağırılanda `self` avtomatik `t1` obyektinə bərabər olur.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`class Ad:` yeni sinif (qəlib), `obj = Ad(...)` isə yeni obyekt yaradır.',
      '`__init__(self, ...)` obyektin başlanğıc atributlarını (`self.x = x`) təyin edir.',
      'Sinfin daxilində atributlara və digər metodlara həmişə `self.` vasitəsilə müraciət olunur.',
    ],
    completionCriteria: [
      '`__init__` və bir neçə metoddan ibarət sinif yaza bilirəm',
      'Eyni sinifdən bir neçə müstəqil obyekt yaradıb işlədə bilirəm',
    ],
    nextLessonConnection:
      'Bəs kimsə bank hesabı obyektində `hesab.balans = -1000000` yazıb qaydaları poza bilərmi? Və ya `Tələbə` və `Müəllim` siniflərində ortaq olan `ad`, `yas` kodlarını təkrar yazmamaq üçün nə edirik? Növbəti dərsdə **Kapsulyasiya, İrsiyyət (Inheritance) və Polimorfizmi** öyrənəcəyik.',
  };

  return [lesson81, lesson82];
}
