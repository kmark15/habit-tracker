import { Sparkles, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";

// Static quotes for now - will be replaced with AI integration later
const MOTIVATION_QUOTES = [
  {
    text: "Small habits make big differences. Keep going!",
    author: "Habit Tracker"
  },
  {
    text: "Consistency beats intensity every single time.",
    author: "James Clear"
  },
  {
    text: "You don't rise to the level of your goals. You fall to the level of your systems.",
    author: "James Clear"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    text: "Progress, not perfection. Every checkmark counts.",
    author: "Habit Tracker"
  },
  {
    text: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln"
  },
  {
    text: "A year from now you'll wish you had started today.",
    author: "Karen Lamb"
  },
  {
    text: "Your future self is watching. Make them proud.",
    author: "Habit Tracker"
  },
  {
    text: "Motivation gets you started. Habit keeps you going.",
    author: "Jim Ryun"
  },
  {
    text: "Don't break the chain. One day at a time.",
    author: "Jerry Seinfeld"
  }
];

const Motivation = () => {
  const [currentQuote, setCurrentQuote] = useState(MOTIVATION_QUOTES[0]);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Auto-rotate quotes every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
        setCurrentQuote(MOTIVATION_QUOTES[randomIndex]);
        setIsTransitioning(false);
      }, 300);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
      setCurrentQuote(MOTIVATION_QUOTES[randomIndex]);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={18} className="text-amber-500" />
        <h2 className="text-lg font-semibold text-foreground">Daily Motivation</h2>
      </div>

      <div
        className={`glass-card p-6 relative overflow-hidden transition-opacity duration-300 ${
          isTransitioning ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />

        <div className="relative z-10">
          <blockquote className="text-center">
            <p className="text-lg font-medium text-[var(--text-primary)] leading-relaxed mb-4">
              &ldquo;{currentQuote.text}&rdquo;
            </p>
            <footer className="flex items-center justify-center gap-2 text-sm text-[var(--text-secondary)]">
              <span className="font-medium">— {currentQuote.author}</span>
            </footer>
          </blockquote>

          {/* Refresh button */}
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleRefresh}
              disabled={isTransitioning}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg
                bg-[var(--surface)] border border-[var(--border)]
                text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                hover:bg-[var(--surface-hover)] transition-all duration-200
                disabled:opacity-50 disabled:cursor-wait"
              aria-label="Get new quote"
            >
              <RefreshCw size={14} className={isTransitioning ? "animate-spin" : ""} />
              New Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Motivation;