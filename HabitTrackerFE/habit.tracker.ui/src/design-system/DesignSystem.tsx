import { Textbox } from "@/components/common/Textbox";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--text-primary)] p-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header */}
        <section>
          <h1 className="text-4xl font-bold mb-2">
            Habit Tracker Design System
          </h1>

          <p className="text-[var(--primary)]">
            Colors, Typography, Components & Tokens
          </p>
        </section>

        {/* Colors */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Color Palette</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ColorCard title="Primary" color="var(--primary)" />

            <ColorCard title="Success" color="var(--success)" />

            <ColorCard title="Warning" color="var(--warning)" />

            <ColorCard title="Danger" color="var(--danger)" />

            <ColorCard title="Background" color="var(--background)" border />

            <ColorCard title="Card" color="var(--card)" border />

            <ColorCard title="Surface" color="var(--surface)" border />

            <ColorCard title="Border" color="var(--border)" />
          </div>
        </section>

        {/* Typography */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Typography</h2>

          <div className="space-y-3">
            <h1 className="text-5xl font-bold">Heading 1</h1>

            <h2 className="text-4xl font-semibold">Heading 2</h2>

            <h3 className="text-3xl font-semibold">Heading 3</h3>

            <p className="text-[var(--text-primary)]">Regular body text</p>

            <p className="text-sm text-[var(--text-secondary)]">
              Secondary text
            </p>

            <p className="text-xs text-[var(--text-muted)]">Muted text</p>
          </div>
        </section>

        {/* Buttons */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Buttons</h2>

          <div className="flex flex-wrap gap-4">
            <Button
              className="
    h-11 min-w-[180px]
    cursor-pointer
    rounded-xl
    bg-[var(--primary)]
    text-white
    border border-[color:var(--primary)]
    hover:bg-[var(--primary-hover)]
   
  "
            >
              Primary Button
            </Button>

            <Button
              variant="outline"
              className="
              cursor-pointer
    h-11 min-w-[180px]
    rounded-xl
    bg-transparent
    text-[var(--text-primary)]
    border border-[var(--border)]
    hover:bg-[var(--primary)]
  "
            >
              Secondary Button
            </Button>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Inputs</h2>

          <div className="max-w-md space-y-4">
            <Textbox label="Full Name" placeholder="John Doe" />

            <Textbox label="Email" placeholder="you@example.com" />
          </div>
        </section>

        {/* Cards */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Cards</h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold">Basic Glass Card</h3>
              <p className="mt-2 text-[var(--text-secondary)]">
                Soft frosted glass effect.
              </p>
            </div>
          </div>
        </section>

        {/* Status Badges */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Status Colors</h2>

          <div className="flex gap-4">
            <Badge title="Success" color="var(--success)" />

            <Badge title="Warning" color="var(--warning)" />

            <Badge title="Danger" color="var(--danger)" />
          </div>
        </section>
      </div>
    </div>
  );
}

function ColorCard({
  title,
  color,
  border = false,
}: {
  title: string;
  color: string;
  border?: boolean;
}) {
  return (
    <div>
      <div
        className={`h-20 rounded-xl ${border ? "border" : ""}`}
        style={{
          backgroundColor: color,
        }}
      />

      <p className="mt-2 text-sm font-medium">{title}</p>
    </div>
  );
}

function Badge({ title, color }: { title: string; color: string }) {
  return (
    <span
      className="px-4 py-2 rounded-full text-white text-sm"
      style={{
        backgroundColor: color,
      }}
    >
      {title}
    </span>
  );
}
