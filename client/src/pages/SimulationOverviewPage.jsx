import React, { useState, useEffect, useContext } from "react";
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
  Typography,
} from "antd";
import { useNavigate } from "react-router-dom";
import { AdminContext } from "../AdminContext";

import moment from "moment";
import GeneratePdfButton from "../components/GeneratePdfButton";
import { api } from "../utils/api";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { Header, Content } = Layout;
const { Title } = Typography;

const SimulationOverviewPage = () => {
  const [simulations, setSimulations] = useState([]);
  const [filteredSimulations, setFilteredSimulations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("name_asc");
  const [dateRange, setDateRange] = useState([]);
  const [loading, setLoading] = useState(true);

  const { selectedCompanyId } = useContext(AdminContext);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSimulations();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterAndSortSimulations();
  }, [
    searchTerm,
    selectedCategory,
    sortOrder,
    dateRange,
    simulations,
    selectedCompanyId,
  ]);

  const fetchSimulations = async () => {
    setLoading(true);
    try {
      const response = await api.get("/simulations");
      setSimulations(response.data);
      setFilteredSimulations(response.data);
    } catch (error) {
      console.error("Failed to fetch simulations", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await api.get("/product-categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  const filterAndSortSimulations = () => {
    let result = [...simulations];

    if (selectedCompanyId) {
      result = result.filter(
        (simulation) => simulation.company_id === selectedCompanyId
      );
    }

    if (searchTerm) {
      result = result.filter((simulation) =>
        simulation.product.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      result = result.filter(
        (simulation) => simulation.product.category_id === selectedCategory
      );
    }

    if (dateRange.length === 2) {
      const [start, end] = dateRange;
      result = result.filter((simulation) =>
        moment(simulation.createdAt).isBetween(start, end, "day", "[]")
      );
    }

    result.sort((a, b) => {
      const nameA = a.product.name || ""; // Ensure name is defined
      const nameB = b.product.name || ""; // Ensure name is defined

      switch (sortOrder) {
        case "name_asc":
          return nameA.localeCompare(nameB);
        case "name_desc":
          return nameB.localeCompare(nameA);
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

    setFilteredSimulations(result);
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
      <Header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Eco Product Simulation</h1>
        <Button type="primary" onClick={() => navigate("/simulation")}>
          Add Simulation
        </Button>
      </Header>

      <Content style={{ padding: "20px" }}>
        {loading ? (
          <div className="title-container">
            <Title level={1}>Loading...</Title>
          </div>
        ) : simulations.length === 0 ? (
          <div className="title-container">
            <Title level={1}>No simulations yet, please create one</Title>
          </div>
        ) : (
          <div className="simulation-list">
            <Row gutter={16} style={{ marginBottom: 16 }}>
              <Col span={6}>
                <Search
                  placeholder="Search simulations"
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
                  <Option value="date_created_asc">
                    Date Created Ascending
                  </Option>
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

            <Row gutter={16}>
              {filteredSimulations.map((simulation) => (
                <Col span={8} key={simulation.id}>
                  <Card
                    hoverable
                    cover={
                      <img
                        alt={simulation.product.name}
                        src={`${process.env.REACT_APP_BASE_URL}/uploads/${simulation.product.image}`}
                      />
                    }
                    onClick={() => navigate(`/simulations/${simulation.id}`)}
                  >
                    <Card.Meta
                      title={simulation.name}
                      description={
                        <>
                          <Tag>
                            {simulation.product.productCategory?.name ??
                              "No category"}
                          </Tag>
                          {/* <Button onClick={() => navigate(`/simulations/${simulation.id}/edit`)}>Edit Simulation</Button> */}
                          <GeneratePdfButton
                            id={simulation.id}
                            simulationName={simulation.name}
                          />
                        </>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Content>
    </Layout>
  );
};

export default SimulationOverviewPage;
