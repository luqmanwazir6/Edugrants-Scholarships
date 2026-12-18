import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { contactSchema, type ContactFormValues } from '@/schemas/auth.schema';
import { useAppStore } from '@/store/useAppStore';

export function ContactPage() {
  const adminSettings = useAppStore((s) => s.adminSettings);
  const addContactInquiry = useAppStore((s) => s.addContactInquiry);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (values: ContactFormValues) => {
    addContactInquiry(values);
    reset();
  };

  return (
    <PublicLayout>
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="font-[var(--font-heading)] text-3xl font-bold text-[#0F172A] sm:text-4xl">
            Contact Support
          </h1>
          <p className="mt-2 text-sm text-[#475569] sm:text-base">
            Have a question about your Class 9–12 scholarship application, documents, or
            payment verification? Reach out below.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-8 bg-[#FFFFFF] px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.4fr]">
        <Card className="h-fit space-y-5">
          <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
            Support Desk
          </h2>
          <div className="space-y-4 text-sm text-[#334155]">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <span>{adminSettings.district}</span>
            </p>
            <p className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <a
                href={`tel:${adminSettings.contactPhone}`}
                className="hover:text-[#1D4ED8]"
              >
                {adminSettings.contactPhone}
              </a>
            </p>
            <p className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" />
              <a
                href={`mailto:${adminSettings.contactEmail}`}
                className="hover:text-[#1D4ED8]"
              >
                {adminSettings.contactEmail}
              </a>
            </p>
          </div>
          <p className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs text-[#64748B]">
            Support hours: Monday to Saturday, 9:00 AM – 6:00 PM (PKT).
          </p>
        </Card>

        <Card>
          <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
            Send an Inquiry
          </h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
            <Input
              label="Full Name"
              placeholder="e.g., Bilal Ahmad"
              error={errors.name?.message}
              {...register('name')}
            />
            <Input
              label="Phone Number"
              placeholder="03XX-XXXXXXX"
              error={errors.phone?.message}
              {...register('phone')}
            />
            <Input
              label="Subject"
              placeholder="e.g., Application Status or Payment Check"
              error={errors.subject?.message}
              {...register('subject')}
            />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#0B1F56]">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Write your question..."
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none focus:ring-4 focus:ring-[#1D4ED8]/15"
                {...register('message')}
              />
              {errors.message && (
                <p className="mt-1 text-xs font-medium text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>
            <Button
              type="submit"
              isLoading={isSubmitting}
              rightIcon={<Send className="h-4 w-4" />}
            >
              Send Message
            </Button>
          </form>
        </Card>
      </section>
    </PublicLayout>
  );
}
