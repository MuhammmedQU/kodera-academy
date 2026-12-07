import {
  compilePedagogicalModule,
  deterministicUuid,
  type ModuleContentBundle,
  type PedagogicalLessonSpec,
} from './pedagogicalBuilder.js';
import { code, mc, q4, tf } from './pythonModuleHelpers.js';

export const PY_M11_MODULE_ID = deterministicUuid('module:python-11');

const SPECS: PedagogicalLessonSpec[] = [
  // ===========================================================================
  // LESSON 11.1 — Iterators, Generators & Generator Expressions
  // ===========================================================================
  {
    moduleId: PY_M11_MODULE_ID,
    sortOrder: 1,
    slug: 'iteratorlar-generatorlar-yield',
    title: '11.1 İteratorlar, Generatorlar (yield) və Generator İfadələri',
    summary:
      'Iterable və Iterator protokolunu (__iter__, __next__, StopIteration), yield ilə yaddaşa qənaət edən generator funksiyalarını və generator ifadələrini öyrənin.',
    estimatedMinutes: 35,
    whyWeLearn:
      '10 milyon sətirlik log faylını adi siyahıya (`list`) yükləmək kompüterin RAM yaddaşını saniyələr içində doldurub proqramı çökdürə bilər. Generatorlar (`yield`) məlumatı bütünlüklə yaddaşda saxlamır — hər dəfə yalnız növbəti 1 elementi tələb olunduqda (lazy evaluation) istehsal edir.',
    learningObjectives: [
      'Iterable (`list`, `str`, `range`) ilə Iterator (`iter()`, `next()`, `StopIteration`) arasındakı fərqi izah etmək',
      '`yield` açar sözü ilə generator funksiyaları yazmaq',
      'List comprehension (`[...]`) ilə generator ifadəsi (`(...)`) arasındakı yaddaş fərqini anlamaq',
      'Generatorun yalnız bir dəfə gəzilə bilən (one-shot) təbiətini bilmək',
    ],
    prerequisites: [
      'Dövrlər (`for`, `while`) (Modul 4)',
      'List comprehension (Dərs 9.1)',
    ],
    simpleExplanationHeading: 'Sadə izah: Bütün çörəkləri anbara yığmaq, yoxsa sifarişlə isti-isti bişirmək?',
    simpleExplanation:
      'Siyahı (`list`) bütün elementləri əvvəlcədən hazırlayıb yaddaşa yığır. **Generator** isə "tənbəl" (lazy) mexanizmdir: `next()` çağırılana qədər heç nə hesablamır, çağırılanda bir dəyəri `yield` ilə verir və öz yerini yadda saxlayaraq pauza edir.\n\nNövbəti dəfə `next()` (və ya `for` dövrünün növbəti addımı) gəldikdə generator qaldığı sətirdən davam edir. Elementlər bitəndə Python daxildə `StopIteration` siqnalı verir və `for` dövrü səliqə ilə dayanır.',
    analogy: {
      title: 'Avtobus növbəsi bileti aparatı',
      scenario:
        'Növbə aparatı əvvəlcədən 1 milyon bilet çap edib yerə tökmür. Hər müştəri düyməni basanda (`next()`) cari nömrəni çap edir (`yield`) və sayğacı 1 vahid irəli çəkir.',
      code: code(
        'def geri_sayim(n: int):',
        '    while n > 0:',
        '        yield n',
        '        n -= 1',
        '',
        'g = geri_sayim(3)',
        'print(next(g), next(g), next(g))',
      ),
      expectedOutput: '3 2 1',
      technicalNote:
        '`return` funksiyanı birdəfəlik bitirir; `yield` isə dəyəri qaytarır, amma funksiyanın lokal dəyişənlərini (`n`) yadda saxlayaraq pauza edir.',
    },
    technicalHeading: 'Texniki izah: İterator protokolu (`__iter__`/`__next__`) və Generator ifadələri',
    technicalExplanation:
      '- **Iterable:** Üzərində `for` işləyə bilən və `iter(obj)` çağırıldıqda iterator qaytaran obyekt (`list`, `tuple`, `str`, `dict`, `set`).\n- **Iterator:** Həm `__iter__()` (özünü qaytaran), həm də `__next__()` (növbəti elementi verən və bitəndə `StopIteration` qaldıran) metodlarına malik obyekt.\n- **Generator ifadəsi:** Kvadrat mötərizə `[x*x for x in range(10)]` əvəzinə yumru mötərizə `(x*x for x in range(10))` yazıldıqda yaddaşda siyahı yaranmır — birbaşa generator obyekti yaranır. `sum(x*x for x in range(1000))` əlavə siyahı yaratmadan cəmi hesablayır!\n- **Diqqət (tükənmə / exhaustion):** Generator bir dəfə axıra qədər gəzildikdən sonra boşalır; ikinci `for` dövrü 0 element verər.',
    syntaxExample: {
      title: 'İterator protokolu, `yield` və generator ifadəsi müqayisəsi',
      filename: 'generators_demo.py',
      code: code(
        'siyahi = [10, 20]',
        'it = iter(siyahi)',
        'print(next(it), next(it), next(it, "Bitdi"))',
        '',
        '# Generator ifadəsi: yaddaşda siyahı yaratmadan cəm',
        'kvadrat_cem = sum(x * x for x in range(1, 5))',
        'print("Kvadratlar cəmi:", kvadrat_cem)',
        '',
        '# Generator bir dəfə tükənir:',
        'g = (x * 2 for x in [1, 2, 3])',
        'print("1-ci gəziş:", list(g))',
        'print("2-ci gəziş:", list(g))',
      ),
      expectedOutput: '10 20 Bitdi\nKvadratlar cəmi: 30\n1-ci gəziş: [2, 4, 6]\n2-ci gəziş: []',
    },
    examples: [
      {
        title: 'Öz sinif-iteratorumuz (`__iter__` və `__next__`)',
        filename: 'custom_iterator.py',
        code: code(
          'class AddimSaygaci:',
          '    def __init__(self, basla: int, son: int, addim: int = 1) -> None:',
          '        self.cari = basla',
          '        self.son = son',
          '        self.addim = addim',
          '',
          '    def __iter__(self):',
          '        return self',
          '',
          '    def __next__(self) -> int:',
          '        if self.cari > self.son:',
          '            raise StopIteration',
          '        deyer = self.cari',
          '        self.cari += self.addim',
          '        return deyer',
          '',
          'print(list(AddimSaygaci(2, 8, 2)))',
        ),
        expectedOutput: '[2, 4, 6, 8]',
        walkthroughIntro: 'Python-da `for` dövrünün arxa planda necə işlədiyini bu sinif açıq göstərir:',
        steps: [
          { line: 7, note: '`for` dövrü əvvəlcə `iter(obyekt)` → `__iter__()` çağırır.' },
          { line: 10, note: 'Hər addımda `next(it)` → `__next__()` çağırılır.' },
          { line: 12, note: '`StopIteration` qaldırıldıqda `for` dövrü avtomatik dayanır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Bitmiş iterator üzərində default dəyərsiz `next()` çağırmaq',
        description:
          'İteratorda element qalmadıqda `next(it)` çağırmaq `StopIteration` xətası qaldırır; təhlükəsiz oxumaq üçün `next(it, None)` istifadə olunur.',
        wrongCode: code(
          'it = iter([10])',
          'print(next(it))',
          'print(next(it))',
        ),
        whyItHappens:
          '1 elementli iteratordan 2-ci dəfə `next()` istədikdə element qalmadığı üçün `StopIteration` baş verir.',
        correctedCode: code(
          'it = iter([10])',
          'print(next(it, None))',
          'print(next(it, None))',
        ),
        expectedError: 'StopIteration',
      },
    ],
    exercises: [
      {
        title: '`yield` ilə Fibonaççi generatoru (`fibonacci_gen`)',
        instructions:
          '`fibonacci_gen(n: int)` adlı generator funksiyası (`yield` ilə!) yazın: ilk `n` Fibonaççi ədədini (`0, 1, 1, 2, 3, 5, ...`) ardıcıl istehsal etsin (`n <= 0` olarsa heç nə verməsin). Girişdən `n` (`int`) oxuyun və `list(fibonacci_gen(n))` nəticəsini boşluqla birləşdirib çap edin (boşdursa boş sətir).',
        starterCode:
          'def fibonacci_gen(n: int):\n    # yield istifadə edin\n    pass\n\nif __name__ == "__main__":\n    n = int(input())\n    print(" ".join(str(x) for x in fibonacci_gen(n)))\n',
        solutionCode: code(
          'def fibonacci_gen(n: int):',
          '    a, b = 0, 1',
          '    for _ in range(n):',
          '        yield a',
          '        a, b = b, a + b',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    print(" ".join(str(x) for x in fibonacci_gen(n)))',
        ),
        solutionExplanation:
          '`yield a` hər dəfə növbəti Fibonaççi ədədini yaddaşda siyahı yığmadan istehsal edir; `inspect.isgeneratorfunction(fibonacci_gen)` bu funksiyanın həqiqi generator olduğunu təsdiqləyir.',
        hints: [
          '`a, b = 0, 1` başlanğıc dəyərləri ilə başlayın.',
          'Hər addımda `yield a`, sonra `a, b = b, a + b` yeniləməsi aparın.',
        ],
        testCases: [
          {
            label: 'n = 6 → 0 1 1 2 3 5',
            stdinInput: '6',
            expectedStdout: '0 1 1 2 3 5',
            assertionCode:
              'import inspect; assert inspect.isgeneratorfunction(fibonacci_gen); g = fibonacci_gen(4); assert next(g) == 0 and list(g) == [1, 1, 2]',
          },
          {
            label: 'n = 1 → 0',
            stdinInput: '1',
            expectedStdout: '0',
          },
          {
            label: 'Gizli test: n = 0 və n = 8',
            stdinInput: '8',
            expectedStdout: '0 1 1 2 3 5 8 13',
            assertionCode: 'assert list(fibonacci_gen(0)) == [] and list(fibonacci_gen(-3)) == []',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Tənbəl (lazy) log filtr generatoru',
        instructions:
          '`xeta_setirleri(setirler)` generator funksiyası yazın: verilmiş iterable-dakı hər sətri kənar boşluqlarını təmizləyib yoxlasın və yalnız `"ERROR:"` ilə başlayan sətirləri `yield` etsin. Girişdə 1-ci sətirdə `n`, növbəti `n` sətirdə log mesajları verilir. Yalnız ilk uyğun xəta sətrini `next(xeta_setirleri(loglar), "Xəta yoxdur")` ilə tapıb çap edin.',
        starterCode:
          'def xeta_setirleri(setirler):\n    # yield istifadə edin\n    pass\n\nif __name__ == "__main__":\n    n = int(input())\n    loglar = [input() for _ in range(n)]\n    print(next(xeta_setirleri(loglar), "Xəta yoxdur"))\n',
        solutionCode: code(
          'def xeta_setirleri(setirler):',
          '    for s in setirler:',
          '        temiz = s.strip()',
          '        if temiz.startswith("ERROR:"):',
          '            yield temiz',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    loglar = [input() for _ in range(n)]',
          '    print(next(xeta_setirleri(loglar), "Xəta yoxdur"))',
        ),
        solutionExplanation:
          'İlk `ERROR:` sətri tapılan kimi `next()` dayanır — milyonlarla qalan sətir heç oxunmur!',
        hints: [
          '`s.strip()` və `.startswith("ERROR:")` istifadə edin.',
          'Funksiya siyahı qaytarmamalı, `yield temiz` etməlidir.',
        ],
        testCases: [
          {
            label: 'İlk ERROR sətrini tapır',
            stdinInput: '3\nINFO: Başladı\nERROR: Baza bağlandı\nERROR: Vaxt bitdi',
            expectedStdout: 'ERROR: Baza bağlandı',
            assertionCode:
              'import inspect; assert inspect.isgeneratorfunction(xeta_setirleri); assert list(xeta_setirleri(["INFO: a", "  ERROR: b  ", "ERROR: c"])) == ["ERROR: b", "ERROR: c"]',
          },
          {
            label: 'Heç xəta yoxdursa → Xəta yoxdur',
            stdinInput: '2\nINFO: OK\nWARN: Yavaş',
            expectedStdout: 'Xəta yoxdur',
          },
          {
            label: 'Gizli test: tənbəl icra (sonsuz iteratorda ilk ERROR-da dayanmalıdır!)',
            stdinInput: '2\n  ERROR: İlk  \nINFO: Sonra',
            expectedStdout: 'ERROR: İlk',
            assertionCode:
              'def sonsuz():\n    yield "INFO: 1"\n    yield "ERROR: Tapıldı"\n    raise AssertionError("Generator artıq element oxudu!")\nassert next(xeta_setirleri(sonsuz())) == "ERROR: Tapıldı"',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: Generator ifadəsi ilə ilk 100-dən böyük kvadratı tapmaq',
      problem:
        'Siyahı yaratmadan tək sətirdə `next((x*x for x in range(1, 100) if x*x > 100), None)` ilə ilk 100-dən böyük kvadrat ədədi tapıb çap edin.',
      solutionCode: code(
        'ilk = next((x * x for x in range(1, 100) if x * x > 100), None)',
        'print(ilk)',
      ),
      solutionExplanation:
        'Generator ifadəsi yalnız `x=11` (`121`) çatana qədər hesablayır və dərhal dayanır.',
    },
    quiz: {
      title: '11.1 Quiz: İteratorlar və Generatorlar',
      description: 'Iterable/Iterator protokolu, yield, StopIteration və generator ifadələrini yoxlayın.',
      questions: [
        q4(
          'Adi `return` ilə `yield` arasındakı əsas fərq nədir?',
          '`return` funksiyanı tam bitirir; `yield` dəyəri qaytarır və funksiyanın vəziyyətini saxlayaraq növbəti `next()` çağırışına qədər pauza edir',
          [
            '`yield` yalnız `int` qaytara bilər',
            '`yield` funksiyanı 10 dəfə yavaşladır və həmişə `list` qaytarır',
            'Heç bir fərqi yoxdur',
          ],
          'İçində `yield` olan funksiya çağırıldıqda dərhal gövdəni icra etmir — generator iteratoru qaytarır və hər `next()`-də növbəti `yield`-ə qədər işləyir.',
          0,
        ),
        q4(
          'Aşağıdakı kodun çıxışı nə olar?',
          '`[2, 4]` və sonra `[]` (çünki generator birinci `list(g)` çağırışında tam tükənir)',
          [
            '`[2, 4]` və sonra `[2, 4]`',
            '`None` və sonra `[]`',
            '`StopIteration` xətası',
          ],
          'Generator tək-istifadəlik (one-shot) iteratordur: bir dəfə sona qədər oxunduqdan sonra yenidən başdan başlamır.',
          1,
          'g = (x * 2 for x in [1, 2])\nprint(list(g))\nprint(list(g))',
        ),
        tf(
          'Siyahı (`list`) iterable-dir, lakin iterator deyil — üzərində birbaşa `next([1, 2])` çağırıldıqda `TypeError` yaranır.',
          true,
          'Doğrudur: əvvəlcə `it = iter([1, 2])` ilə iterator almaq, sonra `next(it)` çağırmaq lazımdır.',
        ),
        mc(
          'Generator ifadələrinin (`(x for x in ...)`) list comprehension-dan (`[x for x in ...]`) əsas üstünlükləri və xüsusiyyətləri hansılardır?',
          [
            ['Milyonlarla element üzərində `sum()`, `any()`, `all()` hesablayarkən RAM yaddaşına böyük qənaət edir', true],
            ['Tələb olunan anda element istehsal edir (lazy evaluation)', true],
            ['Sonsuz ardıcıllıqları da (məsələn sayğac axını) təsvir etməyə imkan verir', true],
            ['`g[0]` və `len(g)` əməliyyatlarını birbaşa dəstəkləyir', false],
          ],
          'Generatorlar bütün elementləri yaddaşda saxlamadığı üçün `len(g)` və `g[0]` indeksləməsini dəstəkləmir.',
        ),
        q4(
          'Öz sinfinizi iterator etmək üçün hansı iki xüsusi (dunder) metodu yazmaq lazımdır?',
          '`__iter__(self)` və `__next__(self)`',
          ['`__start__(self)` və `__stop__(self)`', '`__enter__(self)` və `__exit__(self)`', '`__len__(self)` və `__getitem__(self)`'],
          'Python iterator protokolu məhz `__iter__` və bitdikdə `StopIteration` qaldıran `__next__` metodlarına əsaslanır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Iterable (`iter()` qəbul edən) ilə Iterator (`next()` qəbul edən, bitəndə `StopIteration` verən) fərqli anlayışlardır.',
      '`yield` və generator ifadələri `(expr for x in seq)` yaddaş səmərəliliyi və axın emalı üçün əvəzsizdir.',
      'Generator yalnız bir dəfə gəzilə bilər; ikinci dəfə lazımdırsa yenidən yaradılmalıdır.',
    ],
    completionCriteria: [
      '`fibonacci_gen` və tənbəl `xeta_setirleri` generator məşqlərini tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'İndi Python-da funksiyaların özünü dəyişən kimi ötürməyi, qapanmaları (closures) və real framework-lərin (FastAPI, Flask, pytest) ürəyi olan dekoratorları (`@decorator`) öyrənəcəyik!',
  },

  // ===========================================================================
  // LESSON 11.2 — Closures, Decorators & functools.wraps
  // ===========================================================================
  {
    moduleId: PY_M11_MODULE_ID,
    sortOrder: 2,
    slug: 'closures-dekoratorlar-functools-wraps',
    title: '11.2 Qapanmalar (Closures), Dekoratorlar (@decorator) və functools.wraps',
    summary:
      'Funksiyaları obyekt kimi ötürmək, nonlocal ilə qapanmalar (closures) yaratmaq, @decorator yazmaq və functools.wraps ilə funksiya metadatasını qorumaq.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Python-da `@dataclass`, `@app.get("/users")`, `@login_required`, `@lru_cache` kimi `@` işarəli konstruksiyaları hər yerdə görəcəksiniz. Bunların hamısı **dekoratordur**! Dekoratorların necə işlədiyini dərindən anlamaq sizi adi istifadəçidən peşəkar Python mühəndisinə yüksəldir.',
    learningObjectives: [
      'Qapanmanın (closure) xarici funksiya bitdikdən sonra da əhatə dəyişənlərini necə yadda saxladığını anlamaq',
      'Daxili funksiyadan xarici lokal dəyişəni yeniləmək üçün `nonlocal` açar sözünü tətbiq etmək',
      '`*args, **kwargs` ilə istənilən funksiyanı bürüyən (wrapper) dekorator yazmaq',
      '`@functools.wraps(func)` istifadə edərək orijinal funksiyanın `__name__` və `__doc__` məlumatlarını qorumaq',
    ],
    prerequisites: [
      'Görünüş sahəsi (scope) (Dərs 6.3)',
      '`*args` və `**kwargs` (Dərs 10.2)',
    ],
    simpleExplanationHeading: 'Sadə izah: Yaddaşlı daxili funksiya və hədiyyə bükümü',
    simpleExplanation:
      '**1) Closure (Qapanma):** Bir funksiyanın içində ikinci funksiya yaradıb onu geri qaytarsanız, daxili funksiya yaradıldığı mühitin dəyişənlərini "çantasında" özü ilə aparır.\n\n**2) Dekorator (`@dekorator`):** Mövcud funksiyanın koduna toxunmadan onun ƏVVƏLİNƏ və ya SONUNA əlavə davranış (məsələn, log yazmaq, giriş icazəsini yoxlamaq, çağırışları saymaq, vaxtı ölçmək) əlavə edən bürüyücü funksiyadır. `@dekorator` yazmaq əslində `f = dekorator(f)` deməkdir!',
    analogy: {
      title: 'Hədiyyə qutusunu bürümək',
      scenario:
        'Hədiyyənin özünü (orijinal funksiyanı) dəyişmirsiniz — sadəcə ətrafına qoruyucu qutu və lent (dekorator) əlavə edirsiniz. `@functools.wraps` isə qutunun üzərinə orijinal hədiyyənin adını (`__name__`) və izahını (`__doc__`) yenidən yapışdırır.',
      code: code(
        'def vurucu_yarat(emsal: int):',
        '    def vur(x: int) -> int:',
        '        return x * emsal  # emsal xarici funksiyadan yadda saxlanır (closure)',
        '    return vur',
        '',
        'ikiqat = vurucu_yarat(2)',
        'ucqat = vurucu_yarat(3)',
        'print(ikiqat(7), ucqat(7))',
      ),
      expectedOutput: '14 21',
      technicalNote:
        '`vurucu_yarat(2)` artıq işini bitirsə də, qaytardığı `ikiqat` funksiyası `emsal = 2` dəyərini öz qapanmasında (`closure`) saxlamağa davam edir.',
    },
    technicalHeading: 'Texniki izah: `nonlocal`, dekorator strukturu və `functools.wraps`',
    technicalExplanation:
      '- **`nonlocal`:** Daxili funksiya xarici funksiyanın dəyişənini OXUYA bilir, amma ona yeni dəyər MƏNİMSƏTMƏK (`say += 1`) istədikdə `nonlocal say` yazmalıdır — əks halda Python `UnboundLocalError` verir.\n- **Standart dekorator şablonu:**\n  1. `def menim_dekoratorum(func):`\n  2. `@functools.wraps(func)`\n  3. `def wrapper(*args, **kwargs):` — əvvəlki iş → `netice = func(*args, **kwargs)` → sonrakı iş → `return netice`\n  4. `return wrapper`\n- **Niyə `@functools.wraps(func)` vacibdir?** Onsuz bürünmüş funksiyanın `f.__name__` dəyəri `"wrapper"`, `f.__doc__` dəyəri isə `None` olar — bu isə sazlamanı, sənədləşdirməni və test alətlərini pozur!',
    syntaxExample: {
      title: '`@functools.wraps` ilə peşəkar dekorator',
      filename: 'decorator_wraps.py',
      code: code(
        'from functools import wraps',
        '',
        'def musbet_teleb_et(func):',
        '    @wraps(func)',
        '    def wrapper(*args, **kwargs):',
        '        if any(isinstance(a, (int, float)) and a < 0 for a in args):',
        '            raise ValueError("Mənfi arqument qəbul edilmir")',
        '        return func(*args, **kwargs)',
        '    return wrapper',
        '',
        '@musbet_teleb_et',
        'def kvadrat_sahe(teref: int) -> int:',
        '    """Kvadratın sahəsini hesablayır."""',
        '    return teref * teref',
        '',
        'print(kvadrat_sahe(6), kvadrat_sahe.__name__, bool(kvadrat_sahe.__doc__))',
      ),
      expectedOutput: '36 kvadrat_sahe True',
    },
    examples: [
      {
        title: '`nonlocal` ilə yaddaşlı sayğac qapanması',
        filename: 'closure_nonlocal.py',
        code: code(
          'def saygac_yarat(baslangic: int = 0):',
          '    say = baslangic',
          '    def artir(addim: int = 1) -> int:',
          '        nonlocal say',
          '        say += addim',
          '        return say',
          '    return artir',
          '',
          's = saygac_yarat(10)',
          'print(s(), s(5), s())',
        ),
        expectedOutput: '11 16 17',
        walkthroughIntro: '`nonlocal say` daxili funksiyaya xarici sahədəki `say` dəyişənini yeniləmək icazəsi verir:',
        steps: [
          { line: 2, note: '`say` xarici funksiyanın lokal dəyişənidir.' },
          { line: 4, note: '`nonlocal say` olmasa `say += addim` `UnboundLocalError` verər.' },
          { line: 10, note: 'Hər çağırış əvvəlki vəziyyəti qoruyub artırır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Daxili funksiyada `nonlocal` yazmadan xarici dəyişəni artırmaq',
        description:
          '`say = say + 1` yazdıqda Python `say`-ı daxili lokal dəyişən kimi tanıyır və hələ təyin edilmədiyinə görə `UnboundLocalError` qaldırır.',
        wrongCode: code(
          'def qur():',
          '    say = 0',
          '    def artir():',
          '        say += 1',
          '        return say',
          '    return artir',
          '',
          'f = qur()',
          'f()',
        ),
        whyItHappens:
          'Daxili funksiyada mənimsətmə (`=`, `+=`) gördükdə Python dəyişəni yerli (local) sayır; xarici qapanmadakı dəyişəni dəyişmək üçün `nonlocal` şərtdir.',
        correctedCode: code(
          'def qur():',
          '    say = 0',
          '    def artir():',
          '        nonlocal say',
          '        say += 1',
          '        return say',
          '    return artir',
          '',
          'f = qur()',
          'print(f(), f())',
        ),
        expectedError: 'UnboundLocalError',
      },
    ],
    exercises: [
      {
        title: 'Qapanma (Closure) ilə məhdudiyyətli endirim fabriki',
        instructions:
          '`endirim_fabrikasi(faiz: float)` adlı qapanma funksiyası yazın: bu funksiya `tetbiq_et(qiymet: float) -> float` adlı daxili funksiya qaytarsın. `tetbiq_et` verilmiş qiymətə `faiz` endirim tətbiq edib `round(qiymet * (1 - faiz / 100), 2)` qaytarmalıdır. Girişdə 1-ci sətirdə `faiz`, 2-ci sətirdə boşluqla ayrılmış qiymətlər verilir; hər qiymətin endirimli dəyərini boşluqla çap edin.',
        starterCode:
          'def endirim_fabrikasi(faiz: float):\n    pass\n\nif __name__ == "__main__":\n    faiz = float(input())\n    qiymetler = [float(x) for x in input().split()]\n    hesabla = endirim_fabrikasi(faiz)\n    print(" ".join(str(hesabla(q)) for q in qiymetler))\n',
        solutionCode: code(
          'def endirim_fabrikasi(faiz: float):',
          '    def tetbiq_et(qiymet: float) -> float:',
          '        return round(qiymet * (1 - faiz / 100), 2)',
          '    return tetbiq_et',
          '',
          'if __name__ == "__main__":',
          '    faiz = float(input())',
          '    qiymetler = [float(x) for x in input().split()]',
          '    hesabla = endirim_fabrikasi(faiz)',
          '    print(" ".join(str(hesabla(q)) for q in qiymetler))',
        ),
        solutionExplanation:
          'Hər `endirim_fabrikasi(faiz)` çağırışı öz `faiz` dəyərini yadda saxlayan müstəqil funksiya qaytarır.',
        hints: [
          'Daxili funksiyanı `return tetbiq_et` (mötərizəsiz!) şəklində qaytarın.',
          '`round(qiymet * (1 - faiz / 100), 2)` düsturundan istifadə edin.',
        ],
        testCases: [
          {
            label: '20% endirim: 100 50 → 80.0 40.0',
            stdinInput: '20\n100 50',
            expectedStdout: '80.0 40.0',
            assertionCode:
              'f10 = endirim_fabrikasi(10); f50 = endirim_fabrikasi(50); assert f10(200) == 180.0 and f50(200) == 100.0',
          },
          {
            label: '0% endirim: 12.5 → 12.5',
            stdinInput: '0\n12.5',
            expectedStdout: '12.5',
          },
          {
            label: 'Gizli test: 15% endirim və qapanma izolyasiyası',
            stdinInput: '15\n200 40 10',
            expectedStdout: '170.0 34.0 8.5',
            assertionCode: 'assert callable(endirim_fabrikasi(5)) and endirim_fabrikasi(25)(80) == 60.0',
            isHidden: true,
          },
        ],
      },
      {
        title: '`@functools.wraps` ilə çağırış sayan dekorator (`cagiris_say`)',
        instructions:
          '`from functools import wraps` istifadə edərək `cagiris_say(func)` dekoratorunu yazın. Dekorator `@wraps(func)` ilə `wrapper(*args, **kwargs)` yaratmalı, hər çağırışda `wrapper.say` atributunu 1 artırmalı (başlanğıcda `wrapper.say = 0`) və orijinal funksiyanın nəticəsini qaytarmalıdır. `@cagiris_say` ilə bəzədilmiş `topla(a: int, b: int) -> int` funksiyasını (docstring ilə!) yazın. Girişdə `n` sətirdə `a b` cütləri verilir; hər cütün cəmini, sonda isə `f"Cəmi çağırış: {topla.say}"` çap edin.',
        starterCode:
          'from functools import wraps\n\ndef cagiris_say(func):\n    pass\n\n@cagiris_say\ndef topla(a: int, b: int) -> int:\n    """İki ədədi toplayır."""\n    return a + b\n\nif __name__ == "__main__":\n    n = int(input())\n    for _ in range(n):\n        a, b = map(int, input().split())\n        print(topla(a, b))\n    print(f"Cəmi çağırış: {topla.say}")\n',
        solutionCode: code(
          'from functools import wraps',
          '',
          'def cagiris_say(func):',
          '    @wraps(func)',
          '    def wrapper(*args, **kwargs):',
          '        wrapper.say += 1',
          '        return func(*args, **kwargs)',
          '    wrapper.say = 0',
          '    return wrapper',
          '',
          '@cagiris_say',
          'def topla(a: int, b: int) -> int:',
          '    """İki ədədi toplayır."""',
          '    return a + b',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    for _ in range(n):',
          '        a, b = map(int, input().split())',
          '        print(topla(a, b))',
          '    print(f"Cəmi çağırış: {topla.say}")',
        ),
        solutionExplanation:
          'Python-da funksiyalar da obyekt olduğu üçün `wrapper.say = 0` kimi atribut saxlaya bilirlər; `@wraps(func)` isə `topla.__name__ == "topla"` və `topla.__doc__` məlumatlarını qoruyur.',
        hints: [
          '`wrapper`-in içində `wrapper.say += 1` edib `return func(*args, **kwargs)` qaytarın.',
          '`@wraps(func)` əlavə etməsəniz gizli testdə `topla.__name__` yoxlaması kəsiləcək!',
        ],
        testCases: [
          {
            label: '2 çağırış: (3,4) və (10,5)',
            stdinInput: '2\n3 4\n10 5',
            expectedStdout: '7\n15\nCəmi çağırış: 2',
            assertionCode:
              'assert topla.__name__ == "topla" and bool(topla.__doc__) and topla.say == 2',
          },
          {
            label: '0 çağırış → Cəmi çağırış: 0',
            stdinInput: '0',
            expectedStdout: 'Cəmi çağırış: 0',
          },
          {
            label: 'Gizli test: dekorator başqa funksiyada da (kwargs ilə) işləməlidir',
            stdinInput: '1\n-5 8',
            expectedStdout: '3\nCəmi çağırış: 1',
            assertionCode:
              '@cagiris_say\ndef salam(ad, nida="!"):\n    """Salam verir."""\n    return f"Salam {ad}{nida}"\nassert salam("Aysel", nida="?") == "Salam Aysel?" and salam.say == 1 and salam.__name__ == "salam"',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: Nəticəni böyük hərflərə çevirən dekorator',
      problem:
        '`@boyuk_herf` dekoratoru yazın: bəzədiyi funksiyanın qaytardığı `str` nəticəni `.upper()` edib qaytarsın və `@wraps(func)` istifadə etsin.',
      solutionCode: code(
        'from functools import wraps',
        '',
        'def boyuk_herf(func):',
        '    @wraps(func)',
        '    def wrapper(*args, **kwargs):',
        '        return str(func(*args, **kwargs)).upper()',
        '    return wrapper',
        '',
        '@boyuk_herf',
        'def mesaj(ad: str) -> str:',
        '    return f"salam, {ad}"',
        '',
        'print(mesaj("kodera"), mesaj.__name__)',
      ),
      solutionExplanation:
        'Dekorator funksiyanın qaytardığı dəyəri dəyişdirərək (transform edərək) çağırana ötürür.',
    },
    quiz: {
      title: '11.2 Quiz: Closures, Dekoratorlar və functools.wraps',
      description: 'Qapanmalar, nonlocal, dekorator mexanizmi və functools.wraps biliklərinizi yoxlayın.',
      questions: [
        q4(
          'Python-da `@dekorator` sintaksisi hansı yazılışın qısa formasıdır?',
          '`f = dekorator(f)`',
          ['`f = dekorator()`', '`dekorator = f()`', '`import dekorator as f`'],
          '`@dekorator` funksiya təyin olunan anda həmin funksiyanı `dekorator`-a arqument kimi ötürür və qayıdan funksiyanı eyni ada bağlayır.',
          0,
        ),
        q4(
          'Dekorator yazarkən `@functools.wraps(func)` istifadə etməyin əsas məqsədi nədir?',
          'Orijinal funksiyanın `__name__`, `__doc__` və digər metadatasını `wrapper` üzərinə köçürüb qorumaq',
          [
            'Funksiyanın sürətini 2 dəfə artırmaq',
            'Funksiyanı yalnız tam ədədlər qəbul etməyə məcbur etmək',
            'Xətaları avtomatik gizlətmək',
          ],
          '`@wraps(func)` olmadan bəzədilmiş funksiyanın `__name__`-i `"wrapper"`, `__doc__`-u isə `None` olar.',
          1,
        ),
        tf(
          'Dekoratorun `wrapper` funksiyasında `return func(*args, **kwargs)` sətrindəki `return` unudularsa, bəzədilmiş funksiya həmişə `None` qaytarar.',
          true,
          'Doğrudur: ən çox edilən dekorator səhvlərindən biri `func(*args, **kwargs)` çağırıb nəticəsini `return` etməyi unutmaqdır.',
        ),
        mc(
          'Qapanma (closure) və `nonlocal` haqqında hansı fikirlər doğrudur?',
          [
            ['Daxili funksiya yaradıldığı xarici funksiyanın lokal dəyişənlərini yadda saxlaya bilir', true],
            ['Xarici funksiyanın dəyişənini daxili funksiyadan yenidən mənimsətmək üçün `nonlocal` yazılır', true],
            ['Eyni fabrik funksiyasından yaradılan iki qapanma öz müstəqil vəziyyətinə malikdir', true],
            ['`nonlocal` qlobal (modul səviyyəli) dəyişənləri dəyişmək üçün istifadə olunur', false],
          ],
          'Qlobal dəyişənlər üçün `global`, əhatə edən xarici funksiyanın dəyişənləri üçün isə `nonlocal` işlədilir.',
        ),
        q4(
          'Dekoratorun `wrapper` funksiyası niyə adətən `def wrapper(*args, **kwargs):` şəklində yazılır?',
          'İstənilən sayda mövqe və açar-söz parametri olan fərqli funksiyalarla universal işləyə bilsin deyə',
          [
            'Python dekoratorlarda sabit parametr adına icazə vermir',
            '`@wraps` yalnız `*args` olduqda işləyir',
            'Arqumentləri siyahıya çevirmək məcburidir',
          ],
          '`*args, **kwargs` dekoratoru 0, 1, 2 və ya açar-söz parametrli bütün funksiyalar üçün yenidən istifadə edilə bilən edir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Qapanma (closure) xarici sahənin dəyişənlərini yadda saxlayır; onları dəyişmək üçün `nonlocal` işlədilir.',
      '`@dekorator` = `f = dekorator(f)` — mövcud funksiyaya toxunmadan davranış əlavə etməyin ən təmiz yoludur.',
      'Hər peşəkar dekoratorda mütləq `@functools.wraps(func)` istifadə edin.',
    ],
    completionCriteria: [
      '`endirim_fabrikasi` və `@cagiris_say` məşqlərini tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'İndi `with open(...)` blokunun arxasında gizlənən sehri öyrənəcəyik: öz kontekst menecerlərimizi (`__enter__`/`__exit__`) və layihəyə məxsus xüsusi istisnaları (custom exceptions) yazacağıq!',
  },

  // ===========================================================================
  // LESSON 11.3 — Context Managers & Custom Exceptions
  // ===========================================================================
  {
    moduleId: PY_M11_MODULE_ID,
    sortOrder: 3,
    slug: 'kontekst-menecerleri-ve-xususi-istisnalar',
    title: '11.3 Kontekst Menecerləri (__enter__, __exit__) və Xüsusi İstisnalar',
    summary:
      'Öz with bloklarınızı (__enter__/__exit__ və @contextmanager) yaratmaq, resursu xəta halında belə etibarlı bağlamaq və layihəyə məxsus xüsusi istisna sinifləri qurmaq.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Fayllar, verilənlər bazası əlaqələri, şəbəkə bağlantıları və tranzaksiyalar iş bitəndə (hətta arada xəta baş versə belə!) mütləq təmizlənməlidir. Öz kontekst menecerinizi və layihəyə məxsus istisna siniflərinizi (`BalansCatismirXetasi`) yazmaq proqramınızı son dərəcə etibarlı və oxunaqlı edir.',
    learningObjectives: [
      'Kontekst meneceri protokolunu (`__enter__` və `__exit__`) siniflə tətbiq etmək',
      '`__exit__(self, exc_type, exc_val, exc_tb)` parametrlərini və `True`/`False` qayıdışının fərqini bilmək',
      '`contextlib.contextmanager` dekoratoru ilə qısa kontekst meneceri yazmaq',
      '`Exception` sinfindən törəyən xüsusi istisna (Custom Exception) sinifləri yaratmaq və `raise` etmək',
    ],
    prerequisites: [
      'Fayllarla `with open()` və `try/except` (Modul 7)',
      'OOP və irsiyyət (Modul 8), Generatorlar və Dekoratorlar (Dərs 11.1–11.2)',
    ],
    simpleExplanationHeading: 'Sadə izah: Avtomatik açar-kilid və dəqiq diaqnoz etiketi',
    simpleExplanation:
      '**1) Kontekst meneceri (`with`):** Otağa girəndə işığı avtomatik yandıran (`__enter__`), çıxanda isə — hətta tələsik və ya xəta ilə çıxsanız belə — işığı mütləq söndürən (`__exit__`) ağıllı sensordur.\n\n**2) Xüsusi istisna (Custom Exception):** Hər biznes xətası üçün ümumi `ValueError` atmaq əvəzinə, `class BalansCatismirXetasi(Exception):` yaradırsınız. Beləcə `except BalansCatismirXetasi:` yazaraq onu digər səhvlərdən dərhal fərqləndirə bilirsiniz.',
    analogy: {
      title: 'Bank tranzaksiyası: ya tam icra, ya geri qaytarma',
      scenario:
        'Pul köçürməsi zamanı yarımçıq xəta baş verərsə, kontekst menecerinin `__exit__` metodu `exc_type is not None` olduğunu görür və əməliyyatı təhlükəsiz geri qaytarır (rollback).',
      code: code(
        'class BalansCatismirXetasi(Exception):',
        '    def __init__(self, teleb: float, movcud: float) -> None:',
        '        self.teleb = teleb',
        '        self.movcud = movcud',
        '        super().__init__(f"Balans çatmır: {teleb} > {movcud}")',
        '',
        'try:',
        '    raise BalansCatismirXetasi(150.0, 80.0)',
        'except BalansCatismirXetasi as e:',
        '    print(e, "| çatışmayan:", e.teleb - e.movcud)',
      ),
      expectedOutput: 'Balans çatmır: 150.0 > 80.0 | çatışmayan: 70.0',
      technicalNote:
        'Xüsusi istisnalar həmişə `Exception` sinfindən törəməlidir (heç vaxt `BaseException`-dan yox, çünki `BaseException` `KeyboardInterrupt`-ı da əhatə edir).',
    },
    technicalHeading: 'Texniki izah: `__enter__`, `__exit__` və `@contextmanager`',
    technicalExplanation:
      '1. **`__enter__(self)`:** `with Obyekt() as x:` blokuna girəndə çağırılır; qaytardığı dəyər `as x` dəyişəninə bağlanır.\n2. **`__exit__(self, exc_type, exc_val, exc_tb)`:** Blokdan çıxanda HƏMİŞƏ çağırılır.\n   - Xəta olmayıbsa, üç parametr də `None` olur.\n   - Xəta baş veribsə, `exc_type` xətanın sinfi (`ValueError` və s.) olur.\n   - `__exit__` `False` (və ya `None`) qaytararsa xəta çölə ötürülür (normal və tövsiyə olunan davranış); `True` qaytararsa xəta udulur (suppressed).\n3. **`@contextmanager`:** `contextlib` modulundan istifadə edərək `yield`-dən əvvəl hazırlıq, `finally:` içində isə təmizlik yazmaqla eyni şeyi qısa funksiya kimi qurmaq olar.',
    syntaxExample: {
      title: 'Sinif əsaslı və `@contextmanager` əsaslı kontekst meneceri',
      filename: 'context_manager_demo.py',
      code: code(
        'from contextlib import contextmanager',
        '',
        'class Izleyici:',
        '    def __init__(self, ad: str) -> None:',
        '        self.ad = ad',
        '        self.veziyyet = "gözləyir"',
        '    def __enter__(self):',
        '        self.veziyyet = "aktiv"',
        '        return self',
        '    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:',
        '        self.veziyyet = "xəta" if exc_type else "tamamlandı"',
        '        return False  # xətanı gizlətmə',
        '',
        '@contextmanager',
        'def muveqqeti_deyis(luget: dict, acar: str, yeni_deyer):',
        '    kohne = luget.get(acar)',
        '    luget[acar] = yeni_deyer',
        '    try:',
        '        yield luget',
        '    finally:',
        '        luget[acar] = kohne',
        '',
        'iz = Izleyici("hesabat")',
        'with iz:',
        '    print("İçəridə:", iz.veziyyet)',
        'print("Çöldə:", iz.veziyyet)',
        '',
        'ayar = {"rejim": "prod"}',
        'with muveqqeti_deyis(ayar, "rejim", "test"):',
        '    print("Müvəqqəti:", ayar["rejim"])',
        'print("Bərpa olundu:", ayar["rejim"])',
      ),
      expectedOutput: 'İçəridə: aktiv\nÇöldə: tamamlandı\nMüvəqqəti: test\nBərpa olundu: prod',
    },
    examples: [
      {
        title: 'İstisna iyerarxiyası ilə dəqiq xəta idarəsi',
        filename: 'custom_exception_hierarchy.py',
        code: code(
          'class AkademiyaXetasi(Exception):',
          '    """Bütün akademiya domen xətalarının ana sinfi."""',
          '',
          'class BalAraliqXetasi(AkademiyaXetasi):',
          '    """Bal 0–100 aralığından kənara çıxdıqda qaldırılır."""',
          '',
          'def bal_qeyd_et(bal: int) -> int:',
          '    if not (0 <= bal <= 100):',
          '        raise BalAraliqXetasi(f"Yanlış bal: {bal}")',
          '    return bal',
          '',
          'try:',
          '    bal_qeyd_et(120)',
          'except AkademiyaXetasi as e:',
          '    print(type(e).__name__, "->", e)',
        ),
        expectedOutput: 'BalAraliqXetasi -> Yanlış bal: 120',
        walkthroughIntro: 'Ana domen xətası (`AkademiyaXetasi`) yaratmaq həm konkret, həm də ümumi tutmağa imkan verir:',
        steps: [
          { line: 4, note: '`BalAraliqXetasi`, `AkademiyaXetasi`-dan törəyir.' },
          { line: 14, note: '`except AkademiyaXetasi` bütün alt domen xətalarını tuta bilir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `@contextmanager` içində təmizlik kodunu `finally:` olmadan yazmaq',
        description:
          '`yield` sonrası təmizlik kodu `try / finally` içində olmasa, `with` blokunda xəta baş verəndə təmizlik ümumiyyətlə işləməz!',
        wrongCode: code(
          'from contextlib import contextmanager',
          'hadiseler = []',
          '@contextmanager',
          'def pis_menecer():',
          '    hadiseler.append("acildi")',
          '    yield',
          '    hadiseler.append("baglandi")  # xəta olanda işləməyəcək!',
          '',
          'with pis_menecer():',
          '    raise RuntimeError("partladı")',
        ),
        whyItHappens:
          '`with` blokundakı istisna generatorun `yield` nöqtəsində yenidən qaldırılır; `try / finally` yoxdursa ondan sonrakı sətir atlanır.',
        correctedCode: code(
          'from contextlib import contextmanager',
          'hadiseler = []',
          '@contextmanager',
          'def yaxsi_menecer():',
          '    hadiseler.append("acildi")',
          '    try:',
          '        yield',
          '    finally:',
          '        hadiseler.append("baglandi")',
          '',
          'try:',
          '    with yaxsi_menecer():',
          '        raise RuntimeError("partladı")',
          'except RuntimeError:',
          '    pass',
          'print(hadiseler)',
        ),
        expectedError: 'RuntimeError',
      },
    ],
    exercises: [
      {
        title: 'Tranzaksiya qoruyucusu kontekst meneceri (`SiyahiTranzaksiyasi`)',
        instructions:
          '`SiyahiTranzaksiyasi` kontekst meneceri sinfi yazın: `__init__(self, siyahi: list)` orijinal siyahını saxlayır; `__enter__` həmin siyahının müvəqqəti surətini (`self.muveqqeti = list(self.siyahi)`) qaytarır; `__exit__(self, exc_type, exc_val, exc_tb)` əgər `exc_type is None` olarsa (xəta baş verməyibsə!) orijinal siyahını `self.siyahi[:] = self.muveqqeti` ilə yeniləyir (COMMIT), xəta baş veribsə orijinal siyahıya toxunmur (ROLLBACK) və `False` qaytarır. Girişdə 1-ci sətirdə ilkin ədədlər, 2-ci sətirdə əlavə ediləcək dəyərlər (biri tam ədəd olmasa `int()` `ValueError` verəcək) verilir. `try/except ValueError` altında `with SiyahiTranzaksiyasi(ededler) as tmp:` işlədib sonda `ededler` siyahısını çap edin.',
        starterCode:
          'class SiyahiTranzaksiyasi:\n    def __init__(self, siyahi: list) -> None:\n        self.siyahi = siyahi\n\n    def __enter__(self) -> list:\n        pass\n\n    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:\n        pass\n\nif __name__ == "__main__":\n    ededler = [int(x) for x in input().split()]\n    yeniler = input().split()\n    try:\n        with SiyahiTranzaksiyasi(ededler) as tmp:\n            for token in yeniler:\n                tmp.append(int(token))\n    except ValueError:\n        pass\n    print(ededler)\n',
        solutionCode: code(
          'class SiyahiTranzaksiyasi:',
          '    def __init__(self, siyahi: list) -> None:',
          '        self.siyahi = siyahi',
          '        self.muveqqeti: list = []',
          '',
          '    def __enter__(self) -> list:',
          '        self.muveqqeti = list(self.siyahi)',
          '        return self.muveqqeti',
          '',
          '    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:',
          '        if exc_type is None:',
          '            self.siyahi[:] = self.muveqqeti',
          '        return False',
          '',
          'if __name__ == "__main__":',
          '    ededler = [int(x) for x in input().split()]',
          '    yeniler = input().split()',
          '    try:',
          '        with SiyahiTranzaksiyasi(ededler) as tmp:',
          '            for token in yeniler:',
          '                tmp.append(int(token))',
          '    except ValueError:',
          '        pass',
          '    print(ededler)',
        ),
        solutionExplanation:
          'Bu real verilənlər bazası tranzaksiyalarının (atomicity: ya hamısı, ya heç biri) klassik kontekst meneceri modelidir!',
        hints: [
          '`self.siyahi[:] = self.muveqqeti` orijinal siyahının məzmununu yerində yeniləyir.',
          '`__exit__` sonda `return False` qaytarmalıdır ki, `ValueError` gizlədilməsin.',
        ],
        testCases: [
          {
            label: 'Xətasız COMMIT: [1, 2] + 3 4 → [1, 2, 3, 4]',
            stdinInput: '1 2\n3 4',
            expectedStdout: '[1, 2, 3, 4]',
            assertionCode:
              'a = [10]; \nwith SiyahiTranzaksiyasi(a) as t:\n    t.append(20)\nassert a == [10, 20]',
          },
          {
            label: 'Xətalı ROLLBACK: [1, 2] + 3 xeta → [1, 2]',
            stdinInput: '1 2\n3 xeta',
            expectedStdout: '[1, 2]',
          },
          {
            label: 'Gizli test: __exit__ xətanı gizlətməməlidir (return False) və rollback tam işləməlidir',
            stdinInput: '5 6 7\n8 9 bad 10',
            expectedStdout: '[5, 6, 7]',
            assertionCode:
              'b = [1]\ncaught = False\ntry:\n    with SiyahiTranzaksiyasi(b) as t:\n        t.append(99)\n        raise RuntimeError("stop")\nexcept RuntimeError:\n    caught = True\nassert caught and b == [1]',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Xüsusi istisna iyerarxiyası ilə ödəniş yoxlayıcısı',
        instructions:
          'İki xüsusi istisna sinfi yazın: `OdenisXetasi(Exception)` (ana sinif), `YanlisMeblegXetasi(OdenisXetasi)` və `BalansCatismirXetasi(OdenisXetasi)`. `ode(balans: float, mebleg: float) -> float` funksiyası yazın: `mebleg <= 0` olarsa `YanlisMeblegXetasi("Məbləğ müsbət olmalıdır")`, `mebleg > balans` olarsa `BalansCatismirXetasi("Balans çatmır")` qaldırsın, əks halda `round(balans - mebleg, 2)` qaytarsın. Girişdə `balans` və `mebleg` oxuyun; uğurlu olarsa qalıq balansı, xəta olarsa `f"{type(e).__name__}: {e}"` çap edin.',
        starterCode:
          'class OdenisXetasi(Exception):\n    pass\n\nclass YanlisMeblegXetasi(OdenisXetasi):\n    pass\n\nclass BalansCatismirXetasi(OdenisXetasi):\n    pass\n\ndef ode(balans: float, mebleg: float) -> float:\n    pass\n\nif __name__ == "__main__":\n    b = float(input())\n    m = float(input())\n    try:\n        print(ode(b, m))\n    except OdenisXetasi as e:\n        print(f"{type(e).__name__}: {e}")\n',
        solutionCode: code(
          'class OdenisXetasi(Exception):',
          '    pass',
          '',
          'class YanlisMeblegXetasi(OdenisXetasi):',
          '    pass',
          '',
          'class BalansCatismirXetasi(OdenisXetasi):',
          '    pass',
          '',
          'def ode(balans: float, mebleg: float) -> float:',
          '    if mebleg <= 0:',
          '        raise YanlisMeblegXetasi("Məbləğ müsbət olmalıdır")',
          '    if mebleg > balans:',
          '        raise BalansCatismirXetasi("Balans çatmır")',
          '    return round(balans - mebleg, 2)',
          '',
          'if __name__ == "__main__":',
          '    b = float(input())',
          '    m = float(input())',
          '    try:',
          '        print(ode(b, m))',
          '    except OdenisXetasi as e:',
          '        print(f"{type(e).__name__}: {e}")',
        ),
        solutionExplanation:
          'Həm konkret istisnaları (`YanlisMeblegXetasi`, `BalansCatismirXetasi`), həm də onların ortaq ana sinfini (`OdenisXetasi`) tutmaq mümkündür.',
        hints: [
          'Əvvəlcə `mebleg <= 0`, sonra `mebleg > balans` yoxlayın.',
          'İstisnaları `raise SinifAdi("mesaj")` ilə qaldırın.',
        ],
        testCases: [
          {
            label: 'Uğurlu ödəniş: 100 / 35.5 → 64.5',
            stdinInput: '100\n35.5',
            expectedStdout: '64.5',
            assertionCode:
              'assert issubclass(YanlisMeblegXetasi, OdenisXetasi) and issubclass(BalansCatismirXetasi, OdenisXetasi) and issubclass(OdenisXetasi, Exception)',
          },
          {
            label: 'Balans çatmır: 50 / 80',
            stdinInput: '50\n80',
            expectedStdout: 'BalansCatismirXetasi: Balans çatmır',
          },
          {
            label: 'Gizli test: 0 və mənfi məbləğ → YanlisMeblegXetasi',
            stdinInput: '100\n0',
            expectedStdout: 'YanlisMeblegXetasi: Məbləğ müsbət olmalıdır',
            assertionCode:
              'try:\n    ode(10, -5)\n    raise AssertionError("Xəta qaldırılmadı")\nexcept YanlisMeblegXetasi:\n    pass',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `@contextmanager` ilə icra addımlarının qeydi',
      problem:
        '`@contextmanager` ilə `blok(ad: str)` meneceri yazın: girişdə `f"START:{ad}"`, `finally` blokunda isə `f"END:{ad}"` çap etsin.',
      solutionCode: code(
        'from contextlib import contextmanager',
        '',
        '@contextmanager',
        'def blok(ad: str):',
        '    print(f"START:{ad}")',
        '    try:',
        '        yield',
        '    finally:',
        '        print(f"END:{ad}")',
        '',
        'with blok("sync"):',
        '    print("WORK")',
      ),
      solutionExplanation:
        '`try / finally` sayəsində blok içində xəta baş versə belə `END:sync` mütləq icra olunur.',
    },
    quiz: {
      title: '11.3 Quiz: Kontekst Menecerləri və Xüsusi İstisnalar',
      description: '__enter__/__exit__, @contextmanager və Custom Exceptions mövzularını yoxlayın.',
      questions: [
        q4(
          '`with Menecer() as x:` blokunda `x` dəyişəninə hansı dəyər mənimsədilir?',
          '`Menecer.__enter__()` metodunun qaytardığı (`return` etdiyi) dəyər',
          [
            '`Menecer.__exit__()` metodunun qaytardığı dəyər',
            'Həmişə `None`',
            'Sinfin adı (`str`)',
          ],
          '`__enter__` blok başlayanda işləyir və qaytardığı obyekt `as x` dəyişəninə bağlanır.',
          0,
        ),
        q4(
          '`__exit__(self, exc_type, exc_val, exc_tb)` metodu `True` qaytardıqda nə baş verir?',
          '`with` blokunun içində baş vermiş istisna udulur (suppressed) və çölə ötürülmür',
          [
            'İstisna iki dəfə qaldırılır',
            'Python `SyntaxError` verir',
            '`__enter__` yenidən işə düşür',
          ],
          '`__exit__` adətən `False` (və ya `None`) qaytarmalıdır ki, gözlənilməz xətalar gizlədilməsin; `True` yalnız istisnanı qəsdən udmaq istədikdə qaytarılır.',
          1,
        ),
        tf(
          'Xüsusi istisna sinifləri `BaseException` əvəzinə `Exception` sinfindən (və ya onun alt sinfindən) törəməlidir.',
          true,
          'Doğrudur: `BaseException` `SystemExit` və `KeyboardInterrupt` kimi sistem siqnallarını əhatə edir; proqram istisnaları həmişə `Exception`-dan törəməlidir.',
        ),
        mc(
          'Kontekst menecerləri haqqında aşağıdakılardan hansıları doğrudur?',
          [
            ['`with` blokunun içində xəta baş versə belə `__exit__` yenə də icra olunur', true],
            ['`@contextmanager` ilə yazılmış menecerdə təmizlik əməliyyatı `try / finally` daxilində olmalıdır', true],
            ['`with open("a.txt") as f:` Python-un daxili kontekst meneceri nümunəsidir', true],
            ['`__exit__` yalnız xəta baş vermədikdə çağırılır', false],
          ],
          '`__exit__` həm normal tamamlanmada (`exc_type is None`), həm də istisna baş verdikdə həmişə çağırılır.',
        ),
        q4(
          'Böyük layihədə `class OdenisXetasi(Exception):` ana sinfi və ondan törəyən alt xətalar yaratmağın əsas üstünlüyü nədir?',
          'Çağırıcı istədikdə konkret alt xətanı, istədikdə isə tək `except OdenisXetasi:` ilə bütün ödəniş xətalarını təmiz tuta bilir',
          [
            'Kod daha az fayl tutur',
            'Python-da `ValueError` artıq köhnəlib',
            'İstisnalar `try` olmadan avtomatik düzəlir',
          ],
          'İstisna iyerarxiyası modullu arxitekturada səhv idarəetməsini həm dəqiq, həm də çevik edir.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Sinifdə `__enter__` / `__exit__` və ya `contextlib.contextmanager` + `try/finally` resurs təhlükəsizliyi yaradır.',
      '`__exit__` içində `exc_type is None` yoxlaması xətasız commit və xətalı rollback arasında qərar verməyə imkan verir.',
      'Layihəyə məxsus `Exception` alt-sinifləri biznes qaydalarını aydın və idarəolunan edir.',
    ],
    completionCriteria: [
      '`SiyahiTranzaksiyasi` və `OdenisXetasi` məşqlərini bütün testlərdən keçirmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'İndi Python-un gündəlik mühəndislikdə ən çox istifadə olunan standart kitabxana alətlərini öyrənəcəyik: `re`, `datetime`, `pathlib`, `csv`, `Counter` və `defaultdict`!',
  },

  // ===========================================================================
  // LESSON 11.4 — Regex & Practical Standard Library
  // ===========================================================================
  {
    moduleId: PY_M11_MODULE_ID,
    sortOrder: 4,
    slug: 'regex-ve-standart-kitabxana-datetime-pathlib-csv-collections',
    title: '11.4 Regex (re) və Praktik Standart Kitabxana (datetime, pathlib, csv, collections)',
    summary:
      'Mətn axtarışı üçün re (Regular Expressions), tarix hesablamaları (datetime/timedelta), müasir fayl yolları (pathlib), CSV emalı (csv) və collections (Counter, defaultdict).',
    estimatedMinutes: 40,
    whyWeLearn:
      'Python-un "batareyalar daxildir" (batteries included) fəlsəfəsi onun zəngin standart kitabxanasındadır. Mətndən nömrə çıxarmaq (`re`), bitmə tarixini hesablamaq (`datetime`), əməliyyat sistemindən asılı olmayan yollar qurmaq (`pathlib`), cədvəl oxumaq (`csv`) və tezlik/qruplaşdırma hesablamaq (`Counter`, `defaultdict`) üçün kənar paket quraşdırmağa belə ehtiyac yoxdur — hamısı həm lokal Python-da, həm də brauzerdəki Pyodide mühitində hazır işləyir!',
    learningObjectives: [
      '`re.search`, `re.findall` və `re.sub` ilə mətn şablonlarını tapmaq və təmizləmək',
      '`datetime.date`, `datetime.fromisoformat` və `timedelta` ilə tarix hesablamaları aparmaq',
      '`pathlib.Path` ilə müasir fayl yolu əməliyyatları (`.stem`, `.suffix`, `/`, `.read_text()`, `.write_text()`) icra etmək',
      '`csv.DictReader`, `collections.Counter` və `collections.defaultdict` ilə məlumat analitikası qurmaq',
    ],
    prerequisites: [
      'Mətnlər, lüğətlər və fayllarla iş (Modullar 3, 5, 7)',
    ],
    simpleExplanationHeading: 'Sadə izah: Proqramçının İsveçrə bıçağı dəsti',
    simpleExplanation:
      'Real layihələrdə ən tez-tez qarşılaşdığınız 5 tapşırıq və onların rəsmi Python aləti:\n1. **Mətndə şablon axtarmaq** (e-poçt, telefon, sifariş kodu) → `re`\n2. **Tarix və müddət hesablamaq** ("14 gün sonra hansı tarixdir?") → `datetime` + `timedelta`\n3. **Fayl yolları ilə işləmək** (`qovluq / "hesabat.csv"`) → `pathlib.Path`\n4. **Excel/CSV cədvəl məlumatını oxumaq** → `csv`\n5. **Tezlik saymaq və avtomatik qruplaşdırmaq** → `collections.Counter` və `collections.defaultdict`',
    analogy: {
      title: 'Əllə velosiped icad etməmək',
      scenario:
        'Bir sözün mətndə neçə dəfə keçdiyini saymaq üçün 5 sətir `if/else` yazmaq yerinə `Counter(sozler).most_common(3)` yazmaq həm daha qısa, həm daha sürətli, həm də xətasızdır.',
      code: code(
        'from collections import Counter, defaultdict',
        '',
        'saylar = Counter(["alma", "armud", "alma", "nar", "alma"])',
        'print(saylar.most_common(2))',
        '',
        'qruplar: defaultdict[str, list[str]] = defaultdict(list)',
        'for ad, qrup in [("Aysel", "A"), ("Murad", "B"), ("Nigar", "A")]:',
        '    qruplar[qrup].append(ad)',
        'print(dict(qruplar))',
      ),
      expectedOutput: "[('alma', 3), ('armud', 1)]\n{'A': ['Aysel', 'Nigar'], 'B': ['Murad']}",
      technicalNote:
        '`defaultdict(list)` olmayan açara müraciət etdikdə `KeyError` vermir — avtomatik yeni boş siyahı `[]` yaradır!',
    },
    technicalHeading: 'Texniki izah: `re`, `datetime`, `pathlib`, `csv` birlikdə',
    technicalExplanation:
      '- **`re` (Regular Expressions):** Həmişə **raw string** (`r"..."`) yazın ki, `\\d` kimi işarələr Python tərəfindən səhv yozulmasın:\n  - `\\d` (rəqəm), `\\w` (hərf/rəqəm/`_`), `+` (1 və ya daha çox), `{n}` (dəqiq `n` dəfə), `\\s+` (boşluqlar).\n  - `re.findall(pattern, text)` bütün uyğunluqları siyahı kimi qaytarır; `re.sub(pattern, repl, text)` əvəzləyir.\n- **`datetime` & `timedelta`:** `date.fromisoformat("2026-05-01") + timedelta(days=14)` → `2026-05-15`; iki tarixin fərqi `(d2 - d1).days` verir.\n- **`pathlib.Path`:** `p = Path("data") / "sales.csv"` — `p.name` (`"sales.csv"`), `p.stem` (`"sales"`), `p.suffix` (`".csv"`). Windows-da da, Linux-da da `/` operatoru düzgün işləyir.\n- **`csv`:** `csv.DictReader(io.StringIO(metn))` və ya fayl obyekti hər sətri sütun adlarına görə lüğət kimi oxuyur.',
    syntaxExample: {
      title: '`re`, `datetime`, `pathlib` və `csv` bir arada',
      filename: 'stdlib_toolkit.py',
      code: code(
        'import csv',
        'import io',
        'import re',
        'from datetime import date, timedelta',
        'from pathlib import Path',
        '',
        '# 1. re: sifariş kodlarını tapmaq',
        'kodlar = re.findall(r"ORD-\\d{4}", "Sifarişlər: ORD-1024 və ORD-2048")',
        'print("Kodlar:", kodlar)',
        '',
        '# 2. datetime & timedelta',
        'basla = date.fromisoformat("2026-03-01")',
        'son = basla + timedelta(days=10)',
        'print("Son tarix:", son.isoformat(), "| Fərq:", (son - basla).days)',
        '',
        '# 3. pathlib.Path',
        'p = Path("hesabatlar") / "mart_2026.csv"',
        'print(p.name, p.stem, p.suffix)',
        '',
        '# 4. csv.DictReader',
        'csv_metn = "ad,mebleg\\nAysel,40\\nMurad,60"',
        'cem = sum(int(s["mebleg"]) for s in csv.DictReader(io.StringIO(csv_metn)))',
        'print("CSV cəmi:", cem)',
      ),
      expectedOutput:
        "Kodlar: ['ORD-1024', 'ORD-2048']\nSon tarix: 2026-03-11 | Fərq: 10\nmart_2026.csv mart_2026 .csv\nCSV cəmi: 100",
    },
    examples: [
      {
        title: '`pathlib.Path` ilə fayl yazıb oxumaq (Pyodide MEMFS daxilində də işləyir!)',
        filename: 'pathlib_rw.py',
        code: code(
          'from pathlib import Path',
          '',
          'fayl = Path("temp_kodera_demo.txt")',
          'fayl.write_text("Sətir 1\\nSətir 2", encoding="utf-8")',
          'setirler = fayl.read_text(encoding="utf-8").splitlines()',
          'fayl.unlink()  # müvəqqəti faylı təmizləyirik',
          'print(len(setirler), setirler[0])',
        ),
        expectedOutput: '2 Sətir 1',
        walkthroughIntro: '`Path.write_text` və `Path.read_text` kiçik fayllar üçün `with open(...)` yazılışını 1 sətrə endirir:',
        steps: [
          { line: 4, note: 'Faylı yaradır, UTF-8 ilə yazır və avtomatik bağlayır.' },
          { line: 6, note: '`.unlink()` müvəqqəti faylı silir.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `re` axtarışında tapılmayan nəticənin `.group()` metodunu yoxlamadan çağırmaq',
        description:
          '`re.search(...)` heç nə tapmadıqda `None` qaytarır; birbaşa `.group()` çağırmaq `AttributeError` verir!',
        wrongCode: code(
          'import re',
          'm = re.search(r"\\d+", "rəqəm yoxdur")',
          'print(m.group())',
        ),
        whyItHappens:
          '`m` `None` olduğu üçün `None.group()` `AttributeError` qaldırır.',
        correctedCode: code(
          'import re',
          'm = re.search(r"\\d+", "rəqəm yoxdur")',
          'print(m.group() if m else "Tapılmadı")',
        ),
        expectedError: 'AttributeError',
      },
    ],
    exercises: [
      {
        title: '`re` ilə sifariş kodlarını çıxarmaq və artıq boşluqları təmizləmək',
        instructions:
          '`re` modulundan istifadə edərək iki funksiya yazın:\n1) `kodlari_tap(metn: str) -> list[str]` — mətndəki bütün `AZ-XXXX` formatlı kodları (`AZ-` ardınca dəqiq 4 rəqəm) sırası ilə siyahıda qaytarsın.\n2) `bosluqlari_temizle(metn: str) -> str` — ardıcıl bütün boşluqları (`\\s+`) tək boşluqla əvəzləyib kənarlarını `.strip()` etsin.\nGirişdən 1 sətir mətn oxuyun: 1-ci sətirdə təmizlənmiş mətni, 2-ci sətirdə tapılan kodları vergül+boşluqla (`", ".join(...)`, yoxdursa `"Yoxdur"`) çap edin.',
        starterCode:
          'import re\n\ndef kodlari_tap(metn: str) -> list[str]:\n    pass\n\ndef bosluqlari_temizle(metn: str) -> str:\n    pass\n\nif __name__ == "__main__":\n    xam = input()\n    print(bosluqlari_temizle(xam))\n    kodlar = kodlari_tap(xam)\n    print(", ".join(kodlar) if kodlar else "Yoxdur")\n',
        solutionCode: code(
          'import re',
          '',
          'def kodlari_tap(metn: str) -> list[str]:',
          '    return re.findall(r"AZ-\\d{4}\\b", metn)',
          '',
          'def bosluqlari_temizle(metn: str) -> str:',
          '    return re.sub(r"\\s+", " ", metn).strip()',
          '',
          'if __name__ == "__main__":',
          '    xam = input()',
          '    print(bosluqlari_temizle(xam))',
          '    kodlar = kodlari_tap(xam)',
          '    print(", ".join(kodlar) if kodlar else "Yoxdur")',
        ),
        solutionExplanation:
          '`r"AZ-\\d{4}\\b"` dəqiq 4 rəqəmli kodları tutur (5 rəqəmli `AZ-12345`-i səhvən götürmür!), `re.sub(r"\\s+", " ", ...)` isə bütün boşluq/tab ardıcıllıqlarını normallaşdırır.',
        hints: [
          'Söz sərhədi `\\b` əlavə etmək 5 rəqəmli kodların qismən uyğunlaşmasının qarşısını alır.',
          '`re.sub(r"\\s+", " ", metn).strip()` bütün ardıcıl boşluqları tək boşluq edir.',
        ],
        testCases: [
          {
            label: '2 kod və artıq boşluqlar',
            stdinInput: '   Sifariş   AZ-1024   və   AZ-9088   hazırdır  ',
            expectedStdout: 'Sifariş AZ-1024 və AZ-9088 hazırdır\nAZ-1024, AZ-9088',
            assertionCode: 'assert kodlari_tap("AZ-123 AZ-12345 AZ-4321") == ["AZ-4321"]',
          },
          {
            label: 'Kod tapılmadıqda → Yoxdur',
            stdinInput: '  Salam    Kodera  ',
            expectedStdout: 'Salam Kodera\nYoxdur',
          },
          {
            label: 'Gizli test: 5 rəqəmli kod ötürülməli, 4 rəqəmli tutulmalıdır',
            stdinInput: 'Kodlar:  AZ-99999   AZ-0007',
            expectedStdout: 'Kodlar: AZ-99999 AZ-0007\nAZ-0007',
            isHidden: true,
          },
        ],
      },
      {
        title: '`datetime` və `timedelta` ilə abunəlik bitmə tarixi kalkulyatoru',
        instructions:
          '`from datetime import date, timedelta` istifadə edərək `bitme_tarixi(baslama_iso: str, gun_sayi: int) -> str` funksiyası yazın: ISO tarixindən (`"YYYY-MM-DD"`) `gun_sayi` gün sonrakı tarixi ISO formatında (`"YYYY-MM-DD"`) qaytarsın. Həmçinin `qalan_gun(bugun_iso: str, son_iso: str) -> int` funksiyası `(son - bugun).days` qaytarsın. Girişdə 3 sətir verilir: `baslama_iso`, `gun_sayi`, `bugun_iso`. 1-ci sətirdə bitmə tarixini, 2-ci sətirdə `bugun_iso`-dan bitmə tarixinə qalan gün sayını çap edin.',
        starterCode:
          'from datetime import date, timedelta\n\ndef bitme_tarixi(baslama_iso: str, gun_sayi: int) -> str:\n    pass\n\ndef qalan_gun(bugun_iso: str, son_iso: str) -> int:\n    pass\n\nif __name__ == "__main__":\n    baslama = input().strip()\n    gun = int(input())\n    bugun = input().strip()\n    son = bitme_tarixi(baslama, gun)\n    print(son)\n    print(qalan_gun(bugun, son))\n',
        solutionCode: code(
          'from datetime import date, timedelta',
          '',
          'def bitme_tarixi(baslama_iso: str, gun_sayi: int) -> str:',
          '    d = date.fromisoformat(baslama_iso)',
          '    return (d + timedelta(days=gun_sayi)).isoformat()',
          '',
          'def qalan_gun(bugun_iso: str, son_iso: str) -> int:',
          '    return (date.fromisoformat(son_iso) - date.fromisoformat(bugun_iso)).days',
          '',
          'if __name__ == "__main__":',
          '    baslama = input().strip()',
          '    gun = int(input())',
          '    bugun = input().strip()',
          '    son = bitme_tarixi(baslama, gun)',
          '    print(son)',
          '    print(qalan_gun(bugun, son))',
        ),
        solutionExplanation:
          '`datetime.date` uzun illəri (fevral 29) və ay sonlarını avtomatik dəqiq hesablayır — təqvim hesablamalarını heç vaxt əllə etməyin!',
        hints: [
          '`date.fromisoformat("2026-01-31")` mətni `date` obyektinə çevirir.',
          '`(son_date - bugun_date).days` tam gün fərqini verir (keçibsə mənfi).',
        ],
        testCases: [
          {
            label: 'Ay keçidi: 2026-01-25 + 10 gün → 2026-02-04',
            stdinInput: '2026-01-25\n10\n2026-02-01',
            expectedStdout: '2026-02-04\n3',
            assertionCode: 'assert bitme_tarixi("2024-02-28", 1) == "2024-02-29"',
          },
          {
            label: 'Vaxtı keçmiş abunəlik (mənfi fərq)',
            stdinInput: '2026-03-01\n5\n2026-03-10',
            expectedStdout: '2026-03-06\n-4',
          },
          {
            label: 'Gizli test: il keçidi (2026-12-28 + 5 gün → 2027-01-02)',
            stdinInput: '2026-12-28\n5\n2026-12-30',
            expectedStdout: '2027-01-02\n3',
            isHidden: true,
          },
        ],
      },
      {
        title: '`pathlib`, `csv`, `Counter` və `defaultdict` ilə satış analitikası',
        instructions:
          'Girişdə 1-ci sətirdə `n`, növbəti `n` sətirdə CSV sətirləri verilir (`kateqoriya,mehsul,mebleg`, 1-ci sətir başlıqdır). Bu CSV mətnini `Path("satis_demo.csv")` faylına yazıb `csv.DictReader` ilə oxuyun (sonra `.unlink()` ilə təmizləyin!). `collections.defaultdict(int)` ilə hər kateqoriyanın ümumi məbləğini, `collections.Counter` ilə isə ən çox satılan məhsulun adını (bərabərlikdə əlifba sırası ilə birincini) tapın. Əvvəlcə kateqoriyaları əlifba sırası ilə `kateqoriya: cem` şəklində, ən sonda isə `Top: <mehsul> (<say>)` çap edin.',
        starterCode:
          'import csv\nfrom collections import Counter, defaultdict\nfrom pathlib import Path\n\nif __name__ == "__main__":\n    n = int(input())\n    csv_metn = "\\n".join(input() for _ in range(n))\n    # Path, csv.DictReader, defaultdict(int), Counter istifadə edin\n',
        solutionCode: code(
          'import csv',
          'from collections import Counter, defaultdict',
          'from pathlib import Path',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    csv_metn = "\\n".join(input() for _ in range(n))',
          '    fayl = Path("satis_demo.csv")',
          '    fayl.write_text(csv_metn, encoding="utf-8")',
          '    kat_cem: defaultdict[str, int] = defaultdict(int)',
          '    mehsul_say: Counter[str] = Counter()',
          '    try:',
          '        with fayl.open("r", encoding="utf-8", newline="") as f:',
          '            for setir in csv.DictReader(f):',
          '                kat_cem[setir["kateqoriya"]] += int(setir["mebleg"])',
          '                mehsul_say[setir["mehsul"]] += 1',
          '    finally:',
          '        if fayl.exists():',
          '            fayl.unlink()',
          '    for kat, cem in sorted(kat_cem.items()):',
          '        print(f"{kat}: {cem}")',
          '    top_ad, top_say = sorted(mehsul_say.items(), key=lambda x: (-x[1], x[0]))[0]',
          '    print(f"Top: {top_ad} ({top_say})")',
        ),
        solutionExplanation:
          'Dörd standart kitabxana (`pathlib`, `csv`, `defaultdict`, `Counter`) birlikdə real analitika boru kəməri (pipeline) əmələ gətirir və Pyodide yaddaş fayl sistemində (MEMFS) qüsursuz işləyir.',
        hints: [
          '`defaultdict(int)` olmayan açar üçün avtomatik `0` verir (`kat_cem[k] += ...`).',
          'Bərabərlikdə əlifba sırası üçün `sorted(mehsul_say.items(), key=lambda x: (-x[1], x[0]))[0]` yazın.',
        ],
        testCases: [
          {
            label: 'Kitab və Texnika kateqoriyaları',
            stdinInput: '5\nkateqoriya,mehsul,mebleg\nKitab,Python,25\nTexnika,Siçan,30\nKitab,Python,25\nTexnika,Klaviatura,70',
            expectedStdout: 'Kitab: 50\nTexnika: 100\nTop: Python (2)',
          },
          {
            label: 'Say bərabərliyində əlifba sırası (Alma vs Banan → Alma)',
            stdinInput: '3\nkateqoriya,mehsul,mebleg\nMeyvə,Banan,4\nMeyvə,Alma,3',
            expectedStdout: 'Meyvə: 7\nTop: Alma (1)',
          },
          {
            label: 'Gizli test: 3 kateqoriya və təmizlik (fayl qalmamalıdır)',
            stdinInput: '5\nkateqoriya,mehsul,mebleg\nC,Z,10\nA,X,20\nB,Y,15\nA,Y,5',
            expectedStdout: 'A: 25\nB: 15\nC: 10\nTop: Y (2)',
            assertionCode: 'assert not Path("satis_demo.csv").exists()',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `Counter` ilə mətndəki ən çox işlənən 2 söz',
      problem:
        '`re.findall(r"[a-zA-ZəöüçşğıƏÖÜÇŞĞI]+", metn.lower())` və `Counter.most_common(2)` istifadə edərək `"Kod yaz, kod oxu, təmiz kod!"` cümləsində ən çox keçən 2 sözü çap edin.',
      solutionCode: code(
        'import re',
        'from collections import Counter',
        '',
        'metn = "Kod yaz, kod oxu, təmiz kod!"',
        'sozler = re.findall(r"[a-zA-ZəöüçşğıƏÖÜÇŞĞI]+", metn.lower())',
        'print(Counter(sozler).most_common(2))',
      ),
      solutionExplanation:
        'Regex durğu işarələrini təmizləyir, `Counter.most_common(2)` isə ən tez-tez rast gəlinən sözləri dərhal qaytarır.',
    },
    quiz: {
      title: '11.4 Quiz: re, datetime, pathlib, csv və collections',
      description: 'Standart kitabxananın gündəlik mühəndislik alətləri üzrə biliklərinizi yoxlayın.',
      questions: [
        q4(
          'Regular expression (regex) şablonlarını niyə raw string (`r"\\d+"`) kimi yazmaq tövsiyə olunur?',
          'Python-un `\\` (tərs əyik xətt) simvolunu adi escape ardıcıllığı kimi yozmasının qarşısını almaq üçün',
          [
            '`re` modulu adi mətnləri qəbul etmir',
            'Raw string mətni böyük hərflərə çevirir',
            'Yalnız Windows-da işləyir',
          ],
          'Raw string (`r"..."`) içində `\\n`, `\\b`, `\\d` birbaşa regex mühərrikinə ötürülür.',
          0,
        ),
        q4(
          '`Path("data") / "2026" / "satis.csv"` ifadəsi üçün `.stem` və `.suffix` uyğun olaraq nə qaytarır?',
          '`"satis"` və `".csv"`',
          ['`"satis.csv"` və `"csv"`', '`"data"` və `"satis"`', '`"2026"` və `".csv"`'],
          '`.stem` uzantısız fayl adını (`"satis"`), `.suffix` isə nöqtə daxil uzantını (`".csv"`) qaytarır.',
          1,
        ),
        tf(
          '`defaultdict(list)` lüğətində mövcud olmayan açara `d["yeni"].append(5)` yazdıqda `KeyError` yaranmır — avtomatik boş siyahı yaradılıb `5` əlavə olunur.',
          true,
          'Doğrudur: `defaultdict(list)` `if k not in d: d[k] = []` təkrarını aradan qaldırır.',
        ),
        mc(
          '`datetime` və `timedelta` haqqında hansı fikirlər doğrudur?',
          [
            ['`date.fromisoformat("2026-05-01")` mətni `date` obyektinə çevirir', true],
            ['İki `date` obyektinin fərqi (`d2 - d1`) `timedelta` obyekti verir və `.days` ilə gün sayı oxunur', true],
            ['`timedelta(days=7)` bir tarixə birbaşa `+` ilə əlavə edilə bilər', true],
            ['`date(2026, 2, 30)` avtomatik `"2026-03-02"` tarixinə çevrilir', false],
          ],
          'Mövcud olmayan tarix (`2026-02-30`) avtomatik çevrilmir — `ValueError` qaldırır.',
        ),
        q4(
          '`csv.DictReader` adi `csv.reader`-dən nə ilə fərqlənir?',
          '1-ci sətirdəki başlıqlardan istifadə edərək hər sətri sütun adlarına görə lüğət (`dict`) kimi qaytarır',
          [
            'Yalnız rəqəmləri oxuyur',
            'Faylı JSON-a çevirir',
            'Başlıq sətrini silir',
          ],
          '`DictReader` sayəsində `setir[2]` kimi kövrək indeks əvəzinə oxunaqlı `setir["mebleg"]` yazırsınız.',
          2,
        ),
        q4(
          '`Counter("banan").most_common(1)` ifadəsinin nəticəsi nədir?',
          '`[("a", 2)]` (və ya eyni tezlikli ilk simvol: `"a"` və `"n"` hər ikisi 2 dəfədir, `"a"` birinci gəlir)',
          ['`{"a": 2}`', '`("a", 2)`', '`2`'],
          '`most_common(k)` həmişə `(element, say)` kortejlərindən ibarət `list` qaytarır; `"banan"` sözündə `"a"` və `"n"` 2 dəfə keçir, ilk rast gəlinən `"a"` birinci qaytarılır.',
          3,
        ),
      ],
    },
    keyTakeaways: [
      '`re` (`findall`, `search`, `sub` + `r"..."`) mətn analizi və təmizləməsində çox güclüdür.',
      '`datetime`/`timedelta` təqvim hesablamalarını, `pathlib.Path` fayl yollarını, `csv.DictReader` cədvəlləri təhlükəsiz idarə edir.',
      '`collections.Counter` və `collections.defaultdict` tezlik və qruplaşdırma kodunu qısa və sürətli edir.',
    ],
    completionCriteria: [
      '`re`, `datetime` və `pathlib+csv+Counter` məşqlərinin üçünü də tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Modul 11-i tamamladınız! İndi final Modul 12-yə — Real Dünya Python, Verilənlər Bazası (`sqlite3` + SQL), REST API & FastAPI, Big-O mürəkkəbliyi, `asyncio` və Böyük Buraxılış Layihəsinə keçirik!',
  },
];

export function buildPythonModule11(): ModuleContentBundle {
  return compilePedagogicalModule(SPECS);
}
