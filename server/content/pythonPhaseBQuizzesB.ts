import { q4, tf, mc } from './pythonModuleHelpers.js';
import type { LessonQuizUpgrade } from './pythonPhaseBQuizzesA.js';

export const PHASE_B_QUIZ_UPGRADES_M6_M9: Record<string, LessonQuizUpgrade> = {
  // ── MODULE 6 ────────────────────────────────────────────────────────────────
  'funksiyalar-def-parametr-return': {
    promptReplacements: {
      2: '`return` funksiyanı dərhal bitirdiyinə görə ardıcıl iki `return` olan bu funksiya hansı ədədi qaytarar?',
    },
    fourthOptions: {
      1: 'Boş mətn `""`',
      2: 'None',
      3: '`return` yalnız tam ədədlər üçündür',
    },
    addedQuestions: [
      tf(
        '`def salam(): print("Salam")` funksiyasını çağırıb `netice = salam()` yazsaq, `netice` dəyişəninin dəyəri `"Salam"` olar.',
        false,
        'Yanlışdır: funksiyada `return` olmadığı üçün `print("Salam")` yalnız ekrana yazır, funksiyanın qaytardığı dəyər isə `None` olur.',
      ),
      q4(
        'Bir funksiyanın içində `return` sətrindən sonra yazılmış kod sətirlərinə nə baş verir?',
        'Heç vaxt icra olunmur, çünki `return` funksiyanın işini dərhal bitirir',
        [
          'Funksiya bitəndən sonra ayrıca icra olunur',
          'Həmişə `SyntaxError` verir',
          'Yalnız `print()` varsa icra olunur',
        ],
        '`return` icra olunan anda idarəetmə dərhal çağırıldığı yerə qayıdır və ondan sonrakı kod (eyni budaqda) işləmir.',
        0,
      ),
      mc(
        'Aşağıdakı funksiyalardan hansıları `f(4)` çağırıldıqda `16` ədədini QAYTARIR (`return`)?',
        [
          ['`def f(x): return x * x`', true],
          ['`def f(x): return x ** 2`', true],
          ['`def f(x): print(x * x)`', false],
          ['`def f(x): cavab = x * x`', false],
        ],
        'Yalnız `return` istifadə edən ilk iki funksiya `16` qaytarır. `print(x * x)` və ya yalnız dəyişənə mənimsətmə `None` qaytarır.',
      ),
    ],
  },

  'arqumentler-movqe-acar-soz-default': {
    promptReplacements: {
      1: 'İkinci parametr üçün default dəyər (`b=5`) təyin edildikdə `f(10)` çağırışı hansı nəticəni verər?',
    },
    fourthOptions: {
      1: '5',
      2: '`def hesabla(qiymet=100, vergi):`',
      3: '`set` (çoxluq)',
    },
    addedQuestions: [
      tf(
        'Açar-söz (keyword) arqumentləri ilə funksiya çağırarkən parametrlərin sırasını dəyişmək mümkündür: məsələn `hesabla(faiz=20, qiymet=100)`.',
        true,
        'Doğrudur: parametr adları açıq göstərildiyi üçün Python hər dəyəri uyğun parametrə sıradan asılı olmayaraq bağlayır.',
      ),
      q4(
        'Niyə default parametr kimi boş siyahı (`def elave_et(x, siyahi=[]):`) yazmaq təhlükəli hesab olunur?',
        'Çünki həmin siyahı yalnız bir dəfə yaradılır və sonrakı çağırışlar arasında paylaşılaraq gözlənilməz nəticə verir',
        [
          'Python default parametr kimi siyahıya sintaksis icazəsi vermir',
          'Siyahı hər çağırışda avtomatik `tuple`-a çevrilir',
          'Default siyahıya `append()` işləmir',
        ],
        'Mutable default parametr (`[]` və ya `{}`) funksiya təyin edilən anda bir dəfə yaranır. Düzgün üsul `siyahi=None` yazıb içində `if siyahi is None: siyahi = []` yaratmaqdır.',
        1,
      ),
      mc(
        '`def salam(ad, dil="az", nida=True):` funksiyasının aşağıdakı çağırışlarından hansıları DÜZGÜNDÜR?',
        [
          ['`salam("Aysel")`', true],
          ['`salam("Aysel", nida=False)`', true],
          ['`salam(dil="en", ad="Murad")`', true],
          ['`salam(ad="Aysel", "en")`', false],
        ],
        'Mövqe arqumenti açar-söz arqumentindən sonra gələ bilməz (`salam(ad="Aysel", "en")` `SyntaxError` verir). İlk üç çağırış tam düzgündür.',
      ),
    ],
  },

  'deyisen-gorunus-sahesi-scope-lambda-rekursiya': {
    fourthOptions: {
      1: '`None` çap olunar',
      2: '100',
      3: 'Funksiyanın yalnız 1 dəfə çağırılmasını qadağan etmək üçün',
    },
    addedQuestions: [
      tf(
        'Rekursiv funksiya baza halı (base case) olmadan yazılarsa, Python müəyyən dərinlikdən sonra `RecursionError` xətası qaldırır.',
        true,
        'Doğrudur: çağırış yığını (call stack) sonsuza qədər böyüyə bilməz; Python standart olaraq təxminən 1000 dərinlikdə `RecursionError` ilə dayanır.',
      ),
      q4(
        'Funksiya daxilində lokal `x` yaradıldıqda aşağıdakı kod hansı ardıcıllıqla iki dəyər çap edər?',
        '`5`, sonra `10` (funksiya içindəki `x` yalnız lokal dəyişəndir)',
        [
          '`5`, sonra `5`',
          '`10`, sonra `10`',
          '`UnboundLocalError` xətası',
        ],
        'Funksiya daxilində `x = 5` yazmaq yeni lokal dəyişən yaradır və çöldəki qlobal `x = 10` dəyişənini dəyişdirmir.',
        0,
        'x = 10\ndef test():\n    x = 5\n    print(x)\ntest()\nprint(x)',
      ),
      mc(
        '`lambda` funksiyaları haqqında hansı fikirlər doğrudur?',
        [
          ['Bir sətirlik adsız (anonim) ifadə funksiyasıdır və nəticəni avtomatik qaytarır', true],
          ['`sorted(siyahi, key=lambda x: len(x))` kimi qısa açar funksiyalar üçün çox rahatdır', true],
          ['Birdən çox parametr qəbul edə bilər (`lambda a, b: a + b`)', true],
          ['İçində çoxsətirli `for` və `while` dövrləri yazmaq üçün `def`-dən daha uyğundur', false],
        ],
        '`lambda` yalnız tək ifadə qəbul edir; çoxsətirli məntiq üçün həmişə `def` ilə adlı funksiya yazmaq lazımdır.',
      ),
    ],
  },

  'modul-6-layihe-funksional-cek-hesablayici': {
    fourthOptions: {
      1: '`elif` yalnız tam ədədləri müqayisə edir',
      2: 'Funksiyalar bütün xətaları avtomatik düzəldir',
    },
    addedQuestions: [
      q4(
        'Sifariş məbləği `100` AZN və müştəri `vip=True` olarsa, `endirim_faizi(100, vip=True)` neçə faiz endirim qaytarmalıdır?',
        '`15` (100 >= 100 üçün 10% + VIP üçün əlavə 5%)',
        ['`10`', '`5`', '`0`'],
        'Sərhəd halı `mebleg >= 100` daxil olduğu üçün 10% endirim tətbiq olunur, müstəqil `if vip:` isə üzərinə əlavə 5% gələrək 15% edir.',
        2,
      ),
      tf(
        'Bir funksiya başqa bir köməkçi funksiyanı öz içindən çağıra bilər (məsələn `yekun_hesabla` içində `ara_cem` və `endirim_faizi`).',
        true,
        'Doğrudur: bu yanaşma dekompozisiya adlanır və mürəkkəb biznes məntiqini kiçik, təkrar istifadə olunan hissələrə bölür.',
      ),
      mc(
        'Ağıllı çek hesablayıcısında funksiyaları ayrıca test edərkən hansı sərhəd hallarını yoxlamaq faydalıdır?',
        [
          ['Məbləğ tam `100` AZN olduqda (`>= 100` sərhədi)', true],
          ['VIP müştəri `100`-dən az alış etdikdə (yalnız 5% endirim)', true],
          ['Adi müştəri `100`-dən az alış etdikdə (0% endirim)', true],
          ['Yalnız bir sabit nümunə ilə yoxlayıb qalan halları ötürmək', false],
        ],
        'Sərhəd və kombinasiya hallarını test etmək şərtlərdəki (`>` vs `>=`, `if` vs `elif`) incə səhvləri dərhal üzə çıxarır.',
      ),
    ],
  },

  // ── MODULE 7 ────────────────────────────────────────────────────────────────
  'modullar-import-standart-kitabxana': {
    fourthOptions: {
      1: '5 və 5',
      2: 'Yalnız `0` və `1`',
      3: '`json.parse(metn)`',
    },
    addedQuestions: [
      tf(
        '`json.dumps({"ad": "Aysel"})` Python lüğətini JSON formatlı mətnə (`str`) çevirir.',
        true,
        'Doğrudur: `dumps` = dump string (Python obyekti → JSON mətni), `loads` = load string (JSON mətni → Python obyekti).',
      ),
      q4(
        'JSON formatı haqqında aşağıdakılardan hansı SƏHVDİR?',
        'JSON açarları tək dırnaq (`\'ad\'`) ilə yazıla bilər',
        [
          'JSON mətnində açarlar cüt dırnaq (`"ad"`) içində olmalıdır',
          '`json.loads()` yanlış JSON mətni veriləndə `json.JSONDecodeError` (və ya `ValueError`) qaldırır',
          'JSON obyektləri Python-a oxunanda `dict` növünə çevrilir',
        ],
        'JSON standartında bütün mətnlər və açarlar mütləq cüt dırnaq (`"..."`) ilə yazılmalıdır; tək dırnaq `JSONDecodeError` yaradır.',
        0,
      ),
      mc(
        'Python-da modul import etməyin hansı formaları sintaksis baxımından düzgündür?',
        [
          ['`import math`', true],
          ['`from math import sqrt, pi`', true],
          ['`import random as rnd`', true],
          ['`include math`', false],
        ],
        'Python-da `include` açar sözü yoxdur; `import`, `from ... import ...` və `import ... as ...` formaları istifadə olunur.',
      ),
    ],
  },

  'python-qurasdirilmasi-ide-ve-oz-modulun': {
    fourthOptions: {
      1: 'Bütün `.py` fayllarını avtomatik PDF-ə çevirir',
      2: '`random` adı Python-da açar sözdür',
      3: 'Yalnız `SyntaxError` baş verdikdə',
    },
    addedQuestions: [
      tf(
        'Öz yazdığınız `hesab.py` faylı başqa bir fayla `import hesab` ilə daxil edildikdə, `hesab.py` içindəki `if __name__ == "__main__":` bloku avtomatik icra OLUNMUR.',
        true,
        'Doğrudur: modul import ediləndə `__name__` dəyişəni `"__main__"` yox, modulun öz adı (`"hesab"`) olur.',
      ),
      q4(
        'Kompüterdə eyni qovluqda `valyuta.py` faylı yaradıb içinə `def azn_to_usd(x): ...` yazmısınız. Başqa fayldan bu funksiyanı necə çağırarsınız?',
        '`from valyuta import azn_to_usd` (və ya `import valyuta` → `valyuta.azn_to_usd(...)`)',
        [
          '`import valyuta.py`',
          '`open("valyuta.py").azn_to_usd()`',
          '`run valyuta`',
        ],
        'Modul import edilərkən `.py` uzantısı yazılmır; `import valyuta` və ya `from valyuta import azn_to_usd` istifadə olunur.',
        1,
      ),
      mc(
        'Öz modulunuzu peşəkar şəkildə qurarkən hansı qaydalar doğrudur?',
        [
          ['Modul faylına `math.py`, `json.py`, `os.py` kimi standart kitabxana adları verməmək', true],
          ['Təkrar istifadə olunan funksiyaları faylın yuxarısında təyin etmək', true],
          ['Test və ya interaktiv `input()` / `print()` kodlarını `if __name__ == "__main__":` altına almaq', true],
          ['Hər modulu mütləq böyük hərflə və boşluqla (`Menim Modulum.py`) adlandırmaq', false],
        ],
        'Modul adlarında boşluq ola bilməz; `snake_case` (məsələn `hesab_komekcisi.py`) istifadə edilir.',
      ),
    ],
  },

  'fayllarla-islemek-open-with-oxuma-yazma': {
    fourthOptions: {
      1: '`"x"` (yalnız yeni fayl yaradır, mövcud faylda xəta verir)',
      2: 'Faylı avtomatik silir',
      3: '`f.write()` yalnız tam ədədlər qəbul edir',
    },
    addedQuestions: [
      tf(
        'Mövcud məlumatı olan faylı `"w"` rejimi ilə açdıqda, köhnə məzmun dərhal silinir və fayl sıfırdan yazılır.',
        true,
        'Doğrudur: `"w"` (write) rejimi mövcud faylı sıfırlayır. Köhnə məlumatı qoruyub sonuna əlavə etmək üçün `"a"` (append) rejimi işlədilir.',
      ),
      q4(
        'Azərbaycan hərfləri (`ə, ş, ç, ğ, ö, ü, ı`) olan mətn faylını oxuyub-yazarkən hansı parametri göstərmək ən təhlükəsizdir?',
        '`encoding="utf-8"`',
        ['`encoding="ascii"`', '`language="az"`', '`unicode=True`'],
        'Windows daxil müxtəlif sistemlərdə kodlaşdırma fərqlərinin və `UnicodeDecodeError` xətalarının qarşısını almaq üçün həmişə `encoding="utf-8"` yazılmalıdır.',
        2,
      ),
      mc(
        'Böyük bir mətn faylını oxuyarkən aşağıdakı üsullardan hansıları düzgün işləyir?',
        [
          ['`for setir in f:` (faylı sətir-sətir yaddaşa az yük salaraq oxuyur)', true],
          ['`f.read()` (bütün faylı tək `str` kimi oxuyur)', true],
          ['`f.readlines()` (bütün sətirləri `list` şəklində qaytarır)', true],
          ['`f.write()` faylı oxuyub ekrana çap edir', false],
        ],
        '`f.write()` oxumaq yox, yazmaq üçündür; digər üç üsul isə fayl oxumağın əsas yollarıdır.',
      ),
    ],
  },

  'istisnalar-try-except-ve-debugging': {
    fourthOptions: {
      1: '`IndexError` və `NameError`',
      2: 'İdentasiya xətası (`IndentationError`)',
      3: 'Konkret xəta adı yazanda `else` bloku işləmir',
    },
    addedQuestions: [
      tf(
        '`try / except / finally` strukturunda `finally:` bloku istisna baş versə də, verməsə də həmişə icra olunur.',
        true,
        'Doğrudur: `finally` resursu təmizləmək (məsələn, bağlantını bağlamaq) kimi hər halda görülməli işlər üçün nəzərdə tutulub.',
      ),
      q4(
        '`try` blokunun içində heç bir xəta baş vermədikdə hansı əlavə blok icra olunur?',
        '`else:` bloku',
        ['`except:` bloku', '`raise:` bloku', '`catch:` bloku'],
        '`try / except / else` strukturunda `else:` yalnız `try` bloku xətasız tamamlandıqda işləyir (Python-da `catch` yoxdur).',
        1,
      ),
      mc(
        'Aşağıdakı kod-xəta cütlüklərindən hansıları DÜZGÜN uyğunlaşdırılıb?',
        [
          ['`[1, 2][5]` → `IndexError`', true],
          ['`{"a": 1}["b"]` → `KeyError`', true],
          ['`"5" + 3` → `TypeError`', true],
          ['`int("42")` → `ValueError`', false],
        ],
        '`int("42")` tamamilə etibarlıdır və `42` qaytarır. İlk üç ifadə isə uyğun xətaları qaldırır.',
      ),
    ],
  },

  // ── MODULE 8 ────────────────────────────────────────────────────────────────
  'esas-alqoritmler-ve-mesele-helli': {
    fourthOptions: {
      1: 'Siyahı yalnız mətnlərdən ibarət olmalıdır',
      2: '100 addım',
    },
    addedQuestions: [
      tf(
        'Xətti axtarış (Linear Search) sıralanmamış siyahılarda da işləyir, çünki elementləri başdan sona bir-bir yoxlayır.',
        true,
        'Doğrudur: xətti axtarış sıralama tələb etmir, amma böyük siyahılarda ən pis halda bütün `N` elementi yoxlamalı olur.',
      ),
      q4(
        'Sıralı siyahıda ikilik axtarış (Binary Search) apararkən `orta` element axtarılan hədəfdən BÖYÜKDÜRSƏ, növbəti addımda hansı hissə axtarılır?',
        'Sol yarı (`sag = orta - 1`)',
        [
          'Sağ yarı (`sol = orta + 1`)',
          'Yalnız ilk element',
          'Axtarış dərhal dayanır və `-1` qaytarılır',
        ],
        'Siyahı artan sıra ilə sıralandığı üçün `siyahi[orta] > hedef` olduqda hədəf yalnız `orta`-dan solda yerləşə bilər (`sag = orta - 1`).',
        0,
      ),
      mc(
        'Alqoritmlərin sürət müqayisəsi haqqında hansı fikirlər doğrudur?',
        [
          ['Siyahı ölçüsü 2 dəfə artdıqda xətti axtarışın maksimum addım sayı təxminən 2 dəfə artır', true],
          ['Siyahı ölçüsü 2 dəfə artdıqda ikilik axtarışın maksimum addım sayı cəmi 1 addım artır', true],
          ['İkilik axtarışda hər addımda qalan axtarış sahəsi yarıya endirilir', true],
          ['İkilik axtarış sıralanmamış siyahıda da həmişə doğru indeksi tapır', false],
        ],
        'İkilik axtarış sıralanmamış siyahıda yanlış yarını ata bilər; ilk üç bənd isə xətti və ikilik axtarışın riyazi üstünlüyünü dəqiq ifadə edir.',
      ),
    ],
  },

  'oop-sinifler-obyektler-init-metodlar': {
    fourthOptions: {
      1: 'Sinif yalnız ədədlər, obyekt yalnız mətnlər üçündür',
      2: 'Yalnız `print()` çağırıldıqda',
      3: 'Funksiya arqumentlərinin sayını',
    },
    addedQuestions: [
      tf(
        'Eyni sinifdən yaradılmış iki obyekt (`t1 = Telebe("Aysel")` və `t2 = Telebe("Murad")`) yaddaşda öz müstəqil atribut dəyərlərinə malikdir.',
        true,
        'Doğrudur: `__init__` içində `self.ad = ad` yazıldıqda hər obyektin öz ayrıca `ad` atributu olur.',
      ),
      q4(
        'Aşağıdakı sinifdə `d = Daire(5)` yaradıb `d.sahe()` çağırdıqda niyə `TypeError` yaranır?',
        '`sahe()` metodunun parametr siyahısında `self` unudulub (`def sahe(self):` olmalıdır)',
        [
          '`__init__` metodu `return` etmədiyi üçün',
          '`5` ədədi `float` olmadığı üçün',
          'Sinif adı kiçik hərflə başlamalı idi',
        ],
        'Obyekt üzərindən `d.sahe()` çağırıldıqda Python `d` obyektini avtomatik birinci arqument (`self`) kimi ötürür. `def sahe():` 0 parametr gözlədiyi üçün `TypeError` baş verir.',
        1,
        'class Daire:\n    def __init__(self, r):\n        self.r = r\n    def sahe():\n        return 3.14 * self.r * self.r',
      ),
      mc(
        'OOP-də sinif (`class`) və metodlar haqqında hansı ifadələr doğrudur?',
        [
          ['Sinif adlarını `PascalCase` (məsələn `BankHesabi`, `Duzbucaqli`) yazmaq PEP 8 standartıdır', true],
          ['`__init__` metodu yeni obyektin başlanğıc atributlarını təyin etmək üçün istifadə olunur', true],
          ['Bir obyektin metodu içində həmin obyektin başqa metodunu `self.diger_metod()` ilə çağırmaq olar', true],
          ['`__init__` metodu mütləq `return self` sətri ilə bitməlidir', false],
        ],
        '`__init__` heç vaxt dəyər qaytarmamalıdır (`None` qaytarır; başqa şey qaytararsa `TypeError` yaranır).',
      ),
    ],
  },

  'oop-kapsulyasiya-irsiyyet-polimorfizm': {
    fourthOptions: {
      1: '`parent.__init__(self)`',
      2: '`__text__(self)`',
      3: 'Bütün atributları qlobal dəyişənə çevirmək',
    },
    addedQuestions: [
      tf(
        'Polimorfizm sayəsində fərqli alt-siniflər (`Isci`, `Menecer`) eyni adlı `.gelir()` metodunu özünəməxsus qaydada icra edə bilər.',
        true,
        'Doğrudur: polimorfizm eyni interfeys (eyni metod adı) arxasında fərqli davranışlara imkan verir.',
      ),
      q4(
        '`class Menecer(Isci):` təyin edildikdə `isinstance(Menecer("A", 1000, 200), Isci)` ifadəsi nə qaytarır?',
        '`True` (çünki `Menecer`, `Isci` sinfindən törəyib)',
        ['`False`', '`None`', '`TypeError`'],
        'İrsiyyət ("is-a" əlaqəsi) sayəsində hər `Menecer` obyekti eyni zamanda `Isci` növünə aiddir, ona görə `isinstance(..., Isci)` `True` qaytarır.',
        2,
      ),
      mc(
        'Kapsulyasiya və irsiyyət prinsipləri haqqında aşağıdakılardan hansıları doğrudur?',
        [
          ['`_balans` kimi tək alt-xəttli ad atributun daxili (protected) olduğunu bildirən konvensiyadır', true],
          ['Metodun alt-sinifdə yenidən yazılması (overriding) polimorfizmin əsas mexanizmidir', true],
          ['`cek(mebleg)` metodu mənfi məbləği və balansdan artıq çıxarışı bloklayaraq biznes qaydasını qoruyur', true],
          ['Alt-sinif ana sinfin heç bir metodunu miras almır', false],
        ],
        'Alt-sinif ana sinfin bütün metodlarını miras alır və istədiklərini yenidən təyin edə (override) bilir.',
      ),
    ],
  },

  // ── MODULE 9 ────────────────────────────────────────────────────────────────
  'muasir-python-comprehension-enumerate-zip': {
    fourthOptions: {
      1: '`[1, 2, 3]`',
      2: '`map(siyahi1, siyahi2)`',
    },
    addedQuestions: [
      q4(
        '`list(enumerate(["Aysel", "Murad"], start=1))` ifadəsinin nəticəsi nədir?',
        '`[(1, "Aysel"), (2, "Murad")]`',
        [
          '`[(0, "Aysel"), (1, "Murad")]`',
          '`[("Aysel", 1), ("Murad", 2)]`',
          '`{1: "Aysel", 2: "Murad"}`',
        ],
        '`enumerate(..., start=1)` saymağı `1`-dən başlayaraq `(sira, element)` kortejləri yaradır.',
        0,
      ),
      tf(
        '`zip([1, 2, 3], ["a", "b"])` müxtəlif uzunluqlu siyahılarla çağırıldıqda `ValueError` verir.',
        false,
        'Yanlışdır: standart `zip()` xəta vermir, sadəcə ən qısa siyahı bitən kimi dayanır (`[(1, "a"), (2, "b")]`). (`strict=True` verilərsə xəta qaldırar.)',
      ),
      mc(
        'Aşağıdakı comprehension ifadələrindən hansıları sintaksis və məntiq baxımından DÜZGÜNDÜR?',
        [
          ['`{ad: len(ad) for ad in ["Aysel", "Murad"]}` (Dict comprehension)', true],
          ['`[x * 2 for x in range(5) if x % 2 == 0]` → `[0, 4, 8]`', true],
          ['`{x % 3 for x in [1, 4, 7, 2]}` → `{1, 2}` (Set comprehension)', true],
          ['`[if x > 0: x for x in [-1, 2]]`', false],
        ],
        'Filtr `if` şərti comprehension-da `for` hissəsindən SONRA yazılır (`[x for x in [-1, 2] if x > 0]`).',
      ),
    ],
  },

  'praktik-layihe-kontakt-meneceri': {
    fourthOptions: {
      1: '`for ad in sorted(kontaktlar.values()):`',
      2: 'Əvvəlki nömrəni saxlayıb yenisini rədd edir',
    },
    addedQuestions: [
      tf(
        'CRUD abreviaturası məlumat idarəetməsindəki 4 əsas əməliyyatı bildirir: Create (Yarat), Read (Oxu), Update (Yenilə) və Delete (Sil).',
        true,
        'Doğrudur: Kontakt menecerində `elave` Create/Update, `axtar`/`hamisi` Read, `sil` isə Delete əməliyyatını yerinə yetirir.',
      ),
      q4(
        'Kontakt menecerində olmayan adı silməyə çalışarkən `kontaktlar.pop(ad, None)` yazmağın `del kontaktlar[ad]`-dan üstünlüyü nədir?',
        'Açar tapılmadıqda `KeyError` ilə proqramın çökməsinin qarşısını alır',
        [
          'Bütün kitabçanı təmizləyir',
          'Açarları əlifba sırası ilə düzür',
          'JSON faylını avtomatik saxlayır',
        ],
        '`del kontaktlar[ad]` açar olmadıqda `KeyError` qaldırır; `.pop(ad, None)` isə təhlükəsiz şəkildə `None` qaytarır.',
        1,
      ),
      mc(
        'İnteraktiv CLI menyusu (`while True:` ilə əmr emalı) qurarkən hansı dizayn qərarları düzgündür?',
        [
          ['`"cixis"` əmri daxil edildikdə `break` ilə dövrdən təmiz çıxmaq', true],
          ['Kitabça boş olduqda `"hamisi"` əmrinə aydın mesaj göstərmək', true],
          ['Məlumatı daimi saxlamaq üçün fayla `json.dump(..., ensure_ascii=False)` ilə yazmaq', true],
          ['Axtarışda tapılmayan kontakt üçün proqramı xəta ilə dayandırmaq', false],
        ],
        'Tapılmayan kontakt normal ssenaridir — istifadəçiyə `"Tapılmadı"` bildirilməli və dövr növbəti əmri qəbul etməyə davam etməlidir.',
      ),
    ],
  },

  'yekun-buraxilis-layihesi-capstone': {
    fourthOptions: {
      1: 'Sinif atributları metodların içindən oxuna bilmir',
      2: 'Bütün xətaları istifadəçidən gizli şəkildə `0` bal kimi əlavə etmək',
    },
    addedQuestions: [
      q4(
        'Heç bir etibarlı balı olmayan tələbənin `orta_bal()` metodu çağırıldıqda `ZeroDivisionError` baş verməməsi üçün nə edilməlidir?',
        '`if len(self.ballar) == 0: return 0.0` qoruyucu yoxlaması yazılmalıdır',
        [
          'Həmişə `sum(self.ballar) / 100` yazılmalıdır',
          'Boş siyahını `int()`-ə çevirmək lazımdır',
          '`round()` funksiyası sıfıra bölməni özü həll edir',
        ],
        'Boş siyahıda `len(self.ballar)` `0` olduğu üçün bölmədən əvvəl uzunluğu yoxlamaq `ZeroDivisionError` xətasının qarşısını alır.',
        0,
      ),
      tf(
        'Bir tələbənin balları `[80, 90]` olarsa, `orta_bal()` `85.0` verir və `o >= 85` şərtinə görə status `"Əlaçı"` olur.',
        true,
        'Doğrudur: `>=` operatoru sərhəd dəyəri olan `85.0`-ı da `"Əlaçı"` kateqoriyasına daxil edir.',
      ),
      mc(
        'Kodera Akademiya Analitika Sistemi kimi böyük layihədə hansı Python anlayışları birlikdə işləyir?',
        [
          ['OOP (`Telebe` sinfi və metodları) — hər tələbənin məlumatını və hesablama məntiqini toplamaq üçün', true],
          ['Lüğət (`telebeler = {}`) — tələbələri ada görə sürətli tapıb yeniləmək üçün', true],
          ['`try / except ValueError` və aralıq yoxlaması — zədəli girişləri təmiz süzmək üçün', true],
          ['Yalnız tək böyük qlobal siyahı və heç bir funksiya/sinif istifadə etməmək', false],
        ],
        'Real layihələr OOP, uyğun məlumat strukturları (`dict`, `list`) və müdafiəçi xəta idarəetməsinin (`try/except` + validasiya) birgə tətbiqinə əsaslanır.',
      ),
    ],
  },
};
