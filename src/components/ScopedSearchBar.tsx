import { Link2, Search } from 'lucide-react';
import { ACTIVE_STORES } from '../data/marketplaceData';
import type { SearchMode, StoreOrigin } from '../types/marketplace';

interface ScopedSearchBarProps {
  query: string;
  onQueryChange: (val: string) => void;
  storeScope: StoreOrigin;
  onStoreScopeChange: (store: StoreOrigin) => void;
  mode: SearchMode;
  onModeChange: (mode: SearchMode) => void;
  onSubmitSearch: () => void;
  onTriggerPasteLink: (url?: string) => void;
  variant?: 'default' | 'pill';
}

export function ScopedSearchBar({
  query,
  onQueryChange,
  storeScope,
  onStoreScopeChange,
  mode,
  onModeChange,
  onSubmitSearch,
  onTriggerPasteLink,
  variant = 'pill',
}: ScopedSearchBarProps) {
  const isPill = variant === 'pill';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'url') {
      onTriggerPasteLink(query);
    } else {
      onSubmitSearch();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex items-center w-full bg-[#F8FAFC] border border-[#CBD5E1] focus-within:border-[#EC008C] focus-within:bg-white transition-colors overflow-hidden ${
        isPill ? 'rounded-full h-10 sm:h-11 pl-3 pr-1.5' : 'rounded-lg h-11 pl-2.5 pr-1.5'
      }`}
      role="search"
      aria-label="Search Salibay catalog or paste global URL"
    >
      <div className="hidden sm:flex items-center border-r border-[#E2E8F0] pr-2 mr-2 shrink-0">
        <label htmlFor={`scope-select-${variant}`} className="sr-only">
          Store scope
        </label>
        <select
          id={`scope-select-${variant}`}
          value={storeScope}
          onChange={(e) => onStoreScopeChange(e.target.value as StoreOrigin)}
          className="bg-transparent text-xs font-medium text-[#0F172A] focus:outline-none cursor-pointer py-1 pr-1"
        >
          <option value="ALL">All Stores</option>
          {ACTIVE_STORES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.flag} {s.shortName}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-0.5 sm:gap-1 bg-[#E2E8F0]/70 p-0.5 rounded-full mr-1 sm:mr-2 shrink-0">
        <button
          type="button"
          onClick={() => onModeChange('catalog')}
          className={`px-1.5 sm:px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
            mode === 'catalog'
              ? 'bg-white text-[#0F172A] shadow-xs'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          Catalog
        </button>
        <button
          type="button"
          onClick={() => onModeChange('url')}
          aria-label="Paste Link"
          className={`px-1.5 sm:px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap inline-flex items-center gap-1 transition-colors cursor-pointer ${
            mode === 'url'
              ? 'bg-[#047857] text-white'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <Link2 className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">Paste Link</span>
          <span className="sm:hidden">URL</span>
        </button>
      </div>

      <label htmlFor={`search-input-${variant}`} className="sr-only">
        {mode === 'url' ? 'Paste Amazon, Walmart, SHEIN, or UK URL' : 'Search 500k+ products'}
      </label>
      <input
        id={`search-input-${variant}`}
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder={
          mode === 'url'
            ? 'Paste store URL...'
            : 'Search...'
        }
        className="flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none px-1"
      />

      <button
        type="submit"
        aria-label={mode === 'url' ? 'Get instant KES quote' : 'Search catalog'}
        className="h-7 sm:h-8 px-3 sm:px-4 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-medium inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
      >
        {mode === 'url' ? (
          <>
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Quote KES</span>
          </>
        ) : (
          <>
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
          </>
        )}
      </button>
    </form>
  );
}
