# Kodera Academy — Production Rollout & Rollback Runbook

> **Status:** HAZIR (Staging-də tam yoxlanılıb — **Production-a hələ tətbiq edilməyib**)  
> **Hədəf Release:** Phase 2 Coding Lab (Python Sandbox + SQL Playground + Projects Library + Teacher Review Queue) + Python Kurikulumu Modullar 1–12 (50 dərs, 112 tapşırıq, 49 quiz, 7 SVG diaqram)  
> **Əsas Prinsiplər:** Mövcud Production hesabları, şifrələri, rolları, qeydiyyatları (`enrollments`) və bütün tələbə irəliləyişi (`lesson_progress`, `exercise_attempts`, `quiz_attempts`, `quiz_attempt_answers`) **100% qorunur** — sıfır hesab sıfırlaması, sıfır `DELETE`.

---

## 1. Mühit İnventarı və Təsdiqlənmiş Production Baseline

### 1.1 Mühitlər (Sərt İzolyasiya)

| Komponent | Production (Hədəf — Təsdiq Gözləyir) | Staging (Test Mühiti) |
| :--- | :--- | :--- |
| **Vercel Layihəsi** | `kodera-academy` (team `MAGA` / `maga-bd64`) | `kodera-academy` (Preview) |
| **Git Branch** | `main` (hazırda `5cf88f7`) | `staging` |
| **Web URL** | `https://kodera-academy-delta.vercel.app` | `https://kodera-academy-git-staging-maga-bd64.vercel.app` |
| **Cari Canlı Deployment** | `dpl_BfZc7k5HgNgrW7gvjWzUJHMWJgd5` (`5cf88f7`) | Preview deployments (`staging`) |
| **Supabase Project Ref** | `ogyevclobjbtkhxjeody` | `dvweztlcosxpickghhoi` |
| **Supabase URL** | `https://ogyevclobjbtkhxjeody.supabase.co` | `https://dvweztlcosxpickghhoi.supabase.co` |

### 1.2 Production Read-Only Pre-Flight Baseline (`ogyevclobjbtkhxjeody`)

`01_production_preflight_readonly.sql` read-only sorğusu ilə təsdiqlənmiş ilkin vəziyyət:

- **Miqrasiyalar:** Phase 1 (`0001`–`0010`) tətbiq edilib; Phase 2 (`20261203000011`) hələ tətbiq edilməyib.
- **İstifadəçilər & Rollar:** `4` `auth.users`, `4` `profiles` (`1` aktiv admin: `koderaaz@gmail.com`; `3` aktiv tələbə), `4` `enrollments`.
- **Tələbə İrəliləyişi:** `11` `lesson_progress` (`9` tamamlanmış), `12` `exercise_attempts`, `13` `quiz_attempts`, `18` `quiz_attempt_answers`.
- **Mövcud Kurikulum (`0b8c338`):** `2` kurs, `4` modul, `10` dərs, `7` tapşırıq, `13` test halı, `8` quiz, `10` sual, `27` variant, `74` kontent bloku (`0` xüsusi Admin CMS elementi).
- **Həll edilmiş 2 Pre-Flight tapıntısı:**
  1. Köhnə Phase 1 dövrlər modulu (`20000000-0000-4000-8000-000000000003`) `sort_order = 3` mövqeyindədir → Upsert SQL-də **Guard `0a_2`** onu əvvəlcədən `sort_order = 4` mövqeyinə keçirir ki, yeni Modul 3 (`20000000-0000-4000-8000-000000000005`) əlavə olunanda `uq_modules_active_sort_order` xətası yaranmasın.
  2. `for-dovru-giris` dərsindəki 2 köhnə Phase 1 stub bloku (`63000000-0000-4000-8000-000000000001` və `63000000-0000-4000-8000-000000000002`) → Upsert SQL-də **Guard `0c_1`** onları **silmədən** `is_published = false` edir və `sort_order >= 20000` diapazonuna çəkir.

### 1.3 Vercel Production Environment Dəyişənləri

Production üçün mövcud **5 `production`-only dəyişən toxunulmaz qalır** (heç biri silinmir və dəyişdirilmir):

