import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="relative w-16 h-8 rounded-full bg-secondary border border-border transition-all duration-500 hover:border-primary/50 group overflow-hidden"
      aria-label="Toggle theme"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Toggle knob */}
      <div
        className={`absolute top-1 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg ${
          isDark 
            ? "left-1 bg-gradient-to-br from-primary to-accent" 
            : "left-[calc(100%-1.75rem)] bg-gradient-to-br from-amber-400 to-orange-500"
        }`}
        style={{
          boxShadow: isDark 
            ? "0 0 15px hsl(180 70% 50% / 0.5)" 
            : "0 0 15px hsl(38 92% 50% / 0.5)"
        }}
      >
        {isDark ? (
          <Moon size={14} className="text-primary-foreground" />
        ) : (
          <Sun size={14} className="text-white" />
        )}
      </div>

      {/* Stars for dark mode decoration */}
      <div className={`absolute right-2 top-1/2 -translate-y-1/2 flex gap-0.5 transition-opacity duration-300 ${isDark ? "opacity-100" : "opacity-0"}`}>
        <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
        <span className="w-0.5 h-0.5 rounded-full bg-muted-foreground/30 mt-1" />
      </div>
    </button>
  );
};

export default ThemeToggle;
