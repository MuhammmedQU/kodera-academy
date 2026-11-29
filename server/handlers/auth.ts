import type { ServerResponse } from 'node:http';
import {
  forgotPasswordSchema,
  loginSchema,
  oauthSandboxSchema,
  reapplySchema,
  registerSchema,
  resendVerificationSchema,
} from '../../src/shared/validation/schemas.js';
import { requireAdmin, requireAuthenticated } from '../lib/auth.js';
import { getBearerToken, HttpError, sendJson, type ApiRequest } from '../lib/http.js';
import type { KoderaRepository } from '../lib/repository.js';

export const REGISTRATION_SUBMITTED_MESSAGE_EN =
  'Your registration application has been submitted successfully!\n\nYour application will be reviewed by the administrator. You will be able to access Kodera Academy after your account has been approved.\n\nYou can contact the administrator via WhatsApp if you need assistance.';

export const REGISTRATION_SUBMITTED_MESSAGE_AZ =
  'Qeydiyyat müraciətiniz uğurla göndərildi! Müraciətiniz administrator tərəfindən nəzərdən keçiriləcək. Hesabınız təsdiqləndikdən sonra Kodera Academy tələbə panelinə daxil ola biləcəksiniz. Yardım üçün WhatsApp vasitəsilə administratorla əlaqə saxlaya bilərsiniz.';

