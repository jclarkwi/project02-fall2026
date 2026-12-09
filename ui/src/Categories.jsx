import React, { useState, useEffect } from 'react';

export default function Categories({ API_URL, refreshTrigger }) {
    const [categoryList, setCategoryList] = useState([]);

    async function fetchCategories() {
        const response = await fetch(`${API_URL}/categories`);
        const data = await response.json();
        setCategoryList(data);
    }

    useEffect(() => {
        fetchCategories();
    }, [refreshTrigger]);

    async function deleteCategory(categoryId) {
        await fetch(`${API_URL}/categories/${categoryId}`, {
            method: 'DELETE',
        });
        // Refresh the list to show the category is gone
        fetchCategories();
    }

    return (
        <div className="categories-container">
            <ul>
                {categoryList.map((category) => (
                    <li key={category.id}>
                        <div>{category.name}</div>
                        <button onClick={() => deleteCategory(category.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
