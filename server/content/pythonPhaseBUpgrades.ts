import type { AdminQuiz, LessonItem } from '../../src/shared/types/domain.js';
import type { SeedExercise } from './initialSeed.js';

type QuizQuestion = AdminQuiz['questions'][number];
type TestCase = SeedExercise['test_cases'][number];
import { deterministicUuid, type ModuleContentBundle } from './pedagogicalBuilder.js';
import { PHASE_B_QUIZ_UPGRADES_M3_M5, type LessonQuizUpgrade } from './pythonPhaseBQuizzesA.js';
import { PHASE_B_QUIZ_UPGRADES_M6_M9 } from './pythonPhaseBQuizzesB.js';

const ALL_PHASE_B_QUIZ_UPGRADES: Record<string, LessonQuizUpgrade> = {
  ...PHASE_B_QUIZ_UPGRADES_M3_M5,
  ...PHASE_B_QUIZ_UPGRADES_M6_M9,
};

interface HiddenTestSpec {
  label: string;
  stdinInput: string;
  expectedStdout: string;
  assertionCode?: string | null;
}

/**
 * Tailored hidden edge-case tests for every M3–M9 exercise that previously had 0 hidden tests.
 * Keyed by `${lessonSlug}::${exerciseTitle}` so existing exercise/test-case IDs stay 100% intact.
 */