| Dəyişən | Scope | Tələb | Qeyd |
| :--- | :---: | :---: | :--- |
| `VITE_SUPABASE_URL` | `production` | Məcburi (mövcuddur) | `https://ogyevclobjbtkhxjeody.supabase.co` |
| `VITE_SUPABASE_ANON_KEY` | `production` | Məcburi (mövcuddur) | Production publishable/anon açar |
| `SUPABASE_URL` | `production` | Məcburi (mövcuddur) | `https://ogyevclobjbtkhxjeody.supabase.co` |
| `SUPABASE_ANON_KEY` | `production` | Məcburi (mövcuddur) | Production publishable/anon açar |
| `SUPABASE_SERVICE_ROLE_KEY` | `production` | Məcburi (mövcuddur) | Server-only, encrypted (heç vaxt `VITE_` prefiksi ilə olmaz) |
| `APP_URL` *(opsional)* | `production` | Opsional | Boş olduqda `getRepository.ts` avtomatik `VERCEL_PROJECT_PRODUCTION_URL` götürür; istəyə görə `https://kodera-academy-delta.vercel.app` əlavə edilə bilər |
| `VITE_APP_NAME` *(opsional)* | `production` | Opsional | Default: `Kodera Academy` |

> **Qeyd:** `NODE_ENV=production` və `VERCEL=1` olduqda `LocalSandboxRepository` kod səviyyəsində sərt bloklanır (`server/lib/getRepository.ts`, `src/lib/env.ts`).

---

## 2. Addım-Addım Production Rollout Ardıcıllığı

> **DİQQƏT:** Hər mərhələni dəqiq ardıcıllıqla icra edin. Mərhələ 0 (Backup) təsdiqlənmədən Mərhələ 2-yə keçməyin.

### Mərhələ 0 — Production Backup (MƏCBURİ)

1. **Supabase Dashboard → `ogyevclobjbtkhxjeody` → Database → Backups:**
   - **Pro/PITR aktivdirsə:** Cari UTC saatını qeyd edin (PITR bərpa nöqtəsi) və əl ilə yeni backup başladın.
   - **Pulsuz/Free plan və ya əlavə sığorta üçün (lokal məntiqi dump):**
     ```powershell
     # Supabase Dashboard -> Project Settings -> Database -> Connection string (Direct / Session pooler)
     # Şifrəni heç vaxt Git-ə və ya log-a yazmayın!
     $ts = Get-Date -Format "yyyyMMdd_HHmmss"
     pg_dump "$env:PROD_DATABASE_URL" --format=custom --no-owner --no-privileges --schema=public --schema=auth -f "kodera_prod_backup_$ts.dump"
     ```
   - Dump faylının ölçüsünün `> 0` olduğunu və lokal təhlükəsiz (Git-dən kənar) qovluqda saxlandığını təsdiqləyin.
2. **Vercel Rollback Nöqtəsini Qeyd Edin:**
   - Cari stabil Production deployment ID: `dpl_BfZc7k5HgNgrW7gvjWzUJHMWJgd5` (Git commit `5cf88f7`).

---

### Mərhələ 1 — Son An Pre-Flight Təsdiqi (100% Read-Only)

Rollout pəncərəsinin əvvəlində Supabase SQL Editor-da (**layihə: `ogyevclobjbtkhxjeody`**) icra edin:

- **Fayl:** [`supabase/production/01_production_preflight_readonly.sql`](../supabase/production/01_production_preflight_readonly.sql)
- **Məqsəd:** Rollout anında `auth_users_count`, `profiles_count`, `enrollments_count`, `lesson_progress_count`, `exercise_attempts_count`, `quiz_attempts_count`, `quiz_attempt_answers_count` və `5_custom_cms_content` dəyərlərinin son şəklini qeyd etmək (əgər son yoxlamadan bəri yeni tələbə qeydiyyatı və ya dərs irəliləyişi əlavə olunubsa).
- **Dayandırma şərti (NO-GO):** `1_schema_prerequisites` altında hər hansı Phase 1 funksiyası `false` qaytararsa, dayanın və araşdırın.

---

### Mərhələ 2 — Phase 2 Database Migration (`0011`)

Supabase SQL Editor-da (**layihə: `ogyevclobjbtkhxjeody`**) və ya `supabase_mcp.apply_migration` ilə icra edin:

