import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound, ShieldCheck } from 'lucide-react';
import { forgotPasswordSchema } from '@shared/validation/schemas';
import type { z } from 'zod';
import {
  Alert,
  Badge,
  Button,
  ButtonLink,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
} from '@/components/ui';
import { apiRequest, ApiError } from '@/lib/apiClient';
import { isAdminRoute } from '@/lib/portalVisibility';

type ForgotForm = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordPage() {
  const location = useLocation();
  const isAdminPortal = isAdminRoute(location.pathname);
  const loginReturnPath = isAdminPortal ? '/admin/login' : '/login';
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotForm) => {
    setServerError(null);
    try {
      const res = await apiRequest<{ message: string }>('/api/auth/forgot-password', {
        method: 'POST',
        body: values,
        auth: false,
      });
      setSubmittedMessage(res.message);
    } catch (err) {
      setServerError(
        err instanceof ApiError || err instanceof Error
          ? err.message
          : 'Sorğu göndərilərkən xəta baş verdi.',
      );
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14 sm:py-20">
      {isAdminPortal && (
        <div className="mb-4 text-center">
          <Badge variant="amber">
            <ShieldCheck className="h-3.5 w-3.5" />
            İnzibati Portal
          </Badge>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-[#4338CA]" />
            {isAdminPortal ? 'Administrator şifrəsinin bərpası' : 'Şifrənin bərpası'}
          </CardTitle>
          <CardDescription>
            {isAdminPortal
              ? 'Səlahiyyətli administrator hesabınızın email ünvanını daxil edin.'
              : 'Qeydiyyatda istifadə etdiyiniz email ünvanını daxil edin.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {submittedMessage ? (
            <div className="space-y-4">
              <Alert variant="success" title="Sorğu qəbul edildi">
                {submittedMessage}
              </Alert>
              <ButtonLink
                to={loginReturnPath}
                variant={isAdminPortal ? 'secondary' : 'primary'}
                className="w-full"
              >
                {isAdminPortal ? 'Administrator girişinə qayıt' : 'Giriş səhifəsinə qayıt'}
              </ButtonLink>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              {serverError && <Alert variant="error">{serverError}</Alert>}
              <Input
                label={isAdminPortal ? 'Administrator email ünvanı' : 'Email ünvanı'}
                type="email"
                required
                autoComplete="email"
                placeholder={isAdminPortal ? 'admin@gmail.com' : 'adiniz@gmail.com'}
                error={errors.email?.message}
                {...register('email')}
              />
              <Button
                type="submit"
                variant={isAdminPortal ? 'secondary' : 'primary'}
                className="w-full"
                isLoading={isSubmitting}
              >
                Bərpa linki göndər
              </Button>
              <p className="text-center text-sm text-zinc-600">
                <Link to={loginReturnPath} className="font-semibold text-[#4338CA] hover:underline">
                  {isAdminPortal ? 'Administrator girişinə qayıt' : 'Girişə qayıt'}
                </Link>
              </p>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
