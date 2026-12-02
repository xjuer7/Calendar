import { useEffect, useRef, useState } from "react";
import './CustomTimeSelect.scss'

function CustomTimeSelect({ value, onChange, options, disabled=false }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectedOption = options.find((opt) => opt.value === +value);

  return (
    <div className="custom-select" ref={ref}>
      <button
        type="button"
        className="custom-select__trigger"
        onClick={() => setIsOpen(!isOpen)}
        disabled = {disabled}
      >
        {selectedOption ? selectedOption.label : "Выберите время"}
        <span className="time-icon"><svg xmlns="http://www.w3.org/2000/svg" width="15px" height="15px" viewBox="0 0 24 24" fill="none">
<path d="M12 8V12L15 15" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
<circle cx="12" cy="12" r="9" stroke="#000000" stroke-width="2"/>
</svg></span>
      </button>

      {isOpen && !disabled && (
        <div className="custom-select__dropdown">
          {options.map((opt) => (
            <button
              type="button"
              key={opt.value}
              className={`custom-select__option ${+value === opt.value ? "active" : ""}`}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomTimeSelect;
