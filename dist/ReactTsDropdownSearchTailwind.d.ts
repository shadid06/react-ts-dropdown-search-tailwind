import React from "react";
export interface DropdownOption {
    value: string;
    label: string;
}
interface DropDownSearchProps {
    options: DropdownOption[];
    value?: DropdownOption;
    onChange?: (value: DropdownOption) => void;
    placeholder?: string;
    headerPlaceholder?: string;
    className?: string;
    error?: string;
}
declare const ReactTsDropdownSearchTailwind: React.FC<DropDownSearchProps>;
export default ReactTsDropdownSearchTailwind;
//# sourceMappingURL=ReactTsDropdownSearchTailwind.d.ts.map