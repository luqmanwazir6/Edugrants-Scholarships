interface PasswordStrengthMeterProps {
  password: string;
}

export function PasswordStrengthMeter({ password }: PasswordStrengthMeterProps) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const labels = ['Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['bg-red-500', 'bg-[#FFC928]', 'bg-[#69B3F0]', 'bg-[#16A34A]'];
  const activeIdx = Math.max(0, score - 1);

  if (!password) return null;

  return (
    <div className="space-y-1.5 pt-1">
      <div className="grid grid-cols-4 gap-1.5">
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-colors ${
              idx < score ? colors[activeIdx] : 'bg-[#E5EAF2]'
            }`}
          />
        ))}
      </div>
      <p className="text-xs font-medium text-[#64748B]">
        Strength:{' '}
        <span className="font-semibold text-[#14213D]">
          {score === 0 ? 'Too short' : labels[activeIdx]}
        </span>
      </p>
    </div>
  );
}
