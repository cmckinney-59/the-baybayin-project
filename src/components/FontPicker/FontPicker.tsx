import { useEffect, useId, useRef, useState } from "react";
import "./FontPicker.css";

export type FontPickerOption = {
  id: string;
  label: string;
  /** Short sample drawn in this face. */
  sample: string;
  fontClass: string;
};

type FontPickerProps = {
  options: readonly FontPickerOption[];
  value: string;
  onChange: (id: string) => void;
};

export default function FontPicker({
  options,
  value,
  onChange,
}: FontPickerProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const selected = options.find((option) => option.id === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    setActiveId(value);
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, value]);

  useEffect(() => {
    if (!open) return;
    const active = listRef.current?.querySelector<HTMLElement>(
      `[data-font-id="${CSS.escape(activeId)}"]`,
    );
    active?.focus();
    active?.scrollIntoView({ block: "nearest" });
  }, [open, activeId]);

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const moveActive = (delta: number) => {
    const index = options.findIndex((option) => option.id === activeId);
    const next = options[Math.min(options.length - 1, Math.max(0, index + delta))];
    if (next) setActiveId(next.id);
  };

  if (!selected) return null;

  return (
    <div className={`font-picker${open ? " is-open" : ""}`} ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="font-picker-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`Font, ${selected.label}`}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setActiveId(value);
            setOpen(true);
          }
        }}
      >
        <span className="font-picker-name">{selected.label}</span>
        <span
          className={`font-picker-sample ${selected.fontClass}`}
          aria-hidden="true"
        >
          {selected.sample}
        </span>
        <span className="font-picker-chevron" aria-hidden="true" />
      </button>
      {open && (
        <ul
          ref={listRef}
          id={listId}
          className="font-picker-list"
          role="listbox"
          aria-label="Font"
          tabIndex={-1}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              moveActive(1);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              moveActive(-1);
            } else if (event.key === "Home") {
              event.preventDefault();
              setActiveId(options[0]?.id ?? activeId);
            } else if (event.key === "End") {
              event.preventDefault();
              setActiveId(options[options.length - 1]?.id ?? activeId);
            } else if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              choose(activeId);
            } else if (event.key === "Escape") {
              event.preventDefault();
              setOpen(false);
              buttonRef.current?.focus();
            } else if (event.key === "Tab") {
              setOpen(false);
            }
          }}
        >
          {options.map((option) => {
            const isSelected = option.id === value;
            const isActive = option.id === activeId;
            return (
              <li key={option.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  data-font-id={option.id}
                  className={`font-picker-option${isSelected ? " is-selected" : ""}${isActive ? " is-active" : ""}`}
                  aria-selected={isSelected}
                  tabIndex={isActive ? 0 : -1}
                  title={option.label}
                  onMouseDown={(event) => event.preventDefault()}
                  onMouseEnter={() => setActiveId(option.id)}
                  onClick={() => choose(option.id)}
                >
                  <span className="font-picker-name">{option.label}</span>
                  <span
                    className={`font-picker-sample ${option.fontClass}`}
                    aria-hidden="true"
                  >
                    {option.sample}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
