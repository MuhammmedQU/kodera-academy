import { beforeEach, describe, expect, it } from 'vitest';
import type {
  AdminDashboardStats,
  AdminProjectSubmissionView,
  AuditLogEntry,
  SqlExerciseAttemptRecord,
  StudentCodeDraft,
  StudentProgressOverview,
  StudentProjectProgressRow,
  StudentSqlExercisesSummary,
} from '@shared/types/domain';
import { callApi, createTestSandbox, loginAdminAs, loginAs } from './testHttp';

const VALID_CALCULATOR_CODE = [
  'def calculate(a, b, operator):',
  '    op = operator.strip()',
  '    if op == "+": return a + b',
  '    if op == "-": return a - b',
  '    if op == "*": return a * b',
  '    if op == "/":',
  '        if b == 0: raise ZeroDivisionError("0")',
  '        return a / b',
  '    if op == "**": return a ** b',
  '    raise ValueError("bad")',
  'def format_calculation(a, b, operator):',
  '    return f"{a} {operator} {b} = {calculate(a, b, operator)}"',
].join('\n');

const VALID_LMS_SQL = [
  'PRAGMA foreign_keys = ON;',
  'CREATE TABLE lms_students (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE);',
  'CREATE TABLE lms_courses (id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL);',
  'CREATE TABLE lms_enrollments (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL, course_id INTEGER NOT NULL, progress_percent INTEGER NOT NULL CHECK (progress_percent >= 0 AND progress_percent <= 100), FOREIGN KEY (student_id) REFERENCES lms_students(id), FOREIGN KEY (course_id) REFERENCES lms_courses(id));',
  "INSERT INTO lms_students VALUES (1, 'Aysel', 'a@t.az'), (2, 'Elvin', 'e@t.az'), (3, 'Nigar', 'n@t.az');",
  "INSERT INTO lms_courses VALUES (1, 'py', 'Python'), (2, 'sql', 'SQL');",
  'INSERT INTO lms_enrollments VALUES (1, 1, 1, 100), (2, 1, 2, 85), (3, 2, 1, 70), (4, 3, 2, 95);',
  'SELECT s.full_name, c.title, e.progress_percent FROM lms_enrollments e INNER JOIN lms_students s ON s.id = e.student_id INNER JOIN lms_courses c ON c.id = e.course_id;',
].join('\n');

