"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
const ReactTsDropdownSearchTailwind = ({ options, value, onChange, placeholder = "Search...", headerPlaceholder = "Search...", className = "", error, }) => {
    const [selectedOption, setSelectedOption] = useState(value || null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const dropdownRef = useRef(null);
    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current &&
                !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    // Update selectedOption if parent value changes
    useEffect(() => {
        if (value)
            setSelectedOption(value);
    }, [value]);
    // Filter options by search term
    const filteredOptions = options.filter((opt) => opt.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        opt.value.toLowerCase().includes(searchTerm.toLowerCase()));
    // Handle selection
    const handleSelect = (option) => {
        setSelectedOption(option);
        onChange?.(option);
        setIsDropdownOpen(false);
    };
    return (_jsxs("div", { className: `relative ${className}`, ref: dropdownRef, children: [_jsxs("button", { type: "button", className: `flex items-center border-gray-10 hover:border-primary-main gap-2 lg:w-64 md:w-52 w-44 h-10 px-3 rounded-md border-[1px]  transition-colors  bg-white text-subtextTextColor`, onClick: () => setIsDropdownOpen(!isDropdownOpen), children: [_jsx(Search, { className: "h-4 w-4 text-subtextTextColor" }), _jsx("span", { className: "truncate text-sm", children: selectedOption ? selectedOption.label : headerPlaceholder })] }), isDropdownOpen && (_jsxs("div", { className: "absolute z-10 mt-1 lg:w-64 md:w-52 bg-white shadow-lg max-h-64 rounded-md py-1 text-base ring-1 ring-primary-main ring-opacity-5 overflow-auto focus:outline-none sm:text-sm", children: [_jsx("div", { className: "sticky top-0 z-20 bg-white border-b border-gray-200 p-2", children: _jsx("input", { type: "text", className: "block w-full rounded-md border-gray-300 shadow-sm sm:text-sm px-3 py-2 border focus:outline-none focus:ring-1 focus:ring-primary-main", placeholder: placeholder, value: searchTerm, onChange: (e) => setSearchTerm(e.target.value), onClick: (e) => e.stopPropagation() }) }), _jsx("ul", { className: "max-h-48 overflow-y-auto", children: filteredOptions.length > 0 ? (filteredOptions.map((option) => (_jsx("li", { children: _jsxs("button", { className: "text-subtextTextColor hover:bg-gray-100 hover:text-gray-900 px-3 py-2 flex items-center w-full text-left", onClick: () => handleSelect(option), children: [_jsx("span", { className: "mr-2 text-sm", children: option.label }), _jsxs("span", { className: "text-xs text-subtextTextColor", children: ["(", option.value, ")"] })] }) }, option.value)))) : (_jsx("li", { className: "text-subtextTextColor px-3 py-2", children: "No matches found" })) })] }))] }));
};
export default ReactTsDropdownSearchTailwind;
//# sourceMappingURL=ReactTsDropdownSearchTailwind.js.map