- **Fayl:** [`supabase/migrations/20261203000011_phase2_coding_lab_sql_projects.sql`](../supabase/migrations/20261203000011_phase2_coding_lab_sql_projects.sql)
- **Təsir:** 100% additiv və idempotent DDL:
  - `'sqlite_worker'` enum dəyəri + `code_draft_scope`, `project_progress_status`, `project_verification_source` enum-ları
  - `public.exercises.dataset_key` (nullable)
  - 3 yeni cədvəl: `public.student_code_drafts`, `public.sql_exercise_attempts`, `public.student_project_progress`
  - Hər 3 cədvəldə `ENABLE ROW LEVEL SECURITY` + `FORCE ROW LEVEL SECURITY`
  - 4 anti-spoofing `CHECK` qaydası + `authenticated` üçün `sql_exercise_attempts` və `student_project_progress` üzərində birbaşa `INSERT`/`UPDATE`/`DELETE` qadağası
- **Geri-uyğunluq:** Mövcud canlı Phase 1 saytı (`5cf88f7`) bu miqrasiyadan sonra heç bir fasilə olmadan işləməyə davam edir.

---

### Mərhələ 3 — Curriculum Upsert (`Modules 1–12 + SQL`)

Supabase SQL Editor-da (**layihə: `ogyevclobjbtkhxjeody`**) tam faylı icra edin:

- **Fayl:** [`supabase/production/02_production_curriculum_upsert_m1_to_m12.sql`](../supabase/production/02_production_curriculum_upsert_m1_to_m12.sql)
- **Xüsusiyyətlər:**
  - Vahid atomik tranzaksiya (`BEGIN; SET CONSTRAINTS public.uq_lesson_blocks_order DEFERRED; ... COMMIT;`) — xəta olarsa heç bir qismən dəyişiklik qalmır.
  - **0 `DELETE`**, **0 `TRUNCATE`**, **0 `DROP`**.
  - İstifadəçi/irəliləyiş/audit cədvəllərinə toxunmur (`auth.users`, `profiles`, `user_roles`, `applications`, `enrollments`, `lesson_progress`, `exercise_attempts`, `quiz_attempts`, `quiz_attempt_answers`, `platform_settings`, `audit_logs`).
  - Mövcud `modules.is_public`, `modules.status` və `lessons.slug` dəyərlərini qoruyur.
  - **Guard `0a_2`:** Köhnə Modul 3 (`20000000-...0003`) `3 → 4` keçirilir.
  - **Guard `0c_1`:** 2 köhnə stub bloku (`63000000-...0001`, `63000000-...0002`) silinmədən `is_published = false` və `sort_order >= 20000` edilir.
- **Gözlənilən nəticə (`post_upsert_summary`):**
  - `python_duration_minutes = 1707`
  - `total_modules >= 13`, `total_lessons >= 50`, `total_exercises >= 112`, `total_test_cases >= 349`, `total_quizzes >= 49`, `total_quiz_questions >= 268`, `total_quiz_options >= 974`
  - `published_content_blocks >= 998`, `retired_legacy_stub_blocks = 2`
  - `python_module_3_slug = 'modul-3-metnler-ve-mentiq'`, `python_module_4_slug = 'modul-3-dovrler-ve-tekrarlanan-emeliyyatlar'`
  - Bütün user/progress sayları Mərhələ 1 Pre-Flight sayları ilə eyni (və ya daha böyük).

---

### Mərhələ 4 — Post-Rollout SQL Doğrulaması (100% Read-Only)

Supabase SQL Editor-da (**layihə: `ogyevclobjbtkhxjeody`**) icra edin:

- **Fayl:** [`supabase/production/03_production_post_rollout_verify_readonly.sql`](../supabase/production/03_production_post_rollout_verify_readonly.sql)
- **Təsdiq kriteriyaları (hamısı `true` / `0` olmalıdır):**
  - `1_migration_0011_security_and_rls`: bütün 7 boolean sahə `true` (`tables_exist`, `exercises_has_dataset_key`, `sqlite_worker_enum_exists`, `all_3_phase2_tables_force_rls`, `anti_spoof_constraints_present`, `authenticated_cannot_write_verified_tables`, `anon_has_zero_phase2_privileges`).
  - `2_curriculum_integrity_and_fixes`: bütün `*_ok` sahələri `true`, `legacy_module3_preshift_complete = true`, `legacy_stub_blocks_published_count = 0`, `legacy_stub_blocks_retired_count = 2`.
  - `3_user_progress_and_fk_integrity`: `orphaned_lesson_progress = 0`, `orphaned_exercise_attempts = 0`, `orphaned_quiz_attempts = 0`, `orphaned_quiz_answer_questions = 0`, `orphaned_quiz_answer_options = 0`, `active_admin_emails` daxilində `koderaaz@gmail.com` mövcuddur və bütün saylar Pre-Flight ilə üst-üstə düşür.

