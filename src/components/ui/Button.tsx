import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "../../utils/cn";
import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "link";
type ButtonSize = "default" | "sm" | "lg" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    children: ReactNode;
    to?: string;
    href?: string;
}

const variants: Record<ButtonVariant, string> = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    link: "text-primary underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
};

const Button: React.FC<ButtonProps & HTMLMotionProps<"button"> & Partial<LinkProps>> = ({
    className,
    variant = "primary",
    size = "default",
    children,
    to,
    href,
    onClick,
    ...props
}) => {
    const classes = cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 gpu",
        variants[variant],
        sizes[size],
        className
    );

    const motionProps = {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.98 },
    };

    if (to) {
        return (
            <Link to={to} className={classes}>
                {/* We wrap content in motion div if we want animation on the link itself, or use motion(Link) */}
                <motion.span className="flex items-center justify-center w-full h-full" {...motionProps}>
                    {children}
                </motion.span>
            </Link>
        );
    }

    if (href) {
        return (
            <motion.a href={href} className={classes} {...motionProps} {...props as any}>
                {children}
            </motion.a>
        );
    }

    return (
        <motion.button
            className={classes}
            {...motionProps}
            onClick={onClick as any}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export default Button;
