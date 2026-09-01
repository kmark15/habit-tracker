import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TextboxProps extends React.ComponentProps<typeof Input> {
  label: string;
  error?: string;
}

export function Textbox({ label, error, className, ...props }: TextboxProps) {
  return (
    <div className="space-y-2">
      <Label className="text-sm font-medium text-[var(--text-primary)]">
        {label}
      </Label>

      <Input
        {...props}
        className={`
          w-full
          rounded-lg
          border
          bg-[var(--surface)]
          px-4 py-3
          text-sm
          text-[var(--text-primary)]
          outline-none
          placeholder:text-[var(--text-muted)]
          transition
          focus:border-[var(--primary)]
          focus:ring-2
          focus:ring-[var(--primary)]/20
          ${error ? "border-[var(--danger)]" : "border-[var(--border)]"}
          ${className ?? ""}
        `}
      />
      {error && <p className="text-sm text-[var(--danger)]">{error}</p>}
    </div>
  );
}
