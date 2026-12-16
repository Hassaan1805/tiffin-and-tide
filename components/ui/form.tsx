import { ChevronDown, CircleExclamationPoint } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/cn";

/*
 * Form primitives. They're plain elements (React 19 passes `ref` through as a
 * prop), so react-hook-form's register() works directly on them.
 */

const control =
  "w-full rounded-sm border-[1.5px] border-input-border bg-surface px-4 text-base text-text " +
  "placeholder:text-muted transition-[border-color,box-shadow] duration-150 ease-snap " +
  "focus-visible:border-primary focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/25 " +
  "aria-invalid:border-error disabled:opacity-60";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(control, "h-12", className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(control, "min-h-28 py-3 leading-relaxed", className)} {...props} />;
}

/** Native select: the best picker on Android and iOS, styled to match. */
export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(control, "h-12 appearance-none pr-11", className)} {...props}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
    </div>
  );
}

/** Indian mobile number with a fixed +91 prefix. Users type the 10 digits only. */
export function PhoneInput({ className, ...props }: Omit<ComponentProps<"input">, "type">) {
  return (
    <div
      className={cn(
        "flex h-12 overflow-hidden rounded-sm border-[1.5px] border-input-border bg-surface transition-[border-color,box-shadow] duration-150",
        "focus-within:border-primary focus-within:ring-3 focus-within:ring-primary/25 has-[[aria-invalid=true]]:border-error",
        className,
      )}
    >
      <span className="flex items-center border-r border-border bg-surface-2 px-3 font-medium text-muted tabular-nums" aria-hidden>
        +91
      </span>
      <input
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        /* Room for pasted "+91 98200-12345"; the schema strips it back to 10 digits. */
        maxLength={16}
        className="w-full min-w-0 bg-transparent px-4 text-base text-text tabular-nums placeholder:text-muted focus:outline-none"
        {...props}
      />
    </div>
  );
}

export function Checkbox({
  label,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { label: ReactNode }) {
  return (
    <label className={cn("flex min-h-12 cursor-pointer items-start gap-3 py-2 text-small", className)}>
      <input type="checkbox" className="mt-0.5 size-6 shrink-0 cursor-pointer accent-primary" {...props} />
      <span>{label}</span>
    </label>
  );
}

export interface FieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean;
  "aria-required"?: boolean;
}

/**
 * Label + control + hint + error, wired with ids for screen readers.
 * The control is a render prop so it can be any input:
 *   <Field id="name" label="Name" error={errors.name?.message} required>
 *     {(p) => <Input {...p} {...register("name")} />}
 *   </Field>
 */
export function Field({
  id,
  label,
  required = false,
  hint,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: (props: FieldControlProps) => ReactNode;
}) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-small font-medium">
        {label}
        {required && (
          <span className="ml-0.5 text-error" aria-hidden>
            *
          </span>
        )}
      </label>
      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        "aria-required": required || undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="text-caption text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-caption font-medium text-error">
          <CircleExclamationPoint className="size-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  );
}
