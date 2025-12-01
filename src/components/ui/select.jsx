import React from "react";

export const Select = ({ children, onValueChange, value }) => {
  // We'll expect first child to be a native select replacement structure.
  // But for simplicity, this component will render children and rely on internal items calling onValueChange.
  // We'll provide a simple select element instead so it behaves normally.
  // Use the following structure: <Select><option/>...</Select> is fine.
  return (
    <div>
      {/*
        To keep things simple and accessible we render a native select element when children are <option> elements.
        However FilterBar uses a custom mapping — so we'll provide a simple select here instead.
      */}
      <select
        value={value}
        onChange={(e) => onValueChange && onValueChange(e.target.value)}
        className="w-full bg-[#0d0b1a] border border-[#222033] text-white px-3 py-2 rounded-lg"
      >
        {React.Children.map(children, (child) => {
          // if child is an <option> (SelectItem we implement below), render it
          if (!child) return null;
          // If element has props.value and children text
          const val = child.props?.value ?? child.props?.children;
          return (
            <option value={val} key={val}>
              {child.props?.children}
            </option>
          );
        })}
      </select>
    </div>
  );
};

export const SelectTrigger = ({ children }) => <>{children}</>;
export const SelectContent = ({ children }) => <>{children}</>;
export const SelectItem = ({ value, children }) => (
  <option value={value}>{children}</option>
);
export const SelectValue = ({ placeholder }) => <>{placeholder}</>;

export default Select;
