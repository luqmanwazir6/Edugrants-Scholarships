import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AuthLayout } from '@/features/auth/AuthLayout';
import {
  forgotPasswordSchema,
  type ForgotPasswordFormValues,
} from '@/schemas/auth.schema';

export function ForgotPasswordPage() {
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setSentEmail(values.email);
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email address and we will simulate sending a password reset link."
    >
      {sentEmail ? (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-[#16A34A]/30 bg-[#16A34A]/10 p-4 text-sm text-[#16A34A]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="font-bold">Reset instructions prepared (Demo)</p>
              <p className="mt-1 text-xs">
                If an account exists for <strong>{sentEmail}</strong>, a reset
                link has been simulated. You can preview the reset screen below.
              </p>
            </div>
          </div>
          <Link to="/reset-password" className="block">
            <Button className="w-full">Open Reset Password UI</Button>
          </Link>
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => setSentEmail(null)}
          >
            Try another email
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <Input
            label="Email Address"
            type="email"
            placeholder="you@university.edu"
            leftIcon={<Mail className="h-4 w-4" />}
            error={errors.email?.message}
            {...register('email')}
          />

          <Button type="submit" className="w-full" isLoading={isSubmitting}>
            Send Reset Link
          </Button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-[#64748B]">
        Remembered your password?{' '}
        <Link to="/login" className="font-semibold text-[#2F80ED] hover:underline">
          Back to Sign In
        </Link>
      </p>
    </AuthLayout>
  );
}
