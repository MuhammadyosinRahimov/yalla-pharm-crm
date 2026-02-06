import * as React from "react";
import { cn } from "@/lib/utils";

// Base card with elevation and hover effects
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    /** Enable hover lift effect */
    interactive?: boolean;
    /** Elevation level (1-5) */
    elevation?: 1 | 2 | 3 | 4 | 5;
  }
>(({ className, interactive = false, elevation = 2, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-card text-card-foreground",
      // Elevation based shadows
      elevation === 1 && "shadow-sm",
      elevation === 2 && "shadow",
      elevation === 3 && "shadow-md",
      elevation === 4 && "shadow-lg",
      elevation === 5 && "shadow-xl dark:shadow-2xl dark:shadow-black/40",
      // Interactive hover effects
      interactive && [
        "transition-all duration-200 cursor-pointer",
        "hover:shadow-md hover:border-border/80 hover:-translate-y-0.5",
        "active:scale-[0.99] active:shadow-sm",
      ],
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

// Glass card variant for overlays and special sections
const GlassCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-xl border bg-background/80 backdrop-blur-xl text-card-foreground shadow-lg",
      "supports-[backdrop-filter]:bg-background/60",
      className
    )}
    {...props}
  />
));
GlassCard.displayName = "GlassCard";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
  GlassCard,
};
