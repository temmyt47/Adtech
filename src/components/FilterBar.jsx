import React from 'react';

const FilterBar = ({ categories, activeCategory, onFilterChange }) => {
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
                <button
                    key={category}
                    onClick={() => onFilterChange(category)}
                    className={`
            px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
            ${activeCategory === category
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                        }
          `}
                >
                    {category}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