const PHASE_B_HIDDEN_TESTS: Record<string, HiddenTestSpec> = {
  'daxili-sertler-ve-sertlerin-sirasi::Müsbət, mənfi, yoxsa sıfır?': {
    label: 'Gizli test: -100 → Mənfi',
    stdinInput: '-100',
    expectedStdout: 'Mənfi',
  },
  'for-dovru-giris::1-dən N-ə qədər çap et': {
    label: 'Gizli test: N = 4',
    stdinInput: '4',
    expectedStdout: '1\n2\n3\n4',
  },
  'for-dovru-giris::Geriyə sayım': {
    label: 'Gizli test: N = 4',
    stdinInput: '4',
    expectedStdout: '4\n3\n2\n1\nBaşladı!',
  },
  'for-dovru-giris::1-dən N-ə qədər cüt ədədlərin cəmi': {
    label: 'Gizli test: N = 10 → 30',
    stdinInput: '10',
    expectedStdout: '30',
  },
  'for-dovru-giris::Sait hərfləri say': {
    label: 'Gizli test: proqramlaşdırma → 5',
    stdinInput: 'proqramlaşdırma',
    expectedStdout: '5',
  },
  'while-dovru::while ilə geriyə sayım': {
    label: 'Gizli test: N = 5',
    stdinInput: '5',
    expectedStdout: '5\n4\n3\n2\n1\nStart',
  },
  'while-dovru::0 yazılana qədər ədədləri topla': {
    label: 'Gizli test: 12, -5, 8, 0 → 15',
    stdinInput: '12\n-5\n8\n0',
    expectedStdout: '15',
  },
  'while-dovru::Ədədin rəqəmlərini say': {
    label: 'Gizli test: 987654 → 6',
    stdinInput: '987654',
    expectedStdout: '6',
  },
  'while-dovru::Ən böyük ədədi tap': {
    label: 'Gizli test: yalnız mənfi ədədlər (-10, -3, -25, 0) → -3',
    stdinInput: '-10\n-3\n-25\n0',
    expectedStdout: '-3',
  },
  'kortejler-tuple-ve-coxluqlar-set::Kortej açılışı ilə ən uzaq nöqtə': {
    label: 'Gizli test: (0,-6), (4,4), (2,-5) → (0, -6)',
    stdinInput: '3\n0 -6\n4 4\n2 -5',
    expectedStdout: '(0, -6)',
  },
  'lugetler-dict-acar-deyer::Mağaza sifarişinin ümumi məbləği': {
    label: 'Gizli test: çörək 4 + süd 2 + banan 10 → 10',
    stdinInput: '3\nçörək 4\nsüd 2\nbanan 10',
    expectedStdout: '10',
  },
  'ic-ice-melumat-strukturlari-ve-modul-5-layihe::2x2 cədvəlin (matrisin) bütün ədədlərinin cəmi': {
    label: 'Gizli test: mənfi və müsbət ədədlərin cəmi 0',
    stdinInput: '-3 -7\n4 6',
    expectedStdout: '0',
  },
  'funksiyalar-def-parametr-return::Düzbucaqlının sahəsi funksiyası': {
    label: 'Gizli test: 7 və 9 → 63 (+ funksiya yoxlaması)',
    stdinInput: '7\n9',
    expectedStdout: '63',
    assertionCode: 'assert sahe(12, 4) == 48 and sahe(0, 99) == 0',
  },
  'funksiyalar-def-parametr-return::Cütdürmü? (bool qaytaran funksiya)': {
    label: 'Gizli test: 0 və mənfi ədədlər',
    stdinInput: '0',
    expectedStdout: 'True',
    assertionCode: 'assert cutdur(0) is True and cutdur(-6) is True and cutdur(-3) is False',
  },
  'funksiyalar-def-parametr-return::Siyahıdakı cüt ədədlərin cəmi funksiyası': {
    label: 'Gizli test: mənfi və boş siyahı halları',
    stdinInput: '-4 3 10 7 2',
    expectedStdout: '8',
    assertionCode: 'assert cut_cem([]) == 0 and cut_cem([-2, 4, 5]) == 2',
  },
  'arqumentler-movqe-acar-soz-default::Endirimli qiymət funksiyası (default parametr)': {
    label: 'Gizli test: 400 → 360.0 və 300.0',
    stdinInput: '400',
    expectedStdout: '360.0\n300.0',
    assertionCode: 'assert endirimli_qiymet(200, faiz=0) == 200.0 and endirimli_qiymet(50, 20) == 40.0',
  },
  'arqumentler-movqe-acar-soz-default::Tam bölmə və qalığı birlikdə qaytar': {
    label: 'Gizli test: 25 və 4 → Tam: 6, Qalıq: 1',
    stdinInput: '25\n4',
    expectedStdout: 'Tam: 6, Qalıq: 1',
    assertionCode: 'assert bol_ve_qaliq(7, 10) == (0, 7)',
  },
  'arqumentler-movqe-acar-soz-default::Siyahı statistikası (cəm, min, maks)': {
    label: 'Gizli test: mənfi ədədlərlə statistika',
    stdinInput: '-5 0 12 -2',
    expectedStdout: '5 -5 12',
    assertionCode: 'assert statistika([-3, -1, -9]) == (-13, -9, -1)',
  },
  'deyisen-gorunus-sahesi-scope-lambda-rekursiya::Sözləri uzunluğuna görə sırala (lambda)': {
    label: 'Gizli test: azerbaycan dil kodu a',
    stdinInput: 'azerbaycan dil kodu a',
    expectedStdout: 'a dil kodu azerbaycan',
  },
  'deyisen-gorunus-sahesi-scope-lambda-rekursiya::Rekursiya ilə rəqəmlərin cəmi': {
    label: 'Gizli test: 9999 → 36 (+ sərhəd halları)',
    stdinInput: '9999',
    expectedStdout: '36',
    assertionCode: 'assert reqem_cemi(10005) == 6 and reqem_cemi(0) == 0',
  },
  'modul-6-layihe-funksional-cek-hesablayici::Modul 6 Layihəsi: Sifariş və Çek Hesablayıcı': {
    label: 'Gizli test: sərhəd 100 AZN + VIP → 85.0',
    stdinInput: '100\nvip',
    expectedStdout: '85.0',
    assertionCode: 'assert yekun_hesabla([40, 60], vip=False) == 90.0 and yekun_hesabla([25, 25], vip=False) == 50.0',
  },
  'modullar-import-standart-kitabxana::JSON sətirindən qiymət hesablamaq': {
    label: 'Gizli test: Dəftər 4 * 7 → Dəftər: 28',
    stdinInput: '{"ad": "Dəftər", "qiymet": 4, "say": 7}',
    expectedStdout: 'Dəftər: 28',
  },
  'fayllarla-islemek-open-with-oxuma-yazma::Fayla yaz və sətir sayını oxu': {
    label: 'Gizli test: tək sətirli fayl',
    stdinInput: '1\nYalnızBir',
    expectedStdout: '1\nYalnızBir',
  },
  'fayllarla-islemek-open-with-oxuma-yazma::Xərclər faylından ümumi məbləği hesabla': {
    label: 'Gizli test: 4 xərc → 20',
    stdinInput: '4\nKitab 12\nÇay 3\nMetro 1\nQələm 4',
    expectedStdout: '20',
  },
  'esas-alqoritmler-ve-mesele-helli::Xətti axtarış: hədəfin ilk indeksini tap': {
    label: 'Gizli test: təkrarlanan elementdə ilk indeks (0) və boş siyahı',
    stdinInput: '7 7 7\n7',
    expectedStdout: '0',
    assertionCode: 'assert xetti_axtar([], 5) == -1 and xetti_axtar([9, 3, 9], 9) == 0',
  },
  'oop-sinifler-obyektler-init-metodlar::Duzbucaqli sinfi (sahe və perimetr metodları)': {
    label: 'Gizli test: 7 və 7 kvadrat → 49 28',
    stdinInput: '7\n7',
    expectedStdout: '49 28',
    assertionCode: 'r = Duzbucaqli(1, 9); assert r.sahe() == 9 and r.perimetr() == 20',
  },
  'oop-sinifler-obyektler-init-metodlar::Sayğac (Counter) sinfi': {
    label: 'Gizli test: N = 3 və sifirla() davranışı',
    stdinInput: '3',
    expectedStdout: '3',
    assertionCode: 'c = Saygac(); c.artir(); c.artir(); assert c.deyer == 2; c.sifirla(); assert c.deyer == 0',
  },
  'oop-kapsulyasiya-irsiyyet-polimorfizm::Modul 8 Layihəsi: BankHesabi sinfi və əməliyyatlar': {
    label: 'Gizli test: mənfi yatırım, 0 çıxarış və tam balansı çəkmək',
    stdinInput: 'Nigar 200\n4\nyatir -50\ncek 0\ncek 200\nyatir 15',
    expectedStdout: 'Nigar: 15',
    assertionCode: 'b = BankHesabi("K", 100); b.yatir(-10); assert b.balans() == 100 and b.cek(100) is True and b.balans() == 0',
  },
  'oop-kapsulyasiya-irsiyyet-polimorfizm::İrsiyyət və Polimorfizm: İşçi və Menecer maaşı': {
    label: 'Gizli test: irsiyyət yoxlaması (isinstance) və bonuslu maaş',
    stdinInput: 'Ləman 1800 350',
    expectedStdout: '2150',
    assertionCode: 'm = Menecer("X", 900, 150); assert isinstance(m, Isci) and m.gelir() == 1050',
  },
  'muasir-python-comprehension-enumerate-zip::Tək ədədlərin kvadratları (List Comprehension)': {
    label: 'Gizli test: mənfi və sıfır daxil → [9, 49]',
    stdinInput: '-3 -2 0 7',
    expectedStdout: '[9, 49]',
  },
  'muasir-python-comprehension-enumerate-zip::İki siyahını zip() ilə birləşdir': {
    label: 'Gizli test: 3 tələbənin nömrələnmiş siyahısı',
    stdinInput: 'Nigar Orxan Tural\n77 84 91',
    expectedStdout: '1. Nigar: 77\n2. Orxan: 84\n3. Tural: 91',
  },
  'praktik-layihe-kontakt-meneceri::Layihə: İnteraktiv Kontakt Meneceri': {
    label: 'Gizli test: nömrə yeniləmə və son kontaktı silmə',
    stdinInput: 'elave Aysel 111\nelave Aysel 999\naxtar Aysel\nsil Aysel\nhamisi\ncixis',
    expectedStdout: 'Saxlanıldı: Aysel\nSaxlanıldı: Aysel\nAysel: 999\nSilindi: Aysel\nKitabça boşdur',
  },
  'yekun-buraxilis-layihesi-capstone::Yekun Buraxılış Layihəsi (Capstone): Kodera Akademiya Analitika Sistemi': {
    label: 'Gizli test: mənfi balın süzülməsi, sərhəd 51.0/85.0 və boş tələbə',
    stdinInput: '5\nTural -5\nTural 50\nTural 52\nSamir 85\nSamir abc',
    expectedStdout: 'Tural: orta=51.0, status=Keçdi\nSamir: orta=85.0, status=Əlaçı\nLider: Samir',
    assertionCode: 't = Telebe("Bos"); assert t.orta_bal() == 0.0 and t.status() == "Kəsildi"',
  },
};

