'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const DEFAULT_TAG_SUGGESTIONS = [
  'Skincare',
  'Beauty',
  'Lifestyle',
  'UGC',
  'Fitness',
  'Wellness',
  'Tech',
  'Fashion',
  'Food',
  'Travel',
] as const;

export interface TagInputProps {
  id?: string;
  label?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  suggestions?: readonly string[];
  placeholder?: string;
  maxTags?: number;
  className?: string;
}

export function TagInput({
  id = 'tag-input',
  label = 'Tags',
  tags,
  onChange,
  suggestions = DEFAULT_TAG_SUGGESTIONS,
  placeholder = 'Add a tag and press Enter',
  maxTags = 8,
  className,
}: TagInputProps) {
  const [input, setInput] = useState('');

  const addTag = (raw: string) => {
    const cleaned = raw.trim().replace(/^#+/, '');
    if (!cleaned) return;
    if (tags.length >= maxTags) return;
    if (tags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setInput('');
      return;
    }
    onChange([...tags, cleaned]);
    setInput('');
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag(input);
    }
  };

  const availableSuggestions = suggestions.filter(
    (s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label htmlFor={id} className="text-xs font-medium text-ink">
            {label}
          </label>
          <span className="text-[11px] text-ink-muted font-tabular">
            {tags.length}/{maxTags}
          </span>
        </div>
      )}

      {/* Selected Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink text-white text-[11px] font-semibold"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="hover:opacity-75 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input + Add Button */}
      <div className="flex items-center gap-2">
        <input
          id={id}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={tags.length >= maxTags}
          placeholder={tags.length >= maxTags ? `Max ${maxTags} tags` : placeholder}
          className="flex-1 rounded-xl border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none disabled:opacity-50"
        />
        <button
          type="button"
          onClick={() => addTag(input)}
          disabled={!input.trim() || tags.length >= maxTags}
          className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-panel border border-hairline hover:border-ink/40 text-xs font-semibold text-ink transition-colors disabled:opacity-50"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>

      {/* Suggested / Dummy Tags */}
      {availableSuggestions.length > 0 && tags.length < maxTags && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] text-ink-muted mr-1">Suggested:</span>
          {availableSuggestions.slice(0, 6).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addTag(suggestion)}
              className="px-2.5 py-1 rounded-full bg-panel border border-hairline hover:border-ink/40 text-[11px] font-medium text-ink-muted hover:text-ink transition-colors"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
