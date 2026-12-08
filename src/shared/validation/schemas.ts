import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const phoneRegex = /^\+?[0-9\s\-()]{7,25}$/;
const whatsappDigitsRegex = /^[1-9][0-9]{7,14}$/;
const languageRegex = /^[a-z0-9_+-]{1,40}$/;

export const registerFormSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(2, 'Ad ən azı 2 simvoldan ibarət olmalıdır.')
    .max(60, 'Ad ən çoxu 60 simvol ola bilər.'),
  last_name: z
    .string()
    .trim()
    .min(2, 'Soyad ən azı 2 simvoldan ibarət olmalıdır.')
    .max(60, 'Soyad ən çoxu 60 simvol ola bilər.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Düzgün email ünvanı daxil edin.')
    .max(180, 'Email ünvanı çox uzundur.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Telefon nömrəsi daxil edilməlidir (məs., 070 123 45 67 və ya +994 70 123 45 67).')
    .refine((v) => phoneRegex.test(v), {
      message: 'Telefon nömrəsi formatı düzgün deyil (məs., +994 50 123 45 67).',
    }),
  password: z
    .string()
    .min(8, 'Şifrə ən azı 8 simvoldan ibarət olmalıdır.')
    .max(128, 'Şifrə ən çoxu 128 simvol ola bilər.')
    .regex(/[A-Za-z]/, 'Şifrədə ən azı bir hərf olmalıdır.')
    .regex(/[0-9]/, 'Şifrədə ən azı bir rəqəm olmalıdır.'),
  learning_goals: z
    .string()
    .trim()
    .max(1000, 'Öyrənmə məqsədi ən çoxu 1000 simvol ola bilər.')
    .optional(),
});

export type RegisterFormInput = z.infer<typeof registerFormSchema>;

export const registerSchema = z
  .object({
    first_name: z
      .string()
      .trim()
      .min(1, 'Ad daxil edilməlidir.')
      .max(60, 'Ad ən çoxu 60 simvol ola bilər.')
      .optional(),
    last_name: z
      .string()
      .trim()
      .min(1, 'Soyad daxil edilməlidir.')
      .max(60, 'Soyad ən çoxu 60 simvol ola bilər.')
      .optional(),
    full_name: z
      .string()
      .trim()
      .min(2, 'Ad və soyad ən azı 2 simvoldan ibarət olmalıdır.')
      .max(120, 'Ad və soyad ən çoxu 120 simvol ola bilər.')
      .optional(),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .email('Düzgün email ünvanı daxil edin.')
      .max(180, 'Email ünvanı çox uzundur.'),
    password: z
      .string()
      .min(8, 'Şifrə ən azı 8 simvoldan ibarət olmalıdır.')
      .max(128, 'Şifrə ən çoxu 128 simvol ola bilər.')
      .regex(/[A-Za-z]/, 'Şifrədə ən azı bir hərf olmalıdır.')
      .regex(/[0-9]/, 'Şifrədə ən azı bir rəqəm olmalıdır.'),
    phone: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined))
      .refine((v) => v === undefined || phoneRegex.test(v), {
        message: 'Telefon nömrəsi formatı düzgün deyil (məs., +994 50 123 45 67).',
      }),
    learning_goals: z
      .string()
      .trim()
      .max(1000, 'Öyrənmə məqsədi ən çoxu 1000 simvol ola bilər.')
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
  })
  .superRefine((data, ctx) => {
    const composed =
      data.full_name?.trim() ||
      [data.first_name?.trim(), data.last_name?.trim()].filter(Boolean).join(' ').trim();
    if (!composed || composed.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['full_name'],
        message: 'Ad və soyad ən azı 2 simvoldan ibarət olmalıdır.',
      });
    } else if (composed.length > 120) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['full_name'],
        message: 'Ad və soyad ən çoxu 120 simvol ola bilər.',
      });
    }
  })
  .transform((data) => {
    const composedFullName = (
      data.full_name?.trim() ||
      [data.first_name?.trim(), data.last_name?.trim()].filter(Boolean).join(' ').trim()
    ).slice(0, 120);
    return {
      ...data,
      full_name: composedFullName,
    };
  });

