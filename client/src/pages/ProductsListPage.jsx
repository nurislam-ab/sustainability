// src/pages/ProductList.jsx
import React, { useState, useEffect } from "react";
import { Card, Input, Select, Tag, Row, Col, Button, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "moment";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const ProductListPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("name_asc");
  const [dateRange, setDateRange] = useState([]);
  const navigate = useNavigate();

  const apiUrl = process.env.REACT_APP_API_URL;
  const baseUrl = process.env.REACT_APP_BASE_URL;

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterAndSortProducts();
  }, [searchTerm, selectedCategory, sortOrder, dateRange, products]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${apiUrl}/products`);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${apiUrl}/product-categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    }
  };

  const filterAndSortProducts = () => {
    let result = [...products];

    if (searchTerm) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      result = result.filter(
        (product) => product.category_id === selectedCategory
      );
    }

    if (dateRange.length === 2) {
      const [start, end] = dateRange;
      result = result.filter((product) =>
        moment(product.createdAt).isBetween(start, end, "day", "[]")
      );
    }

    result.sort((a, b) => {
      switch (sortOrder) {
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "name_desc":
          return b.name.localeCompare(a.name);
        case "date_created_asc":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "date_created_desc":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "date_modified_asc":
          return new Date(a.updatedAt) - new Date(b.updatedAt);
        case "date_modified_desc":
          return new Date(b.updatedAt) - new Date(a.updatedAt);
        default:
          return 0;
      }
    });

    setFilteredProducts(result);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
  };

  const handleSortOrderChange = (value) => {
    setSortOrder(value);
  };

  const handleDateRangeChange = (dates) => {
    setDateRange(dates);
  };

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Search
            placeholder="Search products"
            onSearch={handleSearch}
            enterButton
          />
        </Col>
        <Col span={6}>
          <Select
            placeholder="Filter by category"
            onChange={handleCategoryChange}
            style={{ width: "100%" }}
          >
            <Option value={null}>All Categories</Option>
            {categories.map((category) => (
              <Option key={category.id} value={category.id}>
                {category.name}
              </Option>
            ))}
          </Select>
        </Col>
        <Col span={6}>
          <Select
            placeholder="Sort by"
            onChange={handleSortOrderChange}
            style={{ width: "100%" }}
            defaultValue="name_asc"
          >
            <Option value="name_asc">Name Ascending</Option>
            <Option value="name_desc">Name Descending</Option>
            <Option value="date_created_asc">Date Created Ascending</Option>
            <Option value="date_created_desc">Date Created Descending</Option>
            <Option value="date_modified_asc">Date Modified Ascending</Option>
            <Option value="date_modified_desc">Date Modified Descending</Option>
          </Select>
        </Col>
        <Col span={6}>
          <RangePicker
            onChange={handleDateRangeChange}
            style={{ width: "100%" }}
          />
        </Col>
      </Row>
      <Row gutter={16}>
        {filteredProducts.map((product) => (
          <Col span={8} key={product.id}>
            <Card
              hoverable
              cover={
                <img
                  alt={product.name}
                  src={`${baseUrl}/uploads/${product.image}`}
                />
              }
              onClick={() => navigate(`/products/${product.id}`)}
            >
              <Card.Meta
                title={product.name}
                description={
                  <>
                    <Tag>{product.productCategory?.name ?? "No category"}</Tag>
                    <div>{`${product.name}`}</div>
                  </>
                }
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ProductListPage;
