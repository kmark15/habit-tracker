import { AlertTriangle, Check, Loader2, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SheetFooter } from "@/components/ui/sheet";
import { Toggle } from "./Toggle";

// ── Toggle row ────────────────────────────────────────────────────────────────
const ToggleRow = ({
  label,
  description,
  checked,
  onChange,
  accent = false,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  accent?: boolean;
}) => (
  <div
    className={`flex items-center justify-between gap-4 p-4 rounded-xl border transition-colors
      ${checked && accent
        ? "border-amber-500/30 bg-amber-500/5"
        : checked
        ? "border-[var(--primary)]/30 bg-[var(--primary)]/5"
        : "border-[var(--border)] bg-[var(--surface)]"
      }`}
  >
    <div className="min-w-0">
      <div className="flex items-center gap-1.5">
        {accent && checked && <Star size={12} className="text-amber-500 fill-amber-500 flex-shrink-0" />}
        <p className={`text-sm font-medium ${accent && checked ? "text-amber-500" : "text-[var(--text-primary)]"}`}>
          {label}
        </p>
      </div>
      <p className="text-xs text-[var(--text-muted)] mt-0.5">{description}</p>
    </div>
    <Toggle checked={checked} onChange={onChange} />
  </div>
);

// ── Form body ─────────────────────────────────────────────────────────────────
export interface HabitFormBodyProps {
  title: string;
  setTitle: (v: string) => void;
  description: string;
  setDescription: (v: string) => void;
  mandatory: boolean;
  setMandatory: (v: boolean) => void;
  active?: boolean;
  setActive?: (v: boolean) => void;
  showActive?: boolean;
  error: string;
  success?: boolean;
  isLoading: boolean;
  submitLabel: string;
  onCancel: () => void;
  onSubmit: (e: React.FormEvent) => void;
  sheetIcon: React.ReactNode;
  sheetTitle: string;
  sheetSubtitle: string;
}

const HabitFormBody = ({
  title, setTitle, description, setDescription,
  mandatory, setMandatory, active, setActive, showActive = false,
  error, success, isLoading, submitLabel, onCancel, onSubmit,
}: HabitFormBodyProps) => (
  <form onSubmit={onSubmit} className="flex flex-col h-[calc(100%-89px)]">
    <div className="flex-1 px-6 py-5 space-y-5 overflow-y-auto">
      {/* Title */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">
          Name <span className="text-red-500 normal-case font-normal">*</span>
        </label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Morning Run"
          maxLength={50}
          autoFocus
          className="bg-[var(--surface)] border-[var(--border)] h-10"
        />
        <p className="text-[10px] text-[var(--text-muted)] text-right">{title.length}/50</p>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">
          Description <span className="text-[var(--text-muted)] normal-case font-normal">(optional)</span>
        </label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What is this habit about?"
          maxLength={100}
          rows={3}
          className="bg-[var(--surface)] border-[var(--border)] resize-none"
        />
        <p className="text-[10px] text-[var(--text-muted)] text-right">{description.length}/100</p>
      </div>

      {/* Settings */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wide">Settings</label>
        <ToggleRow
          label="Mandatory"
          description="Required for daily streak calculation"
          checked={mandatory}
          onChange={setMandatory}
          accent
        />
        {showActive && active !== undefined && setActive ? (
          <ToggleRow
            label="Active"
            description="Shows in Today's habits list"
            checked={active}
            onChange={setActive}
          />
        ) : (
          <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[var(--primary)]/20 bg-[var(--primary)]/5 text-xs text-[var(--text-muted)]">
            <Check size={13} className="text-[var(--primary)] flex-shrink-0" />
            Active by default — appears in Today's list immediately
          </div>
        )}
      </div>

      {/* Feedback */}
      {error && (
        <div className="flex items-center gap-2 text-sm text-red-500 bg-red-500/10 px-3 py-2.5 rounded-lg border border-red-500/20">
          <AlertTriangle size={14} /> {error}
        </div>
      )}
      {success && (
        <div className="flex items-center gap-2 text-sm text-green-500 bg-green-500/10 px-3 py-2.5 rounded-lg border border-green-500/20">
          <Check size={14} /> Saved successfully
        </div>
      )}
    </div>

    <SheetFooter className="px-6 py-4 border-t border-[var(--border)] flex flex-row gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--border)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={isLoading || !title.trim()}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:bg-[var(--primary-hover)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-[var(--primary)]/20"
      >
        {isLoading
          ? <><Loader2 size={15} className="animate-spin" /> Saving…</>
          : submitLabel
        }
      </button>
    </SheetFooter>
  </form>
);

export default HabitFormBody;
