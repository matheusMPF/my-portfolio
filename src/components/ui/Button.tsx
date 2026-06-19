import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "outline";

interface ButtonBaseProps {
  children?: ReactNode;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  variant?: ButtonVariant;
}

export type ButtonProps = ButtonBaseProps &
  Omit<ComponentProps<"button">, keyof ButtonBaseProps> & {
    href?: never;
  };

export type ButtonLinkProps = ButtonBaseProps &
  Omit<ComponentProps<"a">, keyof ButtonBaseProps> & {
    href: string;
  };

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border-primary bg-primary text-primary-foreground shadow-[0_12px_32px_-16px_var(--primary)] hover:-translate-y-0.5 hover:brightness-105",
  outline:
    "border-border bg-transparent text-foreground hover:-translate-y-0.5 hover:bg-muted",
};

export function Button(props: ButtonProps | ButtonLinkProps) {
  const {
    children,
    className = "",
    icon,
    iconPosition = "start",
    variant = "outline",
  } = props;
  const isIconOnly = Boolean(icon && !children);
  const classes = `inline-flex items-center justify-center border font-semibold transition-[color,background-color,transform,filter] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 ${
    isIconOnly
      ? "size-10 shrink-0 rounded-full p-0"
      : "min-h-11 gap-2 rounded-full px-4 py-2.5 sm:px-5"
  } ${variantStyles[variant]} ${className}`;
  const content = (
    <>
      {icon && iconPosition === "start" ? icon : null}
      {children}
      {icon && iconPosition === "end" ? icon : null}
    </>
  );
  const elementProps = { ...props };

  delete elementProps.children;
  delete elementProps.className;
  delete elementProps.icon;
  delete elementProps.iconPosition;
  delete elementProps.variant;

  if ("href" in props && props.href) {
    const isInternalLink =
      props.href.startsWith("#") ||
      (props.href.startsWith("/") && !props.href.startsWith("//"));

    if (isInternalLink) {
      return (
        <Link
          className={classes}
          {...(elementProps as ComponentProps<typeof Link>)}
        >
          {content}
        </Link>
      );
    }

    return (
      <a className={classes} {...(elementProps as ComponentProps<"a">)}>
        {content}
      </a>
    );
  }

  const buttonProps = elementProps as ComponentProps<"button">;

  return (
    <button
      {...buttonProps}
      className={classes}
      type={buttonProps.type ?? "button"}
    >
      {content}
    </button>
  );
}
