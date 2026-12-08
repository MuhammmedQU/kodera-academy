import { expect, test } from '@playwright/test';

const sandboxPassword = process.env.KODERA_SANDBOX_EPHEMERAL_SECRET!;

test.describe('Kodera Academy — Full End-to-End User, Admin, Student & Security Flows', () => {
  test('Public visitor explores homepage, catalog, free Python Module 1 & 2, is blocked from Module 3, and unauthenticated /admin redirects to /admin/login', async ({
    page,
  }) => {
    // Unauthenticated visitor accessing /dashboard/lab & /dashboard/projects is redirected to /login
    await page.goto('/dashboard/lab');
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/dashboard/lab?tab=sql');
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/dashboard/projects');
    await expect(page).toHaveURL(/\/login$/);
    await page.goto('/dashboard/projects/calculator');
    await expect(page).toHaveURL(/\/login$/);

    // Unauthenticated visitor accessing /admin is redirected to /admin/login
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login$/);
    await expect(page.getByRole('heading', { name: /Administrator Girişi/i })).toBeVisible();
    // Admin auth pages must NEVER render student WhatsApp teacher-support buttons
    await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);

    // Admin forgot-password stays inside /admin/* with zero WhatsApp buttons
    await page.getByRole('link', { name: /Şifrəni unutmusunuz/i }).click();
    await expect(page).toHaveURL(/\/admin\/forgot-password$/);
    await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);

    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Proqramlaşdırmanı sıfırdan/i })).toBeVisible();
    await expect(page.getByTestId('floating-whatsapp-support-btn')).toBeVisible();

    // Navigate to Courses Catalog
    await page.getByRole('link', { name: 'Kurslar', exact: true }).first().click();
    await expect(page).toHaveURL(/\/courses$/);
    await expect(page.getByText(/Python Proqramlaşdırma/i)).toBeVisible();

    // Open Python course details
    await page.getByRole('link', { name: /Detallara və kurikuluma bax/i }).first().click();
    await expect(page).toHaveURL(/\/courses\/python-esaslari$/);
    await expect(page.getByText('Modul 1: Proqramlaşdırmaya İlk Addım')).toBeVisible();
    await expect(page.getByText('Modul 2: Proqramın Düşünməsi və İstifadəçi ilə Ünsiyyət')).toBeVisible();
    await expect(page.getByText('Təsdiqli tələbələr üçün').first()).toBeVisible();

    // Read public Lesson 1.1
    await page.goto('/courses/python-esaslari/lessons/proqramlasdirma-nedir');
    await expect(page.getByText(/Proqramlaşdırma əslində nə deməkdir/i)).toBeVisible();

    // Read last public Lesson 2.4 -> shows Registration Invitation Card
    await page.goto('/courses/python-esaslari/lessons/modul-2-yekun-mini-layihe');
    await expect(page.getByText(/Ağıllı Bilet Qiymət Kalkulyatoru/i).first()).toBeVisible();
    await expect(page.getByText(/Pulsuz giriş modullarını tamamladınız/i)).toBeVisible();

    // Direct URL to restricted Module 3 lesson -> blocked, shows registration invitation
    await page.goto('/courses/python-esaslari/lessons/for-dovru-giris');
    await expect(page.getByText(/Qeydiyyat tələb olunan modul/i)).toBeVisible();
    await expect(page.getByText(/for i in range/)).toHaveCount(0);
  });

  test('New student registers -> PENDING status + WhatsApp prefilled link -> blocked from /dashboard and /admin -> Admin approves + assigns Python -> Approved student logs in, accesses dashboard/courses/progress, reloads, and relogs', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const uniqueEmail = `e2e.student.${Date.now()}@example.com`;
    const firstName = 'Samir';
    const lastName = 'Məmmədov';
    const fullName = `${firstName} ${lastName}`;

    // 1. Register a new user
    await page.goto('/register');
    await page.getByLabel(/Ad \(First name\)/i).fill(firstName);
    await page.getByLabel(/Soyad \(Last name\)/i).fill(lastName);
    await page.getByLabel(/Email ünvanı \(Email address\)/i).fill(uniqueEmail);
    await page.getByLabel(/Telefon nömrəsi \(Phone number\)/i).fill('070 204 56 10');
    await page.getByLabel(/Şifrə \(Password\)/i).fill('Kodera2026!');
    await page.getByLabel(/Öyrənmə məqsədiniz/i).fill('Python öyrənmək');
    await page.getByRole('button', { name: /Qeydiyyat Müraciətini Göndər/i }).click();

    // 2. Confirm registration submission message & navigate to Application Status as PENDING
    await expect(
      page.getByText(/Your registration application has been submitted successfully!/i),
    ).toBeVisible();
    await expect(page.getByText(/STATUS: PENDING/i)).toBeVisible();
    const submittedRefCode =
      (await page.getByTestId('application-reference-code').textContent())?.trim() || '';
    expect(submittedRefCode).toMatch(/^KDR-\d{4}-[2-9A-HJ-NP-Z]{6}$/);

    await page.getByRole('link', { name: /Müraciət statusuna bax/i }).click();
    await expect(page).toHaveURL(/\/application-status$/);
    await expect(page.getByTestId('application-status-badge')).toContainText(/PENDING/i);
    const refCode =
      (await page.getByTestId('application-reference-code').textContent())?.trim() || '';
    expect(refCode).toBe(submittedRefCode);

    const waLink = page.getByTestId('whatsapp-contact-link');
    await expect(waLink).toBeVisible();
    const href = await waLink.getAttribute('href');
    expect(href).toBeTruthy();
    expect(href?.startsWith('https://wa.me/994702045610?text=')).toBe(true);
    const decoded = decodeURIComponent(href ?? '');
    expect(decoded).toContain(refCode);

    // Verify official contact email mailto link in footer
    const mailtoLink = page.locator('footer a[href="mailto:muhammed.ehmedov94@gmail.com"]');
    await expect(mailtoLink).toBeVisible();

    // 3. PENDING student cannot access /dashboard, /dashboard/progress, /dashboard/profile, or /admin
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/application-status$/);
    await page.goto('/dashboard/progress');
    await expect(page).toHaveURL(/\/application-status$/);
    await page.goto('/dashboard/profile');
    await expect(page).toHaveURL(/\/application-status$/);
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/application-status$/);

    // 4. Logout -> verify /login is exclusively for students and rejects admin account -> login at /admin/login
    await page.getByTestId('status-page-logout-btn').click();
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /Tələbə Girişi/i })).toBeVisible();
    await expect(page.locator('a[href="/admin/login"]')).toHaveCount(0);

    // Admin attempting to log in through student /login is rejected
    await page.getByLabel(/Email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page.getByRole('alert')).toContainText(/Email və ya şifrə yanlışdır/i);
    await expect(page).toHaveURL(/\/login$/);

    // Student attempting to log in through /admin/login is rejected
    await page.goto('/admin/login');
    await expect(page.getByRole('heading', { name: /Administrator Girişi/i })).toBeVisible();
    await page.getByLabel(/Administrator email ünvanı/i).fill('student@kodera.local');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page.getByRole('alert')).toContainText(/Email və ya şifrə yanlışdır/i);
    await expect(page).toHaveURL(/\/admin\/login$/);

    // Admin authenticates at /admin/login and redirects to /admin
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    // Admin cannot use /dashboard, /dashboard/lab, or /dashboard/projects -> redirected to /admin
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/admin$/);
    await page.goto('/dashboard/lab');
    await expect(page).toHaveURL(/\/admin$/);
    await page.goto('/dashboard/lab?tab=sql');
    await expect(page).toHaveURL(/\/admin$/);
    await page.goto('/dashboard/projects');
    await expect(page).toHaveURL(/\/admin$/);

    // Verify Admin Dashboard calculates real database-backed counts (1 newly registered pending student, 0 active students)
    await expect(page.getByTestId('stat-value-total_registered_users')).toHaveText('1');
    await expect(page.getByTestId('stat-value-pending_applications')).toHaveText('1');
    await expect(page.getByTestId('stat-value-active_students')).toHaveText('0');
    await expect(page.getByTestId('stat-value-active_enrollments')).toHaveText('0');

    // 5. Admin approves the student's application with internal note
    await page.getByRole('link', { name: /Müraciətlər/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/applications$/);
    await page.getByLabel('Müraciət axtarışı').fill(refCode);
    await expect(page.getByText(fullName)).toBeVisible();
    await page.getByRole('button', { name: /Nəzərdən keçir/i }).first().click();
    await page.getByLabel(/Daxili admin qeydi/i).fill('E2E təsdiq qeydi');
    await page.getByRole('button', { name: /Müraciəti təsdiqlə/i }).click();
    await page.getByRole('button', { name: /Bəli, təsdiq edirəm/i }).click();
    await expect(page.getByText(/Müraciət təsdiqləndi/i).first()).toBeVisible();

    // 6. Admin assigns Python course separately in Enrollments
    await page.getByRole('link', { name: /Kurs təyinatları/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/enrollments$/);
    const studentSelect = page.getByLabel('Aktiv tələbə');
    const studentOption = await studentSelect
      .locator('option', { hasText: uniqueEmail })
      .getAttribute('value');
    expect(studentOption).toBeTruthy();
    await studentSelect.selectOption(studentOption!);

    const courseSelect = page.getByLabel('Kurs', { exact: true });
    const pyOption = await courseSelect
      .locator('option', { hasText: 'Python Proqramlaşdırma' })
      .getAttribute('value');
    expect(pyOption).toBeTruthy();
    await courseSelect.selectOption(pyOption!);
    await page.getByRole('button', { name: /Kursu təyin et/i }).click();
    await expect(page.getByText(/Kurs uğurla təyin edildi/i).first()).toBeVisible();

    // Verify Admin Overview stats updated after approval & enrollment
    await page.goto('/admin');
    await expect(page.getByTestId('stat-value-pending_applications')).toHaveText('0');
    await expect(page.getByTestId('stat-value-approved_applications')).toHaveText('1');
    await expect(page.getByTestId('stat-value-active_students')).toHaveText('1');
    await expect(page.getByTestId('stat-value-active_enrollments')).toHaveText('1');

    // 7. Log out of admin
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await expect(page).toHaveURL(/\/$/);

    // 8–10. Log in as the newly approved user and verify redirect straight to /dashboard
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole('heading', { name: /Xoş gəldiniz/i })).toBeVisible();

    // 11. Verify course access & restricted lesson access
    await page.getByRole('link', { name: /Mənim kurslarım/i }).first().click();
    await expect(page).toHaveURL(/\/dashboard\/courses$/);
    await expect(page.getByText(/Python Proqramlaşdırma/i).first()).toBeVisible();

    await page.goto('/dashboard/courses/python-esaslari/lessons/for-dovru-giris');
    await expect(page.getByRole('heading', { name: /for dövrü/i }).first()).toBeVisible();
    await page.getByRole('button', { name: /Dərsi tamamlandı kimi işarələ/i }).click();
    await expect(page.getByText(/Tamamlandı \(geri al\)/i)).toBeVisible();

    // 12. Verify progress access
    await page.goto('/dashboard/progress');
    await expect(page).toHaveURL(/\/dashboard\/progress$/);
    await expect(page.getByText(/for dövrü/i).first()).toBeVisible();

    // 13. Refresh the browser and verify user stays authenticated & active
    await page.reload();
    await expect(page).toHaveURL(/\/dashboard\/progress$/);
    await expect(page.getByText(/for dövrü/i).first()).toBeVisible();

    // 14–15. Log out and log in again -> verify user remains approved and active
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await expect(page).toHaveURL(/\/$/);

    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    // 16. Log back in as Admin and verify statistics reflect completed lesson + active student
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);
    await expect(page.getByTestId('stat-value-active_students')).toHaveText('1');
    await expect(page.getByTestId('stat-value-approved_applications')).toHaveText('1');
    await expect(page.getByTestId('stat-value-completed_lessons')).toHaveText('1');

    // Verify Audit Logs recorded the actions
    await page.getByRole('link', { name: /Audit jurnalı/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/audit-logs$/);
    await expect(page.getByText('application.approved').first()).toBeVisible();
    await expect(page.getByText('enrollment.assigned').first()).toBeVisible();
  });

  test('Approved student accesses ONLY assigned course, submits server-graded quiz, completes lesson, and is blocked from unassigned SQL and /admin', async ({
    page,
  }) => {
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill('student@kodera.local');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    // Phase 1 Student Dashboard: stats, learning roadmap, pending tasks & floating WhatsApp support
    await expect(page.getByTestId('student-stats-grid')).toBeVisible();
    await expect(page.getByTestId('learning-roadmap-card')).toBeVisible();
    await expect(page.getByTestId('pending-tasks-card')).toBeVisible();
    await expect(page.getByTestId('recent-activity-card')).toBeVisible();
    const floatingWa = page.getByTestId('floating-whatsapp-support-btn');
    await expect(floatingWa).toBeVisible();
    expect(
      (await floatingWa.getAttribute('href'))?.startsWith('https://wa.me/994702045610?text='),
    ).toBe(true);

    // Assigned courses page shows Python, NOT SQL
    await page.getByRole('link', { name: /Mənim kurslarım/i }).first().click();
    await expect(page).toHaveURL(/\/dashboard\/courses$/);
    await expect(page.getByText(/Python Proqramlaşdırma/i).first()).toBeVisible();
    await expect(page.getByText(/SQL və Verilənlər Bazası/i)).toHaveCount(0);

    // Unassigned SQL direct URL is blocked
    await page.goto('/dashboard/courses/sql-verilenler-bazasi');
    await expect(page.getByText(/Bu kurs hesabınıza təyin edilməyib/i)).toBeVisible();

    // Admin route redirects student back to dashboard
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/dashboard$/);

    // Open assigned Python Lesson 1.2 -> verify contextual WhatsApp links, submit quiz & mark completed
    await page.goto('/dashboard/courses/python-esaslari/lessons/ilk-python-kodu-print');
    await expect(page.getByText(/1.2 İlk Python proqramın/i)).toBeVisible();

    const lessonWaHref =
      (await page.getByTestId('lesson-whatsapp-support-link').getAttribute('href')) ?? '';
    expect(lessonWaHref.startsWith('https://wa.me/994702045610?text=')).toBe(true);
    expect(decodeURIComponent(lessonWaHref)).toContain('1.2 İlk Python proqramın');

    await page.getByLabel('print("Salam")', { exact: true }).check();
    await page.getByLabel(/Bakı sözü dırnaq işarələri içinə alınmadığı/i).check();
    await page.getByLabel('Doğru', { exact: true }).check();
    await page.getByLabel('A-B-C', { exact: true }).check();
    await page.getByLabel('print("Kodera")', { exact: true }).check();
    await page.getByLabel("print('Kodera')", { exact: true }).check();
    await page.getByLabel(/print\("Kodera"\)\s+# salamlaşma/).check();
    await page.getByRole('button', { name: /Cavabları yoxla/i }).click();
    await expect(page.getByText(/Quiz-dən keçdiniz \(100%\)/i)).toBeVisible();

    await page.getByRole('button', { name: /Dərsi tamamlandı kimi işarələ/i }).click();
    await expect(page.getByText(/Tamamlandı \(geri al\)/i)).toBeVisible();

    // Return to /dashboard -> verify last visited lesson & completed progress synced
    await page.goto('/dashboard');
    const lastVisitedCard = page.getByTestId('last-visited-lesson-card');
    await expect(lastVisitedCard).toBeVisible();
    await expect(lastVisitedCard).toContainText(/1.2 İlk Python proqramın/i);
  });

  test('Mobile (375px), Tablet (768px) & Desktop (1440px) responsive, a11y, 404, and zero console error audit across Public, Student & Admin pages', async ({
    page,
  }) => {
    test.setTimeout(90_000);
    const runtimeErrors: string[] = [];
    page.on('pageerror', (err) => runtimeErrors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') runtimeErrors.push(`console.error: ${msg.text()}`);
    });

    const viewports = [
      { name: 'mobile', width: 375, height: 812 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1440, height: 900 },
    ] as const;

    const assertAllViewportsClean = async (routePath: string) => {
      await page.goto(routePath, { waitUntil: 'domcontentloaded' });
      await page.locator('h1').first().waitFor({ state: 'visible', timeout: 10_000 });
      await page.waitForTimeout(150);

      for (const vp of viewports) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const metrics = await page.evaluate(
          () =>
            new Promise<{ overflow: number; nestedInteractive: number }>((resolve) => {
              requestAnimationFrame(() =>
                requestAnimationFrame(() => {
                  resolve({
                    overflow: document.documentElement.scrollWidth - window.innerWidth,
                    nestedInteractive: document.querySelectorAll('a button, button a').length,
                  });
                }),
              );
            }),
        );
        expect(metrics.overflow, `Horizontal overflow on ${vp.name}:${routePath}`).toBeLessThanOrEqual(2);
        expect(
          metrics.nestedInteractive,
          `Invalid nested <a><button> on ${vp.name}:${routePath}`,
        ).toBe(0);
      }
    };

    // 1. Public & Auth pages across Mobile, Tablet, Desktop (11 routes x 3 viewports = 33 checks)
    const publicPaths = [
      '/',
      '/courses',
      '/courses/python-esaslari',
      '/courses/python-esaslari/lessons/proqramlasdirma-nedir',
      '/about',
      '/privacy',
      '/terms',
      '/login',
      '/admin/login',
      '/admin/forgot-password',
      '/register',
      '/forgot-password',
    ];
    for (const routePath of publicPaths) {
      await assertAllViewportsClean(routePath);
      if (routePath.startsWith('/admin/')) {
        await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);
        await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
      } else {
        await expect(page.getByTestId('floating-whatsapp-support-btn')).toBeVisible();
      }
    }

    // Mobile public menu open + Escape close
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: /Menyunu aç/i }).click();
    await expect(page.getByLabel('Mobil naviqasiya')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByLabel('Mobil naviqasiya')).toHaveCount(0);

    // 2. Student Dashboard pages across Mobile, Tablet, Desktop + 404 inside /dashboard/*
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill('student@kodera.local');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole('heading', { name: /Xoş gəldiniz/i })).toBeVisible();

    // Verify Mobile Dashboard Drawer has public site link and closes on Escape
    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('button', { name: /Menyunu aç/i }).click();
    await expect(page.getByRole('link', { name: /İctimai sayta keç/i })).toBeVisible();
    await page.keyboard.press('Escape');

    for (const stPath of [
      '/dashboard',
      '/dashboard/courses',
      '/dashboard/lab',
      '/dashboard/lab?tab=sql',
      '/dashboard/projects',
      '/dashboard/projects/calculator',
      '/dashboard/projects/database-driven-lms',
      '/dashboard/courses/python-esaslari',
      '/dashboard/courses/python-esaslari/lessons/ilk-python-kodu-print',
      '/dashboard/progress',
      '/dashboard/profile',
      '/dashboard/settings',
    ]) {
      await assertAllViewportsClean(stPath);
    }

    // Verify 404 inside /dashboard/* renders student-scoped NotFoundPage (not blank main)
    await page.goto('/dashboard/nonexistent-page');
    await expect(page.getByRole('heading', { name: /Səhifə tapılmadı/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Tələbə Panelinə qayıt/i })).toBeVisible();

    // Logout & switch to Admin
    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('button', { name: /Menyunu aç/i }).click();
    await page.getByRole('button', { name: /Hesabdan çıx/i }).click();
    await expect(page).toHaveURL(/\/$/);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.getByRole('link', { name: /Daxil ol/i }).first()).toBeVisible();

    // 3. Admin Dashboard pages across Mobile, Tablet, Desktop + 404 inside /admin/*
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    for (const admPath of [
      '/admin',
      '/admin/applications',
      '/admin/project-reviews',
      '/admin/students',
      '/admin/enrollments',
      '/admin/courses',
      '/admin/settings',
      '/admin/audit-logs',
    ]) {
      await assertAllViewportsClean(admPath);
      await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);
      await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
    }

    // Authenticated Admin viewing public homepage must NOT see floating WhatsApp teacher-support or student registration CTA
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Proqramlaşdırmanı sıfırdan/i })).toBeVisible();
    await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);
    await expect(page.getByTestId('footer-whatsapp-support-link')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Müraciət et/i })).toHaveCount(0);

    // Verify Admin Course Create modal opens & auto-slug works properly with Azerbaijani diacritics
    await page.goto('/admin/courses');
    await page.getByRole('button', { name: /Yeni kurs yarat/i }).click();
    await page.getByLabel(/Kursun adı/i).fill('Şəbəkə Əsasları');
    await expect(page.getByLabel(/URL Slug/i)).toHaveValue('sebeke-esaslari');
    await page.keyboard.press('Escape');

    // Verify 404 inside /admin/* renders admin-scoped NotFoundPage (zero student WhatsApp support)
    await page.goto('/admin/does-not-exist');
    await expect(page.getByRole('heading', { name: /Səhifə tapılmadı/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Admin Panelinə qayıt/i })).toBeVisible();
    await expect(page.getByTestId('floating-whatsapp-support-btn')).toHaveCount(0);

    expect(runtimeErrors, `Uncaught console/page errors: ${runtimeErrors.join('\n')}`).toEqual([]);
  });

  test('Real Browser Pyodide WebAssembly Execution (valid code, runtime error, CDN failure + retry), Approved Student Quiz Messaging, and Admin Multi-Course Assignment', async ({
    page,
    context,
  }) => {
    test.setTimeout(180_000);
    const uniqueEmail = `e2e.python.wasm.${Date.now()}@example.com`;

    // 1. Register a new student
    await page.goto('/register');
    await page.getByLabel(/Ad \(First name\)/i).fill('Murad');
    await page.getByLabel(/Soyad \(Last name\)/i).fill('Qasımov');
    await page.getByLabel(/Email ünvanı \(Email address\)/i).fill(uniqueEmail);
    await page.getByLabel(/Telefon nömrəsi \(Phone number\)/i).fill('050 321 45 67');
    await page.getByLabel(/Şifrə \(Password\)/i).fill('Kodera2026!');
    await page.getByRole('button', { name: /Qeydiyyat Müraciətini Göndər/i }).click();
    const refCode =
      (await page.getByTestId('application-reference-code').textContent())?.trim() || '';
    expect(refCode).toBeTruthy();

    // 2. Log in as Admin and APPROVE the application (do NOT assign courses yet)
    await page.goto('/application-status');
    await page.getByTestId('status-page-logout-btn').click();
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    await page.getByRole('link', { name: /Müraciətlər/i }).first().click();
    await page.getByLabel('Müraciət axtarışı').fill(refCode);
    await page.getByRole('button', { name: /Nəzərdən keçir/i }).first().click();
    await page.getByRole('button', { name: /Müraciəti təsdiqlə/i }).click();
    await page.getByRole('button', { name: /Bəli, təsdiq edirəm/i }).click();
    await expect(page.getByText(/Müraciət təsdiqləndi/i).first()).toBeVisible();
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();

    // 3. Log in as the APPROVED student BEFORE course assignment -> verify QuizBlock NEVER asks for registration application
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    await page.goto('/courses/python-esaslari/lessons/ilk-python-kodu-print');
    await expect(page.getByTestId('quiz-enrollment-required-banner')).toBeVisible();
    await expect(
      page.getByText(/Hesabınız təsdiqlənib, lakin bu kurs hələ hesabınıza təyin edilməyib/i),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Qeydiyyat müraciəti/i })).toHaveCount(0);

    // 4. Switch to Admin and assign MULTIPLE courses (Python + SQL) at once in /admin/enrollments
    await page.goto('/dashboard');
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    await page.getByRole('link', { name: /Kurs təyinatları/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/enrollments$/);
    const studentSelect = page.getByLabel('Aktiv tələbə');
    const studentOption = await studentSelect
      .locator('option', { hasText: uniqueEmail })
      .getAttribute('value');
    expect(studentOption).toBeTruthy();
    await studentSelect.selectOption(studentOption!);

    const multiSelector = page.getByTestId('multi-course-selector');
    await expect(multiSelector).toBeVisible();
    await multiSelector.getByLabel(/Python Proqramlaşdırma/i).check();
    await multiSelector.getByLabel(/SQL və Verilənlər Bazası/i).check();
    await page.getByRole('button', { name: /Seçilən kursları təyin et \(2\)/i }).click();
    await expect(page.getByText(/2 kurs uğurla təyin edildi/i).first()).toBeVisible();
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();

    // 5. Log back in as Student -> verify BOTH courses appear on /dashboard/courses
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await page.goto('/dashboard/courses');
    await expect(page.getByText(/Python Proqramlaşdırma/i).first()).toBeVisible();
    await expect(page.getByText(/SQL və Verilənlər Bazası/i).first()).toBeVisible();

    // 6. Simulate initial CDN failure -> verify accurate error message + Retry button -> unblock CDN and execute real Pyodide WASM!
    let blockCdn = true;
    await context.route('**/pyodide/v0.27.5/**', async (route) => {
      if (blockCdn) {
        await route.abort('internetdisconnected');
      } else {
        await route.continue();
      }
    });

    await page.goto('/dashboard/courses/python-esaslari/lessons/ilk-python-kodu-print');
    const editor = page.getByRole('textbox', { name: /kod redaktoru/i }).first();
    await expect(editor).toBeVisible();
    await editor.fill('print("Salam, Kodera!")\nprint("Python öyrənirəm!")');

    await page.getByRole('button', { name: /Kodu işə sal və yoxla/i }).first().click();
    await expect(page.getByText(/Python WebAssembly mühiti işə düşmədi/i)).toBeVisible({
      timeout: 15_000,
    });
    const retryBtn = page.getByTestId('retry-python-runtime-btn');
    await expect(retryBtn).toBeVisible();

    // Restore CDN connectivity and click Retry -> real Pyodide WebAssembly loads and executes student Python code!
    blockCdn = false;
    await context.unroute('**/pyodide/v0.27.5/**');
    await retryBtn.click();
    const stdoutEl = page.getByTestId('python-stdout');
    await expect(stdoutEl).toBeVisible({ timeout: 60_000 });
    await expect(stdoutEl).toContainText('Salam, Kodera!');
    await expect(stdoutEl).toContainText('Python öyrənirəm!');

    // 7. Execute invalid Python code on the warm worker -> verify Python traceback + Azerbaijani explanation without freezing UI
    await editor.fill('print(10 / 0)');
    await page.getByRole('button', { name: /Kodu işə sal və yoxla/i }).first().click();
    const stderrEl = page.getByTestId('python-stderr');
    await expect(stderrEl).toBeVisible({ timeout: 15_000 });
    await expect(stderrEl).toContainText('ZeroDivisionError');
    await expect(page.getByTestId('python-error-explanation')).toContainText(
      /Sıfıra bölmə xətası/i,
    );

    // 8. Re-run valid Python code immediately -> verify warm worker remains healthy
    await editor.fill('print("Salam, Kodera!")\nprint("Python öyrənirəm!")');
    await page.getByRole('button', { name: /Kodu işə sal və yoxla/i }).first().click();
    await expect(stdoutEl).toContainText('Salam, Kodera!', { timeout: 15_000 });
    await expect(stdoutEl).toContainText('Python öyrənirəm!');

    // 9. Submit quiz & save progress on the student lesson page
    await page.getByLabel('print("Salam")', { exact: true }).check();
    await page.getByLabel(/Bakı sözü dırnaq işarələri içinə alınmadığı/i).check();
    await page.getByLabel('Doğru', { exact: true }).check();
    await page.getByLabel('A-B-C', { exact: true }).check();
    await page.getByLabel('print("Kodera")', { exact: true }).check();
    await page.getByLabel("print('Kodera')", { exact: true }).check();
    await page.getByLabel(/print\("Kodera"\)\s+# salamlaşma/).check();
    await page.getByRole('button', { name: /Cavabları yoxla/i }).click();
    await expect(page.getByText(/Quiz-dən keçdiniz \(100%\)/i)).toBeVisible();

    // 10. Open Praktika Laboratoriyası (/dashboard/lab) -> verify real CodeMirror 6 editor, interactive input() via stdin, and infinite-loop timeout protection
    await page.getByTestId('lesson-open-lab-link').click();
    await expect(page).toHaveURL(/\/dashboard\/lab$/);
    await expect(page.getByRole('heading', { name: /Praktika Laboratoriyası/i })).toBeVisible();

    const labEditor = page.getByTestId('python-sandbox-editor');
    await expect(labEditor).toBeVisible();
    await expect(labEditor).toHaveAttribute('data-editor-engine', 'codemirror');

    // Run interactive input() preset with real stdin
    await page.getByTestId('python-preset-interactive-input').click();
    await page.getByTestId('sandbox-run-btn').click();
    await expect(page.getByTestId('sandbox-stdout')).toContainText('Hesablama: 24.0 + 6.0 = 30.0', {
      timeout: 30_000,
    });

    // Verify infinite loop is cleanly terminated by worker timeout without freezing browser UI
    await page.getByLabel('İcra vaxtı limiti').selectOption('3000');
    await labEditor.fill('while True:\n    pass');
    await page.getByTestId('sandbox-run-btn').click();
    await expect(page.getByTestId('sandbox-status-badge')).toContainText(/Vaxt limiti bitdi/i, {
      timeout: 15_000,
    });
    await expect(page.getByTestId('sandbox-error-explanation')).toContainText(
      /İcra vaxtı limiti aşıldı/i,
    );

    // Verify sandbox recovers cleanly right after infinite-loop termination
    await labEditor.fill('print("Sandbox bərpa olundu!")');
    await page.getByTestId('sandbox-run-btn').click();
    await expect(page.getByTestId('sandbox-stdout')).toContainText('Sandbox bərpa olundu!', {
      timeout: 45_000,
    });

    // Verify contextual WhatsApp teacher-support link is present in Praktika Laboratoriyası
    const labWaHref =
      (await page.getByTestId('lab-whatsapp-support-link').getAttribute('href')) ?? '';
    expect(labWaHref.startsWith('https://wa.me/994702045610?text=')).toBe(true);

    // 11. Stage 3: Navigate from assigned SQL lesson to Isolated Browser SQL Playground (/dashboard/lab?tab=sql)
    await page.goto('/dashboard/courses/sql-verilenler-bazasi/lessons/select-sorgusu');
    await expect(page.getByTestId('lesson-open-sql-lab-link')).toBeVisible();
    await page.getByTestId('lesson-open-sql-lab-link').click();
    await expect(page).toHaveURL(/\/dashboard\/lab\?tab=sql$/);

    // Verify self-hosted sql.js 1.17.0 Web Worker loads fictional schema & CodeMirror 6 SQL editor
    const sqlEditor = page.getByTestId('sql-playground-editor');
    await expect(sqlEditor).toBeVisible();
    await expect(sqlEditor).toHaveAttribute('data-editor-engine', 'codemirror');
    await expect(page.getByTestId('schema-rowcount-students_demo')).toHaveText('8 sətir', {
      timeout: 15_000,
    });

    // Execute SELECT query & verify sortable result table
    await page.getByTestId('sql-run-btn').click();
    const sqlTable = page.getByTestId('sql-result-table-1');
    await expect(sqlTable).toBeVisible({ timeout: 10_000 });
    await expect(sqlTable).toContainText('Aysel Həsənova');
    const gpaHeaderBtn = sqlTable.getByRole('button', { name: 'gpa' });
    await gpaHeaderBtn.click();
    await expect(gpaHeaderBtn.locator('..')).toHaveAttribute('aria-sort', 'ascending');

    // Execute INSERT DML -> verify live rowcount updates to 9 -> click Reset Database -> restores cleanly to 8
    await sqlEditor.fill(
      "INSERT INTO students_demo (full_name, city, age, gpa, enrolled_year, is_scholarship) VALUES ('E2E Tələbə', 'Bakı', 21, 90, 2025, 1);",
    );
    await page.getByTestId('sql-run-btn').click();
    await expect(page.getByTestId('schema-rowcount-students_demo')).toHaveText('9 sətir', {
      timeout: 10_000,
    });
    await page.getByTestId('sql-reset-db-btn').click();
    await expect(page.getByTestId('schema-rowcount-students_demo')).toHaveText('8 sətir', {
      timeout: 10_000,
    });

    // Run invalid SQL -> verify Azerbaijani error explanation
    await sqlEditor.fill('SELECT * FROM olmayan_cedvel;');
    await page.getByTestId('sql-run-btn').click();
    await expect(page.getByTestId('sql-error-explanation')).toContainText(/olmayan_cedvel/i, {
      timeout: 10_000,
    });

    // Run infinite recursive CTE -> verify 3,000 ms timeout cleanly terminates SQL Web Worker and recovers
    await sqlEditor.fill(
      'WITH RECURSIVE cnt(x) AS (SELECT 1 UNION ALL SELECT x + 1 FROM cnt) SELECT SUM(x) FROM cnt;',
    );
    await page.getByTestId('sql-run-btn').click();
    await expect(page.getByTestId('sql-status-badge')).toContainText(/Vaxt limiti bitdi/i, {
      timeout: 10_000,
    });
    await sqlEditor.fill('SELECT full_name FROM students_demo WHERE id = 1;');
    await page.getByTestId('sql-run-btn').click();
    await expect(page.getByTestId('sql-result-table-1')).toContainText('Aysel Həsənova', {
      timeout: 10_000,
    });

    // Switch to SQL Exercises mode -> solve WHERE exercise & verify authoritative server-side confirmation
    await page.getByTestId('sql-mode-exercises-btn').click();
    await page.getByTestId('sql-exercise-btn-where-filter').click();
    await sqlEditor.fill("SELECT full_name, gpa FROM students_demo WHERE city = 'Bakı' AND gpa >= 85;");
    await page.getByTestId('sql-validate-btn').click();
    await expect(page.getByTestId('sql-validation-banner')).toContainText(
      /SQL həlliniz bütün yoxlamalardan keçdi/i,
      { timeout: 10_000 },
    );
    await expect(page.getByTestId('sql-server-verified-badge')).toBeVisible({ timeout: 10_000 });

    // Save cross-device SQL draft to server
    await page.getByTestId('sql-save-draft-btn').click();
    await expect(page.getByTestId('sql-draft-saved-notice')).toBeVisible({ timeout: 10_000 });

    // Open SQLite vs PostgreSQL comparison guide & verify WhatsApp contextual support
    await page.getByTestId('toggle-dialect-guide-btn').click();
    await expect(page.getByTestId('sqlite-vs-postgresql-card')).toContainText('PostgreSQL');
    const sqlWaHref =
      (await page.getByTestId('sql-whatsapp-support-link').getAttribute('href')) ?? '';
    expect(sqlWaHref.startsWith('https://wa.me/994702045610?text=')).toBe(true);

    // 12. Stage 4: Project-Based Learning Library (/dashboard/projects) -> 24 projects, Python auto_tests + SQL hybrid teacher_review
    await page.goto('/dashboard/projects');
    await expect(page.getByRole('heading', { name: /Layihələr və Praktika/i })).toBeVisible();
    await expect(page.getByTestId('projects-result-count')).toContainText('24 layihə');

    // Filter Beginner (8) and open Calculator project
    await page.getByTestId('projects-difficulty-beginner').click();
    await expect(page.getByTestId('projects-result-count')).toContainText('8 layihə');
    await page.getByTestId('open-project-calculator').click();
    await expect(page).toHaveURL(/\/dashboard\/projects\/calculator$/);

    // Reveal progressive hint, check step 1, run real Pyodide tests on working solution -> auto-completes!
    await expect(page.getByTestId('project-hint-0')).toHaveCount(0);
    await page.getByTestId('project-reveal-hint-btn').click();
    await expect(page.getByTestId('project-hint-0')).toBeVisible();
    await page.getByTestId('project-step-checkbox-0').check();

    const projEditor = page.getByTestId('project-code-editor');
    await expect(projEditor).toHaveAttribute('data-editor-engine', 'codemirror');
    await projEditor.fill(
      [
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
      ].join('\n'),
    );
    await page.getByTestId('project-save-draft-btn').click();
    await expect(page.getByTestId('project-draft-saved-alert')).toBeVisible();

    await page.getByTestId('project-run-tests-btn').click();
    // SECURITY: Browser Python tests are client-reported (NEVER auto-complete without teacher approval!)
    await expect(page.getByTestId('project-client-reported-banner')).toBeVisible({
      timeout: 30_000,
    });
    await expect(page.getByTestId('project-completed-banner')).toHaveCount(0);
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Göndərilib');
    await expect(page.getByTestId('project-verification-badge')).toContainText(
      /Brauzer nəticəsi/i,
    );

    // Verify saved client-reported submission persists across reload (still NOT completed)
    await page.reload();
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Göndərilib');
    await expect(page.getByTestId('project-verification-badge')).toContainText(
      /Brauzer nəticəsi/i,
    );

    // Open SQL Hybrid project #19 (database-driven-lms) -> pass real sql.js checks + submit for teacher review
    await page.goto('/dashboard/projects/database-driven-lms');
    const lmsEditor = page.getByTestId('project-code-editor');
    await expect(lmsEditor).toHaveAttribute('data-editor-engine', 'codemirror');
    await lmsEditor.fill(
      [
        'PRAGMA foreign_keys = ON;',
        'CREATE TABLE lms_students (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL UNIQUE);',
        'CREATE TABLE lms_courses (id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL);',
        'CREATE TABLE lms_enrollments (id INTEGER PRIMARY KEY, student_id INTEGER NOT NULL, course_id INTEGER NOT NULL, progress_percent INTEGER NOT NULL CHECK (progress_percent >= 0 AND progress_percent <= 100), FOREIGN KEY (student_id) REFERENCES lms_students(id), FOREIGN KEY (course_id) REFERENCES lms_courses(id));',
        "INSERT INTO lms_students VALUES (1, 'Aysel', 'a@t.az'), (2, 'Elvin', 'e@t.az'), (3, 'Nigar', 'n@t.az');",
        "INSERT INTO lms_courses VALUES (1, 'py', 'Python'), (2, 'sql', 'SQL');",
        'INSERT INTO lms_enrollments VALUES (1, 1, 1, 100), (2, 1, 2, 85), (3, 2, 1, 70), (4, 3, 2, 95);',
        'SELECT s.full_name, c.title, e.progress_percent FROM lms_enrollments e INNER JOIN lms_students s ON s.id = e.student_id INNER JOIN lms_courses c ON c.id = e.course_id;',
      ].join('\n'),
    );
    await page.getByTestId('project-run-tests-btn').click();
    await expect(page.getByTestId('project-sql-status-badge')).toContainText(
      /Bütün SQL yoxlamaları keçdi/i,
      { timeout: 15_000 },
    );
    // Hybrid project must NOT auto-complete -> submit notes + https URL for teacher review
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Davam edir');
    await page
      .getByTestId('project-repo-url-input')
      .fill('https://github.com/kodera-student/lms-sql');
    await page
      .getByTestId('project-notes-textarea')
      .fill('Relasiya sxemi 3 cədvəl, FOREIGN KEY və CHECK qaydaları ilə tam quruldu.');
    await page.getByTestId('project-submit-review-btn').click();
    await expect(page.getByTestId('project-submitted-banner')).toBeVisible();
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Göndərilib');

    const projWaHref =
      (await page.getByTestId('project-whatsapp-support-link').getAttribute('href')) ?? '';
    expect(projWaHref.startsWith('https://wa.me/994702045610?text=')).toBe(true);

    // 13. Stage 5: Verify Student Dashboard distinguishes unverified client-reported submissions vs official completion,
    //     then run full Teacher Review Workflow (Approve Python + Revision -> Resubmit -> Approve SQL) + Cross-Device Persistence
    await page.goto('/dashboard');
    await expect(page.getByTestId('dashboard-sql-solved-count')).toContainText('1 / 12');
    // Neither Python (client_reported) nor SQL hybrid is officially completed before Teacher Approval!
    await expect(page.getByTestId('dashboard-projects-completed-count')).toContainText('0 / 24');
    await expect(page.getByTestId('student-phase2-resume-card')).toContainText(
      /Verilənlər Bazası Əsaslı/i,
    );
    await expect(page.getByTestId('dashboard-project-verification-badge')).toContainText(
      /Server SQL təsdiqli/i,
    );

    // Log out Student -> Log in as Admin and open Teacher Project Review Queue (/admin/project-reviews)
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await expect(page).toHaveURL(/\/admin$/);

    await page.getByRole('link', { name: /Layihə yoxlaması/i }).first().click();
    await expect(page).toHaveURL(/\/admin\/project-reviews$/);
    await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);

    // Verify Python submission shows untrusted client-reported warning, then Teacher approves it!
    await expect(page.getByTestId('submission-row-calculator')).toBeVisible({ timeout: 10_000 });
    await page.getByTestId('submission-row-calculator').click();
    await expect(page.getByTestId('admin-verification-source-badge')).toContainText(
      /Brauzer nəticəsi/i,
    );
    await expect(page.getByTestId('admin-untrusted-evidence-notice')).toBeVisible();
    await page.getByTestId('review-decision-completed').click();
    await page
      .getByTestId('admin-teacher-feedback-input')
      .fill('Python kalkulyator kodu yoxlanıldı, bütün funksiyalar düzgündür.');
    await page.getByTestId('admin-submit-review-btn').click();
    await expect(page.getByText(/Layihə tamamlandı kimi təsdiqləndi/i).first()).toBeVisible({
      timeout: 10_000,
    });

    // Verify SQL submission shows authoritative Server SQL verification (no untrusted warning), then request revision
    await expect(page.getByTestId('submission-row-database-driven-lms')).toBeVisible({
      timeout: 10_000,
    });
    await page.getByTestId('submission-row-database-driven-lms').click();
    await expect(page.getByTestId('admin-verification-source-badge')).toContainText(
      /Server SQL təsdiqli/i,
    );
    await expect(page.getByTestId('admin-untrusted-evidence-notice')).toHaveCount(0);

    // Admin requests revision (`needs_revision`) with teacher feedback
    await page.getByTestId('review-decision-needs-revision').click();
    await page
      .getByTestId('admin-teacher-feedback-input')
      .fill('JOIN sorğusuna ORDER BY əlavə edib yenidən təslim edin.');
    await page.getByTestId('admin-submit-review-btn').click();
    await expect(page.getByText(/Düzəliş tələbi tələbəyə göndərildi/i).first()).toBeVisible({
      timeout: 10_000,
    });
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();

    // Simulate a BRAND NEW DEVICE by clearing localStorage before Student logs back in!
    await page.evaluate(() => window.localStorage.clear());
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);

    // Cross-device verification: SQL progress, teacher-approved calculator (1/24), AND teacher revision feedback persist straight from server!
    await expect(page.getByTestId('dashboard-sql-solved-count')).toContainText('1 / 12');
    await expect(page.getByTestId('dashboard-projects-completed-count')).toContainText('1 / 24');
    await expect(page.getByTestId('student-phase2-resume-card')).toContainText(
      /JOIN sorğusuna ORDER BY əlavə edib/i,
    );

    // Open project page -> verify teacher feedback banner & `Düzəliş tələb olunur` status, then resubmit
    await page.goto('/dashboard/projects/database-driven-lms');
    await expect(page.getByTestId('project-detail-status-badge')).toContainText(
      'Düzəliş tələb olunur',
      { timeout: 10_000 },
    );
    await expect(page.getByTestId('project-teacher-feedback-card')).toContainText(
      /JOIN sorğusuna ORDER BY əlavə edib/i,
    );
    await page
      .getByTestId('project-notes-textarea')
      .fill('Müəllimin rəyi əsasında ORDER BY əlavə edildi və təkrar yoxlandı.');
    await page.getByTestId('project-submit-review-btn').click();
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Göndərilib', {
      timeout: 10_000,
    });

    // Admin logs back in and APPROVES (`completed`) the revised submission
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();
    await page.goto('/admin/login');
    await page.getByLabel(/Administrator email ünvanı/i).fill('koderaaz@gmail.com');
    await page.getByLabel(/Şifrə/i).fill(sandboxPassword);
    await page.getByRole('main').getByRole('button', { name: /Admin panelinə daxil ol/i }).click();
    await page.goto('/admin/project-reviews');
    await page.getByTestId('submission-row-database-driven-lms').click();
    await page.getByTestId('review-decision-completed').click();
    await page
      .getByTestId('admin-teacher-feedback-input')
      .fill('Əla iş! Sxem və sorğular tam təsdiqləndi.');
    await page.getByTestId('admin-submit-review-btn').click();
    await expect(page.getByText(/Layihə tamamlandı kimi təsdiqləndi/i).first()).toBeVisible({
      timeout: 10_000,
    });
    await page.getByRole('button', { name: /Hesabdan çıx|Çıxış/i }).first().click();

    // Student logs back in -> sees 2 / 24 completed projects & approval feedback!
    await page.goto('/login');
    await page.getByLabel(/Email ünvanı/i).fill(uniqueEmail);
    await page.getByLabel(/Şifrə/i).fill('Kodera2026!');
    await page.getByRole('main').getByRole('button', { name: /Daxil ol/i }).click();
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByTestId('dashboard-projects-completed-count')).toContainText('2 / 24');
    await page.goto('/dashboard/projects/database-driven-lms');
    await expect(page.getByTestId('project-detail-status-badge')).toContainText('Tamamlanıb', {
      timeout: 10_000,
    });
    await expect(page.getByTestId('project-teacher-feedback-card')).toContainText(
      /Sxem və sorğular tam təsdiqləndi/i,
    );
  });
});
