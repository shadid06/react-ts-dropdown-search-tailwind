"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";

export interface DropdownOption {
  value: string;
  label: string;
}

interface DropDownSearchProps {
  options: DropdownOption[];
  value?: DropdownOption | null;
  onChange?: (value: DropdownOption | null) => void;
  placeholder?: string;
  headerPlaceholder?: string;
  className?: string;
  error?: string;
}

const DropDownSearch: React.FC<DropDownSearchProps> = ({
  options,
  value,
  onChange,
  placeholder = "Search...",
  headerPlaceholder = "Search...",
  className = "",
  error,
}) => {
  const [selectedOption, setSelectedOption] = useState<DropdownOption | null>(
    value || null
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Update selectedOption if parent value changes
  useEffect(() => {
    setSelectedOption(value || null);
  }, [value]);

  // Filter options by search term
  const filteredOptions = options.filter(
    (opt) =>
      opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      opt.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle selection
  const handleSelect = (option: DropdownOption) => {
    setSelectedOption(option);
    onChange?.(option);
    setIsDropdownOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedOption(null);
    onChange?.(null);
    setSearchTerm("");
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Button */}
      <button
        type="button"
        className={`flex items-center border-gray-10 hover:border-primary-main gap-2 lg:w-64 md:w-52 w-44 h-10 px-3 rounded-md border-[1px]  transition-colors  bg-white text-subtextTextColor relative`}
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <Search className="h-4 w-4 text-subtextTextColor" />
        <span className="truncate text-sm pr-6">
          {selectedOption ? selectedOption.label : headerPlaceholder}
        </span>
        {selectedOption && (
          <div
            role="button"
            onClick={handleClear}
            className="absolute right-2 p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="h-3 w-3 text-subtextTextColor" />
          </div>
        )}
      </button>

      {/* Dropdown */}
      {isDropdownOpen && (
        <div className="absolute z-10 mt-1 lg:w-64 md:w-52 bg-white shadow-lg max-h-64 rounded-md py-1 text-base ring-1 ring-primary-main ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
          {/* Search */}
          <div className="sticky top-0 z-20 bg-white border-b border-gray-200 p-2">
            <input
              type="text"
              className="block w-full rounded-md border-gray-300 shadow-sm sm:text-sm px-3 py-2 border focus:outline-none focus:ring-1 focus:ring-primary-main"
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* List */}
          <ul className="max-h-48 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <li key={option.value}>
                  <button
                    className="text-subtextTextColor hover:bg-gray-100 hover:text-gray-900 px-3 py-2 flex items-center w-full text-left"
                    onClick={() => handleSelect(option)}
                  >
                    <span className="mr-2 text-sm">{option.label}</span>
                    <span className="text-xs text-subtextTextColor">
                      ({option.value})
                    </span>
                  </button>
                </li>
              ))
            ) : (
              <li className="text-subtextTextColor px-3 py-2">
                No matches found
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default DropDownSearch;
