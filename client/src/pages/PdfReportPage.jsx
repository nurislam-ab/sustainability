//PdfReportPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Layout, Typography, Row, Col } from "antd";
import TelusioLogo from "../assets/Telusio.svg";
import { Link } from "react-router-dom";
import axios from "axios";
import WaterfallChartMaterials from "../components/WaterfallChartMaterials";
import WaterfallChartComponents from "../components/WaterfallChartComponents";
import "../css/PdfReportPage.css";

import { useDispatch } from "react-redux";

import { fetchSimulation } from "../store/actions/simulationActions";
import { api } from "../utils/api";

const { Header, Content } = Layout;
const { Title, Paragraph, Text } = Typography;
const currentDate = new Date().toLocaleDateString();

const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  return `${day}.${month}.${year}, ${hours}:${minutes}:${seconds}`;
};

const product = {
  id: 1,
  name: "Eco-friendly Water Bottle",
  category_id: 2,
  weight: 250,
  total_quantity_weight: 5000,
  quantity: 20,
  single_quantity_mcf: 0.5,
  mcf: 10,
  total_quantity_mcf: 200,
  is_lowest_hierarchy: false,
  material_id: 3,
  image: "path/to/image.jpg",
  productCategory: {
    name: "Bottles",
  },
  productMaterial: {
    name: "Recycled Plastic",
  },
  components: [
    {
      id: 101,
      name: "Cap",
      material_id: 4,
      weight: 25,
      total_quantity_weight: 500,
      quantity: 20,
      children: [],
      componentMaterial: {
        name: "Stainless Steel",
      },
    },
    {
      id: 102,
      name: "Body",
      material_id: 3,
      weight: 225,
      total_quantity_weight: 4500,
      quantity: 20,
      children: [],
      componentMaterial: {
        name: "Recycled Plastic",
      },
    },
  ],
};

// const simulation = {
//   D"id": 1,
//   D"product_id": 1,
//   D"simulation_name": "Eco-friendly Water Bottle - CO2 Simulation",
//   "total_emissions": 6597.48,
//   "emissions_per_unit": 5.43,
//   -->"calculation_method": "Activity-based",
//   -->"system_boundaries": "Cradle-to-Gate",
//   -->"emission_categories": "Scope 1 + 2, Purchased Goods (3.1)",
//   -->"reference_year": 2022,
//   D"calculated_on": currentDate,

//   D"client": "HAWE Hydraulik SE",
//   D"client_address": "Einsteinring 17, 85609 Aschheim/München",
//   D"client_website": "https://www.hawe.com"
// };

const LogoText = () => {
  return (
    <Link to="/products">
      <div className="logo">
        <img src={TelusioLogo} alt="Telusio Logo" />
      </div>
    </Link>
  );
};