---

### Mərhələ 5 — Supabase Auth URL Yoxlaması & Git Merge (`staging → main`) → Vercel Production Deploy

1. **Supabase Auth (`ogyevclobjbtkhxjeody` → Authentication → URL Configuration & Providers → Google):**
   - `Site URL`: `https://kodera-academy-delta.vercel.app` (və ya rəsmi custom domeniniz varsa o domen)
   - `Redirect URLs`: `https://kodera-academy-delta.vercel.app/auth/callback`, `https://kodera-academy-delta.vercel.app/reset-password`, `https://kodera-academy-delta.vercel.app/login`, `https://kodera-academy-delta.vercel.app/admin/login` mövcud olduğunu təsdiqləyin.
   - **Google Provider** (yalnız Mərhələ 0 backup təsdiqləndikdən sonra aktivləşdirin): Client ID (`20761254694-ul0rp2q177boi8i6i2ka4n81vlbnpkge.apps.googleusercontent.com`) + Client Secret əlavə edin; Google Cloud OAuth Authorized Redirect URI siyahısında `https://ogyevclobjbtkhxjeody.supabase.co/auth/v1/callback` olduğunu təsdiqləyin.
2. **Git Merge (`staging → main`):**
   ```powershell
   git fetch origin
   git checkout main
   git pull origin main
   git merge --no-ff staging -m "release: Phase 2 Coding Lab and Python curriculum Modules 1-12"
   git push origin main
   ```
3. **Vercel Production Build & Deployment İzləmə:**
   - Push avtomatik olaraq `main` branch-ı Vercel Production (`https://kodera-academy-delta.vercel.app`) üzərində build edib deploy edəcək.
   - GitHub Actions (`Kodera CI — Quality & Security Gate`) və Vercel Deployment statusunun **`READY`** olduğunu təsdiqləyin.

---

### Mərhələ 6 — Post-Deploy Production Doğrulaması (Smoke Test)

1. **API Sağlamlıq, Təhlükəsizlik Başlıqları və WASM Aktivləri:**
   - `GET https://kodera-academy-delta.vercel.app/api/health?check=db` → `200 OK`, `mode: "supabase"`, `db_connected: true`, `Cache-Control: no-store`
   - `HEAD /pyodide/v0.27.5/full/pyodide.mjs` → `200 OK`, `Cache-Control: ... immutable`
   - `HEAD /sql/v1.17.0/sql-wasm-browser.wasm` → `200 OK`, `Cache-Control: ... immutable`
   - `GET /` başlıqları: `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`
   - Anonim `GET /api/admin/students`, `/api/student/progress`, `/api/student/drafts`, `/api/student/projects` → `401` + `no-store`
2. **Admin Girişi (`/admin/login`):**
   - Mövcud Production admin hesabı (`koderaaz@gmail.com`, orijinal şifrə ilə) daxil olur.
   - Admin Overview statistikası (`active_students`, `published_courses`) düzgün görünür.
   - **Layihə Yoxlaması** (`/admin/project-reviews`) bölməsi açılır.
   - Kurikulum CMS-də Python Modullar 1–12 (50 dərs) görünür.
3. **Mövcud Tələbə Girişi (`/login`):**
   - Mövcud Production tələbə hesabı (orijinal email & şifrə ilə) daxil olur → `/dashboard`.
   - Əvvəlki tamamlanmış dərslər, tapşırıq və quiz nəticələri 100% yerində görünür.
   - Modullar 1–12 açılır, Modul 3 (`Mətnlər və Məntiq`) və Modul 4 (`Dövrlər`, `for-dovru-giris`) düzgün sıralanır və köhnə 2 stub bloku görünmür.
   - **Python Sandbox** (`/dashboard/lab`): Pyodide `0.27.5` yüklənir, kod işləyir, `stdin` oxunur, 0 CSP xətası.
   - **SQL Playground** (`/dashboard/lab?tab=sql`): `sql.js 1.17.0` işləyir, server tərəfli SQL yoxlaması (`POST /api/student/sql-exercises/.../attempts`) `201` qaytarır.
   - **Layihələr Kitabxanası** (`/dashboard/projects`): layihələr açılır, `student_project_progress` yüklənir.
