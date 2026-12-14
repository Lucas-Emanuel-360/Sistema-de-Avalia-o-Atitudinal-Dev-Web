import { cva, type VariantProps } from "class-variance-authority";
import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

const inputVariants = cva(
  "w-full rounded-md border bg-surface text-foreground placeholder:text-muted disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "border-border hover:border-primary",
        error: "border-danger-fg",
      },
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-3 text-base",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export type TextFieldProps = Omit<ComponentProps<"input">, "size"> &
  Omit<VariantProps<typeof inputVariants>, "variant"> & {
    label: string;
    hint?: string;
    error?: string;
  };

export function TextField({ label, hint, error, size, className, id, ...props }: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={inputVariants({ variant: error ? "error" : "default", size })}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn("text-sm", error ? "text-danger-fg" : "text-muted")}>
          {message}
        </p>
      )}
    </div>
  );
}
