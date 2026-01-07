import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
    const isOverdue = todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

    const categoryColors = {
        work: '#6366f1',
        personal: '#ec4899',
        shopping: '#10b981',
        fitness: '#f59e0b',
        study: '#8b5cf6',
        other: '#64748b',
    };

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
            <div className="todo-checkbox">
                <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                    id={`todo-${todo.id}`}
                />
                <label htmlFor={`todo-${todo.id}`}></label>
            </div>

            <div className="todo-content">
                <h3 className="todo-title">{todo.title}</h3>
                <div className="todo-meta">
                    <span
                        className="todo-category"
                        style={{ backgroundColor: categoryColors[todo.category] || categoryColors.other }}
                    >
                        {todo.category}
                    </span>
                    {todo.dueDate && (
                        <span className={`todo-date ${isOverdue ? 'date-overdue' : ''}`}>
                            📅 {new Date(todo.dueDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                            })}
                        </span>
                    )}
                </div>
            </div>

            <button
                className="todo-delete"
                onClick={() => onDelete(todo.id)}
                aria-label="Delete todo"
            >
                🗑️
            </button>
        </div>
    );
};

export default TodoItem;
