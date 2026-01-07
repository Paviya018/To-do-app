import React from 'react';

const SearchBar = ({ searchTerm, onSearch }) => {
    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                type="text"
                placeholder="Search todos..."
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
                className="search-input"
            />
            {searchTerm && (
                <button
                    className="clear-search"
                    onClick={() => onSearch('')}
                    aria-label="Clear search"
                >
                    ✕
                </button>
            )}
        </div>
    );
};

export default SearchBar;