export type RegisterInput = z.infer<typeof registerSchema>;

export const reapplySchema = z
  .object({
    phone: z
      .string()
      .trim()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined))
      .refine((v) => v === undefined || phoneRegex.test(v), {
        message: 'Telefon nömrəsi formatı düzgün deyil (məs., +994 50 123 45 67).',
      }),
    learning_goals: z
      .string()
      .trim()
      .max(1000, 'Öyrənmə məqsədi ən çoxu 1000 simvol ola bilər.')
      .optional()
      .transform((v) => (v && v.length > 0 ? v : undefined)),
  })
  .strict();

export type ReapplyInput = z.infer<typeof reapplySchema>;

export const oauthSandboxSchema = z.object({
  provider: z.literal('google').default('google'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Düzgün Google email ünvanı daxil edin.')
    .max(180),
  full_name: z
    .string()
    .trim()
    .min(2, 'Ad və soyad ən azı 2 simvoldan ibarət olmalıdır.')
    .max(120)
    .optional(),
  first_name: z.string().trim().max(60).optional(),
  last_name: z.string().trim().max(60).optional(),
  phone: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined))
    .refine((v) => v === undefined || phoneRegex.test(v), {
      message: 'Telefon nömrəsi formatı düzgün deyil.',
    }),
  avatar_url: z
    .string()
    .trim()
    .max(500)
    .regex(/^https:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\/[^\s<>"]*)?$/, 'Avatar URL https:// ilə başlamalıdır.')
    .optional(),
});

export type OAuthSandboxInput = z.infer<typeof oauthSandboxSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Düzgün email ünvanı daxil edin.'),
  password: z.string().min(1, 'Şifrəni daxil edin.'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().toLowerCase().email('Düzgün email ünvanı daxil edin.'),
});

export const resendVerificationSchema = z.object({
  email: z.string().trim().toLowerCase().email('Düzgün email ünvanı daxil edin.'),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'Yeni şifrə ən azı 8 simvoldan ibarət olmalıdır.')
      .max(128, 'Şifrə ən çoxu 128 simvol ola bilər.')
      .regex(/[A-Za-z]/, 'Şifrədə ən azı bir hərf olmalıdır.')
      .regex(/[0-9]/, 'Şifrədə ən azı bir rəqəm olmalıdır.'),
    confirmPassword: z.string().min(1, 'Şifrə təsdiqini daxil edin.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Şifrələr uyğun gəlmir.',
    path: ['confirmPassword'],
  });

export const profileUpdateSchema = z
  .object({
    full_name: z
      .string()
      .trim()
      .min(2, 'Ad və soyad ən azı 2 simvoldan ibarət olmalıdır.')
      .max(120, 'Ad və soyad ən çoxu 120 simvol ola bilər.'),
    phone: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null))
      .refine((v) => v === null || phoneRegex.test(v), {
        message: 'Telefon nömrəsi formatı düzgün deyil.',
      }),
    learning_goals: z
      .string()
      .trim()
      .max(1000, 'Öyrənmə məqsədi ən çoxu 1000 simvol ola bilər.')
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    preferred_locale: z.enum(['az', 'en']).optional(),
  })
  .strict();

export const applicationReviewSchema = z
  .object({
    decision: z.enum(['approved', 'rejected']),
    rejection_reason: z.string().trim().max(500).nullable().optional(),
    internal_note: z.string().trim().max(2000).optional(),
  })
  .strict();

export const applicationNoteSchema = z
  .object({
    note: z.string().trim().min(1, 'Qeyd boş ola bilməz.').max(2000),
  })
  .strict();

export const studentAccountStatusSchema = z
  .object({
    account_status: z.enum(['active', 'suspended']),
    reason: z.string().trim().max(500).optional(),
  })
  .strict();

