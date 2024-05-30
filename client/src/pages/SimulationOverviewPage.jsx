// src/pages/SimulationOverviewPage.jsx
import React, { useState, useEffect } from "react";
import { Card, Input, Select, Tag, Row, Col, Button, DatePicker } from "antd";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "moment";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const SimulationOverviewPage = () => {
  const [simulations, setSimulations] = useState([]);
  const [filteredSimulations, setFilteredSimulations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOrder, setSortOrder] = useState("name_asc");
  const [dateRange, setDateRange] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSimulations();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterAndSortSimulations();
  }, [searchTerm, selectedCategory, sortOrder, dateRange, simulations]);

  const fetchSimulations = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/simulations"); // Updated API endpoint
      setSimulations(response.data);
      setFilteredSimulations(response.data);
      console.log("Simulations", response.data);
    } catch (error) {
      console.error("Failed to fetch simulations", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:3001/api/categories"); // API endpoint for categories
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch categories", error);
    }
  };

  const filterAndSortSimulations = () => {
    let filtered = simulations;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(simulation =>
        simulation.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(simulation =>
        simulation.category === selectedCategory
      );
    }

    // Filter by date range
    if (dateRange.length === 2) {
      filtered = filtered.filter(simulation =>
        moment(simulation.date).isBetween(dateRange[0], dateRange[1])
      );
    }

    // Sort simulations
    switch (sortOrder) {
      case "name_asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name_desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "date_asc":
        filtered.sort((a, b) => moment(a.date).diff(b.date));
        break;
      case "date_desc":
        filtered.sort((a, b) => moment(b.date).diff(a.date));
        break;
      default:
        break;
    }

    setFilteredSimulations(filtered);
  };

  const handleSearch = value => {
    setSearchTerm(value);
  };

  const handleCategoryChange = value => {
    setSelectedCategory(value);
  };

  const handleSortOrderChange = value => {
    setSortOrder(value);
  };

  const handleDateRangeChange = dates => {
    setDateRange(dates);
  };

  const handleSimulationClick = id => {
    navigate(`/simulation/${id}`);
  };

  return (
    <div>
      <Card>
        <Row gutter={[16, 16]}>
          <Col span={6}>
            <Search
              placeholder="Search simulations"
              onSearch={handleSearch}
              style={{ width: "100%" }}
            />
          </Col>
          <Col span={6}>
            <Select
              placeholder="Select category"
              onChange={handleCategoryChange}
              style={{ width: "100%" }}
            >
              {categories.map(category => (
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
            >
              <Option value="name_asc">Name (A-Z)</Option>
              <Option value="name_desc">Name (Z-A)</Option>
              <Option value="date_asc">Date (Oldest first)</Option>
              <Option value="date_desc">Date (Newest first)</Option>
            </Select>
          </Col>
          <Col span={6}>
            <RangePicker onChange={handleDateRangeChange} style={{ width: "100%" }} />
          </Col>
        </Row>
      </Card>
      <div>
        {filteredSimulations.map(simulation => (
          <Card
            key={simulation.id}
            title={simulation.name}
            onClick={() => handleSimulationClick(simulation.id)}
          >
            <p>Category: {simulation.category}</p>
            <p>Date: {moment(simulation.date).format("YYYY-MM-DD")}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SimulationOverviewPage;