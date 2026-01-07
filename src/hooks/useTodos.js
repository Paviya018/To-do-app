import { useCallback } from 'react';
import useLocalStorage from './useLocalStorage';

const useTodos = () => {
    const [todos, setTodos] = useLocalStorage('todos', []);

    const addTodo = useCallback((title, category, dueDate) => {
        const newTodo = {
            id: Date.now().toString(),
            title,
            category,
            dueDate,
            completed: false,
            createdAt: new Date().toISOString(),
        };
        setTodos(prev => [newTodo, ...prev]);
    }, [setTodos]);

    const toggleTodo = useCallback((id) => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }, [setTodos]);

    const deleteTodo = useCallback((id) => {
        setTodos(prev => prev.filter(todo => todo.id !== id));
    }, [setTodos]);

    const updateTodo = useCallback((id, updates) => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === id ? { ...todo, ...updates } : todo
            )
        );
    }, [setTodos]);

    return {
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        updateTodo,
    };
};

export default useTodos;
