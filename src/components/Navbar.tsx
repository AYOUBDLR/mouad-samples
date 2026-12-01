import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { SampleCategory } from '../data/samples';

interface NavbarProps {
  bagCount: number;
  selectedCategory: SampleCategory;
  searchQuery: string;
  onSelectCategory: (category: SampleCategory) => void;
  onSearchChange: (q: string) => void;
  onOpenBag: () => void;
}

const CATEGORIES: SampleCategory[] = [
  'All',
  'Perfume & Fragrance',
  'Makeup & Sets',
  'Skincare & Body',
  'Lifestyle & Tumblers',
];

export function Navbar({
  bagCount,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onOpenBag,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="w-10 h-10 -ml-2 flex items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Open category menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="#top"
            onClick={() => {
              onSelectCategory('All');
              onSearchChange('');
            }}
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight uppercase select-none whitespace-nowrap"
          >
            <span className="text-[#111827]">FREE</span>
            <span className="text-[#DB2777]">SAMPLES</span>
          </a>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Toggle product search"
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="relative w-10 h-10 -mr-1 flex items-center justify-center rounded-lg text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label={`Open sample bag (${bagCount} items)`}
            >
              <ShoppingBag className="w-5 h-5" />
              {bagCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#DB2777] text-white font-mono-tabular text-[10px] font-bold flex items-center justify-center">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-gray-100 bg-gray-50/90 px-4 py-3">
            <div className="max-w-xl mx-auto relative">
              <Search
                className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search free samples (Sephora, Stanley, Gucci Flora, Laneige...)"
                aria-label="Search free samples"
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#DB2777]"
              />
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex"
          role="dialog"
          aria-modal="true"
          aria-label="Category Menu"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] bg-white h-full shadow-2xl p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-gray-100">
                <span className="font-display text-lg font-extrabold tracking-tight uppercase">
                  <span className="text-[#111827]">FREE</span>
                  <span className="text-[#DB2777]">SAMPLES</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-600 hover:bg-gray-100 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-6 space-y-1">
                <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Categories
                </div>
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        onSelectCategory(category);
                        setMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-pink-50 text-[#DB2777]'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 leading-relaxed">
              First-time visitors receive complimentary tracked shipping with zero card or subscription required.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
