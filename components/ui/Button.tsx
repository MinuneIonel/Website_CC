import React from "react";
import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "ghost" | "glitch";
    href?: string;
}

export function Button({
    children,
    className = "",
    variant = "primary",
    href,
    ...props
}: ButtonProps) {
    const baseStyles =
        "inline-flex items-center justify-center px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-full";

    const variants = {
        primary:
            "bg-white text-black hover:bg-gray-200 border border-transparent shadow-lg hover:shadow-xl transform hover:-translate-y-0.5",
        ghost:
            "bg-transparent text-white border border-white/20 hover:bg-white/10 hover:border-white/40 backdrop-blur-sm",
        glitch:
            "bg-signal text-white hover:bg-red-600 shadow-lg shadow-signal/20 hover:shadow-signal/40",
    };

    const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <Link href={href} className={combinedClassName}>
                {children}
            </Link>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
        </button>
    );
}
