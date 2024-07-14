import React, { useState, useEffect, useContext } from "react";
import styled from "styled-components";
import {
  Button,
  Select,
  Input,
  Table,
  Card,
  Row,
  Col,
  DatePicker,
  Space,
  Checkbox,
  message,
  Tag,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CloseOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../store/actions/productActions";
import { fetchProductCategories } from "../store/actions/productCategoryActions";
import { AdminContext } from "../AdminContext";
import ImagePlaceholder from "../assets/Placeholder.svg";
import { api } from "../utils/api";

const { Option } = Select;
const { Search } = Input;
const { RangePicker } = DatePicker;

const ViewSwitcher = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Container = styled.div`
  padding: 20px;
  background-color: #f9f9f9;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  background: #fff;
  padding: 0;
  align-items: center;
  color: #002766;

  border-radius: 5px;
`;

const RowContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  margin-top: 10px;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
`;

const SortLabel = styled.span`
  margin-right: 5px;
`;

const FilterLabel = styled.span`
  margin-right: 5px;
`;

const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const StyledTag = styled(Tag)`
  margin-top: -224px;
  margin-left: -25px;
  position: absolute;
  border: 0;
  padding: 5px 12px;
  background: #b4d36c !important;
  border-radius: 0;
  color: #ecf0f1 !important;
`;

const StyledRow = styled(Row)`
  margin-top: 30px;
`;

const ProductList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedCompanyId } = useContext(AdminContext);

  const { products: allProducts, loading: productsLoading } = useSelector(
    (state) => state.products
  );
  const { categories, loading: categoriesLoading } = useSelector(
    (state) => state.productCategories
  );

  const [products, setProductsState] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("date_modified_desc");
  const [dateRange, setDateRange] = useState([]);
  const [isListView, setIsListView] = useState(true);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchProductCategories());
  }, [dispatch]);

  useEffect(() => {
    setProductsState(allProducts);
    filterAndSortProducts();
  }, [
    allProducts,
    searchTerm,
    selectedCategory,
    sortOrder,
    dateRange,
    selectedCompanyId,
  ]);

  const filterAndSortProducts = () => {
    let result = [...allProducts];

    if (selectedCompanyId) {
      result = result.filter(
        (product) => product.company_id === selectedCompanyId
      );
    }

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
    setDateRange(dates || [null, null]);
  };

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedRowKeys(filteredProducts.map((product) => product.id));
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleSelectRow = (id) => {
    const newSelectedRowKeys = selectedRowKeys.includes(id)
      ? selectedRowKeys.filter((key) => key !== id)
      : [...selectedRowKeys, id];
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const handleClearSelection = () => {
    setSelectedRowKeys([]);
  };

  const handleRemoveSelection = (id) => {
    setSelectedRowKeys(selectedRowKeys.filter((key) => key !== id));
  };

  const handleBulkDelete = () => {
    const updatedProducts = allProducts.filter(
      (product) => !selectedRowKeys.includes(product.id)
    );
    dispatch({ type: "SET_PRODUCTS", payload: updatedProducts });
    setSelectedRowKeys([]);
    message.success("Selected products deleted successfully");
  };

  const handleDelete = async (productId) => {
    console.log("product id for delete", productId);
    try {
      await api.delete(`/products/${productId}`);
      message.success("Product and its components deleted successfully!");
    } catch (error) {
      message.error("Deletion failed.");
      console.error("Deletion Error:", error);
    }
  };

  const columns = [
    {
      title: <Checkbox onChange={(e) => handleSelectAll(e.target.checked)} />,
      dataIndex: "checkbox",
      render: (_, record) => (
        <Checkbox
          checked={selectedRowKeys.includes(record.id)}
          onChange={() => handleSelectRow(record.id)}
        />
      ),
    },
    { title: "Product Name", dataIndex: "name", key: "name" },
    { title: "Product Category", dataIndex: "category", key: "category" },
    { title: "Quantity", dataIndex: "quantity", key: "quantity" },
    { title: "Views", dataIndex: "views", key: "views" },
    { title: "Status", dataIndex: "status", key: "status" },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ marginRight: 10 }}
          >
            Edit
          </Button>
          <Button
            type="danger"
            icon={<DeleteOutlined />}
            onClick={() => handleRemoveSelection(record.id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader>
        <h1>Products</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate("/add-product")}
        >
          Add Product
        </Button>
      </PageHeader>

      <RowContainer>
        <ViewSwitcher>
          <Button
            icon={<UnorderedListOutlined />}
            onClick={() => setIsListView(true)}
          />
          <Button
            icon={<AppstoreOutlined />}
            onClick={() => setIsListView(false)}
          />
        </ViewSwitcher>
        <Search
          placeholder="Search products"
          onSearch={handleSearch}
          style={{ width: 200 }}
        />
      </RowContainer>

      <FiltersContainer>
        <div>
          <FilterLabel>Category:</FilterLabel>
          <Select
            defaultValue="all"
            style={{ width: 150 }}
            onChange={handleCategoryChange}
          >
            <Option value="all">All Categories</Option>
            {categories.map((category) => (
              <Option key={category.id} value={category.id}>
                {category.name}
              </Option>
            ))}
          </Select>
        </div>
        <div>
          <SortLabel>Sort by:</SortLabel>
          <Select
            defaultValue="date_modified_desc"
            style={{ width: 150 }}
            onChange={handleSortOrderChange}
          >
            <Option value="name_asc">Name Ascending</Option>
            <Option value="name_desc">Name Descending</Option>
            <Option value="date_created_asc">Date Created Ascending</Option>
            <Option value="date_created_desc">Date Created Descending</Option>
            <Option value="date_modified_asc">Date Modified Ascending</Option>
            <Option value="date_modified_desc">Date Modified Descending</Option>
          </Select>
        </div>
        <div>
          <FilterLabel>Date Created:</FilterLabel>
          <RangePicker onChange={handleDateRangeChange} />
        </div>
      </FiltersContainer>

      <Container>
        {isListView ? (
          <Table
            dataSource={filteredProducts}
            rowKey="id"
            columns={columns}
            pagination={false}
          />
        ) : (
          <StyledRow gutter={[16, 16]}>
            {filteredProducts.map((product) => (
              <Col key={product.id} span={8}>
                <Card
                  cover={
                    <ProductImage
                      src={
                        product.image
                          ? `${process.env.REACT_APP_BASE_URL}/uploads/${product.image}`
                          : ImagePlaceholder
                      }
                      alt={product.name}
                    />
                  }
                  actions={[
                    <Button
                      type="primary"
                      icon={<EditOutlined />}
                      style={{ marginRight: 10 }}
                      onClick={() => navigate(`/edit-product/${product.id}`)}
                    >
                      Edit
                    </Button>,
                    <Button
                      type="danger"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </Button>,
                  ]}
                >
                  <StyledTag>
                    {product.productCategory?.name ?? "No category"}{" "}
                  </StyledTag>
                  <Card.Meta title={product.name} />
                </Card>
              </Col>
            ))}
          </StyledRow>
        )}

        {selectedRowKeys.length > 0 && (
          <div className="footer">
            <p>
              {selectedRowKeys.length} item
              {selectedRowKeys.length > 1 ? "s" : ""} selected
              <Button type="link" onClick={() => setIsExpanded(!isExpanded)}>
                {isExpanded ? "Collapse" : "Expand"}
              </Button>
              <Button type="link" onClick={handleClearSelection}>
                Clear Selection
              </Button>
            </p>
            {isExpanded && (
              <div>
                <ul>
                  {products
                    .filter((product) => selectedRowKeys.includes(product.id))
                    .map((product) => (
                      <li key={product.id}>
                        {product.name}
                        <Button
                          type="link"
                          icon={<CloseOutlined />}
                          onClick={() => handleDelete(product.id)}
                        />
                      </li>
                    ))}
                </ul>
                <Button
                  type="danger"
                  icon={<DeleteOutlined />}
                  onClick={handleBulkDelete}
                >
                  Delete selected items
                </Button>
              </div>
            )}
          </div>
        )}
      </Container>
    </>
  );
};

export default ProductList;
