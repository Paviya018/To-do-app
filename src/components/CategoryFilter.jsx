import React from 'react';

const CategoryFilter = ({ categories, selectedCategory, onSelectCategory, todos }) => {
    const getCategoryCount = (category) => {
        if (category === 'all') return todos.length;
        return todos.filter(todo => todo.category === category).length;
    };

    return (
        <div className="category-filter dropdown-container">
            <select
                className="filter-dropdown"
                value={selectedCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
            >
                <option value="all">📂 All Categories ({getCategoryCount('all')})</option>
                {categories.map(category => (
                    <option key={category.value} value={category.value}>
                        {category.icon} {category.label} ({getCategoryCount(category.value)})
                    </option>
                ))}
            </select>
        </div>
    );
};

export default CategoryFilter;
