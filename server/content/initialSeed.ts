import type {
  AdminQuiz,
  Course,
  LessonContentBlock,
  LessonItem,
  ModuleItem,
  PublicExercise,
} from '../../src/shared/types/domain.js';
import { buildPythonModule1, PY_M1_IDS } from './pythonModule1.js';
import { buildPythonModule2, PY_M2_IDS } from './pythonModule2.js';
import { buildPythonModule3, PY_M3_MODULE_ID } from './pythonModule3.js';
import { buildPythonModule4 } from './pythonModule4.js';
import { buildPythonModule5, PY_M5_MODULE_ID } from './pythonModule5.js';
import { buildPythonModule6, PY_M6_MODULE_ID } from './pythonModule6.js';
import { buildPythonModule7, PY_M7_MODULE_ID } from './pythonModule7.js';
import { buildPythonModule8, PY_M8_MODULE_ID } from './pythonModule8.js';
import { buildPythonModule9, PY_M9_MODULE_ID } from './pythonModule9.js';
import { buildPythonModule10, PY_M10_MODULE_ID } from './pythonModule10.js';
import { buildPythonModule11, PY_M11_MODULE_ID } from './pythonModule11.js';
import { buildPythonModule12, PY_M12_MODULE_ID } from './pythonModule12.js';
import { enhanceLegacyBlocks, fixLegacyExerciseHints } from './pythonEnhancements.js';
import { applyPhaseBUpgrades } from './pythonPhaseBUpgrades.js';

function normalizeLf<T>(value: T): T {
  if (typeof value === 'string') {
    return value.replaceAll('\r\n', '\n') as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => normalizeLf(item)) as T;
  }
  if (value !== null && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = normalizeLf(v);
    }
    return out as T;
  }
  return value;
}

export interface SeedExercise extends PublicExercise {
  solution_code: string;
}

export interface InitialSeedContent {
  courses: Course[];
  modules: ModuleItem[];
  lessons: LessonItem[];
  blocks: LessonContentBlock[];
  exercises: SeedExercise[];
  quizzes: AdminQuiz[];
}

export const SEED_IDS = {
  COURSE_PYTHON: '10000000-0000-4000-8000-000000000001',
  COURSE_SQL: '10000000-0000-4000-8000-000000000002',

  MOD_PY_1: PY_M1_IDS.MOD_1,
  MOD_PY_2: PY_M2_IDS.MOD_2,
  MOD_PY_3: '20000000-0000-4000-8000-000000000003',
  MOD_SQL_1: '20000000-0000-4000-8000-000000000004',

  LES_PY_1_1: PY_M1_IDS.LES_1_1,
  LES_PY_1_2: PY_M1_IDS.LES_1_2,
  LES_PY_2_1: PY_M2_IDS.LES_2_1,
  LES_PY_2_4: PY_M2_IDS.LES_2_4,
  LES_PY_3_1: '30000000-0000-4000-8000-000000000009',
  LES_SQL_1_1: '30000000-0000-4000-8000-000000000010',

  EX_PY_1_2: PY_M1_IDS.EX_1_2,
  QUIZ_PY_1_2: PY_M1_IDS.QUIZ_1_2,
  Q_PY_1_2_1: PY_M1_IDS.Q_1_2_1,
  OPT_PY_1_2_1A: PY_M1_IDS.OPT_1_2_1A,
  OPT_PY_1_2_1B: PY_M1_IDS.OPT_1_2_1B,
} as const;

const NOW = '2026-11-24T00:00:00.000Z';

