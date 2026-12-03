import type { HabitDto } from "@/services/habitApi";
import { Pencil, Trash2, Star, Loader2 } from "lucide-react";
import { Toggle } from "./Toggle";

const AVATAR_COLORS = [
  "bg-indigo-500", "bg-violet-500", "bg-pink-500", "bg-rose-500",
  "bg-orange-500", "bg-amber-500", "bg-teal-500", "bg-cyan-500",
  "bg-sky-500", "bg-green-500",
];
export const avatarColor = (name: string) =>
  AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];

export interface HabitRowProps {
  habit: HabitDto;
  onEdit: (h: HabitDto) => void;
  onDelete: (id: number) => void;
  onToggleActive: (h: HabitDto) => void;
  isTogglingId: number | null;
  deletingId: number | null;
  confirmDeleteId: number | null;
  onConfirmDelete: (id: number) => void;
  onCancelDelete: () => void;
}

const HabitRow = ({
  habit, onEdit, onDelete, onToggleActive,
  isTogglingId, deletingId, confirmDeleteId,
  onConfirmDelete, onCancelDelete,
}: HabitRowProps) => {
  const isDeleting = deletingId === habit.id;
  const isConfirming = confirmDeleteId === habit.id;
  const isToggling = isTogglingId === habit.id;

  return (
    <div className="group flex items-center gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)]/20 hover:bg-[var(--surface-hover)] transition-all duration-150">
      {/* Avatar */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${avatarColor(habit.name)}`}>
        <span className="text-white font-bold text-sm">{habit.name.charAt(0).toUpperCase()}</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`text-sm font-semibold ${!habit.isActive ? "text-[var(--text-muted)] line-through" : "text-[var(--text-primary)]"}`}>
            {habit.name}
          </span>
          {habit.isMandatory && (
            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-500 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/20">
              <Star size={8} className="fill-amber-500" /> Mandatory
            </span>
          )}
          {!habit.isActive && (
            <span className="text-[10px] font-medium text-[var(--text-muted)] bg-[var(--border)]/60 px-2 py-0.5 rounded-full">
              Inactive
            </span>
          )}
        </div>
        {habit.description && (
          <p className="text-xs text-[var(--text-muted)] truncate mt-0.5">{habit.description}</p>
        )}
      </div>

      {/* Actions */}
      {isConfirming ? (
        <div className="flex items-center gap-2 flex-shrink-0 animate-in fade-in-0 slide-in-from-right-2 duration-150">
          <span className="text-xs text-[var(--text-secondary)] hidden sm:block">Delete?</span>
          <button
            onClick={() => onConfirmDelete(habit.id)}
            disabled={isDeleting}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition-colors disabled:opacity-60"
          >
            {isDeleting && <Loader2 size={11} className="animate-spin" />}
            Yes, delete
          </button>
          <button
            onClick={onCancelDelete}
            className="px-3 py-1.5 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] transition-colors"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1 flex-shrink-0">
          {isToggling ? (
            <Loader2 size={14} className="animate-spin text-[var(--primary)] mx-2" />
          ) : (
            <Toggle checked={habit.isActive} onChange={() => onToggleActive(habit)} />
          )}

          <div className="w-px h-5 bg-[var(--border)] mx-1" />

          <button
            onClick={() => onEdit(habit)}
            title="Edit"
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 transition-colors"
          >
            <Pencil size={14} />
          </button>

          <button
            onClick={() => onDelete(habit.id)}
            title="Delete"
            className="p-2 rounded-lg text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      )}
    </div>
  );
};

export default HabitRow;