export async function handleAuthRoute(
  req: ApiRequest,
  res: ServerResponse,
  repo: KoderaRepository,
): Promise<void> {
  const subPath = req.pathname.replace(/^\/api\/auth\/?/, '').replace(/\/$/, '');

  // GET /api/auth/me
  if (req.method === 'GET' && subPath === 'me') {
    const { user } = await requireAuthenticated(req, repo);
    sendJson(res, 200, user);
    return;
  }

  // POST /api/auth/register
  if (req.method === 'POST' && subPath === 'register') {
    const allowedByIp = await repo.checkRateLimit(`register:ip:${req.ip}`, 'register', 900, 10);
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda qeydiyyat cəhdi edildi. Zəhmət olmasa 15 dəqiqə sonra yenidən cəhd edin.',
      );
    }

    // Strip any client-supplied role/status fields explicitly via schema parsing
    const input = registerSchema.parse(req.body);

    const allowedByEmail = await repo.checkRateLimit(
      `register:email:${input.email}`,
      'register',
      900,
      5,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Bu email ünvanı ilə çox sayda cəhd edildi. Bir az sonra yenidən yoxlayın.',
      );
    }

    const result = await repo.registerStudent(input, {
      ipAddress: req.ip,
      userAgent: req.userAgent,
    });
    sendJson(res, 201, {
      ...result,
      application_status: 'PENDING',
      message: REGISTRATION_SUBMITTED_MESSAGE_EN,
      message_az: REGISTRATION_SUBMITTED_MESSAGE_AZ,
    });
    return;
  }

  // POST /api/auth/reapply (Authenticated REJECTED student submits a new PENDING application)
  if (req.method === 'POST' && subPath === 'reapply') {
    const { user } = await requireAuthenticated(req, repo);
    if (user.isAdmin) {
      throw new HttpError(400, 'ADMIN_CANNOT_REAPPLY', 'Administrator hesabı müraciət göndərə bilməz.');
    }
    const allowed = await repo.checkRateLimit(
      `reapply:${user.profile.id}:${req.ip}`,
      'reapply',
      900,
      5,
    );
    if (!allowed) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda yenidən müraciət sorğusu göndərildi. Bir az sonra yenidən cəhd edin.',
      );
    }
    const input = reapplySchema.parse(req.body ?? {});
    const result = await repo.reapplyApplication(user.profile.id, input, {
      ipAddress: req.ip,
      userAgent: req.userAgent,
    });
    sendJson(res, 200, {
      ...result,
      application_status: 'PENDING',
      message: REGISTRATION_SUBMITTED_MESSAGE_EN,
      message_az: REGISTRATION_SUBMITTED_MESSAGE_AZ,
    });
    return;
  }

  // POST /api/auth/oauth-sandbox (Local sandbox Google OAuth sign-in / registration & account linking)
  if (req.method === 'POST' && subPath === 'oauth-sandbox') {
    if (!repo.loginWithOAuthSandbox) {
      throw new HttpError(
        405,
        'USE_SUPABASE_OAUTH',
        'Google girişi birbaşa Supabase OAuth vasitəsilə icra olunmalıdır.',
      );
    }
    const allowedByIp = await repo.checkRateLimit(`oauth:ip:${req.ip}`, 'oauth', 300, 20);
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda Google giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const input = oauthSandboxSchema.parse(req.body);
    const result = await repo.loginWithOAuthSandbox(input, {
      ipAddress: req.ip,
      userAgent: req.userAgent,
    });
    sendJson(res, 200, {
      ...result,
      application_status: (result.user.application?.status ?? 'pending').toUpperCase(),
    });
    return;
  }

  // POST /api/auth/reconcile-login (Reconciles Supabase email_confirmed_at for Admin-Approval student accounts)
  if (req.method === 'POST' && subPath === 'reconcile-login') {
    if (!repo.reconcileStudentLogin) {
      throw new HttpError(405, 'NOT_SUPPORTED', 'Bu mühitdə dəstəklənmir.');
    }
    const allowedByIp = await repo.checkRateLimit(`login:ip:${req.ip}`, 'login', 300, 20);
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const input = loginSchema.parse(req.body);
    const allowedByEmail = await repo.checkRateLimit(
      `login:email:${input.email}`,
      'login',
      300,
      10,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const result = await repo.reconcileStudentLogin(input.email, input.password);
    sendJson(res, 200, result);
    return;
  }

  // POST /api/auth/login (Exclusively Student login; rejects admin accounts)
  if (req.method === 'POST' && subPath === 'login') {
    if (!repo.loginSandbox && !repo.loginWithPassword) {
      throw new HttpError(
        405,
        'USE_SUPABASE_AUTH',
        'Giriş birbaşa Supabase Auth müştərisi vasitəsilə icra olunmalıdır.',
      );
    }
    const allowedByIp = await repo.checkRateLimit(`login:ip:${req.ip}`, 'login', 300, 20);
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const input = loginSchema.parse(req.body);
    const allowedByEmail = await repo.checkRateLimit(
      `login:email:${input.email}`,
      'login',
      300,
      10,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const result = repo.loginSandbox
      ? await repo.loginSandbox(input.email, input.password)
      : await repo.loginWithPassword!(input.email, input.password, 'student');
    if (result.user.isAdmin) {
      if (repo.logoutSandbox) {
        await repo.logoutSandbox(result.access_token);
      }
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }
    sendJson(res, 200, result);
    return;
  }

  // POST /api/auth/admin-login (Dedicated Admin login; rejects student accounts)
  if (req.method === 'POST' && subPath === 'admin-login') {
    if (!repo.loginSandbox && !repo.loginWithPassword) {
      throw new HttpError(
        405,
        'USE_SUPABASE_AUTH',
        'Admin girişi birbaşa Supabase Auth müştərisi vasitəsilə icra olunmalıdır.',
      );
    }
    const allowedByIp = await repo.checkRateLimit(
      `admin_login:ip:${req.ip}`,
      'admin_login',
      300,
      10,
    );
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda administrator giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const input = loginSchema.parse(req.body);
    const allowedByEmail = await repo.checkRateLimit(
      `admin_login:email:${input.email}`,
      'admin_login',
      300,
      5,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda administrator giriş cəhdi edildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    const result = repo.loginSandbox
      ? await repo.loginSandbox(input.email, input.password)
      : await repo.loginWithPassword!(input.email, input.password, 'admin');
    if (!result.user.isAdmin || result.user.profile.account_status !== 'active') {
      if (repo.logoutSandbox) {
        await repo.logoutSandbox(result.access_token);
      }
      throw new HttpError(401, 'INVALID_CREDENTIALS', 'Email və ya şifrə yanlışdır.');
    }
    sendJson(res, 200, result);
    return;
  }

  // POST /api/auth/admin-verify (Server-side RBAC check after Supabase Auth admin login)
  if (req.method === 'POST' && subPath === 'admin-verify') {
    const allowed = await repo.checkRateLimit(`admin_verify:ip:${req.ip}`, 'admin_verify', 300, 20);
    if (!allowed) {
      throw new HttpError(429, 'RATE_LIMIT_EXCEEDED', 'Çox sayda sorğu göndərildi.');
    }
    const { user } = await requireAdmin(req, repo);
    sendJson(res, 200, user);
    return;
  }

  // POST /api/auth/logout (revokes sandbox token when active; safe no-op otherwise)
  if (req.method === 'POST' && subPath === 'logout') {
    const token = getBearerToken(req.headers);
    if (token && repo.logoutSandbox) {
      await repo.logoutSandbox(token);
    }
    sendJson(res, 200, { logged_out: true });
    return;
  }

  // POST /api/auth/forgot-password (neutral response + IP & per-email rate limiting)
  if (req.method === 'POST' && subPath === 'forgot-password') {
    const allowedByIp = await repo.checkRateLimit(`reset:ip:${req.ip}`, 'password_reset', 900, 5);
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda şifrə bərpası sorğusu göndərildi. Bir az sonra yenidən cəhd edin.',
      );
    }
    const input = forgotPasswordSchema.parse(req.body);
    const allowedByEmail = await repo.checkRateLimit(
      `reset:email:${input.email}`,
      'password_reset',
      900,
      3,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Bu email ünvanı üçün çox sayda bərpa sorğusu göndərildi. Bir az sonra yenidən yoxlayın.',
      );
    }
    await repo.requestPasswordReset(input.email);
    sendJson(res, 200, {
      message:
        'Əgər bu email ünvanı sistemdə mövcuddursa, şifrə bərpa təlimatı emailinizə göndərildi.',
    });
    return;
  }

  // POST /api/auth/resend-verification (neutral response + IP & per-email rate limiting)
  if (req.method === 'POST' && subPath === 'resend-verification') {
    const allowedByIp = await repo.checkRateLimit(
      `verify:ip:${req.ip}`,
      'resend_verification',
      900,
      5,
    );
    if (!allowedByIp) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Çox sayda təsdiq sorğusu göndərildi. Bir az sonra yenidən cəhd edin.',
      );
    }
    const input = resendVerificationSchema.parse(req.body);
    const allowedByEmail = await repo.checkRateLimit(
      `verify:email:${input.email}`,
      'resend_verification',
      900,
      3,
    );
    if (!allowedByEmail) {
      throw new HttpError(
        429,
        'RATE_LIMIT_EXCEEDED',
        'Bu email ünvanı üçün çox sayda təsdiq linki istəndi. Bir az sonra yenidən yoxlayın.',
      );
    }
    await repo.resendVerificationEmail(input.email);
    sendJson(res, 200, {
      message:
        'Əgər bu email ünvanı hələ təsdiqlənməyibsə, yeni təsdiq linki emailinizə göndərildi.',
    });
    return;
  }

  throw new HttpError(404, 'NOT_FOUND', 'Auth endpoint tapılmadı.');
}
