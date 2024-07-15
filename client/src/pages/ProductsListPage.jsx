import React, { useState, useEffect, useContext, useRef } from "react";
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
  Layout,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  CloseOutlined,
  AppstoreOutlined,
  UnorderedListOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../store/actions/productActions";
import { fetchProductCategories } from "../store/actions/productCategoryActions";
import { AdminContext } from "../AdminContext";
import ImagePlaceholder from "../assets/Placeholder.svg";
import { api } from "../utils/api";
import {
  ButtonsWrapper,
  PageHeader,
  DeleteButton,
  FooterButton,
  FooterContainer,
  FooterContent,
  CollapseWrapper,
  ExpandedContent,
  ExpandedItem,
  ClpExpButton,
} from "../components/styledComponents";
import ImportModal from "../components/ImportModal";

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
  background-color: #fff;
`;

const FiltersContainer = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  background: #fff;
  padding: 15px 20px;
  color: #002766;
  border-radius: 5px;
  margin-bottom: 10px;
`;

const SortLabel = styled.span`
  margin-right: 5px;
`;

const FilterLabel = styled.span`
  margin-right: 5px;
`;

const ProductCard = styled(Card)`
  .ant-card-cover {
    margin-top: 0px;
    margin-inline-start: 0px;
    margin-inline-end: 0px;
  }
`;
const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

const ProductDeleteBtn = styled(Button)`
  background-color: #ff4d4f !important;
  color: #fff !important;

  &:hover {
    background-color: #fff !important;
    color: #ff4d4f !important;
    border-color: #ff4d4f !important;
  }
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
  const [importModalVisible, setImportModalVisible] = useState(false);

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
  const [isListView, setIsListView] = useState(false);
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

  const handleBulkDelete = async () => {
    try {
      await api.post("/products/bulk-delete", { ids: selectedRowKeys });
      message.success("Selected products deleted successfully");
      dispatch(fetchProducts()); // Refresh the product list
      setSelectedRowKeys([]);
    } catch (error) {
      message.error("Failed to delete selected products");
    }
  };

  const handleDelete = async (productId) => {
    console.log("product id for delete", productId);
    try {
      await api.delete(`/products/${productId}`);
      message.success("Product and its components deleted successfully!");
      dispatch(fetchProducts());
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
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            style={{ marginRight: 10 }}
            onClick={() => navigate(`/products/${record.id}`)}
          >
            View
          </Button>
          <ProductDeleteBtn
            type="danger"
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Delete
          </ProductDeleteBtn>
        </Space>
      ),
    },
  ];

  return (
    <Layout>
      <PageHeader>
        <h1>Products</h1>
        <ButtonsWrapper>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={() => setImportModalVisible(true)}
          >
            Import Products
          </Button>
        </ButtonsWrapper>
      </PageHeader>

      <FiltersContainer>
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
          style={{ width: 300 }}
        />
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
                <ProductCard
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
                      onClick={() => navigate(`/products/${product.id}`)}
                    >
                      View
                    </Button>,
                    <ProductDeleteBtn
                      type="danger"
                      icon={<DeleteOutlined />}
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </ProductDeleteBtn>,
                  ]}
                >
                  <StyledTag>
                    {product.productCategory?.name ?? "No category"}{" "}
                  </StyledTag>
                  <Card.Meta title={product.name} />
                </ProductCard>
              </Col>
            ))}
          </StyledRow>
        )}
        <ImportModal
          visible={importModalVisible}
          onClose={() => setImportModalVisible(false)}
          model="products"
          companyId={selectedCompanyId}
          onUploadSuccess={() => dispatch(fetchProducts())}
        />

        {selectedRowKeys.length > 0 && (
          <FooterContainer expanded={isExpanded}>
            <FooterContent>
              <FooterButton
                type="link"
                icon={<CloseOutlined />}
                onClick={handleClearSelection}
              >
                Clear selection
              </FooterButton>
              <CollapseWrapper>
                <span>Selected: {selectedRowKeys.length}</span>

                <DeleteButton
                  type="danger"
                  icon={<DeleteOutlined />}
                  onClick={handleBulkDelete}
                >
                  Delete selected items
                </DeleteButton>
                <ClpExpButton
                  type="link"
                  onClick={() => setIsExpanded(!isExpanded)}
                >
                  {isExpanded ? "Collapse" : "Expand"}
                </ClpExpButton>
              </CollapseWrapper>
            </FooterContent>
            {isExpanded && (
              <ExpandedContent>
                <ul>
                  {filteredProducts
                    .filter((product) => selectedRowKeys.includes(product.id))
                    .map((product) => (
                      <ExpandedItem key={product.id}>
                        {product.name}
                        <Button
                          type="link"
                          icon={<CloseOutlined />}
                          onClick={() => handleRemoveSelection(product.id)}
                        />
                      </ExpandedItem>
                    ))}
                </ul>
              </ExpandedContent>
            )}
          </FooterContainer>
        )}
      </Container>
    </Layout>
  );
};

export default ProductList;
