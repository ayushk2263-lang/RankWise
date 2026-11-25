import React, { useState, useRef, useEffect } from 'react';
import { Palette, Check, ChevronUp, Sun, Moon } from 'lucide-react';
import { THEMES, ThemeId, getThemeOption } from '../lib/themes';

interface ThemeSwitcherProps {
  currentTheme: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
}

export default function ThemeSwitcher({ currentTheme, onSelectTheme }: ThemeSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeTheme = getThemeOption(currentTheme);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative px-4 py-3 border-t border-white/10">
      {/* Popover menu with full theme names & previews */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Select application theme"
          className="absolute left-3 right-3 bottom-full mb-2 rounded-xl border border-white/15 bg-[var(--surface-card)] shadow-2xl p-1.5 z-50 space-y-1"
        >
          <div className="px-2.5 py-1.5 flex items-center justify-between border-b border-white/10">
            <span className="text-[10px] font-semibold text-yellow-200/70 tracking-wide">
              Appearance Theme
            </span>
            <span className="text-[10px] font-mono text-yellow-200/55">
              {THEMES.length} presets
            </span>
          </div>

          {THEMES.map((theme) => {
            const isSelected = theme.id === currentTheme;
            return (
              <button
                key={theme.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectTheme(theme.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-500/15 border border-indigo-500/35 text-yellow-100'
                    : 'border border-transparent text-yellow-200/85 hover:bg-white/5 hover:text-yellow-100'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="w-6 h-6 rounded-md border border-white/15 shrink-0 flex items-center justify-center relative overflow-hidden"
                    style={{ backgroundColor: theme.preview.bg }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: theme.preview.accent }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full absolute bottom-0.5 right-0.5"
                      style={{ backgroundColor: theme.preview.text }}
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                      <span>{theme.name}</span>
                    </div>
                    <div className="text-[10px] text-yellow-200/55 truncate flex items-center gap-1">
                      {theme.mode === 'light' ? (
                        <Sun className="w-2.5 h-2.5 shrink-0" />
                      ) : (
                        <Moon className="w-2.5 h-2.5 shrink-0" />
                      )}
                      <span>{theme.mode === 'light' ? 'Light' : 'Dark'}</span>
                    </div>
                  </div>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Compact sidebar trigger + 1-click quick swatch strip */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          className="w-full flex items-center justify-between gap-2 text-left group cursor-pointer rounded-lg px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        >
          <span className="flex items-center gap-2 min-w-0">
            <Palette className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="text-[11px] font-semibold text-yellow-100 truncate">
              {activeTheme.name}
            </span>
          </span>
          <ChevronUp
            className={`w-3.5 h-3.5 text-yellow-200/60 group-hover:text-yellow-100 transition-transform duration-150 shrink-0 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div className="grid grid-cols-6 gap-1.5" role="group" aria-label="Quick theme switcher">
          {THEMES.map((theme) => {
            const isSelected = theme.id === currentTheme;
            return (
              <button
                key={theme.id}
                type="button"
                title={`${theme.name} (${theme.mode === 'light' ? 'Light' : 'Dark'})`}
                aria-label={`Switch to ${theme.name} theme`}
                aria-pressed={isSelected}
                onClick={() => onSelectTheme(theme.id)}
                className={`h-7 rounded-lg flex items-center justify-center relative overflow-hidden transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isSelected
                    ? 'ring-2 ring-indigo-400 scale-105'
                    : 'border border-white/15 opacity-80 hover:opacity-100 hover:scale-105'
                }`}
                style={{ backgroundColor: theme.preview.bg }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: theme.preview.accent }}
                />
                <span
                  className="w-1.5 h-1.5 rounded-full absolute bottom-1 right-1"
                  style={{ backgroundColor: theme.preview.text }}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
