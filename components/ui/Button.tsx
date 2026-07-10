import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonSharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
}

export interface ButtonAsButtonProps
  extends ButtonSharedProps,
    ButtonHTMLAttributes<HTMLButtonElement> {
  href?: undefined;
}

export interface ButtonAsLinkProps
  extends ButtonSharedProps,
    AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "border border-gold-600 bg-gold-400 text-dark-900 shadow-[0_4px_14px_-4px_rgba(212,168,0,0.5)] hover:bg-gold-500 hover:shadow-[0_6px_20px_-4px_rgba(212,168,0,0.6)] active:bg-gold-600",
  secondary:
    "border-2 border-dark-900 bg-transparent text-dark-800 hover:bg-dark-50 active:bg-cream-200",
  ghost:
    "border border-transparent bg-transparent text-dark-800 hover:bg-dark-50 hover:text-dark-900",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-9 gap-1.5 px-4 text-sm",
  md: "h-11 gap-2 px-6 text-base",
  lg: "h-14 gap-2.5 px-8 text-lg",
};

const BASE_STYLES =
  "inline-flex items-center justify-center rounded-full font-sans font-semibold tracking-tight transition-all duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0";

export function Button({
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    BASE_STYLES,
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  );

  if (props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {iconLeft}
        {children}
        {iconRight}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