function upgradeQuizzes(quizzes: AdminQuiz[], lessonById: Map<string, LessonItem>): AdminQuiz[] {
  return quizzes.map((quiz) => {
    const lesson = lessonById.get(quiz.lesson_id);
    if (!lesson) return quiz;
    const upgrade = ALL_PHASE_B_QUIZ_UPGRADES[lesson.slug];
    if (!upgrade) return quiz;

    const upgradedExisting: QuizQuestion[] = quiz.questions.map((q, idx) => {
      const qNum = idx + 1;
      const replacedPrompt = upgrade.promptReplacements?.[qNum];
      const fourthOptText = upgrade.fourthOptions[qNum];

      const options = [...q.options];
      if (fourthOptText && q.question_type === 'single_choice' && options.length === 3) {
        options.push({
          id: deterministicUuid(`phaseb-opt4:${q.id}`),
          question_id: q.id,
          option_text: fourthOptText,
          is_correct: false,
          sort_order: 4,
        });
      }

      return {
        ...q,
        prompt: replacedPrompt ?? q.prompt,
        options,
      };
    });

    const baseCount = upgradedExisting.length;
    const appended: QuizQuestion[] = upgrade.addedQuestions.map((spec, idx) => {
      const sortOrder = baseCount + idx + 1;
      const qId = deterministicUuid(`phaseb-q:${lesson.slug}:${sortOrder}`);
      return {
        id: qId,
        quiz_id: quiz.id,
        question_type: spec.questionType ?? 'single_choice',
        prompt: spec.prompt,
        code_snippet: spec.codeSnippet ?? null,
        code_language: spec.codeSnippet ? 'python' : null,
        explanation: spec.explanation,
        points: 1,
        sort_order: sortOrder,
        options: spec.options.map((opt, optIdx) => ({
          id: deterministicUuid(`phaseb-opt:${lesson.slug}:${sortOrder}:${optIdx + 1}`),
          question_id: qId,
          option_text: opt.text,
          is_correct: opt.isCorrect,
          sort_order: optIdx + 1,
        })),
      };
    });

    return {
      ...quiz,
      questions: [...upgradedExisting, ...appended],
    };
  });
}