export const assignEnrollmentSchema = z
  .object({
    student_id: z.string().uuid('Tələbə ID düzgün deyil.'),
    course_ids: z
      .array(z.string().uuid())
      .min(1, 'Ən azı bir kurs seçin.')
      .transform((ids) => Array.from(new Set(ids))),
  })
  .strict();

export const revokeEnrollmentSchema = z
  .object({
    revoke_reason: z.string().trim().max(500).optional(),
  })
  .strict();

export const courseUpsertSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .toLowerCase()
      .regex(slugRegex, 'Slug yalnız kiçik latın hərfləri, rəqəmlər və tire (-) ola bilər.'),
    locale: z.enum(['az', 'en']).default('az'),
    title: z.string().trim().min(2).max(160),
    subtitle: z.string().trim().max(280).nullable().optional(),
    description: z.string().trim().min(10).max(5000),
    learning_objectives: z.array(z.string().trim().min(2).max(300)).default([]),
    target_audience: z.string().trim().max(1000).nullable().optional(),
    programming_language: z
      .string()
      .trim()
      .toLowerCase()
      .regex(languageRegex, 'Proqramlaşdırma dili formatı düzgün deyil (məs., python, c++, sql).')
      .default('python'),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    estimated_duration_minutes: z.coerce.number().int().min(0).max(100000).default(0),
    cover_image_path: z.string().trim().max(500).nullable().optional(),
    sort_order: z.coerce.number().int().min(0).default(0),
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
  })
  .strict();

