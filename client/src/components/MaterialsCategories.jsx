import React, { useState, useEffect } from 'react';

function MaterialsCategories() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ Category_Name: '', Description: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch('/api/material-categories');
    const data = await response.json();
    setCategories(data);
  };

  const addCategory = async () => {
    await fetch('/api/material-categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newCategory),
    });
    fetchCategories();
  };

  const updateCategory = async (id) => {
    const updatedCategory = categories.find((category) => category.Category_ID === id);
    await fetch(`/api/material-categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedCategory),
    });
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    await fetch(`/api/material-categories/${id}`, {
      method: 'DELETE',
    });
    fetchCategories();
  };

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Category ID</th>
            <th>Category Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.Category_ID}>
              <td>{category.Category_ID}</td>
              <td>{category.Category_Name}</td>
              <td>{category.Description}</td>
              <td>
                <button onClick={() => updateCategory(category.Category_ID)}>Update</button>
                <button onClick={() => deleteCategory(category.Category_ID)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        <input
          type="text"
          placeholder="Category Name"
          onChange={(e) => setNewCategory({ ...newCategory, Category_Name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          onChange={(e) => setNewCategory({ ...newCategory, Description: e.target.value })}
        />
        <button onClick={addCategory}>Add</button>
      </div>
    </div>
  );
}

export default MaterialsCategories;