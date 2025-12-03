import styles from "./Button.module.css";
import { cn } from "../../../lib/utils";

export const Button = ({
  children,
  variant = "primary",
  onClick,
  className,
  ...props
}) => {
  return (
    <button
      className={cn(styles.button, styles[variant], className)}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};
