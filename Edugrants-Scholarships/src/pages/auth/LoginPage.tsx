import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import { loginSchema, type LoginFormValues } from '@/schemas/auth.schema';
import { authService } from '@/services/authService';
import { useAppStore } from '@/store/useAppStore';

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const navigate = useNavigate();
  const setDemoUser = useAppStore((s) => s.setDemoUser);
  const pushToast = useAppStore((s) => s.pushToast);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'zainab.almansoor@student.edu',
      password: '',
      rememberMe: true,
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setStatusMessage(null);
    try {
      const res = await authService.login(values);
      setDemoUser(res.data);
      setStatusMessage({
        type: 'success',
        text: 'Demo sign-in successful! Redirecting to your Student Dashboard...',
      });
      pushToast({
        title: 'Signed in (Demo Mode)',
        description: `Welcome back, ${res.data.name}`,
        variant: 'success',
      });
      setTimeout(() => navigate('/dashboard'), 600);
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to sign in right now. Please check your entries.',
      });
    }
  };

  const handleGoogleDemo = () => {
    setDemoUser({
      id: 'stu-demo-google',
      name: 'Zainab Al-Mansoor',
      email: 'zainab.almansoor@gmail.com',
      role: 'student',
    });
    pushToast({
      title: 'Google Sign-In Placeholder',
      description: 'Connected with demo student profile.',
      variant: 'info',
    });
    navigate('/dashboard');
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to access your saved scholarships and application tracker."
    >
      <div className="mb-5 rounded-xl border border-[#69B3F0]/40 bg-[#F5F9FF] px-3.5 py-2.5 text-xs text-[#64748B]">
        Frontend demo UI — no live authentication backend is connected yet.
      </div>

      {statusMessage && (
        <div
          className={`mb-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            statusMessage.type === 'success'
              ? 'border-[#16A34A]/30 bg-[#16A34A]/10 text-[#16A34A]'
              : 'border-red-200 bg-red-50 text-red-600'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={handleGoogleDemo}
      >
        <span className="mr-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#2F80ED]/10 text-[11px] font-extrabold text-[#2F80ED]">
          G
        </span>
        Continue with Google (Demo Placeholder)
      </Button>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#E5EAF2]" />
        <span className="text-xs font-medium text-[#94A3B8]">or email</span>
        <div className="h-px flex-1 bg-[#E5EAF2]" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Email Address"
          type="email"
          placeholder="you@university.edu"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          leftIcon={<Lock className="h-4 w-4" />}
          rightSlot={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="cursor-pointer text-[#64748B] hover:text-[#14213D]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          }
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex cursor-pointer items-center gap-2 text-[#64748B]">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-[#CBD5E1] text-[#2F80ED]"
              {...register('rememberMe')}
            />
            <span>Remember me</span>
          </label>
          <Link
            to="/forgot-password"
            className="font-semibold text-[#2F80ED] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#64748B]">
        New to Edugrants?{' '}
        <Link to="/signup" className="font-semibold text-[#2F80ED] hover:underline">
          Create a free account
        </Link>
      </p>
    </AuthLayout>
  );
}
