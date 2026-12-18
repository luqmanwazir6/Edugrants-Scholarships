import { useState } from 'react';
import { CreditCard, FileText, RotateCcw, Save } from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { useAppStore } from '@/store/useAppStore';

export function AdminSettingsPage() {
  const settings = useAppStore((s) => s.adminSettings);
  const updateSettings = useAppStore((s) => s.updateAdminSettings);
  const pushToast = useAppStore((s) => s.pushToast);

  const [contactPhone, setContactPhone] = useState(settings.contactPhone);
  const [contactEmail, setContactEmail] = useState(settings.contactEmail);
  const [defaultFee, setDefaultFee] = useState(
    String(settings.defaultApplicationFeePkr),
  );
  const [defaultPayRequired, setDefaultPayRequired] = useState(
    settings.defaultPaymentRequired,
  );
  const [globalInstructions, setGlobalInstructions] = useState(
    settings.globalPaymentInstructions,
  );
  const [methods, setMethods] = useState(settings.paymentMethods);
  const [requireSupportDefault, setRequireSupportDefault] = useState(
    settings.requireSupportSectionByDefault,
  );

  const handleSave = () => {
    updateSettings({
      contactPhone,
      contactEmail,
      defaultApplicationFeePkr: Number(defaultFee) || 0,
      defaultPaymentRequired: defaultPayRequired,
      globalPaymentInstructions: globalInstructions,
      paymentMethods: methods,
      requireSupportSectionByDefault: requireSupportDefault,
    });
  };

  const handleResetCache = () => {
    localStorage.removeItem('scholar-motive-storage-v3');
    pushToast({
      title: 'Local browser cache cleared',
      description: 'Reloading default state...',
      variant: 'info',
    });
    setTimeout(() => window.location.reload(), 500);
  };

  return (
    <AdminLayout
      title="Platform Settings"
      subtitle="Configure application fees, payment accounts, instructions, and form rules."
    >
      <div className="max-w-4xl space-y-6">
        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-5 w-5 text-[#1D4ED8]" />
            <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
              Payment &amp; Application Fee Configuration
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Default Application Fee (PKR)"
              type="number"
              value={defaultFee}
              onChange={(e) => setDefaultFee(e.target.value)}
            />
            <div className="flex items-end pb-2">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0B1F56]">
                <input
                  type="checkbox"
                  checked={defaultPayRequired}
                  onChange={(e) => setDefaultPayRequired(e.target.checked)}
                />
                <span>Require Application Fee by Default</span>
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#0B1F56]">
              Global Manual Payment Instructions
            </label>
            <textarea
              rows={2}
              value={globalInstructions}
              onChange={(e) => setGlobalInstructions(e.target.value)}
              className="w-full rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none"
            />
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-sm font-bold text-[#0B1F56]">
              Payment Receiving Accounts
            </p>
            {methods.map((method, idx) => (
              <div
                key={method.id}
                className="grid gap-3 rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 sm:grid-cols-3"
              >
                <div className="sm:col-span-3 flex items-center justify-between">
                  <span className="font-bold text-[#0B1F56]">{method.name}</span>
                  <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={method.enabled}
                      onChange={(e) =>
                        setMethods((prev) =>
                          prev.map((m, i) =>
                            i === idx ? { ...m, enabled: e.target.checked } : m,
                          ),
                        )
                      }
                    />
                    <span>Enabled</span>
                  </label>
                </div>
                <Input
                  label="Account Title"
                  value={method.accountTitle}
                  onChange={(e) =>
                    setMethods((prev) =>
                      prev.map((m, i) =>
                        i === idx ? { ...m, accountTitle: e.target.value } : m,
                      ),
                    )
                  }
                />
                <Input
                  label="Account / Mobile Number"
                  value={method.accountNumber}
                  onChange={(e) =>
                    setMethods((prev) =>
                      prev.map((m, i) =>
                        i === idx ? { ...m, accountNumber: e.target.value } : m,
                      ),
                    )
                  }
                />
                <Input
                  label="Method Instructions"
                  value={method.instructions}
                  onChange={(e) =>
                    setMethods((prev) =>
                      prev.map((m, i) =>
                        i === idx ? { ...m, instructions: e.target.value } : m,
                      ),
                    )
                  }
                />
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-[#1D4ED8]" />
            <h2 className="font-[var(--font-heading)] text-lg font-bold text-[#0B1F56]">
              Contact &amp; Form Requirements
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Support Phone"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
            />
            <Input
              label="Support Email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#0B1F56]">
            <input
              type="checkbox"
              checked={requireSupportDefault}
              onChange={(e) => setRequireSupportDefault(e.target.checked)}
            />
            <span>Collect Financial Support Section by Default on New Scholarships</span>
          </label>

          <div className="flex flex-wrap justify-between gap-3 border-t border-[#E2E8F0] pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={handleResetCache}
              leftIcon={<RotateCcw className="h-4 w-4" />}
            >
              Reset Local Cache
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              leftIcon={<Save className="h-4 w-4" />}
            >
              Save Settings
            </Button>
          </div>
        </Card>
      </div>
    </AdminLayout>
  );
}
