import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { AuthLayout } from '@/features/auth/AuthLayout';
import { PasswordStrengthMeter } from '@/features/auth/PasswordStrengthMeter';
import { signupSchema, type SignupFormValues } from '@/schemas/auth.schema';
import { authService } from '@/services/authService';
import { useAppStore } from '@/store/useAppStore';

export function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [created, setCreated] = useState(false);
  const navigate = useNavigate();

  const institutions = useAppStore((s) => s.institutions);
  const setDemoUser = useAppStore((s) => s.setDemoUser);
  const updateProfile = useAppStore((s) => s.updateStudentProfile);
  const pushToast = useAppStore((s) => s.pushToast);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      classLevel: 'Class 11',
      schoolOrCollege: institutions[0]?.name ?? '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const passwordValue = watch('password', '');

  const onSubmit = async (values: SignupFormValues) => {
    const res = await authService.signup(values);
    setDemoUser(res.data);
    const matchedInst = institutions.find((i) => i.name === values.schoolOrCollege);
    updateProfile({
      fullName: values.fullName,
      email: values.email,
      currentClass: values.classLevel,
      schoolOrCollege: values.schoolOrCollege,
      institutionType: matchedInst?.type ?? 'Government College',
    });
    setCreated(true);
    pushToast({
      title: 'Student account initialized (Demo)',
      description: `${values.classLevel} · ${values.schoolOrCollege}`,
      variant: 'success',
    });
    setTimeout(() => navigate('/dashboard'), 700);
  };

  return (
    <AuthLayout
      title="Student Registration (Classes 9–12)"
      subtitle="Register with your D.I. Khan school or college to track scholarships and marks."
    >
      {created && (
        <div className="mb-4 flex items-center gap-2 rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/10 px-3.5 py-2.5 text-xs font-medium text-[#16A34A]">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Demo registration complete! Redirecting to Student Hub...</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input
          label="Student Full Name"
          placeholder="e.g., Bilal Ahmad"
          leftIcon={<User className="h-4 w-4" />}
          error={errors.fullName?.message}
          {...register('fullName')}
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="student@example.pk"
          leftIcon={<Mail className="h-4 w-4" />}
          error={errors.email?.message}
          {...register('email')}
        />

        <Select
          label="Current Class"
          error={errors.classLevel?.message}
          options={[
            { label: 'Class 9', value: 'Class 9' },
            { label: 'Class 10', value: 'Class 10' },
            { label: 'Class 11', value: 'Class 11' },
            { label: 'Class 12', value: 'Class 12' },
          ]}
          {...register('classLevel')}
        />

        <div>
          <Select
            label="School / College in D.I. Khan"
            error={errors.schoolOrCollege?.message}
            options={institutions.map((i) => ({
              label: i.name,
              value: i.name,
            }))}
            {...register('schoolOrCollege')}
          />
          <Link
            to="/institutions"
            className="mt-1 inline-block text-[11px] font-semibold text-[#2F80ED] hover:underline"
          >
            Institution missing? Request it in the D.I. Khan Directory →
          </Link>
        </div>

        <div>
          <Input
            label="Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Min 8 chars, 1 uppercase & 1 number"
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
          <PasswordStrengthMeter password={passwordValue} />
        </div>

        <Input
          label="Confirm Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Re-enter password"
          leftIcon={<Lock className="h-4 w-4" />}
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#64748B]">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#2F80ED]"
              {...register('acceptTerms')}
            />
            <span>
              I understand this is a frontend demo environment for Edugrants D.I. Khan.
            </span>
          </label>
          {errors.acceptTerms && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {errors.acceptTerms.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full" isLoading={isSubmitting}>
          Register Student Account (Demo)
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-[#64748B]">
        Already registered?{' '}
        <Link to="/login" className="font-semibold text-[#2F80ED] hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