export const coursePatchSchema = z
  .object({
    slug: z.string().trim().toLowerCase().regex(slugRegex).optional(),
    locale: z.enum(['az', 'en']).optional(),
    title: z.string().trim().min(2).max(160).optional(),
    subtitle: z.string().trim().max(280).nullable().optional(),
    description: z.string().trim().min(10).max(5000).optional(),
    learning_objectives: z.array(z.string().trim().min(2).max(300)).optional(),
    target_audience: z.string().trim().max(1000).nullable().optional(),
    programming_language: z
      .string()
      .trim()
      .toLowerCase()
      .regex(languageRegex, 'Proqramlaşdırma dili formatı düzgün deyil.')
      .optional(),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    estimated_duration_minutes: z.coerce.number().int().min(0).max(100000).optional(),
    cover_image_path: z.string().trim().max(500).nullable().optional(),
    sort_order: z.coerce.number().int().min(0).optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const moduleUpsertSchema = z
  .object({
    course_id: z.string().uuid(),
    slug: z.string().trim().toLowerCase().regex(slugRegex),
    title: z.string().trim().min(2).max(160),
    description: z.string().trim().max(1000).nullable().optional(),
    sort_order: z.coerce.number().int().min(0),
    is_public: z.boolean().default(false),
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
  })
  .strict();

export const modulePatchSchema = z
  .object({
    slug: z.string().trim().toLowerCase().regex(slugRegex).optional(),
    title: z.string().trim().min(2).max(160).optional(),
    description: z.string().trim().max(1000).nullable().optional(),
    sort_order: z.coerce.number().int().min(0).optional(),
    is_public: z.boolean().optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const lessonUpsertSchema = z
  .object({
    module_id: z.string().uuid(),
    slug: z.string().trim().toLowerCase().regex(slugRegex),
    title: z.string().trim().min(2).max(180),
    summary: z.string().trim().max(1000).nullable().optional(),
    estimated_minutes: z.coerce.number().int().min(1).max(300).default(10),
    sort_order: z.coerce.number().int().min(0),
    status: z.enum(['draft', 'published', 'archived']).default('draft'),
  })
  .strict();

export const lessonPatchSchema = z
  .object({
    module_id: z.string().uuid().optional(),
    slug: z.string().trim().toLowerCase().regex(slugRegex).optional(),
    title: z.string().trim().min(2).max(180).optional(),
    summary: z.string().trim().max(1000).nullable().optional(),
    estimated_minutes: z.coerce.number().int().min(1).max(300).optional(),
    sort_order: z.coerce.number().int().min(0).optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const reorderItemsSchema = z
  .object({
    ordered_ids: z
      .array(z.string().uuid())
      .min(1, 'Ən azı bir element göndərilməlidir.')
      .max(200)
      .transform((ids) => Array.from(new Set(ids))),
  })
  .strict();

export const contentBlockPatchSchema = z
  .object({
    sort_order: z.coerce.number().int().min(0).optional(),
    title: z.string().trim().max(180).nullable().optional(),
    content: z.record(z.string(), z.unknown()).optional(),
    is_published: z.boolean().optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const contentBlockUpsertSchema = z
  .object({
    lesson_id: z.string().uuid(),
    locale: z.enum(['az', 'en']).default('az'),
    block_type: z.enum([
      'heading',
      'paragraph',
      'image',
      'code',
      'explanation',
      'example',
      'note',
      'warning',
      'exercise',
      'quiz',
      'summary',
    ]),
    sort_order: z.coerce.number().int().min(0),
    title: z.string().trim().max(180).nullable().optional(),
    content: z.record(z.string(), z.unknown()).default({}),
    exercise_id: z.string().uuid().nullable().optional(),
    quiz_id: z.string().uuid().nullable().optional(),
    is_published: z.boolean().default(true),
  })
  .strict()
  .superRefine((val, ctx) => {
    if (val.block_type === 'exercise' && (!val.exercise_id || val.quiz_id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Exercise bloku üçün exercise_id mütləqdir.',
      });
    }
    if (val.block_type === 'quiz' && (!val.quiz_id || val.exercise_id)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Quiz bloku üçün quiz_id mütləqdir.',
      });
    }
    if (
      val.block_type !== 'exercise' &&
      val.block_type !== 'quiz' &&
      (val.exercise_id || val.quiz_id)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Bu blok növü exercise_id və ya quiz_id daşıya bilməz.',
      });
    }
  });

export const exerciseUpsertSchema = z
  .object({
    lesson_id: z.string().uuid(),
    locale: z.enum(['az', 'en']).default('az'),
    title: z.string().trim().min(2).max(180),
    instructions: z.string().trim().min(5).max(5000),
    programming_language: z
      .string()
      .trim()
      .toLowerCase()
      .regex(languageRegex, 'Proqramlaşdırma dili formatı düzgün deyil.')
      .default('python'),
    starter_code: z.string().max(20000).default(''),
    solution_code: z.string().max(20000).optional(),
    hints: z.array(z.string().trim().min(1).max(500)).default([]),
    execution_mode: z.enum(['pyodide_worker', 'static_review']).default('pyodide_worker'),
    time_limit_ms: z.coerce.number().int().min(500).max(15000).default(3000),
    max_output_chars: z.coerce.number().int().min(256).max(50000).default(10000),
    status: z.enum(['draft', 'published', 'archived']).default('published'),
    test_cases: z
      .array(
        z
          .object({
            label: z.string().trim().min(1).max(160),
            stdin_input: z.string().max(5000).default(''),
            expected_stdout: z.string().max(10000).nullable().optional(),
            assertion_code: z.string().max(10000).nullable().optional(),
            is_hidden: z.boolean().default(false),
            sort_order: z.coerce.number().int().min(0).default(0),
          })
          .refine(
            (tc) =>
              (typeof tc.expected_stdout === 'string' && tc.expected_stdout.length > 0) ||
              (typeof tc.assertion_code === 'string' && tc.assertion_code.trim().length > 0),
            {
              message: 'Hər test halında gözlənilən çıxış və ya assertion kodu olmalıdır.',
            },
          ),
      )
      .default([]),
  })
  .strict();

export const quizUpsertSchema = z
  .object({
    lesson_id: z.string().uuid(),
    locale: z.enum(['az', 'en']).default('az'),
    title: z.string().trim().min(2).max(180),
    description: z.string().trim().max(1000).nullable().optional(),
    passing_score_percent: z.coerce.number().int().min(0).max(100).default(70),
    max_attempts: z.coerce.number().int().min(1).nullable().optional(),
    status: z.enum(['draft', 'published', 'archived']).default('published'),
    questions: z
      .array(
        z
          .object({
            question_type: z.enum(['single_choice', 'multiple_choice', 'true_false']),
            prompt: z.string().trim().min(3).max(2000),
            code_snippet: z.string().max(10000).nullable().optional(),
            code_language: z
              .string()
              .trim()
              .toLowerCase()
              .nullable()
              .optional()
              .transform((v) => (v && v.length > 0 ? v : null))
              .refine((v) => v === null || languageRegex.test(v), {
                message: 'Kod dili formatı düzgün deyil.',
              }),
            explanation: z.string().trim().max(2000).nullable().optional(),
            points: z.coerce.number().int().min(1).max(100).default(1),
            sort_order: z.coerce.number().int().min(0).default(0),
            options: z
              .array(
                z.object({
                  option_text: z.string().trim().min(1).max(500),
                  is_correct: z.boolean(),
                  sort_order: z.coerce.number().int().min(0).default(0),
                }),
              )
              .min(2),
          })
          .superRefine((q, ctx) => {
            const correctCount = q.options.filter((o) => o.is_correct).length;
            if (correctCount === 0) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Hər sualda ən azı bir düzgün cavab seçilməlidir.',
              });
            }
            if (
              (q.question_type === 'single_choice' || q.question_type === 'true_false') &&
              correctCount > 1
            ) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Tək seçimli sualda yalnız bir düzgün cavab ola bilər.',
              });
            }
          }),
      )
      .min(1),
  })
  .strict();