describe('Phase 2 Stage 5 — Server Validation, Cross-Device Persistence, RBAC/IDOR & Teacher Review Workflow', () => {
  beforeEach(() => {
    createTestSandbox();
  });

  it('enforces strict auth & RBAC boundaries on all Stage 5 student and admin endpoints', async () => {
    const pendingToken = await loginAs('pending@kodera.local');
    const studentToken = await loginAs('student@kodera.local');
    const adminToken = await loginAdminAs('koderaaz@gmail.com');

    // Unauthenticated rejected (401)
    for (const req of [
      { method: 'GET', url: '/api/student/drafts' },
      { method: 'PUT', url: '/api/student/drafts', body: {} },
      { method: 'GET', url: '/api/student/sql-exercises' },
      { method: 'POST', url: '/api/student/sql-exercises/where-filter/attempts', body: {} },
      { method: 'GET', url: '/api/student/projects' },
      { method: 'GET', url: '/api/student/projects/calculator' },
      { method: 'PUT', url: '/api/student/projects/calculator/draft', body: {} },
      { method: 'POST', url: '/api/student/projects/calculator/submit', body: {} },
      { method: 'GET', url: '/api/admin/project-submissions' },
      {
        method: 'POST',
        url: '/api/admin/project-submissions/00000000-0000-4000-8000-000000000001/review',
        body: {},
      },
    ]) {
      const res = await callApi(req);
      expect(res.status, `Unauth ${req.method} ${req.url}`).toBe(401);
    }

    // PENDING applicant rejected (403) from all student Phase 2 endpoints
    for (const url of [
      '/api/student/drafts',
      '/api/student/sql-exercises',
      '/api/student/projects',
      '/api/student/projects/calculator',
    ]) {
      const res = await callApi({ url, token: pendingToken });
      expect(res.status, `Pending GET ${url}`).toBe(403);
    }

    // Admin rejected (403) from student-only Phase 2 portal endpoints (strict role separation)
    for (const url of ['/api/student/drafts', '/api/student/sql-exercises', '/api/student/projects']) {
      const res = await callApi({ url, token: adminToken });
      expect(res.status, `Admin on student route ${url}`).toBe(403);
    }

    // Active student rejected (403) from admin teacher review endpoints
    const studentListAdmin = await callApi({
      url: '/api/admin/project-submissions',
      token: studentToken,
    });
    expect(studentListAdmin.status).toBe(403);

    const studentReviewAdmin = await callApi({
      method: 'POST',
      url: '/api/admin/project-submissions/00000000-0000-4000-8000-000000000001/review',
      token: studentToken,
      body: { decision: 'completed', teacher_feedback: 'Self-approval attack attempt!' },
    });
    expect(studentReviewAdmin.status).toBe(403);
  });

  it('guarantees strict cross-student isolation (IDOR prevention) across drafts, SQL attempts, projects, and dashboard progress', async () => {
    const studentAToken = await loginAs('student@kodera.local');
    const studentBToken = await loginAs('approved-nocourse@kodera.local');

    // Student A saves a Python draft, solves a SQL exercise, and saves a project draft
    const saveDraftRes = await callApi({
      method: 'PUT',
      url: '/api/student/drafts',
      token: studentAToken,
      body: {
        scope_type: 'python_sandbox',
        scope_key: 'default',
        language: 'python',
        code: 'print("Student A secret draft")',
        stdin_text: '42',
        dataset_id: null,
      },
    });
    expect(saveDraftRes.status).toBe(200);

    const sqlRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentAToken,
      body: {
        submitted_sql: "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      },
    });
    expect(sqlRes.status).toBe(201);
    expect((sqlRes.body as { data: SqlExerciseAttemptRecord }).data.is_passed).toBe(true);

    const projDraftRes = await callApi({
      method: 'PUT',
      url: '/api/student/projects/calculator/draft',
      token: studentAToken,
      body: {
        saved_code: 'print("Student A private project code")',
        checked_steps: [0, 1],
      },
    });
    expect(projDraftRes.status).toBe(200);

    // Student B must see ZERO of Student A's drafts, SQL attempts, or project progress
    const bDrafts = await callApi({ url: '/api/student/drafts', token: studentBToken });
    expect(bDrafts.status).toBe(200);
    expect((bDrafts.body as { data: StudentCodeDraft[] }).data).toHaveLength(0);

    const bSql = await callApi({ url: '/api/student/sql-exercises', token: studentBToken });
    expect(bSql.status).toBe(200);
    expect((bSql.body as { data: StudentSqlExercisesSummary }).data.solved_exercise_ids).toEqual([]);

    const bProjects = await callApi({ url: '/api/student/projects', token: studentBToken });
    expect(bProjects.status).toBe(200);
    expect((bProjects.body as { data: StudentProjectProgressRow[] }).data).toHaveLength(0);

    const bSingleProj = await callApi({
      url: '/api/student/projects/calculator',
      token: studentBToken,
    });
    expect(bSingleProj.status).toBe(200);
    expect((bSingleProj.body as { data: { progress: null } }).data.progress).toBeNull();

    const bOverview = await callApi({ url: '/api/student/progress', token: studentBToken });
    expect(bOverview.status).toBe(200);
    const bData = (bOverview.body as { data: StudentProgressOverview }).data;
    expect(bData.stats.saved_drafts_count).toBe(0);
    expect(bData.stats.sql_exercises_solved).toBe(0);
    expect(bData.stats.projects_started).toBe(0);
    expect(bData.last_opened_project).toBeNull();

    // Cross-device check: Student A logs in on a second device/session and gets ALL data back
    const studentADevice2Token = await loginAs('student@kodera.local');
    const aDrafts2 = await callApi({ url: '/api/student/drafts', token: studentADevice2Token });
    expect((aDrafts2.body as { data: StudentCodeDraft[] }).data[0]?.code).toBe(
      'print("Student A secret draft")',
    );
    const aSql2 = await callApi({ url: '/api/student/sql-exercises', token: studentADevice2Token });
    expect((aSql2.body as { data: StudentSqlExercisesSummary }).data.solved_exercise_ids).toEqual([
      'where-filter',
    ]);
    const aProj2 = await callApi({
      url: '/api/student/projects/calculator',
      token: studentADevice2Token,
    });
    expect(
      (aProj2.body as { data: { progress: StudentProjectProgressRow } }).data.progress.saved_code,
    ).toBe('print("Student A private project code")');
  });

  it('performs authoritative server-side SQL exercise validation and blocks spoofing & unsafe SQL', async () => {
    const studentToken = await loginAs('student@kodera.local');

    // 1. Client attempting to spoof `is_passed` or `status` is rejected by Zod `.strict()` (400)
    const spoofRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentToken,
      body: {
        submitted_sql: 'SELECT 1;',
        is_passed: true,
        status: 'passed',
      },
    });
    expect(spoofRes.status).toBe(400);

    // 2. Recursive CTE DoS vector blocked on server validation endpoint (400)
    const recursiveRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentToken,
      body: {
        submitted_sql:
          'WITH RECURSIVE cnt(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM cnt) SELECT * FROM cnt;',
      },
    });
    expect(recursiveRes.status).toBe(400);

    // 3. ATTACH DATABASE / PRAGMA blocked (server engine rejects)
    const attachRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentToken,
      body: {
        submitted_sql: "ATTACH DATABASE ':memory:' AS evil; SELECT 1;",
      },
    });
    expect(attachRes.status).toBe(201);
    const attachAttempt = (attachRes.body as { data: SqlExerciseAttemptRecord }).data;
    expect(attachAttempt.is_passed).toBe(false);
    expect(attachAttempt.status).toBe('error');

    // 4. Wrong SQL answer -> server grades as failed (is_passed: false), NOT added to solved_exercise_ids
    const wrongRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentToken,
      body: {
        submitted_sql: 'SELECT full_name, gpa FROM students_demo;',
      },
    });
    expect(wrongRes.status).toBe(201);
    const wrongAttempt = (wrongRes.body as { data: SqlExerciseAttemptRecord }).data;
    expect(wrongAttempt.is_passed).toBe(false);
    expect(wrongAttempt.status).toBe('failed');
    expect(wrongAttempt.server_verified).toBe(true);

    const summaryAfterWrong = await callApi({
      url: '/api/student/sql-exercises',
      token: studentToken,
    });
    expect(
      (summaryAfterWrong.body as { data: StudentSqlExercisesSummary }).data.solved_exercise_ids,
    ).toEqual([]);

    // 5. Correct SQL answer -> server re-executes in isolated sql.js WASM and marks solved
    const rightRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/where-filter/attempts',
      token: studentToken,
      body: {
        submitted_sql: "SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;",
      },
    });
    expect(rightRes.status).toBe(201);
    const rightAttempt = (rightRes.body as { data: SqlExerciseAttemptRecord }).data;
    expect(rightAttempt.is_passed).toBe(true);
    expect(rightAttempt.status).toBe('passed');
    expect(rightAttempt.server_verified).toBe(true);

    // 6. Unknown exercise ID returns 404
    const unknownRes = await callApi({
      method: 'POST',
      url: '/api/student/sql-exercises/nonexistent-ex/attempts',
      token: studentToken,
      body: { submitted_sql: 'SELECT 1;' },
    });
    expect(unknownRes.status).toBe(404);
  });

  it('rejects project completion spoofing, stub/unchanged submissions, and unsafe URLs', async () => {
    const studentToken = await loginAs('student@kodera.local');

    // 1. Draft save cannot inject status, teacher_feedback, or passed_tests (400)
    const spoofDraft = await callApi({
      method: 'PUT',
      url: '/api/student/projects/calculator/draft',
      token: studentToken,
      body: {
        saved_code: 'print(1)',
        status: 'completed',
        teacher_feedback: 'Spoofed approval',
      },
    });
    expect(spoofDraft.status).toBe(400);

    // 2. Submission cannot inject status or teacher_feedback (400)
    const spoofSubmit = await callApi({
      method: 'POST',
      url: '/api/student/projects/database-driven-lms/submit',
      token: studentToken,
      body: {
        submitted_code: VALID_LMS_SQL,
        student_notes: 'Attempting to force completed status directly from client.',
        status: 'completed',
      },
    });
    expect(spoofSubmit.status).toBe(400);

    // 3. Unfinished Python stub (`raise NotImplementedError`) rejected (400)
    const stubSubmit = await callApi({
      method: 'POST',
      url: '/api/student/projects/calculator/submit',
      token: studentToken,
      body: {
        submitted_code:
          'def calculate(a, b, operator):\n    raise NotImplementedError\ndef format_calculation(a, b, operator):\n    return ""\n',
        test_evidence: [
          { label: 'Toplama və çıxma', passed: true },
          { label: 'Vurma, bölmə və qüvvət', passed: true },
          { label: 'Sıfıra bölmə və yanlış operator xətası', passed: true },
        ],
      },
    });
    expect(stubSubmit.status).toBe(400);

    // 4. Empty `pass` function body rejected (400)
    const passBodySubmit = await callApi({
      method: 'POST',
      url: '/api/student/projects/calculator/submit',
      token: studentToken,
      body: {
        submitted_code:
          'def calculate(a, b, operator):\n    pass\ndef format_calculation(a, b, operator):\n    return "ok"\n',
        test_evidence: [
          { label: 'Toplama və çıxma', passed: true },
          { label: 'Vurma, bölmə və qüvvət', passed: true },
          { label: 'Sıfıra bölmə və yanlış operator xətası', passed: true },
        ],
      },
    });
    expect(passBodySubmit.status).toBe(400);

    // 5. Missing required canonical test labels rejected (400)
    const badLabelsSubmit = await callApi({
      method: 'POST',
      url: '/api/student/projects/calculator/submit',
      token: studentToken,
      body: {
        submitted_code: VALID_CALCULATOR_CODE,
        test_evidence: [{ label: 'Fake Label', passed: true }],
      },
    });
    expect(badLabelsSubmit.status).toBe(400);

    // 6. Non-https repo_url (`http://` or `javascript:`) rejected (400)
    for (const badUrl of ['http://github.com/user/repo', 'javascript:alert(1)']) {
      const urlRes = await callApi({
        method: 'POST',
        url: '/api/student/projects/database-driven-lms/submit',
        token: studentToken,
        body: {
          submitted_code: VALID_LMS_SQL,
          repo_url: badUrl,
          student_notes: 'Valid length explanation text with more than twenty characters.',
        },
      });
      expect(urlRes.status, `Unsafe URL ${badUrl}`).toBe(400);
    }

    // 7. Invalid SQL on SQL hybrid project (#19) with FABRICATED passing test_evidence is STILL rejected authoritatively by server sql.js (400)
    const invalidSqlProj = await callApi({
      method: 'POST',
      url: '/api/student/projects/database-driven-lms/submit',
      token: studentToken,
      body: {
        submitted_code: 'CREATE TABLE wrong_table (id INTEGER PRIMARY KEY); SELECT * FROM wrong_table;',
        student_notes: 'Invalid SQL schema pretending to pass the LMS project checks.',
        test_evidence: [
          { label: 'Əsas 3 cədvəl yaradılıb (lms_students, lms_courses, lms_enrollments)', passed: true },
          { label: 'Ən azı 3 tələbə və 2 kurs daxil edilib', passed: true },
          { label: 'FOREIGN KEY və CHECK qaydaları ilə ən azı 4 qeydiyyat əlavə edilib', passed: true },
          { label: 'JOIN analitika sorğusu yazılıb və düzgün işləyir', passed: true },
        ],
      },
    });
    expect(invalidSqlProj.status).toBe(400);

    // 8. ADVERSARIAL: Injecting server_verified, verification_source, reviewed_by, or completed_at is rejected (400)
    for (const spoofPayload of [
      { submitted_code: VALID_CALCULATOR_CODE, server_verified: true },
      { submitted_code: VALID_CALCULATOR_CODE, verification_source: 'teacher_approved' },
      { submitted_code: VALID_CALCULATOR_CODE, verification_source: 'server_sql_verified' },
      { submitted_code: VALID_CALCULATOR_CODE, reviewed_by: '90000000-0000-4000-8000-000000000001' },
      { submitted_code: VALID_CALCULATOR_CODE, completed_at: new Date().toISOString() },
    ]) {
      const spoofRes = await callApi({
        method: 'POST',
        url: '/api/student/projects/calculator/submit',
        token: studentToken,
        body: spoofPayload,
      });
      expect(spoofRes.status, `Spoof payload ${JSON.stringify(spoofPayload)}`).toBe(400);
    }

    // 9. ADVERSARIAL: Structurally valid WRONG Python code + FABRICATED passing test_evidence
    //    MUST NEVER produce `completed` or `server_verified: true`!
    const wrongPythonCode = [
      'def calculate(a, b, operator):',
      '    # Deliberately returns wrong constant to test anti-spoofing',
      '    return 999999',
      'def format_calculation(a, b, operator):',
      '    return "fabricated-wrong-output"',
    ].join('\n');

    const fabricatedCalcRes = await callApi({
      method: 'POST',
      url: '/api/student/projects/calculator/submit',
      token: studentToken,
      body: {
        submitted_code: wrongPythonCode,
        checked_steps: [0, 1, 2, 3],
        test_evidence: [
          { label: 'Əsas 5 əməliyyat (+, -, *, /, **)', passed: true },
          { label: 'Sıfıra bölmə ZeroDivisionError qaldırır', passed: true },
          { label: 'Naməlum operator ValueError qaldırır', passed: true },
          { label: 'format_calculation oxunaqlı mətn qaytarır', passed: true },
        ],
      },
    });
    expect(fabricatedCalcRes.status).toBe(200);
    const calcRow = (fabricatedCalcRes.body as { data: StudentProjectProgressRow }).data;
    // CRITICAL SECURITY ASSERTIONS:
    expect(calcRow.status).toBe('submitted');
    expect(calcRow.status).not.toBe('completed');
    expect(calcRow.completed_at).toBeNull();
    expect(calcRow.server_verified).toBe(false);
    expect(calcRow.verification_source).toBe('client_reported');
    expect(calcRow.submitted_code).toBe(wrongPythonCode);

    // Dashboard MUST report 0 officially completed projects and 1 client_reported pending review
    const overviewAfterSpoof = await callApi({
      url: '/api/student/progress',
      token: studentToken,
    });
    const ovSpoof = (overviewAfterSpoof.body as { data: StudentProgressOverview }).data;
    expect(ovSpoof.stats.projects_completed).toBe(0);
    expect(ovSpoof.stats.projects_submitted).toBe(1);
    expect(ovSpoof.stats.projects_client_reported).toBe(1);
    expect(ovSpoof.last_opened_project?.verification_source).toBe('client_reported');
    expect(ovSpoof.last_opened_project?.server_verified).toBe(false);

    // Teacher sees the wrong submitted code in the review queue with client_reported flag and rejects it!
    const adminToken = await loginAdminAs('koderaaz@gmail.com');
    const adminQueue = await callApi({
      url: '/api/admin/project-submissions?status=submitted',
      token: adminToken,
    });
    const queueItems = (adminQueue.body as { data: AdminProjectSubmissionView[] }).data;
    expect(queueItems).toHaveLength(1);
    expect(queueItems[0]?.submission.verification_source).toBe('client_reported');
    expect(queueItems[0]?.submission.server_verified).toBe(false);
    expect(queueItems[0]?.submission.submitted_code).toContain('return 999999');

    const rejectFakeRes = await callApi({
      method: 'POST',
      url: `/api/admin/project-submissions/${calcRow.id}/review`,
      token: adminToken,
      body: {
        decision: 'needs_revision',
        teacher_feedback: 'calculate funksiyası sabit 999999 qaytarır — düzgün hesablamaları yazın.',
      },
    });
    expect(rejectFakeRes.status).toBe(200);
    const rejectedView = (rejectFakeRes.body as { data: AdminProjectSubmissionView }).data;
    expect(rejectedView.submission.status).toBe('needs_revision');
    expect(rejectedView.submission.completed_at).toBeNull();
    expect(rejectedView.submission.verification_source).toBe('client_reported');
    expect(rejectedView.submission.server_verified).toBe(false);

    // After submitting real code and receiving explicit Teacher Approval, Python project becomes `completed`
    const realCalcSubmit = await callApi({
      method: 'POST',
      url: '/api/student/projects/calculator/submit',
      token: studentToken,
      body: {
        submitted_code: VALID_CALCULATOR_CODE,
        checked_steps: [0, 1, 2, 3],
        test_evidence: [
          { label: 'Əsas 5 əməliyyat (+, -, *, /, **)', passed: true },
          { label: 'Sıfıra bölmə ZeroDivisionError qaldırır', passed: true },
          { label: 'Naməlum operator ValueError qaldırır', passed: true },
          { label: 'format_calculation oxunaqlı mətn qaytarır', passed: true },
        ],
      },
    });
    expect(realCalcSubmit.status).toBe(200);
    expect((realCalcSubmit.body as { data: StudentProjectProgressRow }).data.status).toBe(
      'submitted',
    );

    const approvePyRes = await callApi({
      method: 'POST',
      url: `/api/admin/project-submissions/${calcRow.id}/review`,
      token: adminToken,
      body: {
        decision: 'completed',
        teacher_feedback: 'Bütün əməliyyatlar və xəta idarəetməsi düzgün yazılıb, təsdiqləndi!',
      },
    });
    expect(approvePyRes.status).toBe(200);
    const approvedPy = (approvePyRes.body as { data: AdminProjectSubmissionView }).data;
    expect(approvedPy.submission.status).toBe('completed');
    expect(approvedPy.submission.verification_source).toBe('teacher_approved');
    // Honestly keeps server_verified=false since server never executed untrusted Python
    expect(approvedPy.submission.server_verified).toBe(false);
    expect(approvedPy.submission.completed_at).toBeTruthy();
  });

  it('executes full Teacher Review Workflow (Submit -> Revision Request -> Resubmit -> Approve) with dashboard sync & immutable audit logs', async () => {
    const studentToken = await loginAs('student@kodera.local');
    const adminToken = await loginAdminAs('koderaaz@gmail.com');

    // 1. Student submits SQL Hybrid project #19 -> server verifies SQL in isolated sql.js & transitions strictly to `submitted`
    const submitRes = await callApi({
      method: 'POST',
      url: '/api/student/projects/database-driven-lms/submit',
      token: studentToken,
      body: {
        submitted_code: VALID_LMS_SQL,
        repo_url: 'https://github.com/kodera-student/lms-sql-project',
        student_notes:
          '3 əsas cədvəl, xarici açar əlaqələri, CHECK məhdudiyyəti və JOIN sorğusu hazırlandı.',
        checked_steps: [0, 1, 2, 3, 4],
      },
    });
    expect(submitRes.status).toBe(200);
    const submittedRow = (submitRes.body as { data: StudentProjectProgressRow }).data;
    expect(submittedRow.status).toBe('submitted');
    expect(submittedRow.completed_at).toBeNull();
    expect(submittedRow.verification_source).toBe('server_sql_verified');
    expect(submittedRow.server_verified).toBe(true);
    expect(submittedRow.passed_tests).toBe(4);
    expect(submittedRow.total_tests).toBe(4);

    // 2. Admin dashboard stats show pending_project_reviews === 1 and queue lists the submission
    const adminStats = await callApi({ url: '/api/admin/stats', token: adminToken });
    expect((adminStats.body as { data: AdminDashboardStats }).data.pending_project_reviews).toBe(1);

    const queueRes = await callApi({
      url: '/api/admin/project-submissions?status=submitted',
      token: adminToken,
    });
    expect(queueRes.status).toBe(200);
    const queue = (queueRes.body as { data: AdminProjectSubmissionView[] }).data;
    expect(queue).toHaveLength(1);
    expect(queue[0]?.submission.id).toBe(submittedRow.id);
    expect(queue[0]?.project.slug).toBe('database-driven-lms');
    expect(queue[0]?.student.email).toBe('student@kodera.local');

    // 3. Admin requests revision (`needs_revision`) with specific teacher feedback
    const revisionRes = await callApi({
      method: 'POST',
      url: `/api/admin/project-submissions/${submittedRow.id}/review`,
      token: adminToken,
      body: {
        decision: 'needs_revision',
        teacher_feedback:
          'JOIN sorğusuna ORDER BY əlavə edib nəticələri irəliləyiş faizinə görə sıralayın.',
      },
    });
    expect(revisionRes.status).toBe(200);
    const revisedView = (revisionRes.body as { data: AdminProjectSubmissionView }).data;
    expect(revisedView.submission.status).toBe('needs_revision');
    expect(revisedView.submission.completed_at).toBeNull();
    expect(revisedView.submission.teacher_feedback).toContain('ORDER BY');
    expect(revisedView.submission.reviewed_by).toBeTruthy();

    // 4. Student immediately sees `needs_revision` & feedback on single project AND /api/student/progress dashboard
    const studentProjAfterRev = await callApi({
      url: '/api/student/projects/database-driven-lms',
      token: studentToken,
    });
    expect(
      (studentProjAfterRev.body as { data: { progress: StudentProjectProgressRow } }).data.progress
        .status,
    ).toBe('needs_revision');

    const studentOverviewRev = await callApi({
      url: '/api/student/progress',
      token: studentToken,
    });
    const ovRev = (studentOverviewRev.body as { data: StudentProgressOverview }).data;
    expect(ovRev.stats.projects_needs_revision).toBe(1);
    expect(ovRev.last_opened_project?.status).toBe('needs_revision');
    expect(ovRev.last_opened_project?.teacher_feedback).toContain('ORDER BY');
    expect(ovRev.learning_plan.pending_assignments[0]?.status).toBe('needs_revision');
    expect(ovRev.learning_plan.pending_assignments[0]?.project_slug).toBe('database-driven-lms');

    // 5. Student updates SQL with ORDER BY and resubmits -> status returns to `submitted`
    const resubmitRes = await callApi({
      method: 'POST',
      url: '/api/student/projects/database-driven-lms/submit',
      token: studentToken,
      body: {
        submitted_code: VALID_LMS_SQL.replace(
          'INNER JOIN lms_courses c ON c.id = e.course_id;',
          'INNER JOIN lms_courses c ON c.id = e.course_id ORDER BY e.progress_percent DESC;',
        ),
        repo_url: 'https://github.com/kodera-student/lms-sql-project',
        student_notes:
          'Müəllimin rəyinə əsasən ORDER BY e.progress_percent DESC əlavə edildi və yenidən test olundu.',
        checked_steps: [0, 1, 2, 3, 4],
      },
    });
    expect(resubmitRes.status).toBe(200);
    expect((resubmitRes.body as { data: StudentProjectProgressRow }).data.status).toBe('submitted');

    // 6. Admin approves (`completed`) with final feedback
    const approveRes = await callApi({
      method: 'POST',
      url: `/api/admin/project-submissions/${submittedRow.id}/review`,
      token: adminToken,
      body: {
        decision: 'completed',
        teacher_feedback: 'Əla düzəliş! Sxem və sıralı JOIN sorğusu tam təsdiqləndi.',
      },
    });
    expect(approveRes.status).toBe(200);
    const approvedView = (approveRes.body as { data: AdminProjectSubmissionView }).data;
    expect(approvedView.submission.status).toBe('completed');
    expect(approvedView.submission.verification_source).toBe('teacher_approved');
    expect(approvedView.submission.server_verified).toBe(true);
    expect(approvedView.submission.completed_at).toBeTruthy();

    // 7. Student dashboard reflects 1 completed project & 0 pending reviews
    const studentOverviewDone = await callApi({
      url: '/api/student/progress',
      token: studentToken,
    });
    const ovDone = (studentOverviewDone.body as { data: StudentProgressOverview }).data;
    expect(ovDone.stats.projects_completed).toBe(1);
    expect(ovDone.stats.projects_submitted).toBe(0);
    expect(ovDone.stats.projects_needs_revision).toBe(0);
    expect(ovDone.last_opened_project?.status).toBe('completed');

    // 8. Immutable audit logs contain both `project.reviewed` entries
    const auditRes = await callApi({
      url: '/api/admin/audit-logs?action=project.reviewed',
      token: adminToken,
    });
    expect(auditRes.status).toBe(200);
    const logs = (auditRes.body as { data: AuditLogEntry[] }).data;
    expect(logs.length).toBeGreaterThanOrEqual(2);
    expect(logs[0]?.entity_type).toBe('student_project_progress');
    expect(logs[0]?.metadata.new_status).toBe('completed');
    expect(logs[1]?.metadata.new_status).toBe('needs_revision');
  });
});
