import React, { useRef } from 'react';
import { useForm } from 'react-hook-form';

const AddTodoForm = ({ onAdd, focusRef }) => {
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const onSubmit = (data) => {
        onAdd(data.title, data.category, data.dueDate);
        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="add-todo-form">
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Add a new todo... (Ctrl+K to focus)"
                    {...register('title', {
                        required: 'Title is required',
                        minLength: {
                            value: 3,
                            message: 'Title must be at least 3 characters'
                        }
                    })}
                    className={errors.title ? 'error' : ''}
                />
                {errors.title && <span className="error-message">{errors.title.message}</span>}
            </div>

            <div className="form-row">
                <div className="form-group">
                    <select
                        {...register('category', { required: 'Category is required' })}
                        className={errors.category ? 'error' : ''}
                    >
                        <option value="">Select Category</option>
                        <option value="work">💼 Work</option>
                        <option value="personal">👤 Personal</option>
                        <option value="shopping">🛒 Shopping</option>
                        <option value="fitness">💪 Fitness</option>
                        <option value="study">📚 Study</option>
                        <option value="other">📌 Other</option>
                    </select>
                    {errors.category && <span className="error-message">{errors.category.message}</span>}
                </div>

                <div className="form-group">
                    <input
                        type="date"
                        {...register('dueDate')}
                        min={new Date().toISOString().split('T')[0]}
                    />
                </div>

                <button type="submit" className="btn-add">
                    ➕ Add Todo
                </button>
            </div>
        </form>
    );
};

export default AddTodoForm;
