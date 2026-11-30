import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import { adminLoginSchema, type AdminLoginValues } from '@/schemas/auth.schema';
import { useAppStore } from '@/store/useAppStore';

export function AdminLoginPage() {
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const setAdminAuthenticated = useAppStore((s) => s.setAdminAuthenticated);
  const pushToast = useAppStore((s) => s.pushToast);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AdminLoginValues>({
    resolver: zodResolver(adminLoginSchema),
    defaultValues: {
      email: 'admin@scholarmotive.example',
      password: 'admin123',
    },
  });

  const onSubmit = () => {
    setAdminAuthenticated(true);
    pushToast({
      title: 'Signed in to Admin Console (Demo)',
      variant: 'success',
    });
    navigate('/admin');
  };

  return (
    <AuthLayout
      title="Admin Console Sign In"
      subtitle="Protected administration portal for Scholar Motive scholarship management."
    >
      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-xs text-[#102A43]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
        <span>
          Frontend demo gate — real role-based authentication will be enforced by
          the backend API. Pre-filled demo credentials let you enter immediately.
        </span>
      </div>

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
        <Button type="submit" className="w-full">
          Enter Admin Dashboard (Demo)
        </Button>
      </form>
    </AuthLayout>
  );
}
