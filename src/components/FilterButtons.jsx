import React from 'react';

const FilterButtons = ({ filter, onFilterChange, todos }) => {
    const counts = {
        all: todos.length,
        active: todos.filter(todo => !todo.completed).length,
        completed: todos.filter(todo => todo.completed).length,
    };

    return (
        <div className="filter-buttons">
            <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => onFilterChange('all')}
            >
                All ({counts.all})
            </button>
            <button
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => onFilterChange('active')}
            >
                Active ({counts.active})
            </button>
            <button
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => onFilterChange('completed')}
            >
                Completed ({counts.completed})
            </button>
        </div>
    );
};

export default FilterButtons;