export const exercisePatchSchema = z
  .object({
    title: z.string().trim().min(2).max(180).optional(),
    instructions: z.string().trim().min(5).max(5000).optional(),
    programming_language: z
      .string()
      .trim()
      .toLowerCase()
      .regex(languageRegex, 'Proqramlaşdırma dili formatı düzgün deyil.')
      .optional(),
    starter_code: z.string().max(20000).optional(),
    solution_code: z.string().max(20000).optional(),
    hints: z.array(z.string().trim().min(1).max(500)).optional(),
    execution_mode: z.enum(['pyodide_worker', 'static_review']).optional(),
    time_limit_ms: z.coerce.number().int().min(500).max(15000).optional(),
    max_output_chars: z.coerce.number().int().min(256).max(50000).optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
    test_cases: z
      .array(
        z
          .object({
            label: z.string().trim().min(1).max(160),
            stdin_input: z.string().max(5000).default(''),
            expected_stdout: z.string().max(10000).nullable().optional(),
            assertion_code: z.string().max(10000).nullable().optional(),
            is_hidden: z.boolean().default(false),
            sort_order: z.coerce.number().int().min(0).default(0),
          })
          .refine(
            (tc) =>
              (typeof tc.expected_stdout === 'string' && tc.expected_stdout.length > 0) ||
              (typeof tc.assertion_code === 'string' && tc.assertion_code.trim().length > 0),
            {
              message: 'Hər test halında gözlənilən çıxış və ya assertion kodu olmalıdır.',
            },
          ),
      )
      .optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const quizPatchSchema = z
  .object({
    title: z.string().trim().min(2).max(180).optional(),
    description: z.string().trim().max(1000).nullable().optional(),
    passing_score_percent: z.coerce.number().int().min(0).max(100).optional(),
    max_attempts: z.coerce.number().int().min(1).nullable().optional(),
    status: z.enum(['draft', 'published', 'archived']).optional(),
    questions: quizUpsertSchema.shape.questions.optional(),
  })
  .strict()
  .refine((obj) => Object.keys(obj).length > 0, {
    message: 'Ən azı bir sahə yenilənməlidir.',
  });

export const mediaUploadSchema = z
  .object({
    bucket: z.enum(['public-media', 'lesson-media']).default('public-media'),
    filename: z
      .string()
      .trim()
      .min(1)
      .max(120)
      .regex(/^[a-zA-Z0-9._-]+$/, 'Fayl adında yalnız hərf, rəqəm, nöqtə, tire və alt xətt ola bilər.'),
    mime_type: z.enum(['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
    data_base64: z
      .string()
      .min(16)
      .max(4_200_000, 'Şəkil həcmi maksimum 3 MB ola bilər.'),
  })
  .strict();

export const platformSettingsUpdateSchema = z
  .object({
    academy_name: z.string().trim().min(2).max(100),
    academy_tagline: z.string().trim().min(2).max(240),
    logo_storage_path: z.string().trim().max(500).nullable().optional(),
    admin_login_email: z
      .string()
      .trim()
      .toLowerCase()
      .email('Düzgün administrator giriş emaili daxil edin.')
      .optional()
      .default('koderaaz@gmail.com'),
    contact_email: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v.toLowerCase() : null))
      .refine((v) => v === null || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        message: 'Düzgün əlaqə emaili daxil edin.',
      }),
    email_sender_name: z.string().trim().min(2).max(100).optional().default('Kodera Academy'),
    website_domain: z
      .string()
      .trim()
      .max(255)
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null))
      .refine((v) => v === null || /^https:\/\/[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(v), {
        message: 'Fərdi domen https:// ilə başlamalıdır (məs., https://example.az).',
      }),
    whatsapp_phone: z
      .string()
      .trim()
      .nullable()
      .optional()
      .transform((v) => {
        if (!v) return null;
        const digits = v.replace(/[^0-9]/g, '');
        return digits.length > 0 ? digits : null;
      })
      .refine((v) => v === null || whatsappDigitsRegex.test(v), {
        message: 'WhatsApp nömrəsi yalnız beynəlxalq rəqəmlərlə olmalıdır (məs., 994702045610).',
      }),
    whatsapp_button_enabled: z.boolean(),
    whatsapp_button_label: z.string().trim().min(2).max(100),
    whatsapp_message_template: z.string().trim().min(10).max(1000),
    alternative_contact_text: z.string().trim().max(500).nullable().optional(),
    registration_enabled: z.boolean(),
    default_public_modules_count: z.coerce.number().int().min(0).max(20),
  })
  .strict();

