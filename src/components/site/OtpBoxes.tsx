import { useEffect, useState } from "react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

export function OtpBoxes({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <InputOTP maxLength={6} value={value} onChange={onChange} inputMode="numeric" pattern="^[0-9]*$" autoFocus aria-label={label} autoComplete="one-time-code">
      <InputOTPGroup className="gap-2">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <InputOTPSlot key={i} index={i} className="size-12 rounded-lg border text-lg first:rounded-lg last:rounded-lg" />
        ))}
      </InputOTPGroup>
    </InputOTP>
  );
}

export function useCountdown() {
  const [left, setLeft] = useState(0);
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((l) => l - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return { left, start: () => setLeft(60) };
}
