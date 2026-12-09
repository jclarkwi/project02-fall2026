import React, { useState } from 'react';

export default function CreateTodo({ API_URL, onTodoCreated }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category_id, setCategory_id] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/todos`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title,
                description,
                completed: false,
                category_id,
            }),
        });

        if (response.ok && onTodoCreated) {
            onTodoCreated();
            setTitle('');
            setDescription('');
            setCategory_id('');
        }
    }

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <input
                type="number"
                placeholder="Category ID"
                value={category_id}
                onChange={(e) => setCategory_id(e.target.value)}
            />
            <button type="submit">Create TODO</button>
            <div className="side-note">
                The todo list will automatically update after creating a new
                todo!
            </div>
        </form>
    );
}
