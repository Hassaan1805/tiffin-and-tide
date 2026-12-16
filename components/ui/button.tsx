import { LoaderCircle } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/cn";
import { ui } from "@/lib/ui";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md font-sans font-semibold tracking-[0.01em] " +
  "whitespace-nowrap select-none transition-[background-color,border-color,color,filter,transform] duration-150 ease-snap " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "border-[1.5px] border-text text-text hover:bg-text/5",
  ghost: "text-text underline-offset-4 decoration-1 hover:underline",
  whatsapp: "bg-whatsapp text-white hover:brightness-[0.92]",
  inverse: "border-[1.5px] border-on-inverse text-on-inverse hover:bg-on-inverse/10",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.9375rem]",
  lg: "min-h-14 px-7 text-base",
};

/* Ghost buttons keep the 48px tap height without the side padding. */
const ghostSizes: Record<ButtonSize, string> = {
  sm: "h-10 px-1 text-sm",
  md: "min-h-12 px-1 text-[0.9375rem]",
  lg: "min-h-14 px-1 text-base",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
}: ButtonStyleProps & { className?: string } = {}): string {
  return cn(base, variants[variant], variant === "ghost" ? ghostSizes[size] : sizes[size], fullWidth && "w-full", className);
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps & { loading?: boolean };

export function Button({
  variant,
  size,
  fullWidth,
  loading = false,
  disabled,
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentProps<"a">, "href" | "ref"> &
  ButtonStyleProps & {
    href: string;
  };

const EXTERNAL = /^(https?:|tel:|mailto:)/;

/**
 * A link styled as a button. Internal paths use next/link; web URLs open in a
 * new tab with a screen-reader hint; tel: and mailto: open in place.
 */
export function ButtonLink({ href, variant, size, fullWidth, className, children, ...props }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, fullWidth, className });

  if (EXTERNAL.test(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
        {newTab && <span className="sr-only"> {ui.newTab}</span>}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
