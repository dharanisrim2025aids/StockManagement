
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Categories() {

  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const API = 'http://localhost:3500/categories';

  // GET CATEGORIES
  const getCategories = async () => {
    try {
      const response = await axios.get(API);
      setCategories(response.data);
    } catch (error) {
      console.log(error);
      alert('Unable to connect to JSON Server');
    }
  };

  useEffect(() => {
    getCategories();
  }, []);

  // ADD CATEGORY
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Enter category name');
      return;
    }

    try {
      await axios.post(API, {
    name: name.trim(),
    description: description.trim(),
    id: Date.now().toString()
});
      alert('Category Added Successfully!');

      setName('');
      setDescription('');

      getCategories();

    } catch (error) {
      console.log(error);
      alert('Category not added');
    }
  };

  // DELETE CATEGORY
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      getCategories();
    } catch (error) {
      console.log(error);
      alert('Delete failed');
    }
  };

  return (
    <div>

      <h2>Category Management</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">
          Add Category
        </button>

      </form>

      <h3>Category List</h3>

      {categories.length === 0 ? (
        <p>No categories added yet. Add your first category!</p>
      ) : (

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.map(category => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>{category.description}</td>
                <td>
                  <button onClick={() => handleDelete(category.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      )}

    </div>
  );
}

export default Categories;
