import { useState } from "react";
import type { HabitDto } from "@/services/habitApi";
import {
  useGetHabitsQuery,
  useCreateHabitMutation,
  useDeleteHabitMutation,
  useUpdateHabitMutation,
} from "@/services/habitApi";
import {
  Plus, Pencil, ChartNoAxesColumn,
  X, AlertTriangle, BookOpen,
} from "lucide-react";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import HabitRow from "./HabitRow";
import { avatarColor } from "./HabitRow";
import HabitFormBody from "./HabitFormBody";

// ── Main page ─────────────────────────────────────────────────────────────────
const HabitManagementPage = () => {
  const { data: habits, isLoading, error } = useGetHabitsQuery();
  const [createHabit, { isLoading: isCreating }] = useCreateHabitMutation();
  const [deleteHabit] = useDeleteHabitMutation();
  const [updateHabit, { isLoading: isUpdating }] = useUpdateHabitMutation();

  // Add sheet
  const [addOpen, setAddOpen] = useState(false);
  const [addTitle, setAddTitle] = useState("");
  const [addDesc, setAddDesc] = useState("");
  const [addMandatory, setAddMandatory] = useState(false);
  const [addError, setAddError] = useState("");

  // Edit sheet
  const [editHabit, setEditHabit] = useState<HabitDto | null>(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editMandatory, setEditMandatory] = useState(false);
  const [editActive, setEditActive] = useState(true);
  const [editError, setEditError] = useState("");
  const [editSuccess, setEditSuccess] = useState(false);

  // Delete
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [togglingId, setTogglingId] = useState<number | null>(null);

  // ── Handlers ─────────────────────────────────────────────────────────────
  const openEdit = (h: HabitDto) => {
    setEditHabit(h);
    setEditName(h.name);
    setEditDesc(h.description ?? "");
    setEditMandatory(h.isMandatory);
    setEditActive(h.isActive);
    setEditError("");
    setEditSuccess(false);
  };

  const closeEdit = () => {
    setEditHabit(null);
    setEditError("");
    setEditSuccess(false);
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditError("");
    if (!editName.trim()) { setEditError("Name is required"); return; }
    if (editName.trim().length > 50) { setEditError("Name must be 50 characters or less"); return; }
    if (!editHabit) return;
    try {
      await updateHabit({
        id: editHabit.id,
        body: { name: editName.trim(), description: editDesc.trim() || undefined, isMandatory: editMandatory, isActive: editActive },
      }).unwrap();
      setEditSuccess(true);
      setTimeout(() => { setEditSuccess(false); closeEdit(); }, 1200);
    } catch {
      setEditError("Failed to update habit. Please try again.");
    }
  };

  const handleToggleActive = async (h: HabitDto) => {
    setTogglingId(h.id);
    try {
      await updateHabit({
        id: h.id,
        body: { name: h.name, description: h.description ?? undefined, isMandatory: h.isMandatory, isActive: !h.isActive },
      }).unwrap();
    } catch { /* silent */ }
    finally { setTogglingId(null); }
  };

  const handleConfirmDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deleteHabit(id).unwrap();
      if (editHabit?.id === id) closeEdit();
    } catch { /* silent */ }
    finally { setDeletingId(null); setConfirmDeleteId(null); }
  };

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError("");
    if (!addTitle.trim()) { setAddError("Title is required"); return; }
    if (addTitle.trim().length > 50) { setAddError("Title must be 50 characters or less"); return; }
    try {
      await createHabit({ title: addTitle.trim(), description: addDesc.trim() || undefined, isMandatory: addMandatory }).unwrap();
      setAddTitle(""); setAddDesc(""); setAddMandatory(false); setAddOpen(false);
    } catch {
      setAddError("Failed to create habit. Please try again.");
    }
  };

  const closeAdd = () => {
    setAddOpen(false); setAddTitle(""); setAddDesc(""); setAddMandatory(false); setAddError("");
  };

  // ── Loading ───────────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-7 w-52 bg-[var(--surface)] rounded" />
            <div className="h-4 w-40 bg-[var(--surface)] rounded" />
          </div>
          <div className="h-9 w-28 bg-[var(--surface)] rounded-lg" />
        </div>
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <div key={i} className="h-[72px] bg-[var(--surface)] rounded-xl" />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <ChartNoAxesColumn size={22} className="text-[var(--primary)]" /> Habit Management
        </h1>
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 flex items-center gap-3">
          <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
          <p className="text-sm text-[var(--text-secondary)]">Failed to load habits. Please refresh.</p>
        </div>
      </div>
    );
  }

  const habitList = habits ?? [];
  const activeCount = habitList.filter((h) => h.isActive).length;
  const mandatoryCount = habitList.filter((h) => h.isMandatory).length;

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground flex items-center gap-2">
              <ChartNoAxesColumn size={22} className="text-[var(--primary)]" />
              Habit Management
            </h1>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="text-xs text-[var(--text-muted)] bg-[var(--surface)] border border-[var(--border)] px-2.5 py-1 rounded-full">
                {habitList.length} total
              </span>
              <span className="text-xs text-[var(--primary)] bg-[var(--primary)]/10 border border-[var(--primary)]/20 px-2.5 py-1 rounded-full">
                {activeCount} active
              </span>
              <span className="text-xs text-amber-500 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                {mandatoryCount} mandatory
              </span>
            </div>
          </div>
          <button
            onClick={() => setAddOpen(true)}
            className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold hover:bg-[var(--primary-hover)] transition-colors shadow-sm shadow-[var(--primary)]/20"
          >
            <Plus size={16} /> Add Habit
          </button>
        </div>

        {/* Habit list */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between">
            <p className="text-sm font-semibold text-[var(--text-primary)]">Your Habits</p>
            <p className="text-xs text-[var(--text-muted)]">Toggle switch to activate / deactivate</p>
          </div>

          {habitList.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-[var(--border)] flex items-center justify-center mx-auto mb-4">
                <BookOpen size={26} className="text-[var(--text-muted)]" />
              </div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">No habits yet</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">Click "+ Add Habit" to get started</p>
            </div>
          ) : (
            <div className="p-4 space-y-2">
              {habitList.map((habit) => (
                <HabitRow
                  key={habit.id}
                  habit={habit}
                  onEdit={openEdit}
                  onDelete={(id) => setConfirmDeleteId(id)}
                  onToggleActive={handleToggleActive}
                  isTogglingId={togglingId}
                  deletingId={deletingId}
                  confirmDeleteId={confirmDeleteId}
                  onConfirmDelete={handleConfirmDelete}
                  onCancelDelete={() => setConfirmDeleteId(null)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Add Sheet ── */}
      <Sheet open={addOpen} onOpenChange={closeAdd}>
        <SheetContent side="right" showCloseButton={false} className="bg-[var(--card)] border-[var(--border)] p-0 w-full sm:max-w-md">
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[var(--primary)]/15 flex items-center justify-center">
                  <Plus size={18} className="text-[var(--primary)]" />
                </div>
                <div>
                  <SheetTitle className="text-base font-semibold text-foreground">New Habit</SheetTitle>
                  <SheetDescription className="text-xs text-[var(--text-muted)]">Add a habit to track daily</SheetDescription>
                </div>
              </div>
              <button onClick={closeAdd} className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors">
                <X size={18} />
              </button>
            </div>
          </SheetHeader>

          <HabitFormBody
            title={addTitle} setTitle={setAddTitle}
            description={addDesc} setDescription={setAddDesc}
            mandatory={addMandatory} setMandatory={setAddMandatory}
            showActive={false}
            error={addError}
            isLoading={isCreating}
            submitLabel="Save Habit"
            onCancel={closeAdd}
            onSubmit={handleAddSubmit}
            sheetIcon={<Plus size={18} className="text-[var(--primary)]" />}
            sheetTitle="New Habit"
            sheetSubtitle="Add a habit to track daily"
          />
        </SheetContent>
      </Sheet>

      {/* ── Edit Sheet ── */}
      <Sheet open={!!editHabit} onOpenChange={(open) => { if (!open) closeEdit(); }}>
        <SheetContent side="right" showCloseButton={false} className="bg-[var(--card)] border-[var(--border)] p-0 w-full sm:max-w-md">
          <SheetHeader className="px-6 pt-6 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {editHabit && (
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${avatarColor(editHabit.name)}`}>
                    <span className="text-white font-bold text-sm">{editHabit.name.charAt(0).toUpperCase()}</span>
                  </div>
                )}
                <div>
                  <SheetTitle className="text-base font-semibold text-foreground">Edit Habit</SheetTitle>
                  <SheetDescription className="text-xs text-[var(--text-muted)]">Make changes and save</SheetDescription>
                </div>
              </div>
              <button onClick={closeEdit} className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-hover)] transition-colors">
                <X size={18} />
              </button>
            </div>
          </SheetHeader>

          <HabitFormBody
            title={editName} setTitle={setEditName}
            description={editDesc} setDescription={setEditDesc}
            mandatory={editMandatory} setMandatory={setEditMandatory}
            active={editActive} setActive={setEditActive} showActive
            error={editError} success={editSuccess}
            isLoading={isUpdating}
            submitLabel="Save changes"
            onCancel={closeEdit}
            onSubmit={handleSaveEdit}
            sheetIcon={<Pencil size={18} className="text-[var(--primary)]" />}
            sheetTitle="Edit Habit"
            sheetSubtitle="Make changes and save"
          />
        </SheetContent>
      </Sheet>
    </>
  );
};

export default HabitManagementPage;
