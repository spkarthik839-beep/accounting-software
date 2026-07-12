/**
 * Search Bar Component
 * Search input with suggestions
 */
import React, { useState } from 'react';
import { Input } from './Input';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (value: string) => void;
  suggestions?: string[];
  onSuggestionSelect?: (value: string) => void;
  debounce?: number;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  onSearch,
  suggestions = [],
  onSuggestionSelect,
  debounce = 300,
}) => {
  const [value, setValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setShowSuggestions(newValue.length > 0);

    if (timeoutId) clearTimeout(timeoutId);
    const id = setTimeout(() => {
      onSearch(newValue);
    }, debounce);
    setTimeoutId(id);
  };

  const handleClear = () => {
    setValue('');
    setShowSuggestions(false);
    onSearch('');
  };

  const handleSuggestionClick = (suggestion: string) => {
    setValue(suggestion);
    setShowSuggestions(false);
    onSuggestionSelect?.(suggestion);
    onSearch(suggestion);
  };

  return (
    <div className="relative w-full">
      <Input
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onFocus={() => value.length > 0 && setShowSuggestions(true)}
        icon={<Search className="w-5 h-5" />}
        suffix={
          value && (
            <button onClick={handleClear} className="hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          )
        }
      />

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={cn(
                'w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-smooth',
                index !== suggestions.length - 1 && 'border-b border-gray-100 dark:border-gray-700'
              )}
            >
              <p className="text-sm text-gray-700 dark:text-gray-300">{suggestion}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export { SearchBar };
export type { SearchBarProps };
