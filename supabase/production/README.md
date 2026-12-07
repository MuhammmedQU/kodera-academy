# Kodera Academy — Production SQL Rollout Package

Bu qovluq Production Supabase (`ogyevclobjbtkhxjeody`) yenilənməsi üçün yoxlanılmış, deterministik və 100% təkrar-icra oluna bilən (idempotent) SQL fayllarını saxlayır.

> **QƏTİ QAYDA:** Bu faylları Production (`ogyevclobjbtkhxjeody`) bazasında **yalnız açıq təsdiqdən və Mərhələ 0 Backup götürüldükdən sonra** icra edin.

## İcra Ardıcıllığı

| Addım | Fayl | Növ | Məqsəd |
| :---: | :--- | :---: | :--- |
| **1** | [`01_production_preflight_readonly.sql`](./01_production_preflight_readonly.sql) | **Yalnız `SELECT`** | Mövcud miqrasiya, istifadəçi/irəliləyiş sayları, Admin CMS xüsusi məzmunu və Phase 1 stub/Modul 3 vəziyyətini dəyişiklik etmədən yoxlayır. |
| **2** | [`../migrations/20261203000011_phase2_coding_lab_sql_projects.sql`](../migrations/20261203000011_phase2_coding_lab_sql_projects.sql) | **Additiv DDL** | Phase 2 cədvəllərini (`student_code_drafts`, `sql_exercise_attempts`, `student_project_progress`), `FORCE ROW LEVEL SECURITY`, anti-spoofing `CHECK` qaydalarını və minimum icazələri (`GRANT`/`REVOKE`) əlavə edir. |
| **3** | [`02_production_curriculum_upsert_m1_to_m12.sql`](./02_production_curriculum_upsert_m1_to_m12.sql) | **Atomik `BEGIN...COMMIT` Upsert** | Python Modullar 1–12 + SQL kurikulumunu `0 DELETE` ilə yeniləyir; köhnə Modul 3 (`...0003`) → 4 sürüşdürür, 2 köhnə stub bloku silmədən `is_published = false` edir, bütün tələbə/admin hesablarını və irəliləyişlərini toxunulmaz saxlayır. |
| **4** | [`03_production_post_rollout_verify_readonly.sql`](./03_production_post_rollout_verify_readonly.sql) | **Yalnız `SELECT`** | Migration `0011` RLS/icazələrini, bütün kurikulum saylarını, Modul 3/4 sıralamasını, 0 yetim FK-nı və tələbə məlumatlarının 100% qorunduğunu təsdiqləyir. |

## Yenidən Generasiya

`server/content/initialSeed.ts` dəyişərsə, hər üç faylı sinxron yeniləmək üçün:

```powershell
npx tsx scripts/generate-production-migration-sql.ts
```

Tam rollout, backup, deploy və rollback prosedurları üçün bax: [`docs/PRODUCTION_ROLLOUT_RUNBOOK.md`](../../docs/PRODUCTION_ROLLOUT_RUNBOOK.md).
