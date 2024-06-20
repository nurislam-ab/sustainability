import React, { Component } from 'react';
import { Table, Button, Input, Grid } from 'antd';
import CustomLayout from './Layout';
import ProductCard from './ProductCard';
//import './Products.css';

function Products() {
/*
   const [products, setProducts] = useState([]);
   const [newProduct, setNewProduct] = useState({ Product_Name: '', Description: '' });

   useEffect(() => {
     fetchProducts();
   }, []);

  const fetchProducts = async () => {
    const response = await fetch('http://localhost:3000/api/products');
    const data = await response.json();
    setProducts(data);
  }

  const addProduct = async () => {
    await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    });
    fetchProducts();
  }

  const deleteProduct = async (id) => {
    await fetch(`http://localhost:3000/api/products/${id}`, {
      method: 'DELETE',
    });
    fetchProducts();
  }

  const isEditing = (record) => record.Product_ID === editingId;

  const edit = (record) => {
    setNewProduct({ Product_Name: record.Product_Name, Description: record.Description });
    setEditingId(record.Product_ID);
  };

  const save = async (id) => {
    await updateProduct(id);
    setEditingId(null);
  };

  const updateProduct = async (id) => {
    await fetch(`http://localhost:3000/api/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newProduct),
    });
    fetchProducts();
  };

  */




  return (
    <CustomLayout>
      <h1>Products</h1>
      <div>

      </div>
    </CustomLayout>
  );
}


class ProductPage extends Component {
  render() {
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
}

export default Products;