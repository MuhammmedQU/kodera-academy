import { q4, tf, mc } from './pythonModuleHelpers.js';
import type { QuizSpec } from './pedagogicalBuilder.js';

export interface LessonQuizUpgrade {
  /** Optional replacement prompts keyed by 1-based existing question index (1, 2, 3...). */
  promptReplacements?: Record<number, string>;
  /** 4th plausible distractor keyed by 1-based existing question index. */
  fourthOptions: Record<number, string>;
  /** Brand-new questions appended after existing questions to reach 5–6 diverse questions. */
  addedQuestions: QuizSpec['questions'];
}

export const PHASE_B_QUIZ_UPGRADES_M3_M5: Record<string, LessonQuizUpgrade> = {
  // ── MODULE 3 ────────────────────────────────────────────────────────────────
  'metnlerle-isleyirik-indeks-dilim-metodlar': {
    promptReplacements: {
      1: 'Sıfırdan başlayan indeksə əsasən `"Python"[1]` ifadəsi hansı hərfi çap edər?',
      2: 'Dilimləmədə (slicing) son indeks daxil edilmədiyi üçün `"Kodera"[1:4]` hansı hissəni qaytarar?',
      3: 'Mətnlər dəyişməz (immutable) olduğuna görə bu kodun sonunda `len(ad)` hansı ədədi çap edər?',
    },
    fourthOptions: {
      1: 't',
      2: 'dera',
      3: '0',
    },
    addedQuestions: [
      tf(
        '`s = "Bakı"` olduqda `s[0] = "b"` yazaraq mətnin ilk hərfini birbaşa dəyişmək mümkündür.',
        false,
        'Yanlışdır: Python-da mətnlər (`str`) dəyişməzdir (immutable). Bir simvolu indekslə dəyişməyə çalışdıqda `TypeError` xətası yaranır; bunun əvəzinə yeni mətn qurulmalıdır (`"b" + s[1:]`).',
      ),
      mc(
        'Aşağıdakı ifadələrdən hansılarının nəticəsi `"python"` mətnini verir? (`s = "  PyThOn  "`)',
        [
          ['`s.strip().lower()`', true],
          ['`s.lower().strip()`', true],
          ['`s.replace(" ", "").lower()`', true],
          ['`s.strip()`', false],
        ],
        'Həm `.strip().lower()`, həm `.lower().strip()`, həm də bütün boşluqları silib kiçik hərfə çevirən `.replace(" ", "").lower()` `"python"` qaytarır. Təkcə `s.strip()` isə böyük hərfləri dəyişmədiyi üçün `"PyThOn"` verir.',
      ),
      q4(
        'İstifadəçinin daxil etdiyi `"salam"` mətninin sonuncu simvolunu uzunluğunu bilmədən necə oxumaq ən təhlükəsizdir?',
        '`metn[-1]`',
        ['`metn[len(metn)]`', '`metn[1]`', '`metn[-0]`'],
        'Mənfi indeks `-1` həmişə mətnin sonuncu simvolunu verir. `metn[len(metn)]` isə sərhəddən çıxdığı üçün `IndexError` yaradır.',
        1,
      ),
    ],
  },

  'bool-muqayise-ve-mentiqi-operatorlar': {
    promptReplacements: {
      1: 'Məntiqi operatorların üstünlük sırasına görə `not True or True` ifadəsi hansı `bool` dəyərini verir?',
      2: '`and` operatoru hər iki tərəfin doğru olmasını tələb edir — bu ifadənin nəticəsi nə olar?',
      3: 'Python-da tam ədəd (`int`) ilə mətnin (`str`) bərabərliyi yoxlanıldıqda hansı nəticə alınır?',
    },
    fourthOptions: {
      1: 'None',
      2: '1',
      3: 'None',
    },
    addedQuestions: [
      tf(
        '`0`, boş mətn `""` və `None` şərt daxilində (`if`) Python tərəfindən `False` (falsy) kimi qiymətləndirilir.',
        true,
        'Doğrudur: Python-da boş kolleksiyalar (`""`, `[]`, `{}`), `0`, `0.0` və `None` məntiqi kontekstdə falsy dəyərlərdir.',
      ),
      mc(
        '`yas = 16` və `icaze = True` olduqda aşağıdakı şərtlərdən hansıları `True` qaytarır?',
        [
          ['`yas >= 18 or icaze`', true],
          ['`not (yas >= 18) and icaze`', true],
          ['`yas >= 18 and icaze`', false],
          ['`not icaze`', false],
        ],
        '`yas >= 18` `False`-dur, lakin `or icaze` olduğu üçün birinci ifadə `True` verir. İkincidə `not False` `True` olur və `True and True` → `True` qaytarır.',
      ),
      q4(
        'Aşağıdakı kod niyə gözlənilmədən `"Giriş açıqdır"` çap edir?',
        '`or "admin"` hissəsi qeyri-boş mətn olduğu üçün həmişə `True` sayılır; `rol == "admin"` yazılmalıdır',
        [
          '`==` operatoru mətnlərlə işləmir',
          '`or` operatoru yalnız rəqəmlər üçün işləyir',
          'Python-da `rol` dəyişəni kiçik hərflə başlaya bilməz',
        ],
        '`rol == "muellim" or "admin"` ifadəsi `(rol == "muellim") or ("admin")` kimi oxunur. `"admin"` boş olmayan mətn olduğu üçün həmişə truthy sayılır. Düzgün yazılış: `rol == "muellim" or rol == "admin"`.',
        0,
        'rol = "telebe"\nif rol == "muellim" or "admin":\n    print("Giriş açıqdır")',
      ),
    ],
  },

  'daxili-sertler-ve-sertlerin-sirasi': {
    promptReplacements: {
      1: 'İç-içə `if` strukturunda `yas = 20` və `bilet_var = False` olarsa, proqram hansı budağı icra edər?',
      2: '`if / elif` zəncirində `bal = 85` dəyəri yoxlandıqda hansı qiymət çap olunar?',
      3: 'İki müstəqil `if` bloku ardıcıl yazıldıqda `bal = 85` üçün çıxış necə olar?',
    },
    fourthOptions: {
      1: 'Xəta verir',
      2: 'Heç nə çap olunmur',
      3: 'Heç nə çap olunmur',
    },
    addedQuestions: [
      q4(
        'Aşağıdakı kodda `bal = 95` daxil edildikdə niyə `"Əla"` yerinə `"Keçdi"` çap olunur?',
        'Daha geniş şərt (`bal >= 50`) birinci yazıldığı üçün `elif bal >= 90` budağına heç vaxt çatmır',
        [
          '`95` ədədi `90`-dan kiçik olduğu üçün',
          '`elif` bloku Python-da yalnız bir dəfə işləyir',
          '`bal` dəyişəni `str` növündədir',
        ],
        '`if / elif` zəncirində şərtlər yuxarıdan aşağı yoxlanır və ilk doğru budaq işləyir. Buna görə daha dar/yüksək şərt (`bal >= 90`) daha ümumi şərtdən (`bal >= 50`) əvvəl yazılmalıdır.',
        2,
        'bal = 95\nif bal >= 50:\n    print("Keçdi")\nelif bal >= 90:\n    print("Əla")',
      ),
      tf(
        'Bir `if / elif / else` zəncirində iki şərt eyni vaxtda doğru olsa belə, yalnız ən yuxarıda yerləşən ilk doğru budaq icra olunur.',
        true,
        'Doğrudur: `if / elif / else` qarşılıqlı istisna (mutually exclusive) strukturudur — maksimum bir budaq işləyir.',
      ),
      mc(
        'Kodun oxunaqlı və səhvsiz olması üçün iç-içə şərtlər (`nested if`) yazarkən hansı tövsiyələr doğrudur?',
        [
          ['Mümkün olduqda daxili iki `if`-i `and` ilə birləşdirərək dərinliyi azaltmaq', true],
          ['Hər daxili səviyyədə ardıcıl 4 boşluq girinti (indentation) saxlamaq', true],
          ['Daha dar (spesifik) şərtləri daha geniş şərtlərdən əvvəl yoxlamaq', true],
          ['`else` budağına da həmişə şərt ifadəsi yazmaq', false],
        ],
        '`else:` heç vaxt şərt qəbul etmir (şərt üçün `elif` yazılır). İlk üç bənd isə təmiz şərt yazmağın əsas qaydalarıdır.',
      ),
    ],
  },

  'modul-3-layihe-qeydiyyat-yoxlayicisi': {
    promptReplacements: {
      3: '`ad.strip()` nəticəsi dəyişənə geri mənimsədilmədikdə bu yoxlama hansı `bool` dəyərini qaytarar?',
    },
    fourthOptions: {
      1: 'Çünki boş mətn yoxlaması yalnız `else` içində yazıla bilər',
      2: 'None qaytarır',
      3: 'None',
    },
    addedQuestions: [
      tf(
        'Parolda istifadəçi adının olub-olmadığını böyük-kiçik hərf fərqi olmadan yoxlamaq üçün `ad.lower() in parol.lower()` yazmaq düzgündür.',
        true,
        'Doğrudur: hər iki mətni `.lower()` ilə kiçik hərfə çevirməklə `"Aysel"` və `"AYSEL123"` kimi hallar etibarlı şəkildə tutulur.',
      ),
      mc(
        'Qeydiyyat formasında hansı yoxlamalar istifadəçi girişini təhlükəsiz və etibarlı edir?',
        [
          ['Girişin kənar boşluqlarını `.strip()` ilə təmizləyib boş olub-olmadığını yoxlamaq', true],
          ['Parolun minimum uzunluğunu (`len(parol) >= 8`) yoxlamaq', true],
          ['Bütün mümkün səhv səbəblərini düzgün ardıcıllıqla istifadəçiyə aydın bildirmək', true],
          ['İstifadəçi adını yoxlamadan birbaşa `int()`-ə çevirmək', false],
        ],
        'Ad mətn olduğu üçün `int()`-ə çevrilmir; digər üç addım isə real qeydiyyat yoxlayıcılarının əsas tələbləridir.',
      ),
      q4(
        'İstifadəçi ad yerinə yalnız `"   "` (3 boşluq) daxil edərsə, `if not ad.strip():` şərti necə işləyər?',
        '`True` olar və boş ad xətası bildirilər',
        [
          '`False` olar, çünki 3 simvol var',
          '`ValueError` xətası yaradar',
          'Adı `"0"` dəyərinə çevirər',
        ],
        '`"   ".strip()` boş mətn `""` qaytarır. `not ""` isə `True` olduğu üçün yalnız boşluqlardan ibarət yanlış ad düzgün şəkildə rədd edilir.',
        0,
      ),
    ],
  },

  // ── MODULE 4 ────────────────────────────────────────────────────────────────
  'for-dovru-giris': {
    promptReplacements: {
      1: '`range(4)` ardıcıllığı sıfırdan başlayaraq hansı ədədləri yaradır?',
    },
    fourthOptions: {
      1: '1, 2, 3',
      2: '0, 2, 4, 6',
      3: '5, 3, 1',
      4: '15',
    },
    addedQuestions: [
      tf(
        '`range(1, 5)` ardıcıllığına `5` ədədi də daxildir.',
        false,
        'Yanlışdır: `range(start, stop)` funksiyasında `stop` sərhədi daxil deyil; `range(1, 5)` yalnız `1, 2, 3, 4` ədədlərini yaradır.',
      ),
      mc(
        'Aşağıdakı `range()` çağırışlarından hansıları boş ardıcıllıq yaradır (dövr 0 dəfə işləyir)?',
        [
          ['`range(5, 2)`', true],
          ['`range(0)`', true],
          ['`range(1, 5, -1)`', true],
          ['`range(5, 2, -1)`', false],
        ],
        'Müsbət addımla `start >= stop` (`range(5, 2)`), `range(0)`, və mənfi addımla `start <= stop` (`range(1, 5, -1)`) boşdur. `range(5, 2, -1)` isə `5, 4, 3` verir.',
      ),
    ],
  },

  'while-dovru': {
    promptReplacements: {
      1: 'Hər addımda `i` bir vahid azalan bu `while` dövrü hansı ədədləri çap edər?',
    },
    fourthOptions: {
      1: 'Sonsuz dövrə düşər',
      2: '10 dəfə',
      3: '`while` şərti `<=` qəbul etmir',
      4: 'Yalnız `if` bloku',
    },
    addedQuestions: [
      tf(
        'Təkrarların sayı əvvəlcədən məlum olmadıqda (məsələn, istifadəçi `"stop"` yazana qədər) `while` dövrü `for` dövründən daha uyğundur.',
        true,
        'Doğrudur: `for` məlum sayda və ya kolleksiya üzərində gəzmək üçün, `while` isə naməlum sayda şərt əsaslı təkrar üçün idealdır.',
      ),
      mc(
        'Sentinel (dayandırıcı dəyər, məsələn `0`) ilə işləyən `while` dövründə hansı qaydalar vacibdir?',
        [
          ['İlk girişi dövrdən əvvəl oxumaq və ya `while True:` + `break` istifadə etmək', true],
          ['Hər dövr addımında şərti dəyişdirən yeniləmə (məsələn yeni `input()` və ya sayğac artımı) aparmaq', true],
          ['Dərhal `0` daxil edildiyi sərhəd halını da nəzərə almaq', true],
          ['Şərt dəyişənini heç vaxt dəyişməmək', false],
        ],
        'Şərt dəyişəni yenilənmədikdə sonsuz dövr yaranır; digər üç qayda təhlükəsiz `while` dövrünün əsasını təşkil edir.',
      ),
    ],
  },

  'break-ve-continue': {
    promptReplacements: {
      1: '`i == 2` olduqda `break` icra edildiyi üçün bu dövr ekrana nələri çap edər?',
      2: '`i == 2` olduqda `continue` yalnız cari addımı ötürür — bu kodun çıxışı nə olar?',
    },
    fourthOptions: {
      1: '2',
      2: '2',
      3: 'Dövrə `else:` əlavə edilməlidir',
    },
    addedQuestions: [
      tf(
        '`continue` operatoru bütün dövrü dərhal dayandırır və dövrdən sonrakı sətirlərə keçir.',
        false,
        'Yanlışdır: dövrü tam dayandıran `break`-dir. `continue` isə yalnız cari addımın qalan kodunu ötürüb növbəti təkrara keçir.',
      ),
      q4(
        'Aşağıdakı `while` dövründə `continue` niyə sonsuz dövr yaradır?',
        '`i == 2` olduqda `i += 1` sətri ötürüldüyü üçün `i` həmişə `2` olaraq qalır',
        [
          '`continue` `while` dövrlərində işləmir',
          '`i < 5` şərti həmişə `False`-dur',
          '`print(i)` dəyişənin dəyərini sıfırlayır',
        ],
        '`while` dövründə sayğac (`i += 1`) `continue`-dan sonra yazılıbsa, `continue` işlədikdə artım ötürülür və dövr eyni dəyərdə ilişib qalır.',
        1,
        'i = 0\nwhile i < 5:\n    if i == 2:\n        continue\n    print(i)\n    i += 1',
      ),
      mc(
        '`break` və `continue` haqqında aşağıdakı fikirlərdən hansıları doğrudur?',
        [
          ['`break` yalnız içində yerləşdiyi ən yaxın dövrü dayandırır', true],
          ['`continue` dövrün növbəti iterasiyasına keçid edir', true],
          ['Həm `for`, həm də `while` dövrlərində istifadə oluna bilər', true],
          ['Dövrdən kənarda, adi `if` blokunun içində sərbəst yazıla bilər', false],
        ],
        '`break` və `continue` dövrdən kənarda yazılarsa `SyntaxError` verir; digər üç ifadə isə tam doğrudur.',
      ),
    ],
  },

  'ic-ice-dovrler': {
    promptReplacements: {
      2: '`end=""` parametri sətir sonu simvolunu dəyişir — bu iki `print()` çağırışı nə çıxarar?',
    },
    fourthOptions: {
      1: '4 dəfə',
      2: 'A B',
      3: 'Xəta verir, daxili dövrdə `break` qadağandır',
    },
    addedQuestions: [
      q4(
        '3 sətir və 5 sütundan ibarət ulduz düzbucaqlısı çəkərkən xarici dövr neçə dəfə, daxili dövr hər sətirdə neçə dəfə işləməlidir?',
        'Xarici dövr 3 dəfə (sətirlər), daxili dövr hər dəfə 5 dəfə (sütunlar)',
        [
          'Xarici dövr 5 dəfə, daxili dövr 3 dəfə',
          'Hər iki dövr 8 dəfə',
          'Xarici dövr 15 dəfə, daxili dövr 1 dəfə',
        ],
        'Sətir-sətir çap zamanı xarici dövr sətirlərin sayını (`3`), daxili dövr isə hər sətirdəki sütunların sayını (`5`) idarə edir.',
        0,
      ),
      tf(
        'Xarici dövr `N` dəfə, daxili dövr isə hər addımda `M` dəfə işləyirsə, daxili bədən cəmi `N * M` dəfə icra olunur.',
        true,
        'Doğrudur: xarici dövrün hər 1 addımı üçün daxili dövr bütün `M` təkrarını tamamlayır, yəni ümumi icra sayı `N * M` olur.',
      ),
      mc(
        'İç-içə dövrlərlə cədvəl və ya üçbucaq çap edərkən hansı yanaşmalar düzgündür?',
        [
          ['Xarici və daxili dövrlər üçün fərqli sayğac adları (`i` və `j` kimi) seçmək', true],
          ['Sətirdəki elementləri yan-yana yazmaq üçün `print("*", end="")` istifadə etmək', true],
          ['Daxili dövrdən sonra növbəti sətrə düşmək üçün boş `print()` çağırmaq', true],
          ['Həm xarici, həm daxili dövrdə eyni `i` dəyişən adını işlətmək', false],
        ],
        'Hər iki dövrdə eyni dəyişən adını (`i`) işlətmək xarici dövrün sayğacını pozur və məntiq xətasına yol açır.',
      ),
    ],
  },

  'modul-4-layihe-gizli-eded': {
    fourthOptions: {
      1: '`cehd` dəyişəni yalnız `for` dövründə işləyir',
      2: 'Çox böyük',
      3: 'Oyunçu heç bir rəqəm daxil etmədikdə',
    },
    addedQuestions: [
      tf(
        '`tapildi = False` kimi boolean bayraq (flag) dəyişəni dövr bitdikdən sonra hədəfin tapılıb-tapılmadığını yoxlamaq üçün etibarlı üsuldur.',
        true,
        'Doğrudur: təxmin doğru olduqda `tapildi = True` edib `break` veririk; dövrdən sonra `if not tapildi:` ilə məğlubiyyət mesajını yalnız lazım olduqda göstəririk.',
      ),
      q4(
        'Gizli ədəd `42`, oyunçunun təxmini `50` olarsa, oyun hansı istiqamətləndirici mesajı verməlidir?',
        '`Çox böyük` (çünki 50 > 42)',
        [
          '`Çox kiçik` (çünki 50 > 42)',
          '`Tapdın!`',
          'Dövrü dərhal dayandırmalıdır',
        ],
        'Təxmin gizli ədəddən böyükdürsə (`texmin > gizli`), oyunçuya daha kiçik ədəd sınaması üçün `"Çox böyük"` bildirilməlidir.',
        1,
      ),
      mc(
        'Təxmin oyununda maksimum 5 cəhd limiti tətbiq etmək üçün hansı üsullar işləyir?',
        [
          ['`for cehd in range(1, 6):` dövründən istifadə edib tapılanda `break` vermək', true],
          ['`cehd = 0` ilə başlayıb `while cehd < 5:` şərtində hər addımda `cehd += 1` etmək', true],
          ['Dövr bitəndə `tapildi` bayrağı hələ `False`-dursa uduzma mesajını çap etmək', true],
          ['`while True:` yazıb `break` istifadə etməmək', false],
        ],
        '`break` olmayan `while True:` sonsuz dövrdür. İlk üç yanaşma isə cəhd limitini təmiz və dəqiq idarə edir.',
      ),
    ],
  },

  // ── MODULE 5 ────────────────────────────────────────────────────────────────
  'siyahilar-list-yaradilmasi-indeks-elave': {
    promptReplacements: {
      1: 'Siyahı indeksləri 0-dan başladığına görə `x[1]` ifadəsi hansı elementi çap edər?',
    },
    fourthOptions: {
      1: 'IndexError',
      2: '[1, 2, 3, 4, 5]',
      3: '`append()` yalnız tam ədədlər üçündür',
    },
    addedQuestions: [
      tf(
        'Python-da siyahılar (`list`) dəyişəbiləndir (mutable) — yaradıldıqdan sonra element əlavə etmək, dəyişmək və silmək mümkündür.',
        true,
        'Doğrudur: mətnlərdən (`str`) fərqli olaraq siyahılar yerində (in-place) dəyişdirilə bilər.',
      ),
      q4(
        '`a = [10, 20, 30]` siyahısından sonuncu elementi silib həmin dəyəri dəyişənə götürmək üçün hansı metod işlədilir?',
        '`a.pop()`',
        ['`a.append()`', '`a.remove(2)`', '`a.clear()`'],
        '`a.pop()` arqumentsiz çağırıldıqda sonuncu elementi (`30`) siyahıdan çıxarır və qaytarır. `clear()` hamısını silir, `remove(2)` isə `2` dəyərini axtarıb tapmadığı üçün `ValueError` verir.',
        2,
      ),
      mc(
        '`ededler = [4, 7, 2]` siyahısı üçün aşağıdakı ifadələrdən hansıları XƏTASIZ işləyir?',
        [
          ['`ededler[-1]` (`2` qaytarır)', true],
          ['`ededler.append(9)`', true],
          ['`len(ededler)` (`3` qaytarır)', true],
          ['`ededler[3]`', false],
        ],
        '3 elementli siyahının etibarlı müsbət indeksləri `0, 1, 2`-dir; `ededler[3]` `IndexError` yaradır.',
      ),
    ],
  },

  'siyahi-emeliyyatlari-dilimleme-metodlar': {
    promptReplacements: {
      1: 'Siyahı dilimləməsində `a[1:3]` ifadəsi hansı alt-siyahını yaradır?',
      2: 'Eyni siyahıya iki dəyişən istinad etdikdə (`b = a`), `b.append(9)` əməliyyatından sonra `print(a)` nə çıxarar?',
    },
    fourthOptions: {
      1: '[10, 20]',
      2: '[9]',
      3: "['a', '-', 'b', '-', 'c']",
    },
    addedQuestions: [
      q4(
        '`a` siyahısını dəyişmədən onun tam müstəqil surətini yaratmaq üçün hansı yazılış doğrudur?',
        '`b = a.copy()` (və ya `b = a[:]`)',
        ['`b = a`', '`b = a.sort()`', '`b = a.append()`'],
        '`b = a` yeni siyahı yaratmır, sadəcə eyni yaddaş obyektinə ikinci ad bağlayır. Müstəqil dayaz surət üçün `a.copy()`, `list(a)` və ya `a[:]` istifadə olunur.',
        0,
      ),
      tf(
        '`sorted(a)` yeni sıralanmış siyahı qaytarır və orijinal `a` siyahısını dəyişmir, `a.sort()` isə `a`-nı yerində sıralayıb `None` qaytarır.',
        true,
        'Doğrudur: bu fərq çox vacibdir — orijinal sıranı qorumaq lazımdırsa `sorted(a)` seçilməlidir.',
      ),
      mc(
        'Aşağıdakı ifadələrdən hansıları `["alma", "armud", "nar"]` siyahısını `"alma, armud, nar"` mətninə çevirir və ya əksini düzgün icra edir?',
        [
          ['`", ".join(["alma", "armud", "nar"])` → `"alma, armud, nar"`', true],
          ['`"alma, armud, nar".split(", ")` → `["alma", "armud", "nar"]`', true],
          ['`a[::-1]` siyahını tərsinə çevirmiş yeni surət qaytarır', true],
          ['`["alma", "armud"].join(", ")` → `"alma, armud"`', false],
        ],
        'Python-da `.join()` siyahının yox, ayırıcı mətnin (`str`) metodudur; `", ".join(siyahi)` şəklində çağırılır.',
      ),
    ],
  },

  'kortejler-tuple-ve-coxluqlar-set': {
    promptReplacements: {
      2: 'Çoxluq (`set`) təkrar elementləri avtomatik ləğv etdiyi üçün `len({1, 2, 2, 3, 3})` nə çap edər?',
    },
    fourthOptions: {
      1: '`tuple` içində 2-dən çox element olmur',
      2: '2',
      3: '`s = []`',
    },
    addedQuestions: [
      q4(
        'Yalnız 1 elementdən ibarət kortej (`tuple`) yaratmaq üçün düzgün sintaksis hansıdır?',
        '`t = (42,)`',
        ['`t = (42)`', '`t = [42]`', '`t = {42}`'],
        'Tək mötərizəli `(42)` sadəcə tam ədəd (`int`) hesab olunur. Tək elementli kortej üçün vergül mütləqdir: `(42,)`.',
        1,
      ),
      tf(
        '`s = {10, 20, 30}` çoxluğundan ilk elementi `s[0]` indeksi ilə oxumaq mümkündür.',
        false,
        'Yanlışdır: çoxluqlar (`set`) sırasızdır və indeksləməni dəstəkləmir; `s[0]` `TypeError` xətası yaradır.',
      ),
      mc(
        'İki çoxluq (`a = {1, 2, 3}`, `b = {2, 3, 4}`) üzərində hansı əməliyyatların nəticəsi düzgün göstərilib?',
        [
          ['`a & b` (kəsişmə) → `{2, 3}`', true],
          ['`a | b` (birləşmə) → `{1, 2, 3, 4}`', true],
          ['`a - b` (fərq) → `{1}`', true],
          ['`a + b` → `{1, 2, 3, 4}`', false],
        ],
        'Çoxluqlarda `+` operatoru yoxdur (`TypeError` verir); birləşmə üçün `|` və ya `.union()` istifadə olunur.',
      ),
    ],
  },

  'lugetler-dict-acar-deyer': {
    promptReplacements: {
      1: 'Lüğətdə olmayan açara `.get()` ilə müraciət edildikdə bu kod hansı dəyəri çap edər?',
    },
    fourthOptions: {
      1: 'None',
      2: 'KeyError xətası',
      3: '`for acar, deyer in d:`',
    },
    addedQuestions: [
      tf(
        'Lüğətdə mövcud olmayan açarı `d["yoxdur"]` şəklində oxumaq `KeyError` yaradır, `d.get("yoxdur")` isə xəta vermədən `None` qaytarır.',
        true,
        'Doğrudur: təhlükəsiz oxumaq üçün `.get(acar, varsayilan)` istifadə etmək proqramın qəfil çökməsinin qarşısını alır.',
      ),
      q4(
        'Siyahı (`list`) lüğətdə (`dict`) açar (key) kimi istifadə olunmağa çalışıldıqda niyə `TypeError` yaranır?',
        'Lüğət açarları dəyişməz (hashable) olmalıdır; siyahı isə dəyişəbiləndir (mutable)',
        [
          'Lüğətdə yalnız mətn açarlara icazə verilir',
          'Siyahılar lüğətin dəyəri (value) də ola bilməz',
          'Python-da lüğət açarları yalnız müsbət ədəd olmalıdır',
        ],
        'Lüğət daxildə hash cədvəlindən istifadə etdiyi üçün açarlar dəyişməz (`str`, `int`, `tuple` və s.) olmalıdır. Dəyər (`value`) isə siyahı da daxil olmaqla istənilən tip ola bilər.',
        0,
      ),
      mc(
        'Lüğət (`d = {"alma": 3, "armud": 5}`) ilə işləyərkən hansı ifadələr doğrudur?',
        [
          ['`"alma" in d` açarın lüğətdə olub-olmadığını yoxlayır (`True`)', true],
          ['`d.pop("alma")` açarı silir və `3` dəyərini qaytarır', true],
          ['`d["nar"] = 4` yeni açar-dəyər cütlüyü əlavə edir', true],
          ['`3 in d` dəyərin lüğətdə olub-olmadığını yoxlayıb `True` qaytarır', false],
        ],
        '`in` operatoru lüğətdə yalnız açarları (`keys`) yoxlayır; dəyər axtarmaq üçün `3 in d.values()` yazmaq lazımdır.',
      ),
    ],
  },

  'ic-ice-melumat-strukturlari-ve-modul-5-layihe': {
    promptReplacements: {
      1: 'Lüğət içindəki siyahıya müraciət edən `d["Aysel"][1]` ifadəsi hansı balı çap edər?',
    },
    fourthOptions: {
      1: 'KeyError',
      2: '`sinif["Murad"]`',
      3: '`jurnal.append(ad)` yazmaq',
    },
    addedQuestions: [
      q4(
        '`matris = [[1, 2], [3, 4]]` olduqda `3` ədədinə hansı indekslərlə çatmaq olar?',
        '`matris[1][0]`',
        ['`matris[0][1]`', '`matris[2][1]`', '`matris[1, 0]`'],
        'İkinci sətir indeks `1`-dədir (`[3, 4]`), onun birinci elementi isə indeks `0`-dadır (`3`).',
        1,
      ),
      tf(
        '`telebeler = [{"ad": "Aysel", "bal": 90}, {"ad": "Murad", "bal": 80}]` strukturunda bütün balların cəmini `sum(t["bal"] for t in telebeler)` ilə hesablamaq olar.',
        true,
        'Doğrudur: siyahıdakı hər element lüğət olduğu üçün dövrdə `t["bal"]` ilə hər tələbənin balını oxuyub toplaya bilərik.',
      ),
      mc(
        'Sinif jurnalı kimi iç-içə strukturlarla işləyərkən hansı təcrübələr səhvləri azaldır?',
        [
          ['Daxili məlumatları oxumazdan əvvəl strukturun tipini (siyahı yoxsa lüğət) aydın bilmək', true],
          ['Boş siyahı yaradarkən `jurnal.setdefault(ad, []).append(bal)` və ya `if ad not in jurnal:` yoxlaması aparmaq', true],
          ['Orta balı hesablamazdan əvvəl siyahının boş olmadığını (`len(ballar) > 0`) yoxlamaq', true],
          ['İç-içə lüğətdə bütün açarlara indeks nömrəsi (`0`, `1`) ilə müraciət etmək', false],
        ],
        'Lüğətlərdə açar adı ilə müraciət olunur (`d["Aysel"]`), rəqəm indeksi ilə deyil. İlk üç yanaşma isə təmiz və təhlükəsiz kod yazmağa kömək edir.',
      ),
    ],
  },
};
