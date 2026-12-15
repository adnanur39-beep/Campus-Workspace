import { forwardRef } from "react";
import { cn } from "../../lib/utils";
const Input = forwardRef(({ className, ...props }, ref) => <input ref={ref} className={cn("field", className)} {...props} />);
Input.displayName = "Input";
export default Input;