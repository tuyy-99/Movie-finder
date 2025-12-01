import React from "react";

export function Button({
  children,
  variant = "default",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center gap-2 px-3 py-2 rounded-lg font-medium";
  const variantClass =
    variant === "default"
      ? "bg-gradient-to-r from-[#7C6BFF] to-[#A38BFF] text-white"
      : "bg-transparent border border-gray-700 text-white";
  return (
    <button className={`${base} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
export default Button;
