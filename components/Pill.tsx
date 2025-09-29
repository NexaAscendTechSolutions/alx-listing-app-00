// components/Pill.tsx
import React from "react";

interface PillProps {
  label: string;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, onClick }) => {
  return (
    <button
      className="px-4 py-2 bg-gray-200 rounded-full text-sm hover:bg-indigo-200 transition"
      onClick={onClick}>
      {label}
    </button>
  );
};

export default Pill;
