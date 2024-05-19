import React, { useState, useEffect } from 'react';
import { Table, Button, Input } from 'antd';
import CustomLayout from './Layout';

function MaterialsCategories() {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ Category_Name: '', Description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch('http://localhost:3000/api/material-categories');
    const data = await response.json();
    setCategories(data);
  };

  const addCategory = async () => {
    await fetch('http://localhost:3000/api/material-categories', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newCategory),
    });
    fetchCategories();
  };

  const deleteCategory = async (id) => {
    await fetch(`http://localhost:3000/api/material-categories/${id}`, {
      method: 'DELETE',
    });
    fetchCategories();
  };

  const isEditing = (record) => record.Category_ID === editingId;

  const edit = (record) => {
    setNewCategory({ Category_Name: record.Category_Name, Description: record.Description });
    setEditingId(record.Category_ID);
  };

  const save = async (id) => {
    await updateCategory(id);
    setEditingId(null);
  };

  const updateCategory = async (id) => {
    await fetch(`http://localhost:3000/api/material-categories/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newCategory),
    });
    fetchCategories();
  };

  const columns = [
    {
      title: 'Category ID',
      dataIndex: 'Category_ID',
      key: 'Category_ID',
    },
    {
      title: 'Category Name',
      dataIndex: 'Category_Name',
      key: 'Category_Name',
      render: (_, record) => {
        return isEditing(record) ? (
          <Input
            value={newCategory.Category_Name}
            onChange={(e) => setNewCategory({ ...newCategory, Category_Name: e.target.value })}
          />
        ) : (
          record.Category_Name
        );
      },
    },
    {
      title: 'Description',
      dataIndex: 'Description',
      key: 'Description',
      render: (_, record) => {
        return isEditing(record) ? (
          <Input
            value={newCategory.Description}
            onChange={(e) => setNewCategory({ ...newCategory, Description: e.target.value })}
          />
        ) : (
          record.Description
        );
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (text, record) => {
        const editable = isEditing(record);
        return editable ? (
          <span>
            <Button onClick={() => save(record.Category_ID)}>Update</Button>
            <Button onClick={() => setEditingId(null)}>Cancel</Button>
          </span>
        ) : (
          <span>
            <Button disabled={editingId !== null} onClick={() => edit(record)}>
              Edit
            </Button>
            <Button onClick={() => deleteCategory(record.Category_ID)}>Delete</Button>
          </span>
        );
      },
    },
  ];

  return (
    <CustomLayout>
      <div>
        <label>Add New Category</label>
        <Input
          placeholder="Category Name"
          value={newCategory.Category_Name}
          onChange={(e) => setNewCategory({ ...newCategory, Category_Name: e.target.value })}
        />
        <label>Description</label>
        <Input
          placeholder="Description"
          value={newCategory.Description}
          onChange={(e) => setNewCategory({ ...newCategory, Description: e.target.value })}
        />
        <Button onClick={addCategory}>Add Category</Button>
        <Table columns={columns} dataSource={categories} rowKey="Category_ID" />
      </div>
    </CustomLayout >
  );
};

export default MaterialsCategories;