export const quizSubmitSchema = z
  .object({
    answers: z
      .array(
        z.object({
          question_id: z.string().uuid(),
          selected_option_ids: z.array(z.string().uuid()),
        }),
      )
      .min(1, 'Ən azı bir suala cavab verin.')
      .refine(
        (items) => new Set(items.map((a) => a.question_id)).size === items.length,
        { message: 'Eyni sual üçün təkrarlanan cavab göndərilə bilməz.' },
      ),
  })
  .strict();

export const lessonProgressUpdateSchema = z
  .object({
    status: z.enum(['not_started', 'in_progress', 'completed']),
  })
  .strict();

export const exerciseAttemptCreateSchema = z
  .object({
    submitted_code: z.string().max(50000),
    status: z.enum(['passed', 'failed', 'error', 'timeout']),
    passed_tests: z.number().int().min(0),
    total_tests: z.number().int().min(0),
    stdout: z.string().max(20000).nullable().optional(),
    stderr: z.string().max(20000).nullable().optional(),
    execution_time_ms: z.number().int().min(0).nullable().optional(),
    test_results: z
      .array(
        z.object({
          label: z.string().max(200),
          passed: z.boolean(),
          expected: z.string().max(2000).nullable().optional(),
          actual: z.string().max(2000).nullable().optional(),
          error: z.string().max(2000).nullable().optional(),
        }),
      )
      .max(50)
      .default([]),
  })
  .strict()
  .refine((v) => v.passed_tests <= v.total_tests, {
    message: 'Keçən test sayı ümumi test sayından çox ola bilməz.',
  })
  .refine((v) => v.status !== 'passed' || v.passed_tests === v.total_tests, {
    message: 'Keçmiş (passed) statusu yalnız bütün testlər keçdikdə qəbul edilir.',
  });

