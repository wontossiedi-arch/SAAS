"use client";
import { useFormStatus } from "react-dom";

export function Submit({ label, value, secondary }: { label: string; value?: string; secondary?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button name="intent" value={value} disabled={pending}
      className={secondary ? "mt-3 w-full p-2 text-nuit underline disabled:opacity-50" : "bouton disabled:opacity-50"}>
      {pending ? "Patientez…" : label}
    </button>
  );
}
