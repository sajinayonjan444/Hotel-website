import React, { useRef } from "react";
import { Calendar } from "lucide-react";

const DateInput = ({ label, value, onChange }) => {
  const dateRef = useRef(null);

  return (
    <div
      onClick={() => dateRef.current?.showPicker()}
      className="relative flex items-center justify-between px-6 py-5 bg-white cursor-pointer hover:bg-gray-50 transition"
    >
      <span className={`text-lg ${value ? "text-gray-900" : "text-gray-400"}`}>
        {value || label}
      </span>

      <Calendar size={18} className="text-[#c9a36a]" />

      <input
        ref={dateRef}
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 opacity-0 cursor-pointer"
      />
    </div>
  );
};

export default DateInput;