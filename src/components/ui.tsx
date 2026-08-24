"use client";

import { cn } from "@/lib/cn";
import { ChevronLeft } from "lucide-react";
import {
  type ButtonHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "plain" | "destructive";
}) {
  return (
    <button
      className={cn(
        "pressable inline-flex min-h-12 items-center justify-center rounded-full px-6 text-[17px] font-semibold tracking-[-0.02em] disabled:opacity-40",
        variant === "primary" && "bg-blue text-white",
        variant === "secondary" && "bg-[rgba(0,113,227,0.12)] text-blue",
        variant === "plain" && "bg-transparent text-blue px-3",
        variant === "destructive" && "bg-[#ff3b30] text-white",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function NavBar({
  title,
  onBack,
  trailing,
}: {
  title?: string;
  onBack?: () => void;
  trailing?: ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30">
      <div className="material absolute inset-0 border-b border-black/5" />
      <div className="relative mx-auto flex h-12 max-w-3xl items-center px-2">
        <div className="w-20">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="pressable flex h-11 items-center gap-0.5 px-2 text-[17px] font-medium text-blue"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={2.2} />
              Back
            </button>
          ) : null}
        </div>
        <div className="flex-1 text-center text-[17px] font-semibold tracking-[-0.02em]">
          {title}
        </div>
        <div className="flex w-20 justify-end">{trailing}</div>
      </div>
    </header>
  );
}

export function Group({
  header,
  footer,
  children,
}: {
  header?: string;
  footer?: string;
  children: ReactNode;
}) {
  return (
    <section className="px-4">
      {header ? (
        <h2 className="mb-2 px-4 text-[13px] font-normal uppercase tracking-[0.04em] text-secondary">
          {header}
        </h2>
      ) : null}
      <div className="overflow-hidden rounded-[12px] bg-grouped shadow-[0_0_0_0.5px_rgba(0,0,0,0.04)]">
        {children}
      </div>
      {footer ? (
        <p className="mt-2 px-4 text-[13px] leading-4 text-secondary">{footer}</p>
      ) : null}
    </section>
  );
}

export function Row({
  children,
  onClick,
  last,
}: {
  children: ReactNode;
  onClick?: () => void;
  last?: boolean;
}) {
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "relative flex w-full items-center gap-3 bg-grouped px-4 py-3 text-left text-[17px]",
        onClick && "row-hover pressable",
        !last &&
          "after:absolute after:right-0 after:bottom-0 after:left-4 after:h-px after:bg-[var(--separator)] after:content-['']",
      )}
    >
      {children}
    </Comp>
  );
}

export function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="px-1 text-[13px] text-secondary">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-[12px] bg-grouped px-4 text-[17px] outline-none ring-0 placeholder:text-tertiary"
      />
    </label>
  );
}

export function Screen({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-full w-full max-w-3xl flex-col pb-28",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function StickyCta({ children }: { children: ReactNode }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
      <div className="material-heavy mx-auto max-w-3xl border-t border-black/5 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="pointer-events-auto">{children}</div>
      </div>
    </div>
  );
}

function rubberband(overshoot: number, dimension: number, constant = 0.55) {
  return (
    (overshoot * dimension * constant) /
    (dimension + constant * Math.abs(overshoot))
  );
}

function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const startY = useRef(0);
  const last = useRef({ y: 0, t: 0 });
  const vel = useRef(0);
  const dragging = useRef(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Dismiss"
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />
      <div
        ref={panel}
        className="absolute inset-x-0 bottom-0 mx-auto max-w-3xl rounded-t-[20px] bg-fill shadow-[0_-8px_40px_rgba(0,0,0,0.18)]"
        style={{
          maxHeight: "88vh",
          transition: "transform 320ms var(--ease-drawer)",
        }}
        onPointerDown={(e) => {
          dragging.current = true;
          startY.current = e.clientY;
          last.current = { y: e.clientY, t: performance.now() };
          panel.current?.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!dragging.current || !panel.current) return;
          const dy = e.clientY - startY.current;
          const now = performance.now();
          vel.current =
            ((e.clientY - last.current.y) / Math.max(1, now - last.current.t)) *
            1000;
          last.current = { y: e.clientY, t: now };
          const y =
            dy < 0
              ? -rubberband(-dy, panel.current.offsetHeight)
              : dy;
          panel.current.style.transition = "none";
          panel.current.style.transform = `translateY(${y}px)`;
        }}
        onPointerUp={() => {
          if (!panel.current) return;
          dragging.current = false;
          const dy = last.current.y - startY.current;
          const projected = dy + project(vel.current);
          const shouldClose = vel.current > 400 || projected > 140;
          panel.current.style.transition = "transform 320ms var(--ease-drawer)";
          if (shouldClose) {
            panel.current.style.transform = "translateY(110%)";
            window.setTimeout(onClose, 280);
          } else {
            panel.current.style.transform = "translateY(0)";
          }
        }}
      >
        <div className="flex justify-center pt-2">
          <div className="h-1 w-9 rounded-full bg-black/20" />
        </div>
        <div className="flex items-center justify-between px-5 pt-2 pb-3">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">{title}</h2>
          <button type="button" onClick={onClose} className="text-[17px] text-blue">
            Done
          </button>
        </div>
        <div className="max-h-[72vh] overflow-y-auto px-4 pb-8">{children}</div>
      </div>
    </div>
  );
}

export function CheckGlyph({ warn = false }: { warn?: boolean }) {
  if (warn) {
    return (
      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ff9f0a] text-[13px] font-bold text-white">
        !
      </span>
    );
  }
  return (
    <span className="grid h-6 w-6 place-items-center rounded-full bg-[#34c759] text-white">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path
          d="M2.2 6.2L4.7 8.7L9.8 3.3"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
