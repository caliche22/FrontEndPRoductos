import React from 'react';

const SearchBar = ({ searchTerm, setSearchTerm, categoryFilter, setCategoryFilter, categories }) => {
    const containerClasses = "flex flex-col md:flex-row gap-[15px] md:gap-[20px] mb-[30px] bg-white p-[15px] md:p-[20px] rounded-[8px] shadow-sm";
    const groupClasses = "flex flex-col flex-1";
    const labelClasses = "text-sm font-medium text-gray-700";
    const inputClasses = "w-full p-4 border-2 border-solid border-gray-400 rounded-lg mt-2 bg-white text-gray-900 shadow-inner focus:outline-none focus:ring-4 focus:ring-[#ed0722]/20 focus:border-[#ed0722] transition-all block placeholder:text-gray-500";
    const selectClasses = "w-full p-4 border-2 border-solid border-gray-400 rounded-lg mt-2 bg-white text-gray-900 shadow-inner focus:outline-none focus:ring-4 focus:ring-[#ed0722]/20 focus:border-[#ed0722] transition-all block cursor-pointer";

    return (
        <div className={containerClasses}>
            <div className={groupClasses}>
                <label htmlFor="search-input" className={labelClasses}>Buscar productos:</label>
                <input
                    id="search-input"
                    type="text"
                    placeholder="Ej. Tarjeta de crédito..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    aria-label="Buscar por nombre"
                    className={inputClasses}
                />
            </div>
            <div className={groupClasses}>
                <label htmlFor="category-select" className={labelClasses}>Categoría:</label>
                <select
                    id="category-select"
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    aria-label="Filtrar por categoría"
                    className={selectClasses}
                >
                    <option value="All">Todas</option>
                    {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default SearchBar;