const PdfReportPage = () => {
  const { simulation_id } = useParams();

  const [simulation, setSimulation] = useState(null);
  const [company, setCompany] = useState(null);
  const [formattedDate, setFormattedDate] = useState(null);
  const dispatch = useDispatch();

  const fetchSimulation = async () => {
    try {
      const response = await api.get(`/simulations/${simulation_id}`);
      setSimulation(response.data);
      if (response.data.company_id) {
        fetchCompany(response.data.company_id);
      }
    } catch (error) {
      console.error("Failed to fetch simulations", error);
    }
  };

  const fetchCompany = async (company_id) => {
    try {
      const response = await api.get(`/companies/${company_id}`);
      setCompany(response.data);
    } catch (error) {
      console.error("Failed to fetch company", error);
    }
  };

  useEffect(() => {
    fetchSimulation();
  }, [simulation_id]);

  useEffect(() => {
    if (simulation && company) {
      setFormattedDate(formatTimestamp(simulation.createdAt));
      document.querySelector(".data-loaded").classList.add("data-loaded");
    }
  }, [simulation, company]);

  if (!simulation || !company) {
    return (
      <Layout style={{ backgroundColor: "#fff" }}>
        <Header className="custom-header">
          <div className="trapezoid">
            <div className="logo-container">
              <LogoText />
              <img
                src="/path/to/telusio-logo.png"
                alt="Telusio Logo"
                className="logo"
              />
            </div>
          </div>
        </Header>
        <Content style={{ padding: "20px" }}>
          <div className="title-container">
            <Title level={1}>Loading...</Title>
          </div>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout style={{ backgroundColor: "#fff" }}>
      <Header className="custom-header">
        <div className="trapezoid">
          <div className="logo-container">
            <LogoText />
            <img
              src="/path/to/telusio-logo.png"
              alt="Telusio Logo"
              className="logo"
            />
          </div>
        </div>
      </Header>
      <Content style={{ padding: "20px" }}>
        <div className="title-container">
          <Title level={1}>Product Carbon Footprint Report</Title>
        </div>
        <div className="subheading-container">
          <Title level={2}>{simulation.client}</Title>

          <Title level={2}>{simulation.name}</Title>
        </div>

        <Row>
          <Col span={24}>
            <div className="centered-big-text">
              New PCF: {simulation.total_emissions}7246.50 kgCO2e
            </div>
            <div className="subheading-container">
              <Title level={5}>
                corresponds to {simulation.emissions_per_unit}8.72 kgCO2e / kg
                of the product
              </Title>
            </div>
          </Col>
        </Row>

        <div style={{ margin: "20px 0" }}>
          <WaterfallChartMaterials
            originalData={simulation.materialOriginalData}
            adjustedData={simulation.materialAdjustedData || []}
          />
        </div>
        <div className="paragraph-group">
          In the material view, the CO2 consumption is listed and sorted by
          material. The impact of replacing a material with a greener material
          of the same type can therefore be seen.
        </div>

        <div className="page-break">
          <div style={{ margin: "20px 0" }}>
            <WaterfallChartComponents
              originalData={simulation.componentOriginalData}
              adjustedData={simulation.componentAdjustedData || []}
            />
          </div>

          <div className="paragraph-group">
            In the component view, CO2 consumption is listed and sorted by
            component. The influence of replacing a material in a component with
            any material with a better CO2 balance can thus be recognized.
          </div>

          <div className="paragraph-group">
            <Row>
              <Col span={24}>
                <div className="info-row">
                  <div className="info-label">Calculation method:</div>
                  <div className="info-value">
                    Activity-based, following the GHG Protocol and ISO 14067
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-label">System boundaries:</div>
                  <div className="info-value">Cradle-to-Gate</div>
                </div>
                <div className="info-row">
                  <div className="info-label">Emission categories:</div>
                  <div className="info-value">
                    Internal emissions (Scope 1 + 2) and purchased goods (3.1)
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-label">Reference year:</div>
                  <div className="info-value">2022</div>
                </div>
                <div className="info-row">
                  <div className="info-label">Calculation created on:</div>
                  <div className="info-value">{formattedDate}</div>
                </div>
                <div className="info-row">
                  <div className="info-label">Calculated by:</div>
                  <div className="info-value">
                    Telusio GmbH, Clemensstraße 18, 80803 Munich
                  </div>
                </div>
                <div className="info-row">
                  <div className="info-label">On behalf of:</div>
                  <div className="info-value">
                    {company.name}, {company.address}: {""}
                    <a href="{company.website}">{company.website}</a>
                  </div>
                  <div className="data-loaded"></div>{" "}
                  {/* Added this element to indicate data is loaded */}
                </div>
              </Col>
            </Row>
          </div>

          <div className="page-break">
            <div className="paragraph-group">
              <Row>
                <Col span={24}>
                  <Paragraph>
                    The contracting company confirms that the calculation of CO₂
                    emissions was carried out in accordance with the "Greenhouse
                    Gas Protocol - Product Life Cycle Accounting and Reporting
                    Standard" (GHG Protocol) and ISO 14067. The calculation
                    follows the cradle-to-gate approach and includes emissions
                    along the supply chain from the extraction of raw materials,
                    through production, to the company's factory gate.
                  </Paragraph>
                  <Paragraph>
                    The calculation is based on a detailed parts list whose
                    entries were calculated using primary data where possible,
                    otherwise using secondary data. The underlying emission
                    factors come from scientifically recognized databases and
                    values from reference products. All relevant greenhouse
                    gases were considered, but CO2 equivalents (CO2e) were used
                    for better comparability.
                  </Paragraph>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default PdfReportPage;