const httpsRepoUrlSchema = z
  .string()
  .trim()
  .max(500, 'Keçid 500 simvoldan uzun ola bilməz.')
  .nullable()
  .optional()
  .transform((v) => (v && v.length > 0 ? v : null))
  .refine(
    (v) => v === null || /^https:\/\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\/[^\s<>"]*)?$/.test(v),
    {
      message: 'Yalnız təhlükəsiz https:// keçidlərinə icazə verilir (məs., https://github.com/...).',
    },
  );

export const codeDraftUpsertSchema = z
  .object({
    scope_type: z.enum(['python_sandbox', 'sql_playground', 'lesson_exercise', 'project']),
    scope_key: z
      .string()
      .trim()
      .min(1, 'Qaralama açarı boş ola bilməz.')
      .max(120)
      .regex(/^[a-zA-Z0-9._:-]+$/, 'Qaralama açarı formatı düzgün deyil.'),
    language: z.enum(['python', 'sql']),
    code: z.string().max(50000, 'Kod maksimum 50,000 simvol ola bilər.'),
    stdin_text: z.string().max(10000).nullable().optional(),
    dataset_id: z
      .string()
      .trim()
      .regex(/^[a-z0-9_]{2,64}$/)
      .nullable()
      .optional(),
  })
  .strict();

export const sqlExerciseAttemptSubmitSchema = z
  .object({
    submitted_sql: z
      .string()
      .trim()
      .min(3, 'SQL sorğusu boş ola bilməz.')
      .max(20000, 'SQL sorğusu maksimum 20,000 simvol ola bilər.'),
  })
  .strict();

export const projectDraftSaveSchema = z
  .object({
    saved_code: z.string().max(50000, 'Kod maksimum 50,000 simvol ola bilər.'),
    checked_steps: z
      .array(z.number().int().min(0).max(50))
      .max(50)
      .transform((arr) => Array.from(new Set(arr)).sort((a, b) => a - b))
      .optional(),
    repo_url: httpsRepoUrlSchema,
    student_notes: z
      .string()
      .trim()
      .max(4000, 'Qeydlər ən çoxu 4000 simvol ola bilər.')
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
  })
  .strict();

export const projectSubmitSchema = z
  .object({
    submitted_code: z
      .string()
      .min(20, 'Təslim edilən layihə kodu ən azı 20 simvol olmalıdır.')
      .max(50000, 'Kod maksimum 50,000 simvol ola bilər.'),
    checked_steps: z
      .array(z.number().int().min(0).max(50))
      .max(50)
      .transform((arr) => Array.from(new Set(arr)).sort((a, b) => a - b))
      .optional(),
    repo_url: httpsRepoUrlSchema,
    student_notes: z
      .string()
      .trim()
      .max(4000, 'Qeydlər ən çoxu 4000 simvol ola bilər.')
      .nullable()
      .optional()
      .transform((v) => (v && v.length > 0 ? v : null)),
    test_evidence: z
      .array(
        z
          .object({
            label: z.string().trim().min(1).max(200),
            passed: z.boolean(),
            error: z.string().max(1000).nullable().optional(),
          })
          .strict(),
      )
      .max(50)
      .default([]),
  })
  .strict();

export const adminProjectReviewSchema = z
  .object({
    decision: z.enum(['completed', 'needs_revision']),
    teacher_feedback: z
      .string()
      .trim()
      .min(5, 'Müəllim rəyi ən azı 5 simvoldan ibarət olmalıdır.')
      .max(4000, 'Müəllim rəyi ən çoxu 4000 simvol ola bilər.'),
  })
  .strict();
