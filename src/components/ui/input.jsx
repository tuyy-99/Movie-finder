import React from "react";

export const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`w-full bg-[#0d0b1a] border border-[#222033] text-white px-3 py-2 rounded-lg outline-none ${className}`}
      {...props}
    />
  );
};

export default Input;
