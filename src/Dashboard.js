
import React from 'react';

function Dashboard({ products, categories }) {

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

  const totalCategories = categories.length;

  const inventoryValue = products.reduce(
    (total, product) =>
      total + Number(product.price || 0) * Number(product.quantity || 0),
    0
  );

  const lowStockProducts = products.filter(
    product =>
      Number(product.quantity) > 0 &&
      Number(product.quantity) <= Number(product.minStock)
  );

  const outOfStockProducts = products.filter(
    product => Number(product.quantity) === 0
  );

  return (
    <div className="dashboard">

      <h2>Dashboard Overview</h2>

      {/* DASHBOARD CARDS */}
      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Products</h3>
          <h2>{totalProducts}</h2>
        </div>

        <div className="card">
          <h3>Total Stock</h3>
          <h2>{totalStock}</h2>
        </div>

        <div className="card">
          <h3>Total Categories</h3>
          <h2>{totalCategories}</h2>
        </div>

        <div className="card">
          <h3>Inventory Value</h3>
          <h2>₹{inventoryValue.toLocaleString('en-IN')}</h2>
        </div>

      </div>

      {/* LOW STOCK ALERTS */}
      <div className="low-stock-section">

        <h3>Low Stock Alerts</h3>

        {lowStockProducts.length === 0 ? (
          <p>No Low Stock Products</p>
        ) : (

          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Available Stock</th>
                <th>Minimum Stock</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {lowStockProducts.map(product => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.quantity}</td>
                  <td>{product.minStock}</td>
                  <td>
                    <span className="low-stock-badge">
                      Low Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        )}

      </div>

      {/* OUT OF STOCK ALERTS */}
      <div className="low-stock-section">

        <h3>Out of Stock Alerts</h3>

        {outOfStockProducts.length === 0 ? (
          <p>No Out of Stock Products</p>
        ) : (

          <table>
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Quantity</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {outOfStockProducts.map(product => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.quantity}</td>
                  <td>
                    <span className="out-stock-badge">
                      Out of Stock
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        )}

      </div>

      {/* CATEGORY SUMMARY */}
      <div className="low-stock-section">

        <h3>Category Summary</h3>

        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Total Products</th>
            </tr>
          </thead>

          <tbody>
            {categories.map(category => {

              const count = products.filter(
                product =>
                  String(product.categoryId) === String(category.id)
              ).length;

              return (
                <tr key={category.id}>
                  <td>{category.name}</td>
                  <td>{count}</td>
                </tr>
              );

            })}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Dashboard;
