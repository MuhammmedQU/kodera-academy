import type { z } from 'zod';
import type {
  applicationReviewSchema,
  contentBlockUpsertSchema,
  courseUpsertSchema,
  exerciseAttemptCreateSchema,
  exercisePatchSchema,
  exerciseUpsertSchema,
  lessonProgressUpdateSchema,
  lessonUpsertSchema,
  mediaUploadSchema,
  moduleUpsertSchema,
  oauthSandboxSchema,
  platformSettingsUpdateSchema,
  profileUpdateSchema,
  quizPatchSchema,
  quizSubmitSchema,
  quizUpsertSchema,
  reapplySchema,
  registerSchema,
} from '../../src/shared/validation/schemas.js';

export type RegisterInput = z.infer<typeof registerSchema>;
export type ReapplyInput = z.infer<typeof reapplySchema>;
export type OAuthSandboxInput = z.infer<typeof oauthSandboxSchema>;
export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;
export type ApplicationReviewInput = z.infer<typeof applicationReviewSchema>;
export type CourseUpsertInput = z.infer<typeof courseUpsertSchema>;
export type ModuleUpsertInput = z.infer<typeof moduleUpsertSchema>;
export type LessonUpsertInput = z.infer<typeof lessonUpsertSchema>;
export type ContentBlockUpsertInput = z.infer<typeof contentBlockUpsertSchema>;
export type ExerciseUpsertInput = z.infer<typeof exerciseUpsertSchema>;
export type ExercisePatchInput = z.infer<typeof exercisePatchSchema>;
export type QuizUpsertInput = z.infer<typeof quizUpsertSchema>;
export type QuizPatchInput = z.infer<typeof quizPatchSchema>;
export type MediaUploadInput = z.infer<typeof mediaUploadSchema>;
export type PlatformSettingsUpdateInput = z.infer<typeof platformSettingsUpdateSchema>;
export type QuizSubmitInput = z.infer<typeof quizSubmitSchema>;
export type LessonProgressUpdateInput = z.infer<typeof lessonProgressUpdateSchema>;
export type ExerciseAttemptCreateInput = z.infer<typeof exerciseAttemptCreateSchema>;
