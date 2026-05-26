import React, { useState } from 'react';
import type { KeyboardEvent, ChangeEvent } from 'react';
import './TagInput.css';

export interface TagInputProps {
  /** Current array of tags */
  tags: string[];
  /** Callback fired when the tags array changes */
  onChange: (tags: string[]) => void;
  /** Custom placeholder for the input field */
  placeholder?: string;
  /** Maximum number of tags allowed */
  maxTags?: number;
  /** If true, duplicate check will be case-sensitive. Defaults to false (case-insensitive). */
  caseSensitive?: boolean;
}

export const TagInput: React.FC<TagInputProps> = ({
  tags,
  onChange,
  placeholder = 'Add a tag...',
  maxTags,
  caseSensitive = false,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      // Clear error immediately when user starts typing again
      setError(null);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmedValue = inputValue.trim();

    // 1. Check for empty string
    if (!trimmedValue) {
      setError('Tag cannot be empty or just spaces.');
      return;
    }

    // 2. Check for max limit
    if (maxTags && tags.length >= maxTags) {
      setError(`Maximum limit of ${maxTags} tags reached.`);
      return;
    }

    // 3. Check for duplicates (case-sensitive vs case-insensitive)
    const isDuplicate = tags.some((tag) => {
      if (caseSensitive) {
        return tag === trimmedValue;
      }
      return tag.toLowerCase() === trimmedValue.toLowerCase();
    });

    if (isDuplicate) {
      setError(`"${trimmedValue}" is already in the list.`);
      return;
    }

    // 4. Success: add tag and clear inputs
    onChange([...tags, trimmedValue]);
    setInputValue('');
    setError(null);
  };

  const removeTag = (indexToRemove: number) => {
    const newTags = tags.filter((_, index) => index !== indexToRemove);
    onChange(newTags);
    // Clear error since removing can resolve limits or other issues
    setError(null);
  };

  return (
    <div className="tag-input-container">
      <div
        className={`tag-input-wrapper ${isFocused ? 'focused' : ''} ${error ? 'has-error' : ''}`}
        onClick={() => document.getElementById('tag-text-input')?.focus()}
      >
        <ul className="tag-list" role="list">
          {tags.map((tag, index) => (
            <li key={`${tag}-${index}`} className="tag-item">
              <span className="tag-text">{tag}</span>
              <button
                type="button"
                className="tag-remove-btn"
                onClick={(e) => {
                  e.stopPropagation(); // Avoid triggering wrapper focus click
                  removeTag(index);
                }}
                aria-label={`Remove tag ${tag}`}
              >
                &times;
              </button>
            </li>
          ))}

          {/* Inline Input Field */}
          <li className="tag-input-field-item">
            <input
              id="tag-text-input"
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={tags.length === 0 ? placeholder : ''}
              disabled={maxTags !== undefined && tags.length >= maxTags}
            />
          </li>
        </ul>
      </div>

      {/* Validation Message & Count Status */}
      <div className="tag-input-footer">
        {error ? (
          <span className="tag-input-error-msg" role="alert">
            {error}
          </span>
        ) : (
          <span className="tag-input-helper">
            Press <kbd>Enter</kbd> to add tag
          </span>
        )}

        {maxTags !== undefined && (
          <span className="tag-count-indicator">
            {tags.length}/{maxTags} tags
          </span>
        )}
      </div>
    </div>
  );
};
