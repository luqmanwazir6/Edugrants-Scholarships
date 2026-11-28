import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import { PasswordStrengthMeter } from '@/features/auth/PasswordStrengthMeter';
import {
  resetPasswordSchema,
  type ResetPasswordFormValues,
} from '@/schemas/auth.schema';

export function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [done, setDone] = useState(false);

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const passwordVal = watch('password', '');

  const onSubmit = async () => {
    setDone(true);
  };

  return (
    <AuthLayout
      title="Set a new password"
      subtitle="Create a strong password for your Edugrants student account."
    >
      {done ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-sm text-[#16A34A]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-bold">Password updated (Demo)</p>
              <p className="mt-1 text-xs">
                Your frontend password reset preview succeeded. You can now sign
                in to the student dashboard.
              </p>
            </div>
          </div>
          <Link to="/login" className="block">
            <Button className="w-full">Continue to Login</Button>
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <div>
            <Input
              label="New Password"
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
            <PasswordStrengthMeter password={passwordVal} />
          </div>

          <Input
            label="Confirm New Password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Repeat your new password"
            leftIcon={<Lock className="h-4 w-4" />}
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Reset Password
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
