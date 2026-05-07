import { cn } from "@/lib/utils/cn";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

type BrandButtonVariant = "solid" | "outline" | "white" | "surface";

interface BrandButtonBaseProps {
  variant?: BrandButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type BrandButtonLinkProps = BrandButtonBaseProps &
  ComponentProps<typeof Link> & { href: string; as?: never };

type BrandButtonButtonProps = BrandButtonBaseProps &
  ComponentProps<"button"> & { href?: never };

type BrandButtonProps = BrandButtonLinkProps | BrandButtonButtonProps;

function BrandButtonInner({
  children,
  variant = "solid",
  className,
}: BrandButtonBaseProps) {
  const base =
    "inline-flex items-center gap-0 font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";
  const variants: Record<BrandButtonVariant, string> = {
    solid: "text-white focus-visible:ring-brand",
    outline: "text-white focus-visible:ring-white",
    white: "text-brand focus-visible:ring-brand",
    surface: "text-black focus-visible:ring-brand",
  };
  const trackVariants: Record<BrandButtonVariant, string> = {
    solid: "bg-brand hover:bg-brand-hover",
    outline: "border-2 border-white/60 bg-transparent hover:border-white",
    white: "bg-white text-brand",
    surface: "border-2 border-muted-border bg-white hover:bg-muted/40",
  };
  const circleVariants: Record<BrandButtonVariant, string> = {
    solid: "bg-brand",
    outline: "border-2 border-white/60 bg-transparent",
    white: "bg-white",
    surface: "border-2 border-muted-border bg-white",
  };
  const iconVariants: Record<BrandButtonVariant, string> = {
    solid: "text-white",
    outline: "text-white",
    white: "text-brand",
    surface: "text-black",
  };

  return (
    <span className={cn(base, variants[variant], className)}>
      <span
        className={cn(
          "inline-flex h-[53px] items-center rounded-full pl-7 pr-8 text-[16px] font-semibold leading-none ",
          trackVariants[variant],
        )}
      >
        {children}
      </span>
      <span
        className={cn(
          "-ml-3 inline-flex h-[53px] w-[53px] shrink-0 items-center justify-center rounded-full",
          circleVariants[variant],
        )}
      >
        <ArrowRight
          className={cn("h-[20px] w-[20px]", iconVariants[variant])}
          strokeWidth={3}
        />
      </span>
    </span>
  );
}

export function BrandButton(props: BrandButtonProps) {
  const { variant = "solid", className, children, ...rest } = props;

  if ("href" in props && props.href) {
    const { href, ...linkRest } = rest as ComponentProps<typeof Link>;
    return (
      <Link href={href} {...linkRest}>
        <BrandButtonInner variant={variant} className={className}>
          {children}
        </BrandButtonInner>
      </Link>
    );
  }

  const { onClick, type, disabled, ...btnRest } =
    rest as ComponentProps<"button">;
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className="focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      {...btnRest}
    >
      <BrandButtonInner variant={variant} className={className}>
        {children}
      </BrandButtonInner>
    </button>
  );
}
