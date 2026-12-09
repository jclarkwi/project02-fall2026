import React, { useState } from 'react';

export default function CreateCategory({ API_URL, onCategoryCreated }) {
    const [name, setName] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        const response = await fetch(`${API_URL}/categories`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name }),
        });

        if (response.ok && onCategoryCreated) {
            onCategoryCreated();
            setName('');
        }
    }

    return (
        <form className="form-container" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Category Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />
            <button type="submit">Create Category</button>
            <div className="side-note">
                The category list will automatically update after creating a new
                category!
            </div>
        </form>
    );
}
