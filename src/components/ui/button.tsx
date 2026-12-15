import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,border-color] duration-500 ease-out-expo";

const variants: Record<Variant, string> = {
  primary:
    "bg-filament text-white hover:bg-filament-deep",
  ghost:
    "border border-white/15 text-bone hover:border-white/40 hover:bg-white/[0.04]",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.9375rem]",
  lg: "h-14 px-7 text-base sm:h-16 sm:px-8 sm:text-[1.0625rem]",
};

/** The classes of a button, for a control that must be a plain <button> or <a> of its own. */
export function buttonClasses(variant: Variant = "primary", size: Size = "md") {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className" | "children"> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

function Inner({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      {children}
      {icon}
    </span>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  icon,
  children,
  className,
  ...props
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className ?? ""}`;
  const inner = (
    <Inner icon={icon}>
      {children}
    </Inner>
  );
  // In-page anchors stay plain links so the smooth scroller handles them.
  const link =
    typeof props.href === "string" && props.href.startsWith("#") ? (
      <a href={props.href} className={classes}>
        {inner}
      </a>
    ) : (
      <Link {...props} className={classes}>
        {inner}
      </Link>
    );
  return link;
}

type ButtonProps = Omit<ComponentProps<"button">, "className" | "children"> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Button({ variant = "primary", size = "md", icon, children, className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={`${base} ${variants[variant]} ${sizes[size]} disabled:pointer-events-none disabled:opacity-60 ${className ?? ""}`}
    >
      <Inner icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
