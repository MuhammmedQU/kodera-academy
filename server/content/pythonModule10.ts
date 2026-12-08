import {
  compilePedagogicalModule,
  deterministicUuid,
  type ModuleContentBundle,
  type PedagogicalLessonSpec,
} from './pedagogicalBuilder.js';
import { code, mc, q4, tf } from './pythonModuleHelpers.js';

export const PY_M10_MODULE_ID = deterministicUuid('module:python-10');

const SPECS: PedagogicalLessonSpec[] = [
  // ===========================================================================
  // LESSON 10.1 — Type Hints
  // ===========================================================================
  {
    moduleId: PY_M10_MODULE_ID,
    sortOrder: 1,
    slug: 'tip-isareleri-type-hints-optional-union',
    title: '10.1 Tip işarələri (Type Hints): list[int], dict[str, float], Optional və Union',
    summary:
      'Funksiyalara və dəyişənlərə aydın tip anotasiyaları yazmaq, kolleksiya tiplərini (list[int], dict[str, float]), Optional və Union/birlik tiplərini düzgün işlətmək.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Layihə böyüdükcə "bu funksiya siyahı gözləyir, yoxsa lüğət? `None` qaytara bilərmi?" sualları hər addımda ortaya çıxır. Tip işarələri (Type Hints) kodu özü-özünü izah edən sənədə çevirir, redaktorun (VS Code / PyCharm) avtotamamlamasını gücləndirir və xətaları kod işə düşməzdən əvvəl tapmağa kömək edir.',
    learningObjectives: [
      'Dəyişən, funksiya parametri və qayıdış dəyərinə tip işarəsi yazmaq',
      '`list[int]`, `dict[str, float]` və `tuple[str, int]` kimi kolleksiya tiplərini işlətmək',
      '`Optional[T]` (`T | None`) və `Union[int, float]` (`int | float`) fərqini anlamaq',
      'Tip işarələrinin Python-un icra anında (runtime) məcburi yoxlama etmədiyini bilmək',
    ],
    prerequisites: [
      'Funksiyalar, parametrlər və `return` (Modul 6)',
      'Siyahılar, kortejlər və lüğətlər (Modul 5)',
    ],
    simpleExplanationHeading: 'Sadə izah: Qutunun üzərindəki aydın etiket',
    simpleExplanation:
      'Python dinamik tipli dildir — dəyişənə əvvəl ədəd, sonra mətn yaza bilərsiniz. Amma böyük layihədə bu sərbəstlik qarışıqlıq yarada bilər.\n\n**Tip işarəsi (Type Hint)** dəyişənin və ya funksiyanın üzərinə yapışdırılan şəffaf etiket kimidir: `"bu parametr tam ədədlər siyahısıdır (`list[int]`), nəticə isə kəsr ədəddir (`float`)"`. Kodun işləmə sürətini azaltmır, amma həm komanda yoldaşlarınız, həm də IDE/statik yoxlayıcılar (`mypy`, `pyright`) xətaları dərhal görür.',
    analogy: {
      title: 'Anbar qutularının etiketlənməsi',
      scenario:
        'Bir anbarda 500 qutu varsa, içini açmadan üzərindəki "Yalnız şüşə qablar" yazısına baxıb necə daşıyacağınızı bilirsiniz. Tip işarələri də proqramda funksiyanın gözlədiyi və qaytardığı məlumatı dərhal göstərir.',
      code: code(
        'def orta_qiymet(qiymetler: list[float]) -> float:',
        '    return round(sum(qiymetler) / len(qiymetler), 2)',
        '',
        'print(orta_qiymet([12.5, 17.5, 20.0]))',
      ),
      expectedOutput: '16.67',
      technicalNote:
        '`: list[float]` parametrin tipini, `-> float` isə funksiyanın qaytardığı dəyərin tipini bildirir.',
    },
    technicalHeading: 'Texniki izah: Müasir Python 3.10+ sintaksisi, Optional və Union',
    technicalExplanation:
      'Python 3.9+ versiyalarından etibarən kolleksiya tiplərini birbaşa daxili tiplərlə yazmaq olur: `list[int]`, `dict[str, float]`, `set[str]`, `tuple[str, int]`.\n\n- **`Optional[str]`** və ya müasir yazılışı ilə **`str | None`**: Dəyərin ya `str`, ya da `None` ola biləcəyini göstərir (məsələn, axtarış tapılmayanda `None` qaytarmaq).\n- **`Union[int, float]`** və ya müasir yazılışı ilə **`int | float`**: Dəyərin bir neçə mümkün tipdən biri ola biləcəyini bildirir.\n- **Vacib runtime qaydası:** Python interpretatoru icra zamanı tip işarələrini avtomatik bloklamır — onları `funksiya.__annotations__` lüğətində saxlayır. Statik yoxlama üçün `mypy` / `pyright`, icra anında yoxlama üçün isə `isinstance()` istifadə olunur.',
    syntaxExample: {
      title: 'Optional, Union və kolleksiya tipləri birlikdə',
      filename: 'typing_demo.py',
      code: code(
        'from typing import Optional, Union',
        '',
        'Number = Union[int, float]',
        '',
        'def qiymet_tap(katalog: dict[str, float], mehsul: str) -> Optional[float]:',
        '    return katalog.get(mehsul)',
        '',
        'def ikiqat(x: Number) -> float:',
        '    return float(x * 2)',
        '',
        'katalog: dict[str, float] = {"alma": 2.4, "pendir": 8.5}',
        'print(qiymet_tap(katalog, "alma"))',
        'print(qiymet_tap(katalog, "banan"))',
        'print(ikiqat(5))',
      ),
      expectedOutput: '2.4\nNone\n10.0',
    },
    examples: [
      {
        title: 'Siyahı və lüğət tipləri ilə tələbə analitikası',
        filename: 'student_typing.py',
        code: code(
          'def kecenleri_tap(ballar: dict[str, list[int]], kecid: int = 51) -> list[str]:',
          '    kecenler: list[str] = []',
          '    for ad, qiymetler in ballar.items():',
          '        if qiymetler and (sum(qiymetler) / len(qiymetler)) >= kecid:',
          '            kecenler.append(ad)',
          '    return sorted(kecenler)',
          '',
          'jurnal: dict[str, list[int]] = {',
          '    "Murad": [45, 50],',
          '    "Aysel": [85, 95],',
          '    "Ləman": [60, 70],',
          '}',
          'print(kecenleri_tap(jurnal))',
        ),
        expectedOutput: "['Aysel', 'Ləman']",
        walkthroughIntro: 'Mürəkkəb iç-içə tipləri oxumaq çox asandır — soldan sağa oxuyun:',
        steps: [
          { line: 1, note: '`dict[str, list[int]]`: açarları `str`, dəyərləri tam ədədlər siyahısı olan lüğət.' },
          { line: 2, note: 'Lokal dəyişənə də tip göstərmək olar (`kecenler: list[str] = []`).' },
          { line: 4, note: 'Boş siyahıda sıfıra bölmənin qarşısını `if qiymetler` alır.' },
        ],
      },
      {
        title: '`__annotations__` və `T | None` (Python 3.10+) yazılışı',
        filename: 'union_pipe.py',
        code: code(
          'def ilk_musbet(ededler: list[int]) -> int | None:',
          '    for x in ededler:',
          '        if x > 0:',
          '            return x',
          '    return None',
          '',
          'print(ilk_musbet([-3, 0, 7, 2]))',
          'print(ilk_musbet([-5, -1]))',
          'print("return" in ilk_musbet.__annotations__)',
        ),
        expectedOutput: '7\nNone\nTrue',
        walkthroughIntro: 'Python 3.10+ versiyasında `Optional[int]` yerinə qısa `int | None` da yazıla bilər:',
        steps: [
          { line: 1, note: '`-> int | None` funksiyanın tam ədəd və ya `None` qaytardığını bildirir.' },
          { line: 9, note: 'Python bütün tip anotasiyalarını funksiyanın `__annotations__` atributunda saxlayır.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: Tip işarəsinin icra zamanı səhv tipi avtomatik dayandıracağını düşünmək',
        description:
          'Tip işarələri səhv növ arqument göndəriləndə Python-u öz-özünə dayandırmır — təhlükəli girişlər üçün `isinstance()` yoxlaması lazımdır.',
        wrongCode: code(
          'def kvadrat(x: int) -> int:',
          '    return x * x',
          '',
          'print(kvadrat("5"))',
        ),
        whyItHappens:
          'Python `x: int` anotasiyasını icra anında yoxlamır; yalnız `"5" * "5"` əməliyyatı baş verəndə `TypeError` yaranır.',
        correctedCode: code(
          'def kvadrat(x: int) -> int:',
          '    if not isinstance(x, int) or isinstance(x, bool):',
          '        raise TypeError("Tam ədəd gözlənilir")',
          '    return x * x',
          '',
          'print(kvadrat(5))',
        ),
        expectedError: 'TypeError',
      },
      {
        title: 'Səhv: `Optional[int]`-i "parametrin ötürülməsi məcburi deyil" kimi başa düşmək',
        description:
          '`Optional[int]` sadəcə `int | None` deməkdir; parametrin default dəyəri olmasa çağırış zamanı yenə arqument ötürmək tələb olunur.',
        wrongCode: code(
          'from typing import Optional',
          'def salamla(ad: Optional[str]) -> str:',
          '    return f"Salam, {ad or \'qonaq\'}"',
          '',
          'print(salamla())',
        ),
        whyItHappens:
          '`ad: Optional[str]` default dəyər təyin etmir; arqumenti buraxa bilmək üçün `= None` də yazılmalıdır.',
        correctedCode: code(
          'from typing import Optional',
          'def salamla(ad: Optional[str] = None) -> str:',
          '    return f"Salam, {ad or \'qonaq\'}"',
          '',
          'print(salamla())',
        ),
        expectedError: 'TypeError',
      },
    ],
    exercises: [
      {
        title: 'Tip anotasiyalı kassa cəmi (`list[float]` → `float`)',
        instructions:
          '`sebet_cemi(qiymetler: list[float], endirim_faizi: float = 0.0) -> float` funksiyasını tam tip anotasiyaları ilə yazın. Funksiya siyahıdakı qiymətlərin cəminə `endirim_faizi` qədər endirim tətbiq edib `round(..., 2)` ilə `float` qaytarmalıdır. Girişdə 1-ci sətirdən boşluqla ayrılmış qiymətləri (`float`), 2-ci sətirdən `endirim_faizi` (`float`) oxuyub nəticəni çap edin.',
        starterCode:
          'def sebet_cemi(qiymetler: list[float], endirim_faizi: float = 0.0) -> float:\n    pass\n\nif __name__ == "__main__":\n    qiymetler = [float(x) for x in input().split()]\n    faiz = float(input())\n    print(sebet_cemi(qiymetler, faiz))\n',
        solutionCode: code(
          'def sebet_cemi(qiymetler: list[float], endirim_faizi: float = 0.0) -> float:',
          '    cem = sum(qiymetler)',
          '    return round(cem * (1 - endirim_faizi / 100), 2)',
          '',
          'if __name__ == "__main__":',
          '    qiymetler = [float(x) for x in input().split()]',
          '    faiz = float(input())',
          '    print(sebet_cemi(qiymetler, faiz))',
        ),
        solutionExplanation:
          'Həm parametrlər (`list[float]`, `float`), həm də qayıdış dəyəri (`-> float`) aydın göstərilib; `sebet_cemi.__annotations__` vasitəsilə anotasiyalar saxlanır.',
        hints: [
          'Endirimli məbləğ: `sum(qiymetler) * (1 - endirim_faizi / 100)`.',
          'Parametr və `-> float` tip işarələrini başlıqda saxlayın.',
        ],
        testCases: [
          {
            label: '10.0 20.0 30.0 / 10% → 54.0',
            stdinInput: '10.0 20.0 30.0\n10',
            expectedStdout: '54.0',
            assertionCode:
              'assert "qiymetler" in sebet_cemi.__annotations__ and "return" in sebet_cemi.__annotations__ and sebet_cemi([50.0, 50.0]) == 100.0',
          },
          {
            label: '15.5 4.5 / 0% → 20.0',
            stdinInput: '15.5 4.5\n0',
            expectedStdout: '20.0',
          },
          {
            label: 'Gizli test: 12.34 7.66 / 25% → 15.0 və boş siyahı',
            stdinInput: '12.34 7.66\n25',
            expectedStdout: '15.0',
            assertionCode: 'assert sebet_cemi([], 15.0) == 0.0 and sebet_cemi([80.0], 5.0) == 76.0',
            isHidden: true,
          },
        ],
      },
      {
        title: '`Optional` ilə təhlükəsiz qiymət axtarışı (`dict[str, float]`)',
        instructions:
          '`from typing import Optional` istifadə edərək `mehsul_qiymeti(katalog: dict[str, float], ad: str) -> Optional[float]` funksiyasını yazın. Məhsul kataloqda varsa qiymətini, yoxdursa `None` qaytarsın. Girişdə 1-ci sətirdə `n`, növbəti `n` sətirdə `ad qiymet`, son sətirdə axtarılan məhsul adı verilir. Nəticə `None` deyilsə qiyməti, `None`-dursa `"Tapılmadı"` çap edin.',
        starterCode:
          'from typing import Optional\n\ndef mehsul_qiymeti(katalog: dict[str, float], ad: str) -> Optional[float]:\n    pass\n\nif __name__ == "__main__":\n    n = int(input())\n    katalog: dict[str, float] = {}\n    for _ in range(n):\n        h = input().split()\n        katalog[h[0]] = float(h[1])\n    axtar = input().strip()\n    netice = mehsul_qiymeti(katalog, axtar)\n    print("Tapılmadı" if netice is None else netice)\n',
        solutionCode: code(
          'from typing import Optional',
          '',
          'def mehsul_qiymeti(katalog: dict[str, float], ad: str) -> Optional[float]:',
          '    return katalog.get(ad)',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    katalog: dict[str, float] = {}',
          '    for _ in range(n):',
          '        h = input().split()',
          '        katalog[h[0]] = float(h[1])',
          '    axtar = input().strip()',
          '    netice = mehsul_qiymeti(katalog, axtar)',
          '    print("Tapılmadı" if netice is None else netice)',
        ),
        solutionExplanation:
          '`katalog.get(ad)` açar tapılmayanda `None` qaytarır və `Optional[float]` kontraktına tam uyğun gəlir.',
        hints: [
          '`katalog.get(ad)` birbaşa `float | None` qaytarır.',
          '`None` yoxlamasını həmişə `netice is None` ilə yazın (çünki `0.0` da falsy-dir!).',
        ],
        testCases: [
          {
            label: 'Kataloqda olan məhsul → 2.5',
            stdinInput: '2\nalma 2.5\nsüd 3.2\nalma',
            expectedStdout: '2.5',
            assertionCode:
              'assert mehsul_qiymeti({"a": 0.0}, "a") == 0.0 and mehsul_qiymeti({"a": 1.0}, "b") is None',
          },
          {
            label: 'Olmayan məhsul → Tapılmadı',
            stdinInput: '2\nalma 2.5\nsüd 3.2\nçay',
            expectedStdout: 'Tapılmadı',
          },
          {
            label: 'Gizli test: 0.0 qiymətli məhsul Tapılmadı olmamalıdır',
            stdinInput: '1\nsu 0.0\nsu',
            expectedStdout: '0.0',
            assertionCode:
              'assert "katalog" in mehsul_qiymeti.__annotations__ and "return" in mehsul_qiymeti.__annotations__',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `Union[int, float]` ilə ümumi məbləğ normalizatoru',
      problem:
        '`cevir_qepiye(mebleg: int | float) -> int` funksiyası yazın: istər tam AZN (`int`), istərsə də kəsr AZN (`float`) verilsin, `round(mebleg * 100)` ilə qəpik dəyərini `int` kimi qaytarsın.',
      solutionCode: code(
        'def cevir_qepiye(mebleg: int | float) -> int:',
        '    return int(round(mebleg * 100))',
        '',
        'print(cevir_qepiye(12), cevir_qepiye(4.75))',
      ),
      solutionExplanation:
        'Pul hesablamalarında kəsr xətalarından yayınmaq üçün tam qəpik (`int`) formatına çevirmək peşəkar üsuldur.',
    },
    quiz: {
      title: '10.1 Quiz: Tip işarələri (Type Hints)',
      description: 'Kolleksiya tipləri, Optional, Union və Python-da runtime davranışını yoxlayın.',
      questions: [
        q4(
          'Açarları `str`, dəyərləri `float` olan lüğət üçün Python 3.9+ standart tip işarəsi hansıdır?',
          '`dict[str, float]`',
          ['`dict(str, float)`', '`list[str, float]`', '`{str: float}`'],
          'Generik kolleksiya tipləri kvadrat mötərizə ilə yazılır: `dict[str, float]`.',
          0,
        ),
        q4(
          '`Optional[int]` tip işarəsi aşağıdakılardan hansı ilə tam eynimənalıdır?',
          '`Union[int, None]` (və ya `int | None`)',
          [
            'Yalnız müsbət tam ədədlər',
            'Parametrin həmişə `0` default dəyərinə malik olması',
            '`list[int]`',
          ],
          '`Optional[T]` `typing` modulunda `Union[T, None]` üçün qısa yazılışdır — dəyərin `T` və ya `None` ola biləcəyini bildirir.',
          1,
        ),
        tf(
          'Python-da `def f(x: int) -> int:` yazıldıqda `f("salam")` çağırışı tip işarəsinə görə dərhal avtomatik `TypeError` qaldırır.',
          false,
          'Yanlışdır: Python interpretatoru tip işarələrini icra zamanı avtomatik məcbur etmir; onları statik analiz alətləri (`mypy`, `pyright`, IDE) yoxlayır.',
        ),
        mc(
          'Aşağıdakı tip anotasiyalarından hansıları Python 3.10+ üçün DÜZGÜNDÜR?',
          [
            ['`def tap(ids: list[int]) -> str | None:`', true],
            ['`qiymetler: dict[str, float] = {}`', true],
            ['`def cem(a: int | float, b: int | float) -> float:`', true],
            ['`ededler: list(int) = []`', false],
          ],
          'Tip parametrləri yumru `()` yox, kvadrat `[]` mötərizə ilə yazılır (`list[int]`).',
        ),
        q4(
          '`netice: Optional[float] = mehsul_qiymeti(k, "su")` olduqda, `"su"` qiyməti `0.0` ola bilərsə "tapılmadı" halını necə yoxlamaq düzgündür?',
          '`if netice is None:`',
          ['`if not netice:`', '`if netice == 0:`', '`if len(netice) == 0:`'],
          '`0.0` falsy dəyər olduğu üçün `if not netice:` `0.0` qiymətini səhvən "tapılmadı" sayar. `None` həmişə `is None` ilə yoxlanmalıdır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'Tip işarələri kodu özü-özünü izah edən edir və statik yoxlayıcıların (`mypy`, `pyright`) xətaları erkən tapmasına şərait yaradır.',
      'Müasir Python-da `list[int]`, `dict[str, float]`, `int | None` (`Optional[int]`) və `int | float` (`Union[int, float]`) əsas tikinti bloklarıdır.',
      'Tip anotasiyaları runtime məhdudiyyət qoymur; kritik giriş yoxlamaları üçün `isinstance()` və ya validasiya yazılmalıdır.',
    ],
    completionCriteria: [
      'Hər iki tip-anotasiyalı məşqi bütün testlərdən keçirmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Tip işarələrini öyrəndikdən sonra növbəti dərsdə onların ən güclü tətbiqlərindən biri olan `@dataclass` modellərini, eləcə də `*args` və `**kwargs` mexanizmini öyrənəcəyik.',
  },

  // ===========================================================================
  // LESSON 10.2 — dataclasses, *args, **kwargs
  // ===========================================================================
  {
    moduleId: PY_M10_MODULE_ID,
    sortOrder: 2,
    slug: 'dataclasses-args-kwargs-cevik-funksiyalar',
    title: '10.2 dataclasses, *args və **kwargs: Çevik və Təmiz Məlumat Modelləri',
    summary:
      '@dataclass ilə təkrarlanan __init__/__repr__/__eq__ kodundan qurtulmaq, field(default_factory=...) istifadə etmək, *args və **kwargs ilə çevik funksiyalar yazmaq.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Real backend və data layihələrində məlumat daşıyan siniflər (`User`, `Order`, `Product`) çox yazılır. Hər dəfə `__init__`, `__repr__`, `__eq__` metodlarını əllə yazmaq həm vaxt itkisi, həm də xəta mənbəyidir. `@dataclass` bunları avtomatik yaradır; `*args` və `**kwargs` isə istənilən sayda arqument qəbul edən çevik API və köməkçi funksiyalar qurmağa imkan verir.',
    learningObjectives: [
      '`@dataclass` dekoratoru ilə təmiz məlumat sinifləri yaratmaq',
      '`frozen=True` və `field(default_factory=list)` parametrlərini düzgün tətbiq etmək',
      '`*args` (mövqe arqumentləri korteji) və `**kwargs` (açar-söz arqumentləri lüğəti) mexanizmini işlətmək',
      'Funksiya çağırışında `*siyahi` və `**luget` açılışını (unpacking) tətbiq etmək',
    ],
    prerequisites: [
      'Siniflər və `__init__` (Modul 8)',
      'Tip işarələri (Dərs 10.1)',
    ],
    simpleExplanationHeading: 'Sadə izah: Avtomatik sinif generatoru və sonsuz qəbul qapısı',
    simpleExplanation:
      '**1) `@dataclass`:** Adi sinifdə 5 sahə üçün 15 sətir təkrarlanan `__init__`, `__repr__`, `__eq__` kodu yazmalı olursunuz. `@dataclass` yazanda sadəcə sahələri və tiplərini sadalayırsınız — Python qalan hamısını sizin yerinizə yaradır.\n\n**2) `*args` və `**kwargs`:** Bəzən funksiyaya 2, bəzən 10 arqument göndərilir (məsələn `print(1, 2, 3)` və ya `hesabla(vergi=18, endirim=5)`). `*args` artıq mövqe arqumentlərini `tuple` kimi, `**kwargs` isə artıq açar-söz arqumentlərini `dict` kimi toplayır.',
    analogy: {
      title: 'Sifariş blankı və açıq menyu',
      scenario:
        '`@dataclass` standart məlumat blankıdır (ad, qiymət, miqdar). `*args` və `**kwargs` isə "neçə əlavə maddə və ya qeyd istəsəniz yazın, hamısını qəbul edəcəyəm" deyən çevik sifariş sistemidir.',
      code: code(
        'from dataclasses import dataclass',
        '',
        '@dataclass',
        'class Mehsul:',
        '    ad: str',
        '    qiymet: float',
        '    say: int = 1',
        '',
        '    def umumi(self) -> float:',
        '        return round(self.qiymet * self.say, 2)',
        '',
        'm1 = Mehsul("Kitab", 15.0, 2)',
        'm2 = Mehsul("Kitab", 15.0, 2)',
        'print(m1)',
        'print(m1 == m2, m1.umumi())',
      ),
      expectedOutput: "Mehsul(ad='Kitab', qiymet=15.0, say=2)\nTrue 30.0",
      technicalNote:
        'Adi sinifdə `m1 == m2` `False` verərdi (fərqli yaddaş ünvanları), `@dataclass` isə avtomatik dəyər əsaslı `__eq__` yaradır.',
    },
    technicalHeading: 'Texniki izah: `default_factory`, `frozen=True` və parametr ardıcıllığı',
    technicalExplanation:
      '- **`field(default_factory=list)`:** `@dataclass` içində `etiketler: list[str] = []` yazmaq qadağandır (`ValueError` verir!), çünki bütün obyektlər eyni siyahını paylaşardı. Hər obyektə yeni boş siyahı vermək üçün `etiketler: list[str] = field(default_factory=list)` yazılır.\n- **`@dataclass(frozen=True)`:** Obyekti dəyişməz (immutable) edir; sahəni dəyişməyə çalışdıqda `FrozenInstanceError` yaranır.\n- **Parametrlərin düzgün sırası:** `def f(mecburi, default=1, *args, kw_only=True, **kwargs):`. Çağırış zamanı `*siyahi` siyahını mövqe arqumentlərinə, `**luget` isə lüğəti açar-söz arqumentlərinə açır.',
    syntaxExample: {
      title: '`default_factory`, `frozen=True` və `*args`/`**kwargs`',
      filename: 'dataclass_args.py',
      code: code(
        'from dataclasses import dataclass, field',
        '',
        '@dataclass(frozen=True)',
        'class Koordinat:',
        '    x: int',
        '    y: int',
        '',
        '@dataclass',
        'class Qrup:',
        '    ad: str',
        '    uzvler: list[str] = field(default_factory=list)',
        '',
        'def log_yaz(basliq: str, *mesajlar: str, **meta: object) -> str:',
        '    govde = " | ".join(mesajlar)',
        '    elave = ", ".join(f"{k}={v}" for k, v in sorted(meta.items()))',
        '    return f"[{basliq}] {govde} ({elave})"',
        '',
        'q = Qrup("Python-1")',
        'q.uzvler.append("Aysel")',
        'print(Koordinat(3, 4), q)',
        'print(log_yaz("INFO", "Başladı", "Hazırdır", kod=200, istifadeci="aysel"))',
      ),
      expectedOutput:
        "Koordinat(x=3, y=4) Qrup(ad='Python-1', uzvler=['Aysel'])\n[INFO] Başladı | Hazırdır (istifadeci=aysel, kod=200)",
    },
    examples: [
      {
        title: 'Siyahı və lüğətin `*` / `**` ilə açılması (unpacking)',
        filename: 'unpacking_demo.py',
        code: code(
          'def cek_yarat(musteri: str, *qiymetler: float, endirim: float = 0.0) -> str:',
          '    cem = sum(qiymetler)',
          '    yekun = round(cem * (1 - endirim / 100), 2)',
          '    return f"{musteri}: {yekun} AZN"',
          '',
          'meblegler = [20.0, 30.0, 50.0]',
          'secimler = {"endirim": 10.0}',
          'print(cek_yarat("Murad", *meblegler, **secimler))',
        ),
        expectedOutput: 'Murad: 90.0 AZN',
        walkthroughIntro: 'Funksiyanı çağırarkən `*` və `**` kolleksiyanı arqumentlərə bölür:',
        steps: [
          { line: 1, note: '`*qiymetler`-dən sonra gələn `endirim` yalnız açar-söz (keyword-only) ilə ötürülə bilər.' },
          { line: 8, note: '`*meblegler` üç ayrı float kimi, `**secimler` isə `endirim=10.0` kimi ötürülür.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `@dataclass` sahəsində birbaşa `= []` yazmaq',
        description:
          'Python `@dataclass` içində dəyişəbilən default dəyəri (`[]`, `{}`) dərhal `ValueError` ilə bloklayır.',
        wrongCode: code(
          'from dataclasses import dataclass',
          '@dataclass',
          'class Telebe:',
          '    ad: str',
          '    ballar: list[int] = []',
        ),
        whyItHappens:
          'Əgər icazə verilsəydi, bütün `Telebe` obyektləri yaddaşda eyni `ballar` siyahısını paylaşardı.',
        correctedCode: code(
          'from dataclasses import dataclass, field',
          '@dataclass',
          'class Telebe:',
          '    ad: str',
          '    ballar: list[int] = field(default_factory=list)',
          '',
          't1 = Telebe("Aysel")',
          't2 = Telebe("Murad")',
          't1.ballar.append(95)',
          'print(t1.ballar, t2.ballar)',
        ),
        expectedError: 'ValueError',
      },
    ],
    exercises: [
      {
        title: '`@dataclass` ilə `Sifaris` modeli (`field(default_factory=list)`)',
        instructions:
          '`@dataclass` istifadə edərək `Sifaris` sinfi yaradın: `musteri: str`, `qiymetler: list[float] = field(default_factory=list)` sahələri olsun. `elave_et(self, qiymet: float) -> None` (müsbətdirsə əlavə edir) və `cem(self) -> float` (`round(sum(self.qiymetler), 2)`) metodlarını yazın. Girişdə 1-ci sətirdə müştəri adı, 2-ci sətirdə boşluqla ayrılmış qiymətlər verilir; `"{musteri}: {cem}"` çap edin.',
        starterCode:
          'from dataclasses import dataclass, field\n\n@dataclass\nclass Sifaris:\n    musteri: str\n    qiymetler: list[float] = field(default_factory=list)\n\n    def elave_et(self, qiymet: float) -> None:\n        pass\n\n    def cem(self) -> float:\n        pass\n\nif __name__ == "__main__":\n    ad = input().strip()\n    s = Sifaris(ad)\n    for x in input().split():\n        s.elave_et(float(x))\n    print(f"{s.musteri}: {s.cem()}")\n',
        solutionCode: code(
          'from dataclasses import dataclass, field',
          '',
          '@dataclass',
          'class Sifaris:',
          '    musteri: str',
          '    qiymetler: list[float] = field(default_factory=list)',
          '',
          '    def elave_et(self, qiymet: float) -> None:',
          '        if qiymet > 0:',
          '            self.qiymetler.append(qiymet)',
          '',
          '    def cem(self) -> float:',
          '        return round(sum(self.qiymetler), 2)',
          '',
          'if __name__ == "__main__":',
          '    ad = input().strip()',
          '    s = Sifaris(ad)',
          '    for x in input().split():',
          '        s.elave_et(float(x))',
          '    print(f"{s.musteri}: {s.cem()}")',
        ),
        solutionExplanation:
          '`field(default_factory=list)` hər `Sifaris` obyektinə öz müstəqil siyahısını verir; `elave_et` mənfi və sıfır qiymətləri süzür.',
        hints: [
          '`if qiymet > 0:` şərti ilə mənfi qiymətləri rədd edin.',
          '`from dataclasses import is_dataclass` ilə sinfin həqiqətən dataclass olduğu test edilir.',
        ],
        testCases: [
          {
            label: 'Aysel / 12.5 7.5 -3 → Aysel: 20.0',
            stdinInput: 'Aysel\n12.5 7.5 -3',
            expectedStdout: 'Aysel: 20.0',
            assertionCode:
              'from dataclasses import is_dataclass; assert is_dataclass(Sifaris); a = Sifaris("A"); b = Sifaris("B"); a.elave_et(10); assert b.qiymetler == []',
          },
          {
            label: 'Murad / 4.25 5.75 10 → Murad: 20.0',
            stdinInput: 'Murad\n4.25 5.75 10',
            expectedStdout: 'Murad: 20.0',
          },
          {
            label: 'Gizli test: yalnız mənfi/sıfır dəyərlər → 0.0 və bərabərlik yoxlaması',
            stdinInput: 'Nigar\n-5 0 -1.5',
            expectedStdout: 'Nigar: 0',
            assertionCode: 'assert Sifaris("X", [1.0]) == Sifaris("X", [1.0]) and Sifaris("X").cem() == 0',
            isHidden: true,
          },
        ],
      },
      {
        title: '`*args` və `**kwargs` ilə çevik hesabat formatlayıcı',
        instructions:
          '`hesabat_yarat(basliq: str, *deyerler: int, **parametrler: str) -> str` funksiyasını yazın. Funksiya `"<basliq> | cem=<deyerlerin cemi>"` sətrini qursun; əgər `parametrler` boş deyilsə, açarları əlifba sırası ilə düzüb `" | k1=v1, k2=v2"` hissəsini sonuna əlavə etsin. Girişdə 1-ci sətirdə `basliq`, 2-ci sətirdə tam ədədlər, 3-cü sətirdə `k=v` cütlükləri (və ya parametr yoxdursa `"-"`) verilir. Nəticəni çap edin.',
        starterCode:
          'def hesabat_yarat(basliq: str, *deyerler: int, **parametrler: str) -> str:\n    pass\n\nif __name__ == "__main__":\n    basliq = input().strip()\n    ededler = [int(x) for x in input().split()]\n    meta_xett = input().strip()\n    meta = {}\n    if meta_xett and meta_xett != "-":\n        for item in meta_xett.split():\n            k, v = item.split("=")\n            meta[k] = v\n    print(hesabat_yarat(basliq, *ededler, **meta))\n',
        solutionCode: code(
          'def hesabat_yarat(basliq: str, *deyerler: int, **parametrler: str) -> str:',
          '    metn = f"{basliq} | cem={sum(deyerler)}"',
          '    if parametrler:',
          '        hisseler = [f"{k}={v}" for k, v in sorted(parametrler.items())]',
          '        metn += " | " + ", ".join(hisseler)',
          '    return metn',
          '',
          'if __name__ == "__main__":',
          '    basliq = input().strip()',
          '    ededler = [int(x) for x in input().split()]',
          '    meta_xett = input().strip()',
          '    meta = {}',
          '    if meta_xett and meta_xett != "-":',
          '        for item in meta_xett.split():',
          '            k, v = item.split("=")',
          '            meta[k] = v',
          '    print(hesabat_yarat(basliq, *ededler, **meta))',
        ),
        solutionExplanation:
          '`*deyerler` istənilən sayda tam ədədi kortej kimi, `**parametrler` isə açar-söz parametrlərini lüğət kimi qəbul edir. `sorted(parametrler.items())` çıxışı deterministik saxlayır.',
        hints: [
          '`sum(deyerler)` `*args` kortejindəki bütün ədədləri toplayır (boş olsa `0`).',
          '`sorted(parametrler.items())` açarları əlifba sırası ilə düzür.',
        ],
        testCases: [
          {
            label: 'Satış / 10 20 30 / seher=Baki valyuta=AZN',
            stdinInput: 'Satış\n10 20 30\nseher=Baki valyuta=AZN',
            expectedStdout: 'Satış | cem=60 | seher=Baki, valyuta=AZN',
            assertionCode:
              'assert hesabat_yarat("Test", 5, 7, b="2", a="1") == "Test | cem=12 | a=1, b=2" and hesabat_yarat("Bos") == "Bos | cem=0"',
          },
          {
            label: 'Parametrsiz hal (-)',
            stdinInput: 'Xərc\n4 6\n-',
            expectedStdout: 'Xərc | cem=10',
          },
          {
            label: 'Gizli test: sıralanmamış kwargs açarları əlifba sırasına düşür',
            stdinInput: 'Audit\n1 2 3 4\nzone=EU env=staging app=lms',
            expectedStdout: 'Audit | cem=10 | app=lms, env=staging, zone=EU',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `frozen=True` ilə dəyişməz `Konfiq` modeli',
      problem:
        '`@dataclass(frozen=True)` ilə `host: str` və `port: int = 8000` sahələri olan `Konfiq` sinfi yaradın və `url()` metodunun `f"http://{self.host}:{self.port}"` qaytarmasını təmin edin.',
      solutionCode: code(
        'from dataclasses import dataclass',
        '',
        '@dataclass(frozen=True)',
        'class Konfiq:',
        '    host: str',
        '    port: int = 8000',
        '',
        '    def url(self) -> str:',
        '        return f"http://{self.host}:{self.port}"',
        '',
        'print(Konfiq("localhost", 5173).url())',
      ),
      solutionExplanation:
        'Konfiqurasiya obyektlərini `frozen=True` etmək onların proqram gedişində təsadüfən dəyişdirilməsinin qarşısını alır.',
    },
    quiz: {
      title: '10.2 Quiz: dataclasses, *args və **kwargs',
      description: 'Dataclass davranışı, default_factory, frozen və *args/**kwargs qaydalarını yoxlayın.',
      questions: [
        q4(
          '`@dataclass` dekoratoru sinif üçün avtomatik olaraq hansı əsas metodları yaradır?',
          '`__init__`, `__repr__` və `__eq__`',
          [
            'Yalnız `__str__` və `__len__`',
            '`__enter__` və `__exit__`',
            'Heç bir metod yaratmır, yalnız şərhlər əlavə edir',
          ],
          'Standart `@dataclass` sinif üçün `__init__`, oxunaqlı `__repr__` və sahə dəyərlərinə görə `__eq__` metodlarını avtomatik generasiya edir.',
          0,
        ),
        q4(
          'Bir funksiyanın daxilində `*args` və `**kwargs` dəyişənlərinin məlumat növləri uyğun olaraq nədir?',
          '`tuple` və `dict`',
          ['`list` və `set`', '`dict` və `tuple`', '`list` və `list`'],
          '`*args` mövqe arqumentlərini dəyişməz `tuple`-a, `**kwargs` isə açar-söz arqumentlərini `dict`-ə yığır.',
          1,
        ),
        tf(
          '`@dataclass` içində dəyişəbilən default dəyər (məsələn `list` və ya `dict`) vermək üçün `field(default_factory=list)` istifadə olunmalıdır.',
          true,
          'Doğrudur: birbaşa `= []` yazdıqda `@dataclass` təhlükəli paylaşılan obyekt səhvinin qarşısını almaq üçün `ValueError` qaldırır.',
        ),
        mc(
          '`@dataclass(frozen=True)` haqqında aşağıdakı ifadələrdən hansıları doğrudur?',
          [
            ['Yaradıldıqdan sonra obyektin atributunu dəyişməyə çalışdıqda `FrozenInstanceError` yaranır', true],
            ['Bütün sahələri hashable olarsa, obyekt `set` elementi və ya `dict` açarı ola bilər', true],
            ['Təsadüfi mutasiyadan qorunan dəyər obyektləri (value objects) üçün idealdır', true],
            ['Obyektin sahələrini oxumaq da qadağan olunur', false],
          ],
          '`frozen=True` oxumağı yox, yalnız sonradan sahə dəyişdirməyi qadağan edir.',
        ),
        q4(
          '`def f(a, *args, b=10, **kwargs):` başlığı ilə `f(1, 2, 3, b=20, c=30)` çağırıldıqda `args` və `kwargs` hansı dəyərləri alır?',
          '`args == (2, 3)` və `kwargs == {"c": 30}`',
          [
            '`args == (1, 2, 3)` və `kwargs == {"b": 20, "c": 30}`',
            '`args == [2, 3]` və `kwargs == {"c": 30}`',
            '`TypeError` xətası yaranır',
          ],
          '`a` `1`-i, `b` açar-söz arqumenti `20`-ni götürür; artıq qalan mövqe arqumentləri `(2, 3)` `args`-a, artıq qalan `c=30` isə `kwargs`-a düşür.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`@dataclass` məlumat siniflərində təkrarlanan kodu aradan qaldırır və dəyər müqayisəsini (`==`) hazır verir.',
      'Mutable sahələr üçün həmişə `field(default_factory=list)` / `default_factory=dict` yazın.',
      '`*args` (`tuple`) və `**kwargs` (`dict`) istənilən sayda arqument qəbul edən çevik funksiyalar yaratmağa imkan verir.',
    ],
    completionCriteria: [
      '`Sifaris` dataclass və `hesabat_yarat` məşqlərini tam keçmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'İndi kodumuzu daha peşəkar üslubda (PEP 8, docstrings, Clean Code) yazmağı və lokal layihələrdə `venv`/`pip`/`requirements.txt` ilə asılılıq idarəsini öyrənəcəyik.',
  },

  // ===========================================================================
  // LESSON 10.3 — Clean Code, PEP 8, Docstrings, venv/pip/requirements.txt
  // ===========================================================================
  {
    moduleId: PY_M10_MODULE_ID,
    sortOrder: 3,
    slug: 'temiz-kod-pep8-docstrings-venv-pip',
    title: '10.3 Təmiz Kod, PEP 8, Docstrings və Virtual Mühitlər (venv, pip, requirements.txt)',
    summary:
      'PEP 8 üslub qaydaları, funksiyalara docstring yazmaq, təmiz kod prinsipləri (SRP, sabitlər) və real layihələrdə venv, pip və requirements.txt iş axını.',
    estimatedMinutes: 30,
    whyWeLearn:
      'Kod bir dəfə yazılır, amma onlarla dəfə oxunur. İş müsahibələrində və real komandalarda təkcə "işləyən" kod kifayət etmir: adlandırma aydın olmalı, funksiyalar qısa və sənədləşdirilmiş olmalı, layihənin kitabxanaları isə digər layihələrlə toqquşmaması üçün `venv` daxilində izolyasiya edilməlidir.',
    learningObjectives: [
      'PEP 8 adlandırma standartlarını (`snake_case`, `PascalCase`, `UPPER_SNAKE_CASE`) tətbiq etmək',
      'Funksiyalara aydın `docstring` yazmaq və `__doc__` atributundan oxumaq',
      'Tək məsuliyyət (Single Responsibility) və "sehrli ədədlərdən" (magic numbers) qaçmaq prinsiplərini tətbiq etmək',
      '`python -m venv .venv`, `pip install` və `requirements.txt` iş axınını anlamaq',
    ],
    prerequisites: [
      'Modullar və kompüterdə Python quraşdırılması (Dərs 7.2)',
      'Tip işarələri (Dərs 10.1)',
    ],
    simpleExplanationHeading: 'Sadə izah: Təmiz mətbəx və ayrılmış iş masası',
    simpleExplanation:
      '**PEP 8** Python cəmiyyətinin rəsmi üslub bələdçisidir: bütün Python proqramçıları eyni qaydalarla yazdıqda başqasının kodunu oxumaq öz kodunuzu oxumaq qədər asan olur.\n\n**Virtual mühit (`venv`)** isə hər layihə üçün ayrıca qutu kimidir. Təsəvvür edin: 1-ci layihəniz köhnə `django==4.2`, 2-ci layihəniz isə yeni `django==5.1` tələb edir. `venv` olmadan onlar bir-birini pozar; hər layihədə öz `.venv` qovluğunu yaratdıqda heç bir toqquşma baş vermir.',
    analogy: {
      title: 'İki layihə, iki ayrı alət çantası',
      scenario:
        'Elektrik ustası ilə santexnikin alətlərini bir çantaya tökmürsünüz — hər işin öz çantası (`venv`) və siyahısı (`requirements.txt`) olur.',
      code: code(
        'EDV_FAIZI = 0.18  # Sehrli ədəd əvəzinə aydın sabit (UPPER_SNAKE_CASE)',
        '',
        'def edv_elave_et(mebleg: float) -> float:',
        '    """Verilən məbləğə 18% ƏDV əlavə edib yuvarlaqlaşdırılmış dəyəri qaytarır."""',
        '    return round(mebleg * (1 + EDV_FAIZI), 2)',
        '',
        'print(edv_elave_et(100.0))',
        'print(bool(edv_elave_et.__doc__))',
      ),
      expectedOutput: '118.0\nTrue',
      technicalNote:
        'Funksiyanın ilk sətrindəki üçqat dırnaq (`"""..."""`) adi şərh (`#`) deyil — Python onu `funksiya.__doc__` atributunda saxlayır və `help()` əmrində göstərir.',
    },
    technicalHeading: 'Texniki izah: PEP 8, Clean Code və `venv` + `pip` + `requirements.txt`',
    technicalExplanation:
      '**1. PEP 8 əsas qaydaları:**\n- Dəyişən və funksiya adları: `snake_case` (`orta_bal_hesabla`)\n- Sinif adları: `PascalCase` (`BankHesabi`)\n- Sabitlər: `UPPER_SNAKE_CASE` (`MAX_CEHD = 5`)\n- Girinti: həmişə 4 boşluq (Tab deyil); sətir uzunluğu maksimum 79–100 simvol.\n\n**2. Təmiz Kod prinsipləri:**\n- **Tək Məsuliyyət (SRP):** Bir funksiya bir aydın işi görməlidir (həm giriş oxumaq, həm hesablamaq, həm fayla yazmaq hamısı bir funksiyada olmamalıdır).\n- **Sehrli ədədlərdən qaçın:** `x * 0.18` əvəzinə `EDV_FAIZI = 0.18` sabiti istifadə edin.\n\n**3. Terminalda `venv` və `pip` iş axını (lokal kompüter üçün):**\n- Brauzerdəki Pyodide mühiti izolyasiya olunmuş WebAssembly olduğu üçün `venv` və `pip install` əmrləri yalnız lokal kompüter terminalında (VS Code / PowerShell / bash) icra edilir. Aşağıdakı əmrlər real layihəyə başlamağın standart ardıcıllığıdır.',
    syntaxExample: {
      title: 'Lokal terminal əmrləri: venv yaratmaq, aktivləşdirmək və requirements.txt (yalnız lokal terminal)',
      filename: 'terminal_venv_commands.sh',
      code: code(
        '# 1. Layihə qovluğunda virtual mühit yaradın',
        'python -m venv .venv',
        '',
        '# 2. Aktivləşdirin:',
        '# Windows (PowerShell):  .\\.venv\\Scripts\\Activate.ps1',
        '# macOS / Linux:         source .venv/bin/activate',
        '',
        '# 3. Paket quraşdırın və versiyaları qeydə alın',
        'pip install fastapi uvicorn',
        'pip freeze > requirements.txt',
        '',
        '# 4. Başqa kompüterdə bütün paketləri eyni versiya ilə bərpa edin',
        'pip install -r requirements.txt',
      ),
    },
    examples: [
      {
        title: 'Refaktorinq: qarışıq kodu təmiz funksiyalara bölmək',
        filename: 'clean_refactor.py',
        code: code(
          'MINIMUM_KECID_BALI = 51',
          '',
          'def orta_hesabla(ballar: list[int]) -> float:',
          '    """Ballar siyahısının ədədi ortasını qaytarır; boşdursa 0.0."""',
          '    if not ballar:',
          '        return 0.0',
          '    return round(sum(ballar) / len(ballar), 1)',
          '',
          'def kecid_statusu(orta: float) -> str:',
          '    """Orta bala görə tələbənin keçid statusunu qaytarır."""',
          '    return "Keçdi" if orta >= MINIMUM_KECID_BALI else "Kəsildi"',
          '',
          'orta = orta_hesabla([60, 72, 81])',
          'print(orta, kecid_statusu(orta))',
        ),
        expectedOutput: '71.0 Keçdi',
        walkthroughIntro: 'Hər funksiya kiçik, saf (pure) və ayrılıqda test edilə biləndir:',
        steps: [
          { line: 1, note: 'Sabit dəyər faylın yuxarısında açıq adla verilib.' },
          { line: 3, note: '`orta_hesabla` yalnız orta hesablayır, `print()` və ya `input()` çağırmır.' },
          { line: 9, note: '`kecid_statusu` yalnız status qərarı verir — sabah hədd dəyişsə yalnız 1-ci sətir yenilənir.' },
        ],
      },
    ],
    extraNotes: [
      {
        title: 'Brauzer Pyodide mühiti haqqında qeyd',
        text: 'Brauzerdəki Pyodide 0.27.5 izolyasiya olunmuş sandbox olduğu üçün `venv` yaratmaq və internetdən `pip install` etmək əvəzinə, burada təmiz kod refaktorinqi və real `requirements.txt` faylının mətnini analiz edən Python aləti yazacağıq.',
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `.venv` qovluğunu Git repozitoriyasına göndərmək',
        description:
          '`.venv` qovluğu minlərlə fayl və əməliyyat sisteminə məxsus binar fayllar saxlayır — onu Git-ə salmaq olmaz! Yalnız `requirements.txt` paylaşılır və `.venv/` `.gitignore` faylına əlavə olunur.',
        wrongCode: code(
          '# SƏHV YANAŞMA: "requirements.txt" olmadan sabit versiyasız boş sətir oxumaq',
          'setir = "fastapi==0.115.0"',
          'ad, versiya = setir.split("=")  # 3 hissə qaytarır: ValueError!',
        ),
        whyItHappens:
          '`"=="` iki bərabər işarəsi olduğu üçün `.split("=")` 3 element (`["fastapi", "", "0.115.0"]`) qaytarır və 2 dəyişənə açılarkən `ValueError` verir.',
        correctedCode: code(
          'setir = "fastapi==0.115.0"',
          'ad, versiya = setir.split("==", maxsplit=1)',
          'print(ad, versiya)',
        ),
        expectedError: 'ValueError',
      },
    ],
    exercises: [
      {
        title: '`requirements.txt` oxuyucu və paket versiyası analizatoru',
        instructions:
          '`parse_requirements(metn: str) -> dict[str, str]` funksiyasını docstring ilə birlikdə yazın. Funksiya çoxsətirli `requirements.txt` mətnini qəbul edir: boş sətirləri və `#` ilə başlayan şərhləri ötürməli, `paket==versiya` sətirlərini kənar boşluqlarını təmizləyərək paket adını kiçik hərflə açar, versiyanı isə dəyər kimi `dict[str, str]` şəklində qaytarmalıdır (`==` olmayan paket adları üçün dəyər `"latest"` olsun). Girişdə `n` və ardınca `n` sətir verilir; nəticəni açarların əlifba sırası ilə `ad: versiya` şəklində çap edin.',
        starterCode:
          'def parse_requirements(metn: str) -> dict[str, str]:\n    """requirements.txt mətnini paket -> versiya lüğətinə çevirir."""\n    pass\n\nif __name__ == "__main__":\n    n = int(input())\n    setirler = [input() for _ in range(n)]\n    paketler = parse_requirements("\\n".join(setirler))\n    for ad, ver in sorted(paketler.items()):\n        print(f"{ad}: {ver}")\n',
        solutionCode: code(
          'def parse_requirements(metn: str) -> dict[str, str]:',
          '    """requirements.txt mətnini paket -> versiya lüğətinə çevirir."""',
          '    netice: dict[str, str] = {}',
          '    for xam in metn.splitlines():',
          '        setir = xam.strip()',
          '        if not setir or setir.startswith("#"):',
          '            continue',
          '        if "==" in setir:',
          '            ad, ver = setir.split("==", 1)',
          '            netice[ad.strip().lower()] = ver.strip()',
          '        else:',
          '            netice[setir.lower()] = "latest"',
          '    return netice',
          '',
          'if __name__ == "__main__":',
          '    n = int(input())',
          '    setirler = [input() for _ in range(n)]',
          '    paketler = parse_requirements("\\n".join(setirler))',
          '    for ad, ver in sorted(paketler.items()):',
          '        print(f"{ad}: {ver}")',
        ),
        solutionExplanation:
          'Real Python alətlərində konfiqurasiya faylları oxunarkən boş sətirlər, şərhlər (`#`), əlavə boşluqlar və böyük-kiçik hərf fərqləri həmişə təmizlənir.',
        hints: [
          '`metn.splitlines()` mətni sətirlərə bölür.',
          '`if not setir or setir.startswith("#"): continue` ilə şərhləri ötürün.',
        ],
        testCases: [
          {
            label: 'Şərh, boş sətir, sabit versiya və versiyasız paket',
            stdinInput: '4\n# Backend paketləri\nFastAPI==0.115.0\n\npytest',
            expectedStdout: 'fastapi: 0.115.0\npytest: latest',
            assertionCode:
              'assert bool(parse_requirements.__doc__) and parse_requirements("  Flask==3.0.0  \\n# comment") == {"flask": "3.0.0"}',
          },
          {
            label: 'İki sabit paket əlifba sırası ilə',
            stdinInput: '2\nuvicorn==0.30.1\nblack==24.4.2',
            expectedStdout: 'black: 24.4.2\nuvicorn: 0.30.1',
          },
          {
            label: 'Gizli test: yalnız şərhlər və boşluqlar → boş lüğət',
            stdinInput: '2\n# qeyd\n   ',
            expectedStdout: '',
            assertionCode: 'assert parse_requirements("# only comment\\n   \\n") == {}',
            isHidden: true,
          },
        ],
      },
      {
        title: 'Təmiz kod refaktorinqi: PEP 8 sabitləri və docstring ilə vergi kalkulyatoru',
        instructions:
          'Aşağıdakı sabitləri modul səviyyəsində təyin edin: `VERGI_FAIZI = 0.14`, `SOSIAL_FAIZ = 0.03`. İki sənədləşdirilmiş (`docstring`-li) funksiya yazın: `tutulma_hesabla(brut: float) -> float` (`round(brut * (VERGI_FAIZI + SOSIAL_FAIZ), 2)`) və `xalis_maas(brut: float) -> float` (`round(brut - tutulma_hesabla(brut), 2)`). Girişdən `brut` (`float`) oxuyub `xalis_maas(brut)` dəyərini çap edin.',
        starterCode:
          'VERGI_FAIZI = 0.14\nSOSIAL_FAIZ = 0.03\n\ndef tutulma_hesabla(brut: float) -> float:\n    """Ümumi vergi və sosial tutulmanı hesablayır."""\n    pass\n\ndef xalis_maas(brut: float) -> float:\n    """Brüt maaşdan tutulmaları çıxaraq xalis maaşı qaytarır."""\n    pass\n\nif __name__ == "__main__":\n    print(xalis_maas(float(input())))\n',
        solutionCode: code(
          'VERGI_FAIZI = 0.14',
          'SOSIAL_FAIZ = 0.03',
          '',
          'def tutulma_hesabla(brut: float) -> float:',
          '    """Ümumi vergi və sosial tutulmanı hesablayır."""',
          '    return round(brut * (VERGI_FAIZI + SOSIAL_FAIZ), 2)',
          '',
          'def xalis_maas(brut: float) -> float:',
          '    """Brüt maaşdan tutulmaları çıxaraq xalis maaşı qaytarır."""',
          '    return round(brut - tutulma_hesabla(brut), 2)',
          '',
          'if __name__ == "__main__":',
          '    print(xalis_maas(float(input())))',
        ),
        solutionExplanation:
          'Məntiq iki kiçik, sənədləşdirilmiş funksiyaya bölünüb və sehrli ədədlər (`0.14`, `0.03`) sabitlərə çıxarılıb.',
        hints: [
          'Hər iki funksiyanın ilk sətrində docstring (`"""..."""`) saxlayın.',
          '`xalis_maas` daxilində `tutulma_hesabla(brut)` funksiyasını çağırın.',
        ],
        testCases: [
          {
            label: '1000 → 830.0',
            stdinInput: '1000',
            expectedStdout: '830.0',
            assertionCode:
              'assert bool(tutulma_hesabla.__doc__) and bool(xalis_maas.__doc__) and tutulma_hesabla(1000) == 170.0',
          },
          {
            label: '2500 → 2075.0',
            stdinInput: '2500',
            expectedStdout: '2075.0',
          },
          {
            label: 'Gizli test: 0 və kəsr maaş (1234.5)',
            stdinInput: '1234.5',
            expectedStdout: '1024.63',
            assertionCode: 'assert xalis_maas(0) == 0.0 and tutulma_hesabla(200) == 34.0',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: PEP 8 ad yoxlayıcısı',
      problem:
        '`snake_case_dirmi(ad: str) -> bool` funksiyası yazın: ad boş deyilsə, yalnız kiçik ASCII hərf (`a-z`), rəqəm və `_` simvollarından ibarətdirsə və rəqəmlə başlamırsa `True` qaytarsın.',
      solutionCode: code(
        'def snake_case_dirmi(ad: str) -> bool:',
        '    """Adın sadə PEP 8 snake_case qaydasına uyğunluğunu yoxlayır."""',
        '    if not ad or ad[0].isdigit():',
        '        return False',
        '    return all(("a" <= c <= "z") or c.isdigit() or c == "_" for c in ad)',
        '',
        'print(snake_case_dirmi("orta_bal"), snake_case_dirmi("OrtaBal"))',
      ),
      solutionExplanation:
        'Bu cür kiçik yoxlayıcı funksiyalar linter alətlərinin (`ruff`, `flake8`) əsas məntiqini göstərir.',
    },
    quiz: {
      title: '10.3 Quiz: PEP 8, Clean Code, Docstrings və venv/pip',
      description: 'Adlandırma standartları, docstring, virtual mühitlər və requirements.txt biliklərinizi yoxlayın.',
      questions: [
        q4(
          'PEP 8 standartına görə funksiya, sinif və sabit adları uyğun olaraq hansı üslubda yazılmalıdır?',
          '`snake_case`, `PascalCase`, `UPPER_SNAKE_CASE`',
          [
            '`camelCase`, `snake_case`, `PascalCase`',
            '`UPPER_SNAKE_CASE`, `snake_case`, `PascalCase`',
            'Hamısı `snake_case` olmalıdır',
          ],
          'PEP 8-də dəyişən/funksiya `snake_case`, sinif `PascalCase`, modul sabiti isə `UPPER_SNAKE_CASE` yazılır.',
          0,
        ),
        q4(
          'Yeni Python layihəsində virtual mühit yaratmaq və paket siyahısını başqa kompüterdə bərpa etmək üçün əsas əmrlər hansılardır?',
          '`python -m venv .venv` və `pip install -r requirements.txt`',
          [
            '`pip create venv` və `python load requirements.txt`',
            '`venv --install` və `pip save requirements.txt`',
            '`python -m pip delete` və `import requirements`',
          ],
          'Standart modul olan `venv` ilə `python -m venv .venv` mühit yaradır; `pip install -r requirements.txt` isə bütün paketləri siyahıdan quraşdırır.',
          1,
        ),
        tf(
          'Funksiyanın docstring-i adi `#` şərhindən fərqli olaraq icra zamanı `funksiya.__doc__` atributunda saxlanır və `help()` əmrində görünür.',
          true,
          'Doğrudur: `#` şərhləri interpretator tərəfindən atılır, ilk sətirdəki üçqat dırnaq docstring isə funksiyanın metadatasında qalır.',
        ),
        mc(
          'Virtual mühit (`venv`) və `requirements.txt` haqqında aşağıdakılardan hansıları doğrudur?',
          [
            ['Fərqli layihələrin fərqli paket versiyalarını bir-birindən təcrid edir', true],
            ['`pip freeze > requirements.txt` cari mühitdəki paket versiyalarını fayla yazır', true],
            ['`.venv` qovluğu `.gitignore`-a əlavə edilməli, Git-də yalnız `requirements.txt` saxlanmalıdır', true],
            ['`venv` yalnız macOS və Linux-da işləyir, Windows-da dəstəklənmir', false],
          ],
          '`venv` Python standart kitabxanasının hissəsidir və Windows, macOS, Linux-un hamısında tam işləyir.',
        ),
        q4(
          'Təmiz kodda "sehrli ədəd" (magic number) problemi nədir və necə həll olunur?',
          'Kodun içində mənası bilinməyən sərt rəqəm (`0.18`, `86400`) yazmaqdır; bunu adlı sabit (`EDV_FAIZI = 0.18`) ilə əvəz etmək lazımdır',
          [
            'Təsadüfi `random.randint()` ədədləri yaratmaqdır',
            'Tam ədəd əvəzinə `float` istifadə etməkdir',
            'Dövrlərdə `0`-dan başlamaqdır',
          ],
          'İzahsız rəqəmlər oxucunu çaşdırır və dəyişiklik zamanı kodun 5 yerində düzəliş tələb edir; adlı sabit bu problemi aradan qaldırır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      'PEP 8 (`snake_case`, `PascalCase`, `UPPER_SNAKE_CASE`, 4 boşluq) kodun peşəkar oxunaqlılığını təmin edir.',
      'Docstring (`"""..."""`) funksiyanın məqsədini izah edir və `.__doc__` atributunda əlçatan olur.',
      'Real layihələrdə həmişə `python -m venv .venv` yaradın və asılılıqları `requirements.txt` faylında qeydə alın.',
    ],
    completionCriteria: [
      '`parse_requirements` və vergi kalkulyatoru refaktorinq məşqlərini tamamlamaq',
      'Quizi minimum 70% nəticə ilə keçmək',
    ],
    nextLessonConnection:
      'Təmiz və kiçik funksiyalar yazdıqdan sonra onların hər dəyişiklikdə düzgün işlədiyinə əmin olmaq lazımdır — növbəti dərsdə `unittest` ilə avtomatik vahid testləri quracağıq!',
  },

  // ===========================================================================
  // LESSON 10.4 — Unit Testing with unittest
  // ===========================================================================
  {
    moduleId: PY_M10_MODULE_ID,
    sortOrder: 4,
    slug: 'vahid-testleri-unittest-assertions',
    title: '10.4 Vahid Testləri (unittest): TestCase, Assertions və Sərhəd Hallarının Testi',
    summary:
      'Python standart kitabxanasının unittest modulu ilə avtomatlaşdırılmış test sinifləri yazmaq, assertEqual/assertRaises yoxlamaları və Arrange-Act-Assert yanaşması.',
    estimatedMinutes: 35,
    whyWeLearn:
      'Proqramda bir sətri düzəldəndə başqa yerdə gizli xəta (regression) yaratmamağın yeganə etibarlı yolu avtomatik testlərdir. `unittest` Python-un daxili standart test kitabxanasıdır — əlavə heç nə quraşdırmadan həm lokal kompüterdə, həm də birbaşa Kodera brauzer mühitində (Pyodide) işləyir!',
    learningObjectives: [
      '`assert` ifadəsini və `AssertionError` mexanizmini anlamaq',
      '`unittest.TestCase` sinfindən törəyən test sinifləri və `test_*` metodları yazmaq',
      '`assertEqual`, `assertTrue`, `assertFalse`, `assertAlmostEqual` və `assertRaises` istifadə etmək',
      '`setUp()` metodu və Arrange-Act-Assert (AAA) strukturu ilə təmiz testlər qurmaq',
    ],
    prerequisites: [
      'OOP və irsiyyət (`class Sub(Base):`) (Modul 8)',
      'İstisnalar (`try/except`, `raise`) (Dərs 7.4)',
    ],
    simpleExplanationHeading: 'Sadə izah: Hər dəyişiklikdən sonra işləyən avtomatik müfəttiş',
    simpleExplanation:
      'İndiyə qədər yazdığınız funksiyanı yoxlamaq üçün hər dəfə əllə `print()` yazıb gözlə baxırdınız. 50 funksiyalı layihədə bunu əllə etmək qeyri-mümkündür.\n\n**Vahid testi (Unit Test)** hər funksiyanı ayrıca sınaqdan keçirən kiçik avtomatik proqramdır. Bir düymə ilə (və ya `python -m unittest` əmri ilə) 200 test 1 saniyədən az müddətdə işləyir və hansı funksiyanın pozulduğunu dəqiq göstərir.',
    analogy: {
      title: 'Avtomobil zavodunda keyfiyyət yoxlama xətti',
      scenario:
        'Avtomobili satmazdan əvvəl əyləci, işıqları və mühərriki ayrıca sınaqdan keçirirlər. Proqramda da hər funksiyanın normal, sərhəd (0, boş siyahı) və xəta halları ayrıca test metodları ilə yoxlanır.',
      code: code(
        'import io',
        'import unittest',
        '',
        'def bol(a: float, b: float) -> float:',
        '    if b == 0:',
        '        raise ZeroDivisionError("Sıfıra bölmək olmaz")',
        '    return a / b',
        '',
        'class TestBol(unittest.TestCase):',
        '    def test_normal_bolme(self):',
        '        self.assertEqual(bol(10, 2), 5.0)',
        '',
        '    def test_sifira_bolme_xetasi(self):',
        '        with self.assertRaises(ZeroDivisionError):',
        '            bol(10, 0)',
        '',
        'suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestBol)',
        'netice = unittest.TextTestRunner(stream=io.StringIO()).run(suite)',
        'print(netice.wasSuccessful(), netice.testsRun)',
      ),
      expectedOutput: 'True 2',
      technicalNote:
        'Lokal terminalda faylın sonunda `unittest.main()` yazılır və `python -m unittest` ilə işə salınır. Brauzerdə (`Pyodide`) isə `TestLoader` + `TextTestRunner` istifadə etməklə nəticəni birbaşa proqram içindən oxuya bilirik.',
    },
    technicalHeading: 'Texniki izah: `TestCase` metodları, `setUp()` və AAA qaydası',
    technicalExplanation:
      '1. **Adlandırma:** Yalnız `test_` ön şəkilçisi ilə başlayan metodlar `unittest` tərəfindən test kimi icra olunur (`def yoxla(self):` ötürülür!).\n2. **Əsas assertion metodları:**\n   - `self.assertEqual(a, b)` — dəyərlər bərabərdirmi (`==`)\n   - `self.assertAlmostEqual(a, b, places=2)` — kəsr (`float`) ədədləri yuvarlaqlıq fərqi ilə yoxlayır (`0.1 + 0.2` vs `0.3`)\n   - `self.assertTrue(x)` / `self.assertFalse(x)` / `self.assertIsNone(x)`\n   - `with self.assertRaises(ValueError): ...` — kodun gözlənilən xətanı qaldırdığını sübut edir.\n3. **`setUp(self)`:** Hər bir `test_*` metodundan ƏVVƏL avtomatik çağırılır ki, hər test təmiz, təzə obyektlərlə başlasın (testlər bir-birinə təsir etməsin!).\n4. **AAA (Arrange – Act – Assert):** Hazırla → İcra et → Yoxla.',
    syntaxExample: {
      title: '`setUp()` və `assertAlmostEqual` nümunəsi',
      filename: 'test_sebet.py',
      code: code(
        'import io',
        'import unittest',
        '',
        'class Sebet:',
        '    def __init__(self) -> None:',
        '        self.qiymetler: list[float] = []',
        '    def elave_et(self, q: float) -> None:',
        '        if q < 0:',
        '            raise ValueError("Mənfi qiymət olmaz")',
        '        self.qiymetler.append(q)',
        '    def cem(self) -> float:',
        '        return sum(self.qiymetler)',
        '',
        'class TestSebet(unittest.TestCase):',
        '    def setUp(self) -> None:',
        '        self.sebet = Sebet()',
        '',
        '    def test_kesr_cem(self) -> None:',
        '        self.sebet.elave_et(0.1)',
        '        self.sebet.elave_et(0.2)',
        '        self.assertAlmostEqual(self.sebet.cem(), 0.3, places=5)',
        '',
        '    def test_menfi_qiymet_xetasi(self) -> None:',
        '        with self.assertRaises(ValueError):',
        '            self.sebet.elave_et(-5.0)',
        '',
        'suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSebet)',
        'res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)',
        'print(res.wasSuccessful(), res.testsRun)',
      ),
      expectedOutput: 'True 2',
    },
    examples: [
      {
        title: 'Sadə `assert` ilə funksiya yoxlaması',
        filename: 'assert_basics.py',
        code: code(
          'def faktorial(n: int) -> int:',
          '    if n < 0:',
          '        raise ValueError("Mənfi ədəd olmaz")',
          '    cavab = 1',
          '    for i in range(2, n + 1):',
          '        cavab *= i',
          '    return cavab',
          '',
          'assert faktorial(0) == 1',
          'assert faktorial(5) == 120',
          'print("Bütün assert yoxlamaları keçdi!")',
        ),
        expectedOutput: 'Bütün assert yoxlamaları keçdi!',
        walkthroughIntro: '`assert şərt` doğru olduqda səssiz keçir, yanlış olduqda `AssertionError` qaldırır:',
        steps: [
          { line: 9, note: 'Sərhəd halı: `0! == 1`.' },
          { line: 10, note: 'Normal hal: `5! == 120`.' },
        ],
      },
    ],
    mistakes: [
      {
        title: 'Səhv: `assertRaises` blokunu `with` olmadan funksiyanı birbaşa çağırmaq',
        description:
          '`self.assertRaises(ValueError, int("abc"))` yazdıqda `int("abc")` `assertRaises`-ə çatmadan dərhal çökməyə səbəb olur!',
        wrongCode: code(
          'import unittest',
          't = unittest.TestCase()',
          't.assertRaises(ValueError, int("abc"))',
        ),
        whyItHappens:
          'Python əvvəlcə arqumentləri hesablayır — `int("abc")` dərhal icra olunur və `assertRaises` onu tuta bilmir.',
        correctedCode: code(
          'import unittest',
          't = unittest.TestCase()',
          'with t.assertRaises(ValueError):',
          '    int("abc")',
          'print("Xəta düzgün tutuldu")',
        ),
        expectedError: 'ValueError',
      },
    ],
    exercises: [
      {
        title: '`unittest.TestCase` ilə parol yoxlayıcısı testi',
        instructions:
          'Sizə `parol_gucludurmu(parol: str) -> bool` funksiyası verilib: uzunluq ən az 8 olmalı, içində ən az 1 rəqəm və ən az 1 böyük hərf olmalıdır; əgər `parol` `str` deyilsə `TypeError` qaldırır. `TestParol(unittest.TestCase)` sinfi yaradın və ən az 3 `test_*` metodu yazın: (1) güclü parolun `True` qaytarması, (2) zəif parolların (qısa, rəqəmsiz, böyük hərfsiz) `False` qaytarması, (3) `str` olmayan girişdə (`12345678`) `assertRaises(TypeError)` yoxlaması. Sonda test paketini `TextTestRunner` ilə işlədib `res.wasSuccessful()` dəyərini çap edin.',
        starterCode:
          'import io\nimport unittest\n\ndef parol_gucludurmu(parol: str) -> bool:\n    if not isinstance(parol, str):\n        raise TypeError("Parol mətn olmalıdır")\n    if len(parol) < 8:\n        return False\n    reqem_var = any(c.isdigit() for c in parol)\n    boyuk_var = any(c.isupper() for c in parol)\n    return reqem_var and boyuk_var\n\nclass TestParol(unittest.TestCase):\n    # Ən az 3 test_* metodu yazın\n    pass\n\nif __name__ == "__main__":\n    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestParol)\n    res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)\n    print(res.wasSuccessful())\n',
        solutionCode: code(
          'import io',
          'import unittest',
          '',
          'def parol_gucludurmu(parol: str) -> bool:',
          '    if not isinstance(parol, str):',
          '        raise TypeError("Parol mətn olmalıdır")',
          '    if len(parol) < 8:',
          '        return False',
          '    reqem_var = any(c.isdigit() for c in parol)',
          '    boyuk_var = any(c.isupper() for c in parol)',
          '    return reqem_var and boyuk_var',
          '',
          'class TestParol(unittest.TestCase):',
          '    def test_guclu_parol(self) -> None:',
          '        self.assertTrue(parol_gucludurmu("Kodera2026"))',
          '',
          '    def test_zeif_parollar(self) -> None:',
          '        self.assertFalse(parol_gucludurmu("Ab1"))',
          '        self.assertFalse(parol_gucludurmu("kodera2026"))',
          '        self.assertFalse(parol_gucludurmu("KoderaAz"))',
          '',
          '    def test_tip_xetasi(self) -> None:',
          '        with self.assertRaises(TypeError):',
          '            parol_gucludurmu(12345678)',
          '',
          'if __name__ == "__main__":',
          '    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestParol)',
          '    res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)',
          '    print(res.wasSuccessful())',
        ),
        solutionExplanation:
          'Üç test metodu funksiyanın müsbət, mənfi (sərhəd) və istisna yollarının hamısını yoxlayır. Gizli test həm də sizin `TestParol` sinfinizin zədəli (buggy) funksiyanı tuta bildiyini sınaqdan keçirir!',
        hints: [
          'Metod adları mütləq `test_` ilə başlamalıdır (`test_guclu`, `test_zeif`, `test_tip_xetasi`).',
          'Xəta testi üçün `with self.assertRaises(TypeError): parol_gucludurmu(12345678)` yazın.',
        ],
        testCases: [
          {
            label: 'TestParol sinfində ən az 3 test işləyir və hamısı keçir',
            stdinInput: '',
            expectedStdout: 'True',
            assertionCode:
              's = unittest.defaultTestLoader.loadTestsFromTestCase(TestParol); r = unittest.TextTestRunner(stream=io.StringIO()).run(s); assert r.testsRun >= 3 and r.wasSuccessful()',
          },
          {
            label: 'Gizli test: TestParol sinfi zədəli funksiyanı (həmişə True qaytaran) uğurla tutmalıdır',
            stdinInput: '',
            expectedStdout: 'True',
            assertionCode:
              '_orig = parol_gucludurmu\nglobals()["parol_gucludurmu"] = lambda p: True\ntry:\n    s2 = unittest.defaultTestLoader.loadTestsFromTestCase(TestParol)\n    r2 = unittest.TextTestRunner(stream=io.StringIO()).run(s2)\n    assert not r2.wasSuccessful(), "Testləriniz səhv funksiyanı tutmadı!"\nfinally:\n    globals()["parol_gucludurmu"] = _orig',
            isHidden: true,
          },
        ],
      },
      {
        title: 'TDD: `Kassa` sinfi və onun `TestKassa` vahid testləri',
        instructions:
          '`Kassa` sinfi yazın: `elave_et(self, qiymet: float)` (mənfidirsə `ValueError` qaldırır), `endirim_tetbiq_et(self, faiz: float)` (`0 <= faiz <= 100` deyilsə `ValueError` qaldırır, yekunu hesablayıb `round(..., 2)` qaytarır). Sonra `TestKassa(unittest.TestCase)` sinfi yazıb `setUp()` və ən az 2 `test_*` metodu əlavə edin. `main` blokunda testləri işlədib `f"OK:{res.testsRun >= 2 and res.wasSuccessful()}"` çap edin.',
        starterCode:
          'import io\nimport unittest\n\nclass Kassa:\n    def __init__(self) -> None:\n        self.mebleg = 0.0\n\n    def elave_et(self, qiymet: float) -> None:\n        pass\n\n    def endirim_tetbiq_et(self, faiz: float) -> float:\n        pass\n\nclass TestKassa(unittest.TestCase):\n    def setUp(self) -> None:\n        self.kassa = Kassa()\n    # test_* metodlarını yazın\n\nif __name__ == "__main__":\n    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestKassa)\n    res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)\n    print(f"OK:{res.testsRun >= 2 and res.wasSuccessful()}")\n',
        solutionCode: code(
          'import io',
          'import unittest',
          '',
          'class Kassa:',
          '    def __init__(self) -> None:',
          '        self.mebleg = 0.0',
          '',
          '    def elave_et(self, qiymet: float) -> None:',
          '        if qiymet < 0:',
          '            raise ValueError("Qiymət mənfi ola bilməz")',
          '        self.mebleg += qiymet',
          '',
          '    def endirim_tetbiq_et(self, faiz: float) -> float:',
          '        if not (0 <= faiz <= 100):',
          '            raise ValueError("Faiz 0–100 aralığında olmalıdır")',
          '        return round(self.mebleg * (1 - faiz / 100), 2)',
          '',
          'class TestKassa(unittest.TestCase):',
          '    def setUp(self) -> None:',
          '        self.kassa = Kassa()',
          '',
          '    def test_hesablama(self) -> None:',
          '        self.kassa.elave_et(60.0)',
          '        self.kassa.elave_et(40.0)',
          '        self.assertAlmostEqual(self.kassa.endirim_tetbiq_et(15), 85.0)',
          '',
          '    def test_xetali_girisler(self) -> None:',
          '        with self.assertRaises(ValueError):',
          '            self.kassa.elave_et(-1.0)',
          '        with self.assertRaises(ValueError):',
          '            self.kassa.endirim_tetbiq_et(120)',
          '',
          'if __name__ == "__main__":',
          '    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestKassa)',
          '    res = unittest.TextTestRunner(stream=io.StringIO()).run(suite)',
          '    print(f"OK:{res.testsRun >= 2 and res.wasSuccessful()}")',
        ),
        solutionExplanation:
          '`setUp()` hər testə təzə `Kassa()` verir; `Kassa` isə biznes qaydalarını `ValueError` ilə qoruyur.',
        hints: [
          '`if not (0 <= faiz <= 100): raise ValueError(...)` ilə yanlış endirim faizlərini bloklayın.',
          '`assertAlmostEqual` və `assertRaises(ValueError)` istifadə edin.',
        ],
        testCases: [
          {
            label: 'Kassa + TestKassa keçir',
            stdinInput: '',
            expectedStdout: 'OK:True',
            assertionCode:
              'k = Kassa(); k.elave_et(200); assert k.endirim_tetbiq_et(25) == 150.0 and k.endirim_tetbiq_et(0) == 200.0',
          },
          {
            label: 'Gizli test: mənfi qiymət və 105% endirim ValueError qaldırmalıdır',
            stdinInput: '',
            expectedStdout: 'OK:True',
            assertionCode:
              'k = Kassa()\nfor bad in (-0.1, -50):\n    try:\n        k.elave_et(bad)\n        raise AssertionError("Mənfi qiymət rədd edilmədi")\n    except ValueError:\n        pass\nfor bad_p in (-1, 101):\n    try:\n        k.endirim_tetbiq_et(bad_p)\n        raise AssertionError("Səhv faiz rədd edilmədi")\n    except ValueError:\n        pass',
            isHidden: true,
          },
        ],
      },
    ],
    challenge: {
      title: 'Müstəqil tapşırıq: `setUp` ilə siyahı əməliyyatlarını təcrid etmək',
      problem:
        '`TestSiyahi(unittest.TestCase)` sinfində `setUp()` metodu `self.data = [1, 2]` yaratsın, iki ayrı test metodu `self.data.append(...)` etsə belə hər testdə uzunluğun `3` olduğunu sübut etsin.',
      solutionCode: code(
        'import io, unittest',
        '',
        'class TestSiyahi(unittest.TestCase):',
        '    def setUp(self) -> None:',
        '        self.data = [1, 2]',
        '    def test_bir(self) -> None:',
        '        self.data.append(3)',
        '        self.assertEqual(len(self.data), 3)',
        '    def test_iki(self) -> None:',
        '        self.data.append(4)',
        '        self.assertEqual(len(self.data), 3)',
        '',
        's = unittest.defaultTestLoader.loadTestsFromTestCase(TestSiyahi)',
        'r = unittest.TextTestRunner(stream=io.StringIO()).run(s)',
        'print(r.wasSuccessful(), r.testsRun)',
      ),
      solutionExplanation:
        '`setUp()` hər testdən əvvəl yenidən işlədiyi üçün testlər bir-birinin vəziyyətini çirkləndirmir.',
    },
    quiz: {
      title: '10.4 Quiz: unittest və Vahid Testləri',
      description: 'TestCase, assertion metodları, setUp və assertRaises biliklərinizi yoxlayın.',
      questions: [
        q4(
          '`unittest.TestCase` sinfində yazılmış bir metodun test kimi avtomatik icra olunması üçün adı nə ilə başlamalıdır?',
          '`test_` ön şəkilçisi ilə (məsələn `test_elave_et`)',
          [
            '`check_` ön şəkilçisi ilə',
            '`verify_` ön şəkilçisi ilə',
            'Adın heç bir əhəmiyyəti yoxdur',
          ],
          '`unittest` test yükləyicisi (TestLoader) yalnız adı `test` ilə başlayan metodları avtomatik aşkarlayıb icra edir.',
          0,
        ),
        q4(
          'Kəsr ədədlərin hesablanmasını (`0.1 + 0.2` ilə `0.3`) etibarlı müqayisə etmək üçün `unittest`-də hansı metod tövsiyə olunur?',
          '`self.assertAlmostEqual(0.1 + 0.2, 0.3)`',
          [
            '`self.assertIs(0.1 + 0.2, 0.3)`',
            '`self.assertRaises(0.3)`',
            '`self.assertIn(0.1, 0.3)`',
          ],
          'İkilik kəsr dəqiqliyi səbəbilə `0.1 + 0.2 == 0.3` `False` verir; `assertAlmostEqual` kiçik yuvarlaqlıq fərqinə icazə verərək düzgün yoxlayır.',
          1,
        ),
        tf(
          '`setUp(self)` metodu test sinfi üçün cəmi bir dəfə yox, hər bir `test_*` metodundan əvvəl ayrıca çağırılır.',
          true,
          'Doğrudur: bu, testlərin bir-birindən tam təcrid olunmasını (isolation) təmin edir.',
        ),
        mc(
          'Aşağıdakı `unittest` yoxlamalarından hansıları DÜZGÜN yazılıb?',
          [
            ['`with self.assertRaises(ZeroDivisionError): 1 / 0`', true],
            ['`self.assertEqual(len([1, 2]), 2)`', true],
            ['`self.assertIsNone(None)`', true],
            ['`self.assertRaises(ValueError, int("abc"))`', false],
          ],
          '`self.assertRaises(ValueError, int("abc"))` səhvdir, çünki `int("abc")` dərhal çağırılıb xəta verir; düzgün forma `with self.assertRaises(ValueError): int("abc")` və ya `self.assertRaises(ValueError, int, "abc")`-dir.',
        ),
        q4(
          'Testdə yalnız normal girişləri deyil, həm də boş siyahı, `0`, mənfi ədəd və xəta hallarını yoxlamaq niyə vacibdir?',
          'Real xətaların böyük hissəsi məhz sərhəd (edge case) və gözlənilməz girişlərdə baş verir',
          [
            'Python normal girişləri test etməyə icazə vermir',
            'Sərhəd testləri proqramın icra sürətini 2 dəfə artırır',
            '`unittest` ən az 10 test olmadan işləmir',
          ],
          'Sıfıra bölmə, boş siyahıda `min()` və ya sərhəd şərti (`>` əvəzinə `>=`) kimi xətalar yalnız sərhəd testləri ilə vaxtında aşkarlanır.',
          2,
        ),
      ],
    },
    keyTakeaways: [
      '`unittest.TestCase` ilə yazılmış `test_*` metodları kod dəyişdikcə xətaları saniyələr içində tutur.',
      '`assertAlmostEqual` kəsr ədədlər, `with self.assertRaises(...)` isə istisna testləri üçün vacibdir.',
      '`setUp()` hər testdən əvvəl təmiz başlanğıc vəziyyəti quraraq test izolyasiyasını qoruyur.',
    ],
    completionCriteria: [
      '`TestParol` və `Kassa`/`TestKassa` məşqlərini bütün görünən və gizli testlərdən keçirmək',
      'Quizi minimum 70% nəticə ilə tamamlamaq',
    ],
    nextLessonConnection:
      'Modul 10-da kod keyfiyyəti və test mədəniyyətini qazandıq. İndi Modul 11-də Python-un daxili mexanizmlərinə: iteratorlar, generatorlar, dekoratorlar, kontekst menecerləri və standart kitabxanaya dərindən daxil olacağıq!',
  },
];

export function buildPythonModule10(): ModuleContentBundle {
  return compilePedagogicalModule(SPECS);
}
