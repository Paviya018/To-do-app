import React, { useState, useMemo, useCallback, useRef } from 'react';
import { useTheme } from './contexts/ThemeContext';
import useTodos from './hooks/useTodos';
import useKeyboard from './hooks/useKeyboard';
import AddTodoForm from './components/AddTodoForm';
import TodoItem from './components/TodoItem';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import DateFilter from './components/DateFilter';
import FilterButtons from './components/FilterButtons';
import Footer from './components/Footer';
import './App.css';

const CATEGORIES = [
    { value: 'work', label: 'Work', icon: '💼' },
    { value: 'personal', label: 'Personal', icon: '👤' },
    { value: 'shopping', label: 'Shopping', icon: '🛒' },
    { value: 'fitness', label: 'Fitness', icon: '💪' },
    { value: 'study', label: 'Study', icon: '📚' },
    { value: 'other', label: 'Other', icon: '📌' },
];

function App() {
    const { isDarkMode, toggleTheme } = useTheme();
    const { todos, addTodo, toggleTodo, deleteTodo, updateTodo } = useTodos();
    const [filter, setFilter] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [filterDate, setFilterDate] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const inputRef = useRef(null);

    // Keyboard shortcuts
    useKeyboard([
        {
            key: 'k',
            ctrl: true,
            callback: () => inputRef.current?.focus(),
        },
        {
            key: 'd',
            ctrl: true,
            callback: toggleTheme,
        },
    ]);

    // Filter and search logic with useMemo
    const filteredTodos = useMemo(() => {
        let result = todos;

        // Filter by completion status
        if (filter === 'active') {
            result = result.filter(todo => !todo.completed);
        } else if (filter === 'completed') {
            result = result.filter(todo => todo.completed);
        }

        // Filter by category
        if (selectedCategory !== 'all') {
            result = result.filter(todo => todo.category === selectedCategory);
        }

        // Filter by search term
        if (searchTerm) {
            result = result.filter(todo =>
                todo.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by date
        if (filterDate) {
            result = result.filter(todo => todo.dueDate === filterDate);
        }

        return result;
    }, [todos, filter, selectedCategory, searchTerm, filterDate]);

    // Handlers with useCallback
    const handleAddTodo = useCallback((title, category, dueDate) => {
        addTodo(title, category, dueDate);
    }, [addTodo]);

    const handleFilterChange = useCallback((newFilter) => {
        setFilter(newFilter);
    }, []);

    const handleCategoryChange = useCallback((category) => {
        setSelectedCategory(category);
    }, []);

    const handleSearch = useCallback((term) => {
        setSearchTerm(term);
    }, []);

    const handleDateChange = useCallback((date) => {
        setFilterDate(date);
    }, []);

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">
                        <span className="title-icon">✅</span>
                        Todo Master
                    </h1>
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle dark mode"
                    >
                        {isDarkMode ? '☀️' : '🌙'}
                    </button>
                </div>
            </header>

            <main className="app-main">
                <div className="container">
                    <AddTodoForm onAdd={handleAddTodo} focusRef={inputRef} />

                    <div className="controls">
                        <SearchBar searchTerm={searchTerm} onSearch={handleSearch} />
                        <FilterButtons
                            filter={filter}
                            onFilterChange={handleFilterChange}
                            todos={todos}
                        />
                    </div>

                    <div className="controls-row">
                        <DateFilter selectedDate={filterDate} onDateChange={handleDateChange} />
                        <CategoryFilter
                            categories={CATEGORIES}
                            selectedCategory={selectedCategory}
                            onSelectCategory={handleCategoryChange}
                            todos={todos}
                        />
                    </div>

                    <div className="todos-container">
                        {filteredTodos.length === 0 ? (
                            <div className="empty-state">
                                {searchTerm ? (
                                    <>
                                        <span className="empty-icon">🔍</span>
                                        <h3>No todos found</h3>
                                        <p>Try a different search term</p>
                                    </>
                                ) : todos.length === 0 ? (
                                    <>
                                        <span className="empty-icon">📝</span>
                                        <h3>No todos yet</h3>
                                        <p>Add your first todo to get started!</p>
                                    </>
                                ) : (
                                    <>
                                        <span className="empty-icon">🎯</span>
                                        <h3>No todos in this view</h3>
                                        <p>Try changing your filters</p>
                                    </>
                                )}
                            </div>
                        ) : (
                            <div className="todos-list">
                                {filteredTodos.map(todo => (
                                    <TodoItem
                                        key={todo.id}
                                        todo={todo}
                                        onToggle={toggleTodo}
                                        onDelete={deleteTodo}
                                        onUpdate={updateTodo}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}

export default App;
