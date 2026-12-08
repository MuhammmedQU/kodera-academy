import type {
  AdminQuiz,
  LessonContentBlock,
  LessonItem,
} from '../../src/shared/types/domain.js';
import type { SeedExercise } from './initialSeed.js';
import type { ModuleContentBundle } from './pythonModule1.js';
import { deterministicUuid } from './pedagogicalBuilder.js';

const NOW = '2026-11-24T00:00:00.000Z';

export const PY_M2_IDS = {
  MOD_2: '20000000-0000-4000-8000-000000000002',
  LES_2_1: '30000000-0000-4000-8000-000000000005',
  LES_2_2: '30000000-0000-4000-8000-000000000006',
  LES_2_3: '30000000-0000-4000-8000-000000000007',
  LES_2_4: '30000000-0000-4000-8000-000000000008',

  // Original preserved exercise IDs
  EX_2_1: '40000000-0000-4000-8000-000000000004',
  EX_2_2: '40000000-0000-4000-8000-000000000005',
  EX_2_3: '40000000-0000-4000-8000-000000000006',
  EX_2_4: '40000000-0000-4000-8000-000000000007',

  // Additive Phase A exercise IDs
  EX_2_1_B: deterministicUuid('phaseA:ex:2.1:b'),
  EX_2_2_B: deterministicUuid('phaseA:ex:2.2:b'),
  EX_2_2_C: deterministicUuid('phaseA:ex:2.2:c'),
  EX_2_3_B: deterministicUuid('phaseA:ex:2.3:b'),
  EX_2_3_C: deterministicUuid('phaseA:ex:2.3:c'),
  EX_2_4_WARMUP: deterministicUuid('phaseA:ex:2.4:warmup'),

  // Original preserved quiz IDs
  QUIZ_2_1: '50000000-0000-4000-8000-000000000021',
  QUIZ_2_2: '50000000-0000-4000-8000-000000000022',
  QUIZ_2_3: '50000000-0000-4000-8000-000000000023',
  QUIZ_2_4: '50000000-0000-4000-8000-000000000024',
} as const;

function makeQuestion(
  quizId: string,
  key: string,
  sortOrder: number,
  questionType: 'single_choice' | 'multiple_choice' | 'true_false',
  prompt: string,
  explanation: string,
  opts: Array<[string, boolean]>,
  codeSnippet: string | null = null,
) {
  const qId = deterministicUuid(`phaseA:q:${key}`);
  return {
    id: qId,
    quiz_id: quizId,
    question_type: questionType,
    prompt,
    code_snippet: codeSnippet,
    code_language: codeSnippet ? 'python' : null,
    explanation,
    points: 1,
    sort_order: sortOrder,
    options: opts.map(([text, isCorrect], idx) => ({
      id: deterministicUuid(`phaseA:opt:${key}:${idx + 1}`),
      question_id: qId,
      option_text: text,
      is_correct: isCorrect,
      sort_order: idx + 1,
    })),
  };
}

