[![npm version](https://badge.fury.io/js/react-ts--countdown-hook.svg)](https://badge.fury.io/js/react-ts--countdown-hook)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/shamim-hasnain/)
[![twitter](https://img.shields.io/badge/twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://x.com/hasnain_bd)
[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://buymeacoffee.com/hasnain.dev)

# React TS Dropdown Search Tailwind

A lightweight, customizable, and accessible searchable dropdown component for React, built with TypeScript and Tailwind CSS.

## Features

- 🔍 **Searchable**: Filter options easily with a built-in search input.
- 🎨 **Tailwind CSS**: Styled with Tailwind CSS for easy customization and integration.
- 📘 **TypeScript**: Fully typed for excellent developer experience.
- 🖱️ **Outside Click Handling**: Automatically closes the dropdown when clicking outside.
- 📱 **Responsive**: Adapts to different screen sizes.

## Installation

Install the package via npm:

```bash
npm install react-ts-dropdown-search-tailwind
```

Make sure you have the peer dependencies installed:

```bash
npm install react lucide-react
```

## Usage

Here's a simple example of how to use the component:

```tsx
import React, { useState } from "react";
import ReactTsDropdownSearchTailwind, {
  DropdownOption,
} from "react-ts-dropdown-search-tailwind";

const App = () => {
  const [selectedOption, setSelectedOption] = useState<
    DropdownOption | undefined
  >(undefined);

  const options: DropdownOption[] = [
    { value: "1", label: "Option 1" },
    { value: "2", label: "Option 2" },
    { value: "3", label: "Option 3" },
  ];

  const handleChange = (option: DropdownOption) => {
    console.log("Selected:", option);
    setSelectedOption(option);
  };

  return (
    <div className="p-10">
      <ReactTsDropdownSearchTailwind
        options={options}
        value={selectedOption}
        onChange={handleChange}
        placeholder="Search for an item..."
        headerPlaceholder="Select an item"
      />
    </div>
  );
};

export default App;
```

## Props

| Prop                | Type                              | Default       | Description                                                                                 |
| ------------------- | --------------------------------- | ------------- | ------------------------------------------------------------------------------------------- |
| `options`           | `DropdownOption[]`                | **Required**  | Array of options to display. Each option must have a `value` (string) and `label` (string). |
| `value`             | `DropdownOption`                  | `undefined`   | The currently selected option.                                                              |
| `onChange`          | `(value: DropdownOption) => void` | `undefined`   | Callback function triggered when an option is selected.                                     |
| `placeholder`       | `string`                          | `"Search..."` | Placeholder text for the search input inside the dropdown.                                  |
| `headerPlaceholder` | `string`                          | `"Search..."` | Placeholder text displayed on the dropdown button when no option is selected.               |
| `className`         | `string`                          | `""`          | Additional CSS classes for the dropdown container.                                          |

### DropdownOption Interface

```typescript
interface DropdownOption {
  value: string;
  label: string;
}
```

## Requirements

- React >= 16.8.0
- Tailwind CSS (ensure your project is set up with Tailwind)

## License

MIT © [Shamim Hasnain](https://github.com/shadid06)
