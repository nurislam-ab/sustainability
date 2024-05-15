import React from 'react';
import './Products.css';

function Products() {
  return (
    <div className="products">
      <Sidebar />
      <div className="main-content">
        <Header />
        <ProductPage />
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">Telusio</div>
      <nav>
        <ul>
          <li>Product</li>
          <li>Simulation</li>
          <li>Material</li>
          <li>Help & Support</li>
          <li>Settings</li>
        </ul>
      </nav>
    </div>
  );
}

function Header() {
  return (
    <header className="header">
      <select className="company-select">
        <option>Company name</option>
      </select>
    </header>
  );
}

function ProductPage() {
  return (
    <div className="product-page">
      <h2>All products</h2>
      <div className="product-grid">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProductCard
            key={idx}
            name={idx < 4 ? "Labeling machine" : "Mercedes 300 SLR Uhlenhaut Coupé"}
          />
        ))}
      </div>
      <h2>Eco product simulation</h2>
      <div className="product-grid">
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProductCard
            key={idx}
            name={idx < 4 ? "Labeling machine" : "Mercedes 300 SLR Uhlenhaut Coupé"}
          />
        ))}
      </div>
    </div>
  );
}

function ProductCard({ name }) {
  return (
    <div className="product-card">
      <div className="product-image"></div>
      <h3>{name}</h3>
      <button className="btn">Product analysis</button>
      <button className="btn">Edit product</button>
    </div>
  );
}

export default Products;