function upgradeExercises(
  exercises: SeedExercise[],
  lessonById: Map<string, LessonItem>,
): SeedExercise[] {
  return exercises.map((ex) => {
    const lesson = lessonById.get(ex.lesson_id);
    if (!lesson) return ex;
    const key = `${lesson.slug}::${ex.title}`;
    const hidden = PHASE_B_HIDDEN_TESTS[key];
    if (!hidden) return ex;

    const nextSort = ex.test_cases.length + 1;
    const newCase: TestCase = {
      id: deterministicUuid(`phaseb-hidden-tc:${ex.id}:${nextSort}`),
      exercise_id: ex.id,
      label: hidden.label,
      stdin_input: hidden.stdinInput,
      expected_stdout: hidden.expectedStdout,
      assertion_code: hidden.assertionCode ?? null,
      is_hidden: true,
      sort_order: nextSort,
    };

    return {
      ...ex,
      test_cases: [...ex.test_cases, newCase],
    };
  });
}

/**
 * Applies Phase B quiz diversification (4 options, non-repetitive prompts, 5–6 multi-type questions)
 * and hidden edge-case test additions to Modules 3–9 while preserving every existing UUID.
 */
export function applyPhaseBUpgrades(bundle: ModuleContentBundle): ModuleContentBundle {
  const lessonById = new Map<string, LessonItem>();
  for (const lesson of bundle.lessons) {
    lessonById.set(lesson.id, lesson);
  }
  return {
    ...bundle,
    exercises: upgradeExercises(bundle.exercises, lessonById),
    quizzes: upgradeQuizzes(bundle.quizzes, lessonById),
  };
}
