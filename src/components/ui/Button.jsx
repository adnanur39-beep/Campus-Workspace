import { forwardRef } from "react";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const styles = cva("button", {
  variants: {
    variant: {
      primary: "button-primary",
      secondary: "button-secondary",
      outline: "button-outline",
      ghost: "button-ghost",
      danger: "button-danger"
    },
    size: { sm: "button-sm", md: "button-md", lg: "button-lg" }
  },
  defaultVariants: { variant: "primary", size: "md" }
});
const Button = forwardRef(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(styles({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";
export default Button;