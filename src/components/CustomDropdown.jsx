import React, { useState, useRef, useEffect } from "react";
import "./CustomDropdown.css";

export default function CustomDropdown({ label, options = [], selected = [], onSelect }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  const handleSelect = (value) => {
    onSelect(value);
    setOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const displayText = selected && selected.length > 0 
    ? `${selected.length} selected` 
    : "All";

  return (
    <div className="dropdown-container" ref={dropdownRef}>
      <button className="dropdown-button" onClick={() => setOpen(!open)}>
        {displayText}
        <span className={`dropdown-arrow ${open ? "open" : ""}`}>▼</span>
      </button>

      {open && (
        <div className="dropdown-menu">
          <div className="dropdown-label">{label}</div>
          <div
            className="dropdown-item"
            onClick={() => handleSelect("")}
          >
            All
          </div>
          {options.map((opt, idx) => (
            <div
              key={idx}
              className={`dropdown-item ${selected && selected.includes(opt) ? 'selected' : ''}`}
              onClick={() => handleSelect(opt)}
            >
              {selected && selected.includes(opt) ? "✓ " : ""}{opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
