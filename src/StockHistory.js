
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StockHistory() {

  const [products, setProducts] = useState([]);
  const [history, setHistory] = useState([]);

  const [productId, setProductId] = useState('');
  const [type, setType] = useState('IN');
  const [quantity, setQuantity] = useState('');
  const [remarks, setRemarks] = useState('');

  const PRODUCT_API = 'http://localhost:3500/products';
  const HISTORY_API = 'http://localhost:3500/stockHistory';
  const STOCK_UPDATE_API = 'http://localhost:3500/stock/update';

  // GET PRODUCTS
  const getProducts = async () => {
    try {
      const response = await axios.get(PRODUCT_API);
      setProducts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // GET STOCK HISTORY
  const getHistory = async () => {
    try {
      const response = await axios.get(HISTORY_API);
      setHistory(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
    getHistory();
  }, []);

  // STOCK IN / OUT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productId || !quantity || Number(quantity) <= 0) {
      alert('Please select product and enter valid quantity');
      return;
    }

    try {
      await axios.post(STOCK_UPDATE_API, {
        productId: productId,
        type: type,
        quantity: Number(quantity),
        remarks: remarks,
        id: Date.now().toString()
      });

      alert(`Stock ${type} Successful!`);

      setProductId('');
      setType('IN');
      setQuantity('');
      setRemarks('');

      getProducts();
      getHistory();

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || 'Stock update failed');
    }
  };

  return (
    <div>

      <h2>Stock Management</h2>

      <h3>Stock IN / OUT</h3>

      <form onSubmit={handleSubmit}>

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          <option value="">Select Product</option>

          {products.map(product => (
            <option key={product.id} value={product.id}>
              {product.name} (Available: {product.quantity})
            </option>
          ))}

        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="IN">Stock IN</option>
          <option value="OUT">Stock OUT</option>
        </select>

        <input
          type="number"
          placeholder="Enter Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />

        <button type="submit">
          Update Stock
        </button>

      </form>

      <h3>Current Product Stock</h3>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Available Quantity</th>
          </tr>
        </thead>

        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Stock History</h3>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Previous Stock</th>
            <th>New Stock</th>
            <th>Date</th>
            <th>Remarks</th>
          </tr>
        </thead>

        <tbody>
          {history.map(item => (
            <tr key={item.id}>
              <td>{item.productName}</td>
              <td>{item.type}</td>
              <td>{item.quantity}</td>
              <td>{item.previousStock}</td>
              <td>{item.newStock}</td>
              <td>{item.date}</td>
              <td>{item.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default StockHistory;