export function buildPythonModule2(): ModuleContentBundle {
  const lessons: LessonItem[] = [
    {
      id: PY_M2_IDS.LES_2_1,
      module_id: PY_M2_IDS.MOD_2,
      slug: 'istifadeciden-melumat-almaq-input',
      title: '2.1 İstifadəçidən məlumat almaq: input()',
      summary:
        'Proqramı interaktiv etmək: istifadəçinin adını soruşmaq, cavabı dəyişəndə saxlamaq və fərdi salamlaşma yaratmaq.',
      estimated_minutes: 16,
      sort_order: 1,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M2_IDS.LES_2_2,
      module_id: PY_M2_IDS.MOD_2,
      slug: 'riyazi-emeliyyatlar-ve-cevirmeler',
      title: '2.2 Hesablamalar və int() / float() çevirmələri',
      summary:
        'input() həmişə mətn qaytarır! Onu necə ədədə çeviririk və Python-da toplama, çıxma, vurma, bölmə ilə real kalkulyator yazırıq.',
      estimated_minutes: 22,
      sort_order: 2,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M2_IDS.LES_2_3,
      module_id: PY_M2_IDS.MOD_2,
      slug: 'qerar-vermek-if-else',
      title: '2.3 Proqramın qərar verməsi: if, elif və else',
      summary:
        'Şərtlər, müqayisə işarələri (==, >, <, >=), Python-da 4 boşluq (indentation) qaydası və real imtahan/balans qərarları.',
      estimated_minutes: 24,
      sort_order: 3,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M2_IDS.LES_2_4,
      module_id: PY_M2_IDS.MOD_2,
      slug: 'modul-2-yekun-mini-layihe',
      title: '2.4 Yekun Mini-Layihə: Ağıllı Bilet Qiymət Kalkulyatoru',
      summary:
        'Modul 1 və Modul 2-də öyrəndiyiniz bütün bilikləri birləşdirərək ilk tam funksional Python proqramınızı yazın!',
      estimated_minutes: 28,
      sort_order: 4,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
  ];

  const exercises: SeedExercise[] = [
    // --- 2.1 Exercises ---
    {
      id: PY_M2_IDS.EX_2_1,
      lesson_id: PY_M2_IDS.LES_2_1,
      locale: 'az',
      title: 'Fərdi salamlaşma proqramı',
      instructions:
        'input() ilə istifadəçinin adını oxuyub `ad` dəyişəninə yazın. Sonra ekrana "Xoş gəldin, <ad>!" formatında salamlaşma çıxarın (məs., ad "Ləman" olduqda "Xoş gəldin, Ləman!").',
      programming_language: 'python',
      starter_code:
        '# İstifadəçidən adı oxuyun\nad = input()\n\n# Aşağıda salamlaşmanı çap edin\n',
      solution_code: 'ad = input()\nprint("Xoş gəldin, " + ad + "!")\n',
      hints: [
        'input() çağırışında əlavə sual mətni yazmayın ki, çıxış dəqiq uyğun gəlsin.',
        'Mətnləri boşluq olmadan nida işarəsi ilə birləşdirmək üçün: print("Xoş gəldin, " + ad + "!")',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: '41000000-0000-4000-8000-000000000004',
          exercise_id: PY_M2_IDS.EX_2_1,
          label: 'Ləman daxil edildikdə "Xoş gəldin, Ləman!" çıxmalıdır',
          stdin_input: 'Ləman',
          expected_stdout: 'Xoş gəldin, Ləman!',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: '41000000-0000-4000-8000-000000000005',
          exercise_id: PY_M2_IDS.EX_2_1,
          label: 'Orxan daxil edildikdə "Xoş gəldin, Orxan!" çıxmalıdır',
          stdin_input: 'Orxan',
          expected_stdout: 'Xoş gəldin, Orxan!',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.1:orig:hidden'),
          exercise_id: PY_M2_IDS.EX_2_1,
          label: 'Gizli test: başqa adla dinamik işləməlidir',
          stdin_input: 'Səbinə',
          expected_stdout: 'Xoş gəldin, Səbinə!',
          assertion_code: 'assert ad == "Səbinə"',
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_1_B,
      lesson_id: PY_M2_IDS.LES_2_1,
      locale: 'az',
      title: 'İki məlumatla tələbə təqdimatı',
      instructions:
        'İstifadəçidən iki sətir oxuyun: 1-ci `input()` tələbənin adı, 2-ci `input()` onun şəhəridir. Ekrana `<ad> (<seher>) Kodera kursuna qoşuldu.` cümləsini çap edin.',
      programming_language: 'python',
      starter_code:
        'ad = input()\nseher = input()\n# Təqdimat cümləsini çap edin\n',
      solution_code:
        'ad = input()\nseher = input()\nprint(f"{ad} ({seher}) Kodera kursuna qoşuldu.")\n',
      hints: [
        'İki dəfə `input()` çağıranda birinci sətir `ad`-a, ikinci sətir `seher`-ə düşür.',
        '`print(f"{ad} ({seher}) Kodera kursuna qoşuldu.")` formatlamağı asanlaşdırır.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.1:b:1'),
          exercise_id: PY_M2_IDS.EX_2_1_B,
          label: 'Aysel + Bakı',
          stdin_input: 'Aysel\nBakı',
          expected_stdout: 'Aysel (Bakı) Kodera kursuna qoşuldu.',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.1:b:2'),
          exercise_id: PY_M2_IDS.EX_2_1_B,
          label: 'Elvin + Gəncə',
          stdin_input: 'Elvin\nGəncə',
          expected_stdout: 'Elvin (Gəncə) Kodera kursuna qoşuldu.',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.1:b:3'),
          exercise_id: PY_M2_IDS.EX_2_1_B,
          label: 'Gizli test: Sumqayıt tələbəsi',
          stdin_input: 'Tural\nSumqayıt',
          expected_stdout: 'Tural (Sumqayıt) Kodera kursuna qoşuldu.',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },

    // --- 2.2 Exercises ---
    {
      id: PY_M2_IDS.EX_2_2,
      lesson_id: PY_M2_IDS.LES_2_2,
      locale: 'az',
      title: 'Yaş hesablama kalkulyatoru',
      instructions:
        'İstifadəçidən doğum ilini `input()` ilə alın, `int()` ilə tam ədədə çevirin və 2026-cı ildəki yaşını (`2026 - dogum_ili`) hesablayıb yalnız rəqəmi çap edin.',
      programming_language: 'python',
      starter_code: 'dogum_ili = int(input())\n# Yaşı hesablayıb çap edin\n',
      solution_code: 'dogum_ili = int(input())\nyas = 2026 - dogum_ili\nprint(yas)\n',
      hints: [
        'int(input()) daxil edilən mətni dərhal tam ədədə çevirir.',
        'yas = 2026 - dogum_ili yazın və print(yas) ilə çap edin.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: '41000000-0000-4000-8000-000000000006',
          exercise_id: PY_M2_IDS.EX_2_2,
          label: '2006 daxil edildikdə 20 çıxmalıdır',
          stdin_input: '2006',
          expected_stdout: '20',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: '41000000-0000-4000-8000-000000000007',
          exercise_id: PY_M2_IDS.EX_2_2,
          label: '2000 daxil edildikdə 26 çıxmalıdır',
          stdin_input: '2000',
          expected_stdout: '26',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.2:orig:hidden'),
          exercise_id: PY_M2_IDS.EX_2_2,
          label: 'Gizli test: 1995 daxil edildikdə 31 çıxmalıdır',
          stdin_input: '1995',
          expected_stdout: '31',
          assertion_code: 'assert type(dogum_ili) is int',
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_2_B,
      lesson_id: PY_M2_IDS.LES_2_2,
      locale: 'az',
      title: 'Düzbucaqlının sahəsi və perimetri',
      instructions:
        'İstifadəçidən 2 kəsr ədəd (`float(input())`) oxuyun: 1-ci `en`, 2-ci `uzunluq`. 1-ci sətirdə `Sahə: <sahe>`, 2-ci sətirdə `Perimetr: <perimetr>` çap edin (`sahe = en * uzunluq`, `perimetr = 2 * (en + uzunluq)`).',
      programming_language: 'python',
      starter_code:
        'en = float(input())\nuzunluq = float(input())\n# Sahə və perimetri hesablayıb çap edin\n',
      solution_code:
        'en = float(input())\nuzunluq = float(input())\nsahe = en * uzunluq\nperimetr = 2 * (en + uzunluq)\nprint("Sahə:", sahe)\nprint("Perimetr:", perimetr)\n',
      hints: [
        'Mötərizə vacibdir: `2 * (en + uzunluq)` əvvəl toplamanı, sonra vurmanı edir.',
        'Hər nəticəni ayrı `print(...)` sətrində çıxarın.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.2:b:1'),
          exercise_id: PY_M2_IDS.EX_2_2_B,
          label: 'en=3, uzunluq=4 -> Sahə: 12.0, Perimetr: 14.0',
          stdin_input: '3\n4',
          expected_stdout: 'Sahə: 12.0\nPerimetr: 14.0',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.2:b:2'),
          exercise_id: PY_M2_IDS.EX_2_2_B,
          label: 'en=2.5, uzunluq=4.0 -> Sahə: 10.0, Perimetr: 13.0',
          stdin_input: '2.5\n4.0',
          expected_stdout: 'Sahə: 10.0\nPerimetr: 13.0',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.2:b:3'),
          exercise_id: PY_M2_IDS.EX_2_2_B,
          label: 'Gizli test: en=1.5, uzunluq=2.0',
          stdin_input: '1.5\n2.0',
          expected_stdout: 'Sahə: 3.0\nPerimetr: 7.0',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_2_C,
      lesson_id: PY_M2_IDS.LES_2_2,
      locale: 'az',
      title: 'Dəqiqəni saat və dəqiqəyə çevir (// və %)',
      instructions:
        'İstifadəçidən ümumi dəqiqə sayını (`int(input())`) oxuyun. Tam bölmə (`//`) ilə neçə tam saat, qalıq (`%`) ilə neçə dəqiqə qaldığını tapıb `<saat> saat <deqiqe> dəqiqə` formatında çap edin.',
      programming_language: 'python',
      starter_code:
        'toplam_deqiqe = int(input())\n# // və % operatorları ilə saat və qalıq dəqiqəni tapın\n',
      solution_code:
        'toplam_deqiqe = int(input())\nsaat = toplam_deqiqe // 60\ndeqiqe = toplam_deqiqe % 60\nprint(saat, "saat", deqiqe, "dəqiqə")\n',
      hints: [
        '1 saat = 60 dəqiqədir: `saat = toplam_deqiqe // 60`.',
        'Artıq qalan dəqiqələr: `deqiqe = toplam_deqiqe % 60`.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.2:c:1'),
          exercise_id: PY_M2_IDS.EX_2_2_C,
          label: '135 dəqiqə -> "2 saat 15 dəqiqə"',
          stdin_input: '135',
          expected_stdout: '2 saat 15 dəqiqə',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.2:c:2'),
          exercise_id: PY_M2_IDS.EX_2_2_C,
          label: '60 dəqiqə -> "1 saat 0 dəqiqə"',
          stdin_input: '60',
          expected_stdout: '1 saat 0 dəqiqə',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.2:c:3'),
          exercise_id: PY_M2_IDS.EX_2_2_C,
          label: 'Gizli test: 45 dəqiqə -> "0 saat 45 dəqiqə"',
          stdin_input: '45',
          expected_stdout: '0 saat 45 dəqiqə',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },

    // --- 2.3 Exercises ---
    {
      id: PY_M2_IDS.EX_2_3,
      lesson_id: PY_M2_IDS.LES_2_3,
      locale: 'az',
      title: 'İmtahan nəticəsi yoxlayıcısı',
      instructions:
        'İstifadəçidən imtahan balını (`int(input())`) oxuyun. Əgər bal 51 və ya daha yüksəkdirsə (`bal >= 51`), ekrana "Keçdiniz", əks halda "Yenidən cəhd edin" yazdırın.',
      programming_language: 'python',
      starter_code: 'bal = int(input())\n\n# if və else ilə yoxlayın\n',
      solution_code:
        'bal = int(input())\nif bal >= 51:\n    print("Keçdiniz")\nelse:\n    print("Yenidən cəhd edin")\n',
      hints: [
        'Şərtin sonunda iki nöqtə (:) qoymağı unutmayın: if bal >= 51:',
        'if və else altındakı print() sətri 4 boşluq içəridən başlamalıdır (redaktorda Tab düyməsi adətən bunu edir).',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: '41000000-0000-4000-8000-000000000008',
          exercise_id: PY_M2_IDS.EX_2_3,
          label: '75 bal -> "Keçdiniz"',
          stdin_input: '75',
          expected_stdout: 'Keçdiniz',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: '41000000-0000-4000-8000-000000000009',
          exercise_id: PY_M2_IDS.EX_2_3,
          label: '51 bal (sərhəd dəyər) -> "Keçdiniz"',
          stdin_input: '51',
          expected_stdout: 'Keçdiniz',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: '41000000-0000-4000-8000-000000000010',
          exercise_id: PY_M2_IDS.EX_2_3,
          label: '40 bal -> "Yenidən cəhd edin"',
          stdin_input: '40',
          expected_stdout: 'Yenidən cəhd edin',
          assertion_code: null,
          is_hidden: false,
          sort_order: 3,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:orig:hidden'),
          exercise_id: PY_M2_IDS.EX_2_3,
          label: 'Gizli sərhəd testi: 50 bal -> "Yenidən cəhd edin"',
          stdin_input: '50',
          expected_stdout: 'Yenidən cəhd edin',
          assertion_code: null,
          is_hidden: true,
          sort_order: 4,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_3_B,
      lesson_id: PY_M2_IDS.LES_2_3,
      locale: 'az',
      title: 'Ədədin işarəsini təyin et (if / elif / else)',
      instructions:
        'İstifadəçidən tam ədəd (`int(input())`) oxuyun. Ədəd `0`-dan böyükdürsə `Müsbət`, `0`-dan kiçikdirsə `Mənfi`, `0`-a bərabərdirsə `Sıfır` çap edin.',
      programming_language: 'python',
      starter_code: 'n = int(input())\n# if / elif / else ilə 3 halı yoxlayın\n',
      solution_code:
        'n = int(input())\nif n > 0:\n    print("Müsbət")\nelif n < 0:\n    print("Mənfi")\nelse:\n    print("Sıfır")\n',
      hints: [
        '3 fərqli hal üçün `if n > 0:`, `elif n < 0:`, `else:` strukturundan istifadə edin.',
        'Sıfır nə müsbət, nə də mənfi deyil — `else` qoluna düşür.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.3:b:1'),
          exercise_id: PY_M2_IDS.EX_2_3_B,
          label: '14 -> Müsbət',
          stdin_input: '14',
          expected_stdout: 'Müsbət',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:b:2'),
          exercise_id: PY_M2_IDS.EX_2_3_B,
          label: '-7 -> Mənfi',
          stdin_input: '-7',
          expected_stdout: 'Mənfi',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:b:3'),
          exercise_id: PY_M2_IDS.EX_2_3_B,
          label: 'Gizli sərhəd testi: 0 -> Sıfır',
          stdin_input: '0',
          expected_stdout: 'Sıfır',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_3_C,
      lesson_id: PY_M2_IDS.LES_2_3,
      locale: 'az',
      title: 'İmtahan qiymət şkalası (A / B / C / Kəsildi)',
      instructions:
        'İmtahan balını (`int(input())`) oxuyun və aşağıdakı şkala ilə qiymət çıxarın:\n- `bal >= 90` → `Əla (A)`\n- `bal >= 75` → `Yaxşı (B)`\n- `bal >= 51` → `Kafi (C)`\n- digər hallarda → `Kəsildi`',
      programming_language: 'python',
      starter_code:
        'bal = int(input())\n# Yuxarıdan aşağıya düzgün ardıcıllıqla if / elif / else yazın\n',
      solution_code:
        'bal = int(input())\nif bal >= 90:\n    print("Əla (A)")\nelif bal >= 75:\n    print("Yaxşı (B)")\nelif bal >= 51:\n    print("Kafi (C)")\nelse:\n    print("Kəsildi")\n',
      hints: [
        'Ən yüksək həddən (`>= 90`) aşağıya doğru yoxlayın ki, `>= 51` şərti `95`-i qabaqlamasın.',
        'Sərhəd dəyərləri (`90`, `75`, `51`, `50`) mütləq yoxlayın.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.3:c:1'),
          exercise_id: PY_M2_IDS.EX_2_3_C,
          label: '95 bal -> Əla (A)',
          stdin_input: '95',
          expected_stdout: 'Əla (A)',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:c:2'),
          exercise_id: PY_M2_IDS.EX_2_3_C,
          label: '75 bal (sərhəd) -> Yaxşı (B)',
          stdin_input: '75',
          expected_stdout: 'Yaxşı (B)',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:c:3'),
          exercise_id: PY_M2_IDS.EX_2_3_C,
          label: 'Gizli sərhəd testi: 51 bal -> Kafi (C)',
          stdin_input: '51',
          expected_stdout: 'Kafi (C)',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
        {
          id: deterministicUuid('phaseA:tc:2.3:c:4'),
          exercise_id: PY_M2_IDS.EX_2_3_C,
          label: 'Gizli sərhəd testi: 50 bal -> Kəsildi',
          stdin_input: '50',
          expected_stdout: 'Kəsildi',
          assertion_code: null,
          is_hidden: true,
          sort_order: 4,
        },
      ],
    },

    // --- 2.4 Exercises (Warm-up + Main Mini-Project EX_2_4) ---
    {
      id: PY_M2_IDS.EX_2_4_WARMUP,
      lesson_id: PY_M2_IDS.LES_2_4,
      locale: 'az',
      title: 'İsinmə tapşırığı: Kuryer çatdırılma haqqı',
      instructions:
        'Əsas layihədən əvvəl oxşar sadə ssenarini yazaq: sifariş məbləğini (`float(input())`) oxuyun. Əgər məbləğ `50` AZN və ya çoxdursa çatdırılma `0` AZN (pulsuz), `20` AZN və ya çoxdursa `3` AZN, əks halda `5` AZN-dir. Çıxış: `Çatdırılma: <haqq> AZN`.',
      programming_language: 'python',
      starter_code:
        'mebleg = float(input())\n# Çatdırılma haqqını hesablayıb çap edin\n',
      solution_code:
        'mebleg = float(input())\nif mebleg >= 50:\n    haqq = 0\nelif mebleg >= 20:\n    haqq = 3\nelse:\n    haqq = 5\nprint("Çatdırılma:", haqq, "AZN")\n',
      hints: [
        'Əvvəl `mebleg >= 50`, sonra `elif mebleg >= 20`, sonra `else:` yazın.',
        'Hər budaqda `haqq` dəyişənini təyin edib sonda bir dəfə `print("Çatdırılma:", haqq, "AZN")` yazmaq kodu təmiz saxlayır.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: deterministicUuid('phaseA:tc:2.4:w:1'),
          exercise_id: PY_M2_IDS.EX_2_4_WARMUP,
          label: '65.0 AZN -> Çatdırılma: 0 AZN',
          stdin_input: '65.0',
          expected_stdout: 'Çatdırılma: 0 AZN',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: deterministicUuid('phaseA:tc:2.4:w:2'),
          exercise_id: PY_M2_IDS.EX_2_4_WARMUP,
          label: '20.0 AZN (sərhəd) -> Çatdırılma: 3 AZN',
          stdin_input: '20.0',
          expected_stdout: 'Çatdırılma: 3 AZN',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: deterministicUuid('phaseA:tc:2.4:w:3'),
          exercise_id: PY_M2_IDS.EX_2_4_WARMUP,
          label: 'Gizli sərhəd testi: 19.5 AZN -> Çatdırılma: 5 AZN',
          stdin_input: '19.5',
          expected_stdout: 'Çatdırılma: 5 AZN',
          assertion_code: null,
          is_hidden: true,
          sort_order: 3,
        },
      ],
    },
    {
      id: PY_M2_IDS.EX_2_4,
      lesson_id: PY_M2_IDS.LES_2_4,
      locale: 'az',
      title: 'Mini-Layihə: Ağıllı Bilet Qiymət Kalkulyatoru',
      instructions:
        'Kino zalı üçün bilet proqramı yazın. 1-ci input: yaş (`int`), 2-ci input: bilet sayı (`int`). Qayda: yaş < 12 olarsa 1 bilet 5 AZN; 12 <= yaş < 65 olarsa 10 AZN; yaş >= 65 olarsa 6 AZN. Ümumi məbləği hesablayıb "Ödəniş: <məbləğ> AZN" çap edin.',
      programming_language: 'python',
      starter_code:
        'yas = int(input())\nsay = int(input())\n\n# 1) Yaşa görə bir biletin qiymətini tapın\n# 2) Ümumi məbləği hesablayıb "Ödəniş: <məbləğ> AZN" çap edin\n',
      solution_code:
        'yas = int(input())\nsay = int(input())\n\nif yas < 12:\n    qiymet = 5\nelif yas < 65:\n    qiymet = 10\nelse:\n    qiymet = 6\n\ncem = qiymet * say\nprint("Ödəniş:", cem, "AZN")\n',
      hints: [
        'if yas < 12: qiymet = 5 / elif yas < 65: qiymet = 10 / else: qiymet = 6',
        'Sonra cem = qiymet * say hesablayıb print("Ödəniş:", cem, "AZN") yazın.',
      ],
      execution_mode: 'pyodide_worker',
      time_limit_ms: 3000,
      max_output_chars: 10000,
      test_cases: [
        {
          id: '41000000-0000-4000-8000-000000000011',
          exercise_id: PY_M2_IDS.EX_2_4,
          label: 'Uşaq (8 yaş, 2 bilet) -> "Ödəniş: 10 AZN"',
          stdin_input: '8\n2',
          expected_stdout: 'Ödəniş: 10 AZN',
          assertion_code: null,
          is_hidden: false,
          sort_order: 1,
        },
        {
          id: '41000000-0000-4000-8000-000000000012',
          exercise_id: PY_M2_IDS.EX_2_4,
          label: 'Gənc/Böyük (25 yaş, 3 bilet) -> "Ödəniş: 30 AZN"',
          stdin_input: '25\n3',
          expected_stdout: 'Ödəniş: 30 AZN',
          assertion_code: null,
          is_hidden: false,
          sort_order: 2,
        },
        {
          id: '41000000-0000-4000-8000-000000000013',
          exercise_id: PY_M2_IDS.EX_2_4,
          label: 'Yaşlı (70 yaş, 2 bilet) -> "Ödəniş: 12 AZN"',
          stdin_input: '70\n2',
          expected_stdout: 'Ödəniş: 12 AZN',
          assertion_code: null,
          is_hidden: false,
          sort_order: 3,
        },
        {
          id: deterministicUuid('phaseA:tc:2.4:orig:hidden1'),
          exercise_id: PY_M2_IDS.EX_2_4,
          label: 'Gizli sərhəd testi: tam 12 yaş, 4 bilet -> "Ödəniş: 40 AZN"',
          stdin_input: '12\n4',
          expected_stdout: 'Ödəniş: 40 AZN',
          assertion_code: null,
          is_hidden: true,
          sort_order: 4,
        },
        {
          id: deterministicUuid('phaseA:tc:2.4:orig:hidden2'),
          exercise_id: PY_M2_IDS.EX_2_4,
          label: 'Gizli sərhəd testi: tam 65 yaş, 3 bilet -> "Ödəniş: 18 AZN"',
          stdin_input: '65\n3',
          expected_stdout: 'Ödəniş: 18 AZN',
          assertion_code: null,
          is_hidden: true,
          sort_order: 5,
        },
      ],
    },
  ];

  const quizzes: AdminQuiz[] = [
    // ================= QUIZ 2.1 (4 questions) =================
    {
      id: PY_M2_IDS.QUIZ_2_1,
      lesson_id: PY_M2_IDS.LES_2_1,
      locale: 'az',
      title: '2.1 input() Yoxlama Testi',
      description: 'input() funksiyasının qaytardığı dəyər və istifadəçi girişi qaydalarını yoxlayın.',
      passing_score_percent: 70,
      max_attempts: null,
      status: 'published',
      questions: [
        {
          id: '51000000-0000-4000-8000-000000000211',
          quiz_id: PY_M2_IDS.QUIZ_2_1,
          question_type: 'single_choice',
          prompt: 'İstifadəçi input() sorğusuna 25 yazdıqda Python onu hansı növdə saxlayır?',
          code_snippet: 'cavab = input("Yaşınız: ")',
          code_language: 'python',
          explanation:
            'İstifadəçi rəqəm yazsa belə, `input()` funksiyası HƏMİŞƏ mətn (`str`) qaytarır. Hesablama etmək üçün onu `int()` və ya `float()` ilə çevirməliyik.',
          points: 1,
          sort_order: 1,
          options: [
            {
              id: '52000000-0000-4000-8000-000000000211',
              question_id: '51000000-0000-4000-8000-000000000211',
              option_text: 'str (mətn) — "25"',
              is_correct: true,
              sort_order: 1,
            },
            {
              id: '52000000-0000-4000-8000-000000000212',
              question_id: '51000000-0000-4000-8000-000000000211',
              option_text: 'int (tam ədəd) — 25',
              is_correct: false,
              sort_order: 2,
            },
            {
              id: deterministicUuid('phaseA:opt:2.1:q1:3'),
              question_id: '51000000-0000-4000-8000-000000000211',
              option_text: 'float (kəsr ədəd) — 25.0',
              is_correct: false,
              sort_order: 3,
            },
            {
              id: deterministicUuid('phaseA:opt:2.1:q1:4'),
              question_id: '51000000-0000-4000-8000-000000000211',
              option_text: 'bool — True',
              is_correct: false,
              sort_order: 4,
            },
          ],
        },
        makeQuestion(
          PY_M2_IDS.QUIZ_2_1,
          '2.1:q2',
          2,
          'single_choice',
          'İstifadəçi `input()`-a `10` yazdıqda `yas = input()` və `print(yas + 5)` kodu nəticədə nə baş verir?',
          '`yas` dəyişəni `"10"` mətnidir (`str`). Mətnlə tam ədədi (`5`) `+` ilə toplamaq mümkün olmadığı üçün `TypeError` yaranır.',
          [
            ['`15` çap olunur', false],
            ['`"105"` çap olunur', false],
            ['`TypeError` xətası yaranır', true],
            ['`0` çap olunur', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_1,
          '2.1:q3',
          3,
          'true_false',
          'Doğru, yoxsa Yanlış: `input()` funksiyasının nəticəsini dəyişəndə saxlamasaq (`input()` tək yazılsa), istifadəçinin yazdığı mətn sonrakı sətirlərdə əlçatan olmur.',
          'Doğrudur. Oxunan mətni sonradan istifadə etmək üçün onu mütləq dəyişənə (`ad = input()`) mənimsətmək lazımdır.',
          [
            ['Doğru', true],
            ['Yanlış', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_1,
          '2.1:q4',
          4,
          'multiple_choice',
          'İstifadəçidən iki fərqli məlumat (ad və şəhər) oxuyub ekrana səliqəli çıxarmaq üçün hansı üsullar doğrudur? (Bütün doğru cavabları seçin)',
          'Hər giriş sətri üçün ayrıca `input()` çağırılır; çıxışda həm vergüllü `print()`, həm də f-string etibarlıdır.',
          [
            ['İki dəfə `input()` çağırıb `ad` və `seher` dəyişənlərində saxlamaq', true],
            ['`print(f"Salam, {ad} ({seher})!")` ilə formatlamaq', true],
            ['`print("Salam,", ad, seher)` ilə yan-yana çap etmək', true],
            ['Bir `input()` çağırışı ilə avtomatik 2 ayrı dəyişən yaratmaq (`ad, seher = input()`)', false],
          ],
        ),
      ],
    },

    // ================= QUIZ 2.2 (5 questions) =================
    {
      id: PY_M2_IDS.QUIZ_2_2,
      lesson_id: PY_M2_IDS.LES_2_2,
      locale: 'az',
      title: '2.2 Riyazi Əməliyyatlar Testi',
      description: 'Çevirmə (`int`/`float`) və riyazi operatorları (`/`, `//`, `%`, `**`) yoxlayın.',
      passing_score_percent: 70,
      max_attempts: null,
      status: 'published',
      questions: [
        {
          id: '51000000-0000-4000-8000-000000000221',
          quiz_id: PY_M2_IDS.QUIZ_2_2,
          question_type: 'single_choice',
          prompt: '`int("12") + int("8")` ifadəsinin nəticəsi nədir?',
          code_snippet: null,
          code_language: null,
          explanation: '`int()` hər iki mətni tam ədədə çevirir (`12` və `8`), toplama isə `20` verir.',
          points: 1,
          sort_order: 1,
          options: [
            {
              id: '52000000-0000-4000-8000-000000000221',
              question_id: '51000000-0000-4000-8000-000000000221',
              option_text: '20',
              is_correct: true,
              sort_order: 1,
            },
            {
              id: '52000000-0000-4000-8000-000000000222',
              question_id: '51000000-0000-4000-8000-000000000221',
              option_text: '128',
              is_correct: false,
              sort_order: 2,
            },
            {
              id: deterministicUuid('phaseA:opt:2.2:q1:3'),
              question_id: '51000000-0000-4000-8000-000000000221',
              option_text: '"20"',
              is_correct: false,
              sort_order: 3,
            },
            {
              id: deterministicUuid('phaseA:opt:2.2:q1:4'),
              question_id: '51000000-0000-4000-8000-000000000221',
              option_text: 'ValueError xətası',
              is_correct: false,
              sort_order: 4,
            },
          ],
        },
        makeQuestion(
          PY_M2_IDS.QUIZ_2_2,
          '2.2:q2',
          2,
          'single_choice',
          '`17 // 5` və `17 % 5` ifadələrinin nəticəsi uyğun olaraq nədir?',
          '17-ni 5-ə böldükdə tam hissə `3` (`17 // 5 == 3`), qalıq isə `2` (`17 % 5 == 2`) olur.',
          [
            ['3.4 və 2', false],
            ['3 və 2', true],
            ['2 və 3', false],
            ['4 və 3', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_2,
          '2.2:q3',
          3,
          'single_choice',
          'İstifadəçi `"3.75"` mətnini daxil etdikdə `int("3.75")` yazsaq nə baş verər?',
          '`int()` onluq nöqtəsi olan mətni birbaşa çevirə bilmir və `ValueError` verir. Belə mətnlər üçün `float("3.75")` istifadə olunmalıdır.',
          [
            ['`3` qaytarar', false],
            ['`4` qaytarar', false],
            ['`ValueError` xətası verər', true],
            ['`3.75` qaytarar', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_2,
          '2.2:q4',
          4,
          'true_false',
          'Doğru, yoxsa Yanlış: Python-da `2 + 3 * 4` ifadəsinin nəticəsi `20` deyil, `14`-dür.',
          'Doğrudur. Riyaziyyatdakı kimi vurma (`*`) toplamadan (`+`) əvvəl icra olunur: əvvəl `3 * 4 = 12`, sonra `2 + 12 = 14`.',
          [
            ['Doğru', true],
            ['Yanlış', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_2,
          '2.2:q5',
          5,
          'multiple_choice',
          'Aşağıdakı ifadələrdən hansıları `25` (və ya `25.0`) nəticəsini verir? (Bütün doğru cavabları seçin)',
          '`5 ** 2 == 25`, `100 / 4 == 25.0`, `(2 + 3) * 5 == 25`. `2 + 3 * 5` isə `17`-dir.',
          [
            ['`5 ** 2`', true],
            ['`100 / 4`', true],
            ['`(2 + 3) * 5`', true],
            ['`2 + 3 * 5`', false],
          ],
        ),
      ],
    },

    // ================= QUIZ 2.3 (5 questions) =================
    {
      id: PY_M2_IDS.QUIZ_2_3,
      lesson_id: PY_M2_IDS.LES_2_3,
      locale: 'az',
      title: '2.3 if / else Şərtlər Testi',
      description: 'Müqayisə operatorları, girinti (indentation) və if/elif/else məntiqini yoxlayın.',
      passing_score_percent: 70,
      max_attempts: null,
      status: 'published',
      questions: [
        {
          id: '51000000-0000-4000-8000-000000000231',
          quiz_id: PY_M2_IDS.QUIZ_2_3,
          question_type: 'single_choice',
          prompt: 'İki dəyərin bərabər olub-olmadığını yoxlamaq üçün if şərtində hansı işarə yazılır?',
          code_snippet: null,
          code_language: null,
          explanation:
            'Tək `=` mənimsətmə üçündür (`x = 5`), qoşa `==` isə müqayisə üçündür (`if x == 5:`).',
          points: 1,
          sort_order: 1,
          options: [
            {
              id: '52000000-0000-4000-8000-000000000231',
              question_id: '51000000-0000-4000-8000-000000000231',
              option_text: '== (qoşa bərabər)',
              is_correct: true,
              sort_order: 1,
            },
            {
              id: '52000000-0000-4000-8000-000000000232',
              question_id: '51000000-0000-4000-8000-000000000231',
              option_text: '= (tək bərabər)',
              is_correct: false,
              sort_order: 2,
            },
            {
              id: deterministicUuid('phaseA:opt:2.3:q1:3'),
              question_id: '51000000-0000-4000-8000-000000000231',
              option_text: '!= (bərabər deyil)',
              is_correct: false,
              sort_order: 3,
            },
            {
              id: deterministicUuid('phaseA:opt:2.3:q1:4'),
              question_id: '51000000-0000-4000-8000-000000000231',
              option_text: ':= (mənimsətmə ifadəsi)',
              is_correct: false,
              sort_order: 4,
            },
          ],
        },
        makeQuestion(
          PY_M2_IDS.QUIZ_2_3,
          '2.3:q2',
          2,
          'single_choice',
          '`if / elif / else` zəncirində bir neçə şərt eyni anda doğru olsa, neçə budaq icra olunur?',
          'Python zənciri yuxarıdan aşağıya yoxlayır və **yalnız ilk doğru olan** tək budağı icra edib qalanlarını atlayır.',
          [
            ['Yalnız ilk doğru olan 1 budaq', true],
            ['Doğru olan bütün budaqlar', false],
            ['Yalnız ən sonuncu `else` budağı', false],
            ['Heç biri, `SyntaxError` verir', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_3,
          '2.3:q3',
          3,
          'single_choice',
          'Aşağıdakı kod niyə `IndentationError` xətası verir?',
          '`if` sətrindən sonra şərtə aid olan kod mütləq 4 boşluq içəridən yazılmalıdır.',
          [
            ['`print("Keçdiniz")` sətri 4 boşluq içəridən yazılmayıb', true],
            ['`bal` dəyişəni `float` olmalıdır', false],
            ['`>=` işarəsi Python-da mövcud deyil', false],
            ['`else` bloku yazılmadığı üçün', false],
          ],
          'bal = 70\nif bal >= 51:\nprint("Keçdiniz")',
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_3,
          '2.3:q4',
          4,
          'true_false',
          'Doğru, yoxsa Yanlış: Hər `if` blokunun sonunda mütləq `else:` yazmaq məcburidir.',
          'Yanlışdır. `else:` yalnız şərt yalan olduqda əlavə iş görmək istədikdə yazılır; tək `if` bloku tamamilə qanunidir.',
          [
            ['Doğru', false],
            ['Yanlış', true],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_3,
          '2.3:q5',
          5,
          'multiple_choice',
          '`x = 10` olduqda aşağıdakı müqayisələrdən hansıları `True` nəticəsini verir? (Bütün doğru cavabları seçin)',
          '`10 >= 10` (`True`), `10 != 5` (`True`), `10 <= 12` (`True`). `10 > 10` isə `False`-dur.',
          [
            ['`x >= 10`', true],
            ['`x != 5`', true],
            ['`x <= 12`', true],
            ['`x > 10`', false],
          ],
        ),
      ],
    },

    // ================= QUIZ 2.4 (5 questions) =================
    {
      id: PY_M2_IDS.QUIZ_2_4,
      lesson_id: PY_M2_IDS.LES_2_4,
      locale: 'az',
      title: '2.4 Modul 2 Yekun Yoxlama Testi',
      description: 'İlk iki modulun ümumi yekun bilik yoxlaması — sərhəd halları, şərt sırası və hesablama.',
      passing_score_percent: 70,
      max_attempts: null,
      status: 'published',
      questions: [
        {
          id: '51000000-0000-4000-8000-000000000241',
          quiz_id: PY_M2_IDS.QUIZ_2_4,
          question_type: 'single_choice',
          prompt: 'Aşağıdakı kodda yas = 12 olduqda ekrana nə çıxar?',
          code_snippet:
            'yas = 12\nif yas < 12:\n    print("Uşaq")\nelif yas < 65:\n    print("Standart")\nelse:\n    print("Güzəştli")',
          code_language: 'python',
          explanation:
            '`12 < 12` şərti yanlışdır, buna görə Python növbəti `elif (12 < 65)` şərtinə keçir. O doğru olduğu üçün `"Standart"` çap olunur.',
          points: 1,
          sort_order: 1,
          options: [
            {
              id: '52000000-0000-4000-8000-000000000241',
              question_id: '51000000-0000-4000-8000-000000000241',
              option_text: 'Standart',
              is_correct: true,
              sort_order: 1,
            },
            {
              id: '52000000-0000-4000-8000-000000000242',
              question_id: '51000000-0000-4000-8000-000000000241',
              option_text: 'Uşaq',
              is_correct: false,
              sort_order: 2,
            },
            {
              id: '52000000-0000-4000-8000-000000000243',
              question_id: '51000000-0000-4000-8000-000000000241',
              option_text: 'Güzəştli',
              is_correct: false,
              sort_order: 3,
            },
            {
              id: deterministicUuid('phaseA:opt:2.4:q1:4'),
              question_id: '51000000-0000-4000-8000-000000000241',
              option_text: 'Heç nə çıxmaz',
              is_correct: false,
              sort_order: 4,
            },
          ],
        },
        makeQuestion(
          PY_M2_IDS.QUIZ_2_4,
          '2.4:q2',
          2,
          'single_choice',
          'Bilet kalkulyatorunda `if yas < 65:` şərti `if yas < 12:` şərtindən ƏVVƏL yazılarsa, `yas = 8` olduqda nə baş verər?',
          '`8 < 65` doğru olduğu üçün birinci budaq (10 AZN) işləyər və `elif yas < 12:` heç vaxt yoxlanmaz — uşaq tarifi kölgələnər.',
          [
            ['8 yaşlı uşaq səhvən Standart (10 AZN) qiymət alar', true],
            ['Python şərtləri özü kiçikdən böyüyə sıralayar', false],
            ['Hər iki budaq işləyər və 15 AZN çıxar', false],
            ['`SyntaxError` xətası yaranar', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_4,
          '2.4:q3',
          3,
          'single_choice',
          '65 yaşlı bir şəxs 3 bilet aldıqda (yaş >= 65 üçün 1 bilet 6 AZN) `cem = qiymet * say` nəticəsi neçə olar?',
          '`65 < 12` yalandır, `65 < 65` də yalandır → `else` budağı işləyir (`qiymet = 6`). `6 * 3 = 18 AZN`.',
          [
            ['30 AZN', false],
            ['18 AZN', true],
            ['15 AZN', false],
            ['6 AZN', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_4,
          '2.4:q4',
          4,
          'true_false',
          'Doğru, yoxsa Yanlış: Bilet kalkulyatorunda `say = input()` yazsaq və `int()`-ə çevirməsək, `qiymet * say` riyazi vurma əvəzinə mətni təkrarlayar.',
          'Doğrudur! Məsələn `10 * "3"` ədədi 30 etməz, `"3333333333"` mətnini yaradar. Ona görə `say = int(input())` vacibdir.',
          [
            ['Doğru', true],
            ['Yanlış', false],
          ],
        ),
        makeQuestion(
          PY_M2_IDS.QUIZ_2_4,
          '2.4:q5',
          5,
          'multiple_choice',
          'Bilet kalkulyatorunu yazarkən hansı sərhəd dəyərlərini mütləq test etmək lazımdır? (Bütün doğru cavabları seçin)',
          'Tarif keçid nöqtələri olan `11/12` və `64/65` sərhəd halları `<` ilə `<=` xətalarını dərhal üzə çıxarır.',
          [
            ['`yas = 12` (uşaqdan standarta keçid sərhədi)', true],
            ['`yas = 65` (standartdan güzəştliyə keçid sərhədi)', true],
            ['`yas = 11` (uşaq tarifinin yuxarı sərhədi)', true],
            ['Yalnız 1 təsadüfi rəqəmlə test etmək kifayətdir', false],
          ],
        ),
      ],
    },
  ];

  let blockSeq = 200;
  const blk = (
    lesson_id: string,
    sort_order: number,
    block_type: LessonContentBlock['block_type'],
    title: string | null,
    content: Record<string, unknown>,
    refs?: { exercise_id?: string; quiz_id?: string },
  ): LessonContentBlock => {
    blockSeq += 1;
    const suffix = String(blockSeq).padStart(12, '0');
    return {
      id: `62000000-0000-4000-8000-${suffix}`,
      lesson_id,
      locale: 'az',
      block_type,
      sort_order,
      title,
      content,
      exercise_id: refs?.exercise_id ?? null,
      quiz_id: refs?.quiz_id ?? null,
      is_published: true,
    };
  };

  const blocks: LessonContentBlock[] = [
    // ================= DƏRS 2.1 =================
    blk(PY_M2_IDS.LES_2_1, 1, 'heading', null, {
      level: 2,
      text: 'Proqramı necə canlı və interaktiv edirik?',
    }),
    blk(PY_M2_IDS.LES_2_1, 2, 'paragraph', null, {
      text: 'İndiyə qədər yazdığımız proqramlarda bütün məlumatı özümüz kodun içinə yazırdıq. Amma real tətbiqlər — məsələn, bankomat, qeydiyyat forması və ya mesaj proqramı — istifadəçidən məlumat alır. Python-da bunu `input()` funksiyası ilə edirik.',
    }),
    blk(PY_M2_IDS.LES_2_1, 3, 'code', 'İstifadəçidən ad soruşmaq', {
      language: 'python',
      filename: 'dialoq.py',
      code: 'ad = input("Adınız nədir? ")\nprint("Salam,", ad, "- Kodera-ya xoş gəldin!")',
      expected_output: 'Adınız nədir? Aysel\nSalam, Aysel - Kodera-ya xoş gəldin!',
    }),
    blk(PY_M2_IDS.LES_2_1, 4, 'explanation', 'Kod işləyərkən nə baş verir?', {
      text: '`input()` çağırılanda proqram dayanır və istifadəçinin cavab yazmasını gözləyir:',
      steps: [
        { line: 1, note: '`input(...)` istifadəçinin yazdığı mətni oxuyur və `ad` adlı dəyişənə saxlayır.' },
        { line: 2, note: 'Sonra `print()` həmin dəyişəndən istifadə edərək fərdi salamlaşma göstərir.' },
      ],
    }),
    blk(PY_M2_IDS.LES_2_1, 5, 'warning', 'Vacib qayda: input() həmişə mətn qaytarır!', {
      text: 'İstifadəçi klaviaturadan `20` yazsa belə, Python bunu ədəd kimi yox, `"20"` mətni (`str`) kimi qəbul edir. Növbəti dərsdə onu ədədə çevirməyi öyrənəcəyik.',
      common_mistake: 'yas = input()\nprint(yas + 1)   # TypeError: mətnlə ədəd toplanmır!',
    }),
    blk(PY_M2_IDS.LES_2_1, 6, 'exercise', 'Özün sına: Fərdi salamlaşma', { display_mode: 'inline' }, {
      exercise_id: PY_M2_IDS.EX_2_1,
    }),
    blk(PY_M2_IDS.LES_2_1, 7, 'quiz', 'Bilik yoxlaması', { display_mode: 'inline' }, {
      quiz_id: PY_M2_IDS.QUIZ_2_1,
    }),
    blk(PY_M2_IDS.LES_2_1, 8, 'summary', 'Dərs 2.1 Xülasəsi', {
      key_takeaways: [
        '`input()` istifadəçidən məlumat oxuyur və dəyişəndə saxlamağa imkan verir.',
        '`input()` nəticəsi həmişə mətn (`str`) növündə olur.',
      ],
      next_step_hint: 'İndi daxil edilən rəqəmlərlə real hesablamalar aparmağı öyrənək!',
    }),

    // ================= DƏRS 2.2 =================
    blk(PY_M2_IDS.LES_2_2, 1, 'heading', null, {
      level: 2,
      text: 'Mətni ədədə çevirmək və hesablamalar',
    }),
    blk(PY_M2_IDS.LES_2_2, 2, 'paragraph', null, {
      text: 'İstifadəçidən yaş, qiymət və ya məsafə aldıqda onun üzərində toplama, çıxma, vurma və bölmə etmək istəyirik. Bunun üçün `input()`-dan gələn mətni `int()` (tam ədəd) və ya `float()` (kəsr ədəd) funksiyasına ötürürük.',
    }),
    blk(PY_M2_IDS.LES_2_2, 3, 'code', 'Əsas riyazi operatorlar', {
      language: 'python',
      filename: 'hesablama.py',
      code: 'a = 15\nb = 4\nprint("Toplama:", a + b)\nprint("Çıxma:", a - b)\nprint("Vurma:", a * b)\nprint("Bölmə:", a / b)',
      expected_output: 'Toplama: 19\nÇıxma: 11\nVurma: 60\nBölmə: 3.75',
    }),
    blk(PY_M2_IDS.LES_2_2, 4, 'example', 'Real Nümunə: Taksi Gediş Haqqı', {
      scenario: 'Açılış qiyməti 2 AZN, hər kilometr isə 0.80 AZN olan taksi hesablayıcısı:',
      language: 'python',
      code: 'km = float(input())\node = 2 + (km * 0.80)\nprint("Ödəniş:", ode, "AZN")',
      expected_output: 'Ödəniş: 6.0 AZN   # (km = 5 olduqda)',
      walkthrough:
        '`float(input())` istifadəçinin yazdığı `"5"` və ya `"3.5"` mətnini kəsr ədədə çevirir ki, `0.80`-ə vura bilək.',
    }),
    blk(PY_M2_IDS.LES_2_2, 5, 'warning', 'Tez-tez edilən xəta: Rəqəm olmayan mətni int() etmək', {
      text: '`int("salam")` yazdıqda Python `"salam"` sözünü rəqəmə çevirə bilmədiyi üçün `ValueError` verir. Eyni zamanda kəsr ədəd üçün `int("3.5")` yox, `float("3.5")` istifadə olunmalıdır.',
      common_mistake: 'x = int("3.5")    # ValueError!\nx = float("3.5")  # DÜZGÜN -> 3.5',
    }),
    blk(PY_M2_IDS.LES_2_2, 6, 'exercise', 'Özün sına: Yaş kalkulyatoru', { display_mode: 'inline' }, {
      exercise_id: PY_M2_IDS.EX_2_2,
    }),
    blk(PY_M2_IDS.LES_2_2, 7, 'quiz', 'Bilik yoxlaması', { display_mode: 'inline' }, {
      quiz_id: PY_M2_IDS.QUIZ_2_2,
    }),
    blk(PY_M2_IDS.LES_2_2, 8, 'summary', 'Dərs 2.2 Xülasəsi', {
      key_takeaways: [
        'Tam ədəd üçün `int(input())`, kəsr ədəd üçün `float(input())` istifadə edin.',
        'Python-da əsas operatorlar `+`, `-`, `*`, `/` işarələridir.',
      ],
      next_step_hint: 'Növbəti dərsdə proqrama şərtlərə əsasən qərar verməyi (`if`/`else`) öyrədəcəyik.',
    }),

    // ================= DƏRS 2.3 =================
    blk(PY_M2_IDS.LES_2_3, 1, 'heading', null, {
      level: 2,
      text: 'Proqram necə qərar verir?',
    }),
    blk(PY_M2_IDS.LES_2_3, 2, 'paragraph', null, {
      text: 'Həyatda hər gün şərtlərə görə qərar veririk: "Əgər yağış yağırsa, çətir götür; əks halda götürmə". Və ya "Əgər avtobus kartında balans 0.50 AZN-dən çoxdursa, keç; yoxsa xəbərdarlıq göstər". Python-da bu məntiq `if` (əgər), `elif` (yox əgər) və `else` (əks halda) sözləri ilə yazılır.',
    }),
    blk(PY_M2_IDS.LES_2_3, 3, 'code', 'Avtobus kartı balansı yoxlaması', {
      language: 'python',
      filename: 'balans.py',
      code: 'balans = 1.20\nif balans >= 0.50:\n    print("Keçid uğurludur!")\nelse:\n    print("Balans kifayət etmir.")',
      expected_output: 'Keçid uğurludur!',
    }),
    blk(PY_M2_IDS.LES_2_3, 4, 'explanation', '3 vacib detalı yadda saxla', {
      text: '`if / else` yazarkən Python-un ən önəmli qaydaları bunlardır:',
      steps: [
        { line: 2, note: 'Şərtin sonunda mütləq iki nöqtə (`:`) qoyulur.' },
        {
          line: 3,
          note: 'Şərt doğru olduqda işləyəcək kod **4 boşluq içəridən** (indentation / Tab) yazılır.',
        },
        {
          line: 4,
          note: 'Müqayisə işarələri: `==` (bərabərdir), `!=` (fərqlidir), `>` (böyükdür), `<` (kiçikdir), `>=` (böyük və ya bərabər), `<=` (kiçik və ya bərabər).',
        },
      ],
    }),
    blk(PY_M2_IDS.LES_2_3, 5, 'example', 'Birdən çox seçim: if / elif / else', {
      scenario: 'Hava temperaturuna görə geyim məsləhəti verən proqram:',
      language: 'python',
      code: 'temp = 18\nif temp >= 25:\n    print("Hava istidir, yüngül geyinin.")\nelif temp >= 15:\n    print("Hava mülayimdir.")\nelse:\n    print("Hava soyuqdur, gödəkçə geyinin.")',
      expected_output: 'Hava mülayimdir.',
      walkthrough: 'Python şərtləri yuxarıdan aşağıya yoxlayır və ilk doğru olan bloku icra edib çıxır.',
    }),
    blk(PY_M2_IDS.LES_2_3, 6, 'warning', 'Ən çox edilən 2 şərt xətası', {
      text: '1) Bərabərliyi yoxlayanda tək `=` yazmaq (`if yas = 18:` səhvdir, `if yas == 18:` düzgündür). 2) `:` işarəsini və ya 4 boşluğu unutmaq (`IndentationError`).',
      common_mistake: 'if bal >= 51\nprint("Keçdiniz")   # XƏTA: : və 4 boşluq yoxdur!',
    }),
    blk(PY_M2_IDS.LES_2_3, 7, 'exercise', 'Özün sına: İmtahan nəticəsi', { display_mode: 'inline' }, {
      exercise_id: PY_M2_IDS.EX_2_3,
    }),
    blk(PY_M2_IDS.LES_2_3, 8, 'quiz', 'Bilik yoxlaması', { display_mode: 'inline' }, {
      quiz_id: PY_M2_IDS.QUIZ_2_3,
    }),
    blk(PY_M2_IDS.LES_2_3, 9, 'summary', 'Dərs 2.3 Xülasəsi', {
      key_takeaways: [
        '`if`, `elif`, `else` proqramın şərtlərə görə fərqli yollar seçməsini təmin edir.',
        'Müqayisə üçün `==`, böyük-bərabər üçün `>=`, kiçik-bərabər üçün `<=` yazılır.',
        'Şərtin altındakı sətirlər mütləq 4 boşluq (Tab) içəridən başlamalıdır.',
      ],
      next_step_hint: 'İndi bütün öyrəndiklərinizi bir araya gətirib ilk mini-layihənizi yazın!',
    }),

    // ================= DƏRS 2.4 =================
    blk(PY_M2_IDS.LES_2_4, 1, 'heading', null, {
      level: 2,
      text: 'İlk real mini-layihənizə hazırsınız!',
    }),
    blk(PY_M2_IDS.LES_2_4, 2, 'paragraph', null, {
      text: 'Təbrik edirik! Heç bir başlanğıc bilik olmadan artıq `print()`, dəyişənlər, `str`/`int`/`float`, `input()`, riyazi hesablamalar və `if`/`elif`/`else` şərtlərini mənimsəmisiniz. İndi bunların hamısını bir real tapşırıqda birləşdirəcəyik: **Kino zalı üçün Ağıllı Bilet Qiymət Kalkulyatoru**.',
    }),
    blk(PY_M2_IDS.LES_2_4, 3, 'explanation', 'Məsələni kiçik addımlara bölək', {
      text: 'Peşəkar proqramçılar heç vaxt kodu tələsik yazmırlar — əvvəlcə addımları planlaşdırırlar:',
      steps: [
        { line: 1, note: 'İstifadəçidən 2 məlumat al: `yas = int(input())` və `say = int(input())`.' },
        {
          line: 2,
          note: 'Yaşa görə bir biletin qiymətini müəyyən et: 12-dən kiçik → 5 AZN; 12–64 arası → 10 AZN; 65 və yuxarı → 6 AZN.',
        },
        { line: 3, note: 'Ümumi məbləği hesabla: `cem = qiymet * say`.' },
        { line: 4, note: 'Nəticəni səliqəli çap et: `print("Ödəniş:", cem, "AZN")`.' },
      ],
    }),
    blk(PY_M2_IDS.LES_2_4, 4, 'note', '5 fərqli testlə (sərhəd halları daxil) yoxlanacaq', {
      text: 'Aşağıdakı kodu işə saldıqda sistem proqramınızı avtomatik olaraq uşaq (8 yaş), böyük (25 yaş), yaşlı (70 yaş) və sərhəd halları (tam 12 yaş və tam 65 yaş) ilə yoxlayacaq.',
    }),
    blk(PY_M2_IDS.LES_2_4, 5, 'exercise', 'Mini-Layihə: Ağıllı Bilet Kalkulyatoru', { display_mode: 'inline' }, {
      exercise_id: PY_M2_IDS.EX_2_4,
    }),
    blk(PY_M2_IDS.LES_2_4, 6, 'quiz', 'Modul 2 Yekun Testi', { display_mode: 'inline' }, {
      quiz_id: PY_M2_IDS.QUIZ_2_4,
    }),
    blk(PY_M2_IDS.LES_2_4, 7, 'summary', 'İlk 2 Pulsuz Modulu Uğurla Tamamladınız!', {
      key_takeaways: [
        'Sıfırdan başlayaraq istifadəçi ilə dialoq quran, hesablama aparan və qərar verən tam Python proqramı yazdınız.',
        'Modul 3-dən etibarən mətnlər, məntiqi operatorlar, dövrlər, siyahılar, funksiyalar, OOP və irəli mövzular sizi gözləyir.',
      ],
      next_step_hint:
        'Aşağıdakı qeydiyyat dəvəti vasitəsilə müraciət edərək tam Python kursuna qoşula bilərsiniz.',
    }),
  ];

  return { lessons, blocks, exercises, quizzes };
}
