import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import {
  studentLoginSchema,
  studentRegisterSchema,
  type StudentLoginValues,
  type StudentRegisterValues,
} from '@/schemas/auth.schema';
import { authService } from '@/services/authService';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/utils/cn';

export function StudentLoginPage() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const navigate = useNavigate();
  const studentUser = useAppStore((s) => s.studentUser);
  const setStudentUser = useAppStore((s) => s.setStudentUser);
  const setAdminAuthenticated = useAppStore((s) => s.setAdminAuthenticated);
  const syncAdminData = useAppStore((s) => s.syncAdminData);
  const pushToast = useAppStore((s) => s.pushToast);

  const redirectTo = searchParams.get('redirect') || '/apply';
  const switchAccount = searchParams.get('switch') === '1';

  useEffect(() => {
    if (studentUser && !switchAccount) {
      navigate(redirectTo, { replace: true });
    }
  }, [studentUser, switchAccount, navigate, redirectTo]);

  const loginForm = useForm<StudentLoginValues>({
    resolver: zodResolver(studentLoginSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const registerForm = useForm<StudentRegisterValues>({
    resolver: zodResolver(studentRegisterSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      password: '',
    },
  });

  const onLogin = async (values: StudentLoginValues) => {
    setAuthError(null);
    try {
      const res = await authService.loginUnified(values);
      if (res.data.role === 'admin') {
        setAdminAuthenticated(true, res.data.token ?? null);
        await syncAdminData();
        pushToast({
          title: 'Signed in to Admin Dashboard',
          variant: 'success',
        });
        navigate('/admin', { replace: true });
        return;
      }

      setStudentUser(res.data);
      pushToast({
        title: `Welcome back, ${res.data.fullName}`,
        description: 'Opening your scholarship application form.',
        variant: 'success',
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in. Please try again.',
      );
    }
  };

  const onRegister = async (values: StudentRegisterValues) => {
    setAuthError(null);
    try {
      const res = await authService.registerStudent(values);
      setStudentUser(res.data);
      pushToast({
        title: `Account created for ${res.data.fullName}`,
        description: 'You can now complete your scholarship application.',
        variant: 'success',
      });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setAuthError(
        err instanceof Error
          ? err.message
          : 'Unable to create account. Please try again.',
      );
    }
  };

  return (
    <AuthLayout
      title={mode === 'login' ? 'Sign In to Scholar Motive' : 'Create Student Account'}
      subtitle={
        mode === 'login'
          ? 'Sign in with your account credentials to continue.'
          : 'Create your student account in seconds to open the scholarship application form.'
      }
    >
      {/* Mode Switcher Tabs */}
      <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
        <button
          type="button"
          onClick={() => {
            setAuthError(null);
            setMode('login');
          }}
          className={cn(
            'cursor-pointer rounded-lg py-2.5 text-xs font-bold transition sm:text-sm',
            mode === 'login'
              ? 'bg-[#FFFFFF] text-[#0B1F56] shadow-xs'
              : 'text-[#64748B] hover:text-[#0B1F56]',
          )}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setAuthError(null);
            setMode('register');
          }}
          className={cn(
            'cursor-pointer rounded-lg py-2.5 text-xs font-bold transition sm:text-sm',
            mode === 'register'
              ? 'bg-[#FFFFFF] text-[#0B1F56] shadow-xs'
              : 'text-[#64748B] hover:text-[#0B1F56]',
          )}
        >
          Create Account
        </button>
      </div>

      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-3 text-xs text-[#0B1F56]">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
        <span>
          {mode === 'login'
            ? 'Enter your mobile number or email and password to access your form or dashboard.'
            : 'New applicant? Create your simple account in 10 seconds to unlock the application form.'}
        </span>
      </div>

      {authError && (
        <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{authError}</span>
        </div>
      )}

      {mode === 'login' ? (
        <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4">
          <Input
            label="Mobile Number or Email *"
            type="text"
            placeholder="03XX-XXXXXXX or email@example.com"
            leftIcon={<Phone className="h-4 w-4" />}
            error={loginForm.formState.errors.identifier?.message}
            {...loginForm.register('identifier')}
          />
          <Input
            label="Password *"
            type={showPass ? 'text' : 'password'}
            placeholder="Enter your password"
            leftIcon={<Lock className="h-4 w-4" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="cursor-pointer text-[#64748B]"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
            error={loginForm.formState.errors.password?.message}
            {...loginForm.register('password')}
          />
          <Button
            type="submit"
            isLoading={loginForm.formState.isSubmitting}
            className="w-full"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Sign In
          </Button>

          <p className="pt-1 text-center text-xs text-[#64748B]">
            First time applying?{' '}
            <button
              type="button"
              onClick={() => {
                setAuthError(null);
                setMode('register');
              }}
              className="cursor-pointer font-bold text-[#1D4ED8] hover:underline"
            >
              Create New Student Account
            </button>
          </p>
        </form>
      ) : (
        <form
          onSubmit={registerForm.handleSubmit(onRegister)}
          className="space-y-4"
        >
          <Input
            label="Student Full Name *"
            placeholder="e.g., Bilal Ahmad"
            leftIcon={<User className="h-4 w-4" />}
            error={registerForm.formState.errors.fullName?.message}
            {...registerForm.register('fullName')}
          />
          <Input
            label="Mobile Number *"
            type="tel"
            placeholder="03XX-XXXXXXX"
            leftIcon={<Phone className="h-4 w-4" />}
            error={registerForm.formState.errors.phone?.message}
            {...registerForm.register('phone')}
          />
          <Input
            label="Email (Optional)"
            type="email"
            placeholder="optional@example.com"
            leftIcon={<Mail className="h-4 w-4" />}
            error={registerForm.formState.errors.email?.message}
            {...registerForm.register('email')}
          />
          <Input
            label="Create Password *"
            type={showPass ? 'text' : 'password'}
            placeholder="At least 4 characters"
            leftIcon={<Lock className="h-4 w-4" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className="cursor-pointer text-[#64748B]"
                aria-label={showPass ? 'Hide password' : 'Show password'}
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
            error={registerForm.formState.errors.password?.message}
            {...registerForm.register('password')}
          />
          <Button
            type="submit"
            isLoading={registerForm.formState.isSubmitting}
            className="w-full"
            leftIcon={<UserPlus className="h-4 w-4" />}
          >
            Create Account &amp; Open Form
          </Button>

          <p className="pt-1 text-center text-xs text-[#64748B]">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => {
                setAuthError(null);
                setMode('login');
              }}
              className="cursor-pointer font-bold text-[#1D4ED8] hover:underline"
            >
              Sign In Instead
            </button>
          </p>
        </form>
      )}
    </AuthLayout>
  );
}
