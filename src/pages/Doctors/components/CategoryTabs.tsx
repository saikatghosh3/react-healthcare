import React from 'react';

interface CategoryTabsProps {
  categories: Array<{ name: string; count: number }>;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <div>
      <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-slate-400">
        Filter by specialty
      </p>

      <div className="relative">
        <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {categories.map(({ name, count }) => {
            const isActive = selectedCategory === name;
            return (
              <button
                key={name || 'all'}
                onClick={() => onSelectCategory(name)}
                className={`group inline-flex shrink-0 snap-start items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-[0.8rem] font-semibold transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-card'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:-translate-y-0.5 hover:bg-blue-50 hover:ring-blue-200'
                }`}
              >
                {name === '' ? 'All Specialists' : name}
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.7rem] font-bold transition-colors sm:text-xs ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-700'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden"
        />
      </div>
    </div>
  );
};