4. **Vercel Runtime Log Yoxlaması:**
   - Vercel Dashboard → Logs (və ya `vercel logs --since 1h`) üzrə `5xx` / kritik xətanın olmadığını yoxlayın.

---

## 3. Rollback Prosedurları

### Ssenari A — Sürətli Frontend / API Rollback (~30 saniyə, Sıfır Data İtkisi)

Yeni kodda kritik UI/API xətası aşkar edilərsə, **bazaya toxunmadan** dərhal əvvəlki stabil Production deployment-ə qayıdın (Migration `0011` və M1–M12 kurikulumu Phase 1 kodu `5cf88f7` ilə tam geri-uyğundur):

1. **Vercel Dashboard:** `kodera-academy` → **Deployments** → `dpl_BfZc7k5HgNgrW7gvjWzUJHMWJgd5` (`5cf88f7`) → **⋯ → Instant Rollback**
2. **Və ya Vercel CLI:**
   ```powershell
   vercel rollback dpl_BfZc7k5HgNgrW7gvjWzUJHMWJgd5
   ```
   > **Vacib Vercel qeydi:** `vercel rollback` yeni `main` push-larının avtomatik Production domenə təyin edilməsini (auto-assignment) söndürür. Problem düzəldildikdən sonra yeni deployment-i `vercel promote <new-deployment-url>` ilə yenidən aktivləşdirin.

### Ssenari B — Git `main` Revert (Force-Push Etmədən)

```powershell
git checkout main
git pull origin main
git revert -m 1 <merge-commit-sha>
git push origin main
```

### Ssenari C — Database Rollback (Yalnız Kritik DB Xətası Halında)

1. `02_production_curriculum_upsert_m1_to_m12.sql` vahid `BEGIN ... COMMIT` tranzaksiyasında işlədiyi üçün icra zamanı xəta olarsa **avtomatik tam rollback** olur (heç bir sətir dəyişmir).
2. Əgər `COMMIT`-dən sonra bazanı tam əvvəlki vəziyyətə qaytarmaq zərurəti yaranarsa:
   - **Supabase Pro/PITR:** Dashboard → **Database → Backups → Point in Time Recovery** → Mərhələ 0-da qeyd edilmiş backup nöqtəsinə bərpa edin.
   - **Lokal `pg_dump`:** Mərhələ 0-da alınmış `kodera_prod_backup_*.dump` faylından bərpa edin.
   - **Xəbərdarlıq:** Baza bərpası backup anından sonra tələbələrin etdiyi yeni cəhdləri geri qaytarır — buna görə yalnız real DB zədələnməsi halında istifadə edin; UI/API xətaları üçün həmişə **Ssenari A** seçilməlidir.
   - Migration `0011` cədvəllərini (`student_code_drafts`, `sql_exercise_attempts`, `student_project_progress`) heç vaxt tələsik `DROP TABLE` etməyin — onlar mövcud Phase 1 funksionallığına heç bir maneə törətmir.

---

## 4. Yekun Go / No-Go Yoxlama Siyahısı

- [ ] **Kod & CI:** `typecheck`, `lint`, `test` (116/116), `build`, `security:check`, `npm audit` (0 boşluq), `test:e2e` — hamısı yaşıl
- [ ] **SQL Paketi:** `01_production_preflight_readonly.sql`, `20261203000011_phase2_coding_lab_sql_projects.sql`, `02_production_curriculum_upsert_m1_to_m12.sql`, `03_production_post_rollout_verify_readonly.sql` — Staging-də idempotent test edilib
- [ ] **Staging Canlı Doğrulama:** Admin, Tələbə, Python Sandbox, SQL Playground, Projects Library, RLS izolyasiyası — canlı Preview-da təsdiqlənib
- [ ] **Mərhələ 0 Backup:** Production `ogyevclobjbtkhxjeody` backup/snapshot götürülüb və təsdiqlənib
- [ ] **İstifadəçi Açıq Təsdiqi:** Production rollout üçün yekun təsdiq alınıb
