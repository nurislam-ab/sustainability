import React, { useEffect, useState, useContext } from "react";
import {
  Layout,
  Card,
  Input,
  Select,
  Tag,
  Row,
  Col,
  Button,
  DatePicker,
} from "antd";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../store/actions/productActions";
import { fetchProductCategories } from "../store/actions/productCategoryActions";
import moment from "moment";
import styled from "styled-components";
import ImagePlaceholder from "../assets/Placeholder.svg";
import { AdminContext } from "../AdminContext";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { Header, Content } = Layout;

const ProductsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-evenly;
  margin-top: 2rem;
`;

const ProductCol = styled.div`
  width: calc(33.3333% - 25px);
  margin-bottom: 1rem;

  img {
    object-fit: contain;
    height: 200px;
  }
`;

const ProductListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedCompanyId } = useContext(AdminContext);

  const { products, loading: productsLoading } = useSelector(
    (state) => state.products
  );
  const { categories, loading: categoriesLoading } = useSelector(
    (state) => state.productCategories
  );

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("name_asc");
  const [dateRange, setDateRange] = useState([]);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchProductCategories());
  }, [dispatch]);

  useEffect(() => {
    filterAndSortProducts();
  }, [
    searchTerm,
    selectedCategory,
    sortOrder,
    dateRange,
    products,
    selectedCompanyId,
  ]);

  const filterAndSortProducts = () => {
    let result = [...products];

    // if (selectedCompanyId) {
    //   result = result.filter(
    //     (product) => product.company_id === selectedCompanyId
    //   );
    // }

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
    <Layout>
      <Header>
        <h1>Products</h1>
      </Header>
      <Content>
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
                loading={categoriesLoading}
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
                <Option value="date_created_desc">
                  Date Created Descending
                </Option>
                <Option value="date_modified_asc">
                  Date Modified Ascending
                </Option>
                <Option value="date_modified_desc">
                  Date Modified Descending
                </Option>
              </Select>
            </Col>
            <Col span={6}>
              <RangePicker
                onChange={handleDateRangeChange}
                style={{ width: "100%" }}
              />
            </Col>
          </Row>
          <ProductsRow>
            {filteredProducts.map((product) => (
              <ProductCol span={8} key={product.id}>
                <Card
                  hoverable
                  cover={
                    <img
                      alt={product.name}
                      src={
                        product.image
                          ? `${process.env.REACT_APP_BASE_URL}/uploads/${product.image}`
                          : ImagePlaceholder
                      }
                    />
                  }
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  <Card.Meta
                    title={product.name}
                    description={
                      <>
                        <Tag>
                          {product.productCategory?.name ?? "No category"}
                        </Tag>
                        <div>{`${product.name}`}</div>
                      </>
                    }
                  />
                </Card>
              </ProductCol>
            ))}
          </ProductsRow>
        </div>
      </Content>
    </Layout>
  );
};

export default ProductListPage;
