import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import { adminLoginSchema, type AdminLoginValues } from '@/schemas/auth.schema';
import { authService } from '@/services/authService';
import { useAppStore } from '@/store/useAppStore';

export function AdminLoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const navigate = useNavigate();
  const setAdminAuthenticated = useAppStore((s) => s.setAdminAuthenticated);
  const syncAdminData = useAppStore((s) => s.syncAdminData);
  const pushToast = useAppStore((s) => s.pushToast);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: 'admin@scholarmotive.pk',
      password: 'ScholarAdmin@2026',
    },
  });

  const onSubmit = async (values: AdminLoginValues) => {
    setAuthError(null);
    try {
      const res = await authService.loginAdmin(values);
      setAdminAuthenticated(true, res.data.token ?? null);
      await syncAdminData();
      pushToast({
        title: 'Signed in to Admin Dashboard',
        variant: 'success',
      });
      navigate('/admin');
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Invalid admin email or password.',
      );
    }
  };

  return (
    <AuthLayout
      title="Admin Portal Sign In"
      subtitle="Authorized administration portal for Scholar Motive applications, documents, and payment verification."
    >
      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-xs text-[#0B1F56]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
        <span>
          Sign in with your Scholar Motive administrator credentials to review
          applications and approve fee payments.
        </span>
      </div>

      {authError && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{authError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Admin Email"
          type="email"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
        />
        <Input
          label="Password"
          type={showPass ? 'text' : 'password'}
          leftIcon={<Lock className="h-4 w-4" />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="cursor-pointer text-[#64748B]"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          }
          error={errors.password?.message}
          {...register('password')}
        />
        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Sign In to Dashboard
        </Button>
      </form>
    </AuthLayout>
  );
}
