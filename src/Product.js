
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Product() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [minStock, setMinStock] = useState('');
  const [description, setDescription] = useState('');

  const [editId, setEditId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const PRODUCT_API = 'http://localhost:3500/products';
  const CATEGORY_API = 'http://localhost:3500/categories';
  // GET PRODUCTS
  const getProducts = async () => {
    try {
      const response = await axios.get(PRODUCT_API);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // GET CATEGORIES
  const getCategories = async () => {
    try {
      const response = await axios.get(CATEGORY_API);
      setCategories(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
    getCategories();
  }, []);

  // CLEAR FORM
  const clearForm = () => {
    setName('');
    setCategoryId('');
    setPrice('');
    setQuantity('');
    setMinStock('');
    setDescription('');
    setEditId(null);
  };

  // ADD AND UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !categoryId || price === '' ||
        quantity === '' || minStock === '') {
      alert('Please fill all required fields');
      return;
    }

    if (Number(price) < 0 || Number(quantity) < 0 ||
        Number(minStock) < 0) {
      alert('Values cannot be negative');
      return;
    }

    const productData = {
    name: name.trim(),
    categoryId,
    price: Number(price),
    quantity: Number(quantity),
    minStock: Number(minStock),
    description,
    id: editId || Date.now().toString()
};

    try {
      if (editId) {
        await axios.put(`${PRODUCT_API}/${editId}`, productData);
        alert('Product Updated Successfully');
      } else {
        await axios.post(PRODUCT_API, productData);
        alert('Product Added Successfully');
      }

      clearForm();
      getProducts();

    } catch (error) {
      console.log(error);
      alert('Something went wrong');
    }
  };

  // EDIT
  const handleEdit = (product) => {
    setName(product.name);
    setCategoryId(String(product.categoryId));
    setPrice(product.price);
    setQuantity(product.quantity);
    setMinStock(product.minStock);
    setDescription(product.description || '');
    setEditId(product.id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete?')) {
      try {
        await axios.delete(`${PRODUCT_API}/${id}`);
        alert('Product Deleted Successfully');
        getProducts();
      } catch (error) {
        console.log(error);
      }
    }
  };

  // CATEGORY NAME
  const getCategoryName = (id) => {
    const category = categories.find(
      cat => String(cat.id) === String(id)
    );

    return category ? category.name : 'Unknown';
  };

  // SEARCH AND FILTER
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === '' ||
      String(product.categoryId) === filterCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>

      <h2>Product Management</h2>

      <h3>{editId ? 'Update Product' : 'Add New Product'}</h3>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <select
          value={categoryId}
          onChange={e => setCategoryId(e.target.value)}
        >
          <option value="">Select Category</option>

          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={e => setQuantity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Minimum Stock"
          value={minStock}
          onChange={e => setMinStock(e.target.value)}
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />

        <button type="submit">
          {editId ? 'Update Product' : 'Add Product'}
        </button>

        {editId && (
          <button type="button" onClick={clearForm}>
            Cancel
          </button>
        )}

      </form>

      <h3>Product List</h3>

      <input
        type="text"
        placeholder="Search Product"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <select
        value={filterCategory}
        onChange={e => setFilterCategory(e.target.value)}
      >
        <option value="">All Categories</option>

        {categories.map(category => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Minimum Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.length === 0 ? (
            <tr>
              <td colSpan="8">No Products Found</td>
            </tr>
          ) : (
            filteredProducts.map(product => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{getCategoryName(product.categoryId)}</td>
                <td>₹{product.price}</td>
                <td>{product.quantity}</td>
                <td>{product.minStock}</td>
                <td>
                  {Number(product.quantity) <= Number(product.minStock)
                    ? 'Low Stock'
                    : 'Available'}
                </td>
                <td>
                  <button onClick={() => handleEdit(product)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(product.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

    </div>
  );
}

export default Product;
