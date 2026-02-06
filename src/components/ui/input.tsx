import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Show error state */
  error?: boolean;
  /** Left icon/element */
  leftElement?: React.ReactNode;
  /** Right icon/element */
  rightElement?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, leftElement, rightElement, ...props }, ref) => {
    // If there are elements, wrap in a container
    if (leftElement || rightElement) {
      return (
        <div className="relative">
          {leftElement && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {leftElement}
            </div>
          )}
          <input
            type={type}
            className={cn(
              // Base styles
              "flex h-10 w-full rounded-lg border bg-background px-3 py-2 text-sm transition-all duration-150",
              // Placeholder
              "placeholder:text-muted-foreground",
              // Focus states
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-primary",
              // File input
              "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
              // Disabled
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted",
              // Error state
              error && "border-destructive focus-visible:ring-destructive/50 focus-visible:border-destructive",
              // Padding for icons
              leftElement && "pl-10",
              rightElement && "pr-10",
              className
            )}
            ref={ref}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {rightElement}
            </div>
          )}
        </div>
      );
    }

    return (
      <input
        type={type}
        className={cn(
          // Base styles
          "flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm transition-all duration-150",
          // Placeholder
          "placeholder:text-muted-foreground",
          // Focus states - improved with primary color
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:border-primary",
          // Hover state
          "hover:border-muted-foreground/50",
          // File input
          "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          // Disabled
          "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted",
          // Error state
          error && "border-destructive focus-visible:ring-destructive/50 focus-visible:border-destructive",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

// Search input variant with built-in icon
const SearchInput = React.forwardRef<HTMLInputElement, Omit<InputProps, 'leftElement'>>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="search"
        leftElement={
          <svg
            className="h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        }
        className={cn("bg-muted/50", className)}
        {...props}
      />
    );
  }
);
SearchInput.displayName = "SearchInput";

export { Input, SearchInput };
