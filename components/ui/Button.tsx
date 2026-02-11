import React from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyle =
    "px-4 py-2 rounded-lg text-sm font-medium transition";

  const variants = {
    primary:
      "bg-blue-600 text-white hover:opacity-90",
    secondary:
      "bg-gray-800 text-white hover:opacity-90",
  };

  return (
    <button
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