export function buildInitialSeedContent(): InitialSeedContent {
  const m1 = buildPythonModule1();
  const m2 = buildPythonModule2();
  const m3 = applyPhaseBUpgrades(buildPythonModule3());
  const m4 = applyPhaseBUpgrades(buildPythonModule4());
  const m5 = applyPhaseBUpgrades(buildPythonModule5());
  const m6 = applyPhaseBUpgrades(buildPythonModule6());
  const m7 = applyPhaseBUpgrades(buildPythonModule7());
  const m8 = applyPhaseBUpgrades(buildPythonModule8());
  const m9 = applyPhaseBUpgrades(buildPythonModule9());
  const m10 = buildPythonModule10();
  const m11 = buildPythonModule11();
  const m12 = buildPythonModule12();

  const allPythonLessons: LessonItem[] = [
    ...m1.lessons,
    ...m2.lessons,
    ...m3.lessons,
    ...m4.lessons,
    ...m5.lessons,
    ...m6.lessons,
    ...m7.lessons,
    ...m8.lessons,
    ...m9.lessons,
    ...m10.lessons,
    ...m11.lessons,
    ...m12.lessons,
  ];
  const pythonTotalMinutes = allPythonLessons.reduce((acc, l) => acc + l.estimated_minutes, 0);

  const courses: Course[] = [
    {
      id: SEED_IDS.COURSE_PYTHON,
      slug: 'python-esaslari',
      locale: 'az',
      title: 'Python Proqramlaşdırma — Sıfırdan Başlanğıc',
      subtitle: 'Sıfırdan peşəkar səviyyəyə qədər ardıcıl, praktik və 12 modulluq tam Python proqramı',
      description:
        'Bu kurs heç bir proqramlaşdırma təcrübəsi olmayanları sıfırdan peşəkar Python mühəndisliyinə aparır. İlk iki modul tamamilə pulsuzdur; 12 modul boyunca əsas anlayışlardan başlayaraq OOP, tipləmə (type hints), unittest, generator/dekorator mexanizmləri, SQLite təhlükəsizliyi, REST API/FastAPI, Big-O və asyncio mövzularını real məşqlər və buraxılış layihələri ilə öyrənəcəksiniz.',
      learning_objectives: [
        'Proqramlaşdırma düşüncə tərzini sıfırdan, heç bir texniki jarqona boğulmadan qazanmaq',
        'Python sintaksisi, dəyişənlər, dövrlər, kolleksiyalar, funksiyalar, fayllar və OOP ilə sərbəst işləmək',
        'Tip işarələri (type hints), dataclasses, təmiz kod (PEP 8), unittest və Python-un dərin mexanizmlərini (generatorlar, dekoratorlar, kontekst menecerləri) mənimsəmək',
        'SQLite/SQL Injection müdafiəsi, REST API/FastAPI, Big-O performansı, asyncio və real capstone layihələri qurmaq',
      ],
      target_audience: 'Məktəblilər, tələbələr və sıfırdan peşəkar Python öyrənmək istəyən hər kəs.',
      programming_language: 'python',
      difficulty: 'beginner',
      estimated_duration_minutes: pythonTotalMinutes,
      cover_image_path: null,
      sort_order: 1,
      status: 'published',
      is_published: true,
      published_at: NOW,
      archived_at: null,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: SEED_IDS.COURSE_SQL,
      slug: 'sql-verilenler-bazasi',
      locale: 'az',
      title: 'SQL və Verilənlər Bazası Əsasları',
      subtitle: 'Real layihələrdə məlumatları sorğulamaq, filtrləmək və analiz etmək',
      description:
        'SQL vasitəsilə cədvəllər, əlaqələr, SELECT/JOIN/GROUP BY sorğuları və verilənlər bazası məntiqini praktik tapşırıqlarla öyrənin.',
      learning_objectives: [
        'Relasiyalı verilənlər bazalarının necə işlədiyini anlamaq',
        'SELECT, WHERE, ORDER BY, JOIN və aqreqat sorğular yazmaq',
      ],
      target_audience: 'Backend, Data Analytics və proqramlaşdırma öyrənənlər.',
      programming_language: 'sql',
      difficulty: 'beginner',
      estimated_duration_minutes: 420,
      cover_image_path: null,
      sort_order: 2,
      status: 'published',
      is_published: true,
      published_at: NOW,
      archived_at: null,
      created_at: NOW,
      updated_at: NOW,
    },
  ];

  const modules: ModuleItem[] = [
    {
      id: SEED_IDS.MOD_PY_1,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-1-proqramlasdirmaya-ilk-addim',
      title: 'Modul 1: Proqramlaşdırmaya İlk Addım',
      description:
        'Kompüterin təlimatları necə başa düşdüyü, ilk Python kodu (print), dəyişənlər və əsas məlumat növləri (str, int, float).',
      sort_order: 1,
      is_public: true,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: SEED_IDS.MOD_PY_2,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-2-proqramin-dusunmesi-ve-unsiyyet',
      title: 'Modul 2: Proqramın Düşünməsi və İstifadəçi ilə Ünsiyyət',
      description:
        'İstifadəçidən məlumat almaq (input), hesablamalar, if/elif/else şərtləri və ilk tam mini-layihə.',
      sort_order: 2,
      is_public: true,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M3_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-3-metnler-ve-mentiq',
      title: 'Modul 3: Mətnlər, Məntiq və Mürəkkəb Şərtlər',
      description:
        'Mətnlərlə işləmək (indeks, dilimləmə, metodlar), True/False və məntiqi operatorlar (and, or, not), daxili şərtlər və modul layihəsi.',
      sort_order: 3,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: SEED_IDS.MOD_PY_3,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-3-dovrler-ve-tekrarlanan-emeliyyatlar',
      title: 'Modul 4: Dövrlər (for və while) ilə Təkrarlanan Əməliyyatlar',
      description:
        'Kod təkrarından qurtulmaq, for və while dövrləri, range(), break/continue, daxili dövrlər və modul layihəsi.',
      sort_order: 4,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M5_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-5-kolleksiyalar-list-tuple-set-dict',
      title: 'Modul 5: Məlumat Kolleksiyaları (list, tuple, set, dict)',
      description:
        'Siyahılar (list), dilimləmə və siyahı metodları, kortejlər (tuple), çoxluqlar (set), lüğətlər (dict), iç-içə strukturlar və Sinif Jurnalı layihəsi.',
      sort_order: 5,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M6_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-6-funksiyalar-scope-lambda-rekursiya',
      title: 'Modul 6: Funksiyalar, Görünüş Sahəsi və Dekompozisiya',
      description:
        'def ilə funksiya yaratmaq, parametrlər və arqumentlər (default, keyword), return, görünüş sahəsi (scope), lambda, rekursiya və Sifariş/Çek Sistemi layihəsi.',
      sort_order: 6,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M7_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-7-modullar-fayllar-ve-xetalar',
      title: 'Modul 7: Modullar, Mühit, Fayllarla İş və Xətaların İdarə Edilməsi',
      description:
        'Standart kitabxana (math, random, json), kompüterdə Python və IDE quraşdırılması, öz modulun, fayllarla iş (with open) və istisnalar (try/except, debugging).',
      sort_order: 7,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M8_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-8-alqoritmler-ve-oop',
      title: 'Modul 8: Əsas Alqoritmlər və Obyekt-Yönümlü Proqramlaşdırma (OOP)',
      description:
        'Məsələ həlli və əsas alqoritmlər (xətti və ikilik axtarış, sıralama), siniflər (class), obyektlər, __init__, kapsulyasiya, irsiyyət, polimorfizm və Bank Hesabı layihəsi.',
      sort_order: 8,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M9_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-9-praktik-layiheler-ve-capstone',
      title: 'Modul 9: Müasir Python, Praktik Layihələr və Yekun Buraxılış Layihəsi',
      description:
        'List/Dict Comprehension, enumerate() və zip(), Kontakt Meneceri tətbiqi və bütün kursu birləşdirən Yekun Buraxılış Layihəsi (Capstone).',
      sort_order: 9,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M10_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-10-tiplendirme-temiz-kod-ve-testetme',
      title: 'Modul 10: Tipləmə (Typing), Təmiz Kod və Vahid Testləri (unittest)',
      description:
        'Tip işarələri (list[int], dict[str, float], Optional, Union), dataclasses, *args/**kwargs, PEP 8, docstrings, venv/pip/requirements.txt və unittest ilə avtomatik testetmə.',
      sort_order: 10,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M11_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-11-python-derin-mexanizmleri-ve-standart-kitabxana',
      title: 'Modul 11: Python-un Dərin Mexanizmləri və Standart Kitabxana',
      description:
        'İteratorlar, generatorlar (yield), closures, dekoratorlar və functools.wraps, kontekst menecerləri (__enter__/__exit__), xüsusi istisnalar, regex (re) və datetime/pathlib/csv/collections.',
      sort_order: 11,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: PY_M12_MODULE_ID,
      course_id: SEED_IDS.COURSE_PYTHON,
      slug: 'modul-12-real-dunya-python-backend-ve-paralellik',
      title: 'Modul 12: Real Dünya Python, Backend API, Big-O, Asinxronluq və Final Layihə',
      description:
        'SQLite (sqlite3) və SQL Injection müdafiəsi, HTTP/REST API, status kodları və FastAPI əsasları, Big-O performansı, asyncio (async/await) və Final Advanced Capstone layihəsi.',
      sort_order: 12,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
    {
      id: SEED_IDS.MOD_SQL_1,
      course_id: SEED_IDS.COURSE_SQL,
      slug: 'modul-1-sql-giris',
      title: 'Modul 1: SQL-ə Giriş və İlk Sorğular',
      description: 'Cədvəllər, sətirlər, sütunlar və ilk SELECT sorğusu.',
      sort_order: 1,
      is_public: false,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
  ];

  const restrictedLessons: LessonItem[] = [
    {
      id: SEED_IDS.LES_SQL_1_1,
      module_id: SEED_IDS.MOD_SQL_1,
      slug: 'select-sorgusu',
      title: '1.1 SELECT sorğusu ilə məlumat oxumaq',
      summary: 'Yalnız SQL kursu təyin olunmuş tələbələr üçün məhdud dərs.',
      estimated_minutes: 12,
      sort_order: 1,
      status: 'published',
      is_published: true,
      created_at: NOW,
      updated_at: NOW,
    },
  ];

  const restrictedBlocks: LessonContentBlock[] = [
    {
      id: '63000000-0000-4000-8000-000000000003',
      lesson_id: SEED_IDS.LES_SQL_1_1,
      locale: 'az',
      block_type: 'code',
      sort_order: 1,
      title: 'İlk SELECT sorğusu',
      content: {
        language: 'sql',
        filename: 'query.sql',
        code: "SELECT full_name, city, gpa\nFROM students_demo\nWHERE gpa >= 85\nORDER BY gpa DESC;",
      },
      exercise_id: null,
      quiz_id: null,
      is_published: true,
    },
  ];

  return normalizeLf({
    courses,
    modules,
    lessons: [
      ...allPythonLessons,
      ...restrictedLessons,
    ],
    blocks: [
      ...enhanceLegacyBlocks([...m1.blocks, ...m2.blocks]),
      ...m3.blocks,
      ...m4.blocks,
      ...m5.blocks,
      ...m6.blocks,
      ...m7.blocks,
      ...m8.blocks,
      ...m9.blocks,
      ...m10.blocks,
      ...m11.blocks,
      ...m12.blocks,
      ...restrictedBlocks,
    ],
    exercises: [
      ...m1.exercises,
      ...m2.exercises,
      ...m3.exercises,
      ...m4.exercises,
      ...m5.exercises,
      ...m6.exercises,
      ...m7.exercises,
      ...m8.exercises,
      ...m9.exercises,
      ...m10.exercises,
      ...m11.exercises,
      ...m12.exercises,
    ].map((ex) => ({
      ...ex,
      hints: ex.hints.map(fixLegacyExerciseHints),
    })),
    quizzes: [
      ...m1.quizzes,
      ...m2.quizzes,
      ...m3.quizzes,
      ...m4.quizzes,
      ...m5.quizzes,
      ...m6.quizzes,
      ...m7.quizzes,
      ...m8.quizzes,
      ...m9.quizzes,
      ...m10.quizzes,
      ...m11.quizzes,
      ...m12.quizzes,
    ],
  });
}
