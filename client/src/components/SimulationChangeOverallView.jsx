import React, { useState, useEffect } from "react";
import {
  Select,
  Button,
  Card,
  Table,
  Typography,
  message,
  Radio,
  Col,
  Row,
} from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import SimulationPcfOverviewCard from "../components/SimulationPcfOverviewCard";
import { fetchComponentData, fetchMaterialData } from "../utils/api";
import { calculateMCF } from "../utils/cfCalculation";

const { Option } = Select;
const { Title, Text } = Typography;

const SimulationChangeOverallView = ({
  product,
  productComponents,
  productMaterials,
}) => {
  const [selectedProduct, setSelectedProduct] = useState(product);
  const [originalComponents, setOriginalComponents] =
    useState(productComponents);
  const [components, setComponents] = useState(productComponents);
  let originalMaterials = productMaterials;
  const [materials, setMaterials] = useState(productMaterials);
  const [originalTotalMCFs, setOriginalTotalMCFs] = useState(null);
  const [totalMCFs, setTotalMCFs] = useState(null);

  useEffect(() => {
    if (selectedProduct) {
      const initialMCFs = calculateMCF(components);
      setOriginalTotalMCFs(initialMCFs);
      setTotalMCFs(initialMCFs);
      console.log("Fetched data", components);
    }
  }, []);

  const columnsOriginal = [
    { title: "Part name", dataIndex: "name", key: "name" },
    {
      title: "Material",
      dataIndex: "material",
      key: "material",
      render: (text, record) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              height: "10px",
              width: "10px",
              backgroundColor: "green",
              borderRadius: "50%",
              display: "inline-block",
              marginRight: "10px",
            }}
          ></div>

          <Text>{text}</Text>
        </div>
      ),
    },
    {
      title: "Mcf (kg CO₂e)",
      dataIndex: "mcf",
      key: "mcf",
      render: (text, record) => <div>{text} kg CO₂e </div>,
    },
  ];

  const columnsSimulation = [
    { title: "Part name", dataIndex: "name", key: "name" },
    {
      title: "Material",
      dataIndex: "material",
      key: "material",
      render: (text, record) => <Text>{text}</Text>,
    },
    {
      title: "Mcf (kg CO₂e)",
      dataIndex: "mcf",
      key: "mcf",
      render: (text, record) => (
        <span>
          {text} kg CO₂e{" "}
          {record.material ? (
            <div
              style={{
                border: "1px solid",
                borderRadius: "50%",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                width: "17px",
                height: "17px",
              }}
            >
              <ArrowUpOutlined
                style={{
                  width: "12px",
                }}
              />
            </div>
          ) : (
            <div
              style={{
                border: "1px solid",
                borderRadius: "50%",
                display: "inline-flex",
                justifyContent: "center",
                alignItems: "center",
                width: "17px",
                height: "17px",
              }}
            >
              <ArrowDownOutlined
                style={{
                  width: "12px",
                }}
              />
            </div>
          )}
        </span>
      ),
    },
  ];

  return (
    <div>
      <Row gutter={24} style={{ width: "100%", margin: "0px" }}>
        <Col
          span={11.9}
          style={{
            width: "49%",
            padding: "0px",
            marginRight: "20px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            borderRadius: "8px",
          }}
        >
          <Card bordered={false} style={{ height: "100%" }}>
            <SimulationPcfOverviewCard
              product={selectedProduct}
              selectedComponents={components}
            />
            <Card
              title="Material Carbon Footprint"
              style={{ marginBottom: 20 }}
            >
              {components.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                  }}
                >
                  <Text>{item.name}</Text>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <p style={{ marginRight: "10px", marginLeft: "auto" }}>
                      {/* {originalTotalMCFs[item.name]} */}
                      kg CO₂e
                    </p>
                  </div>
                </div>
              ))}
            </Card>
            <Table
              columns={columnsOriginal}
              dataSource={components}
              pagination={false}
            />
          </Card>
        </Col>
        <Col
          span={11.9}
          style={{
            width: "49%",
            padding: "0px",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
            borderRadius: "8px",
          }}
        >
          <Card bordered={false} style={{ height: "100%" }}>
            <SimulationPcfOverviewCard
              product={selectedProduct}
              selectedComponents={components}
            />
            <Card
              title="Material Carbon Footprint"
              style={{ marginBottom: 20 }}
            >
              {components.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "10px",
                  }}
                >
                  <Text>{item.name}</Text>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <p style={{ marginRight: "10px", marginLeft: "auto" }}>
                      {/* {totalMCFs || totalMCFs[item.material] == null
                        ? 0
                        : totalMCFs[item.material]} */}
                      kg CO₂e
                    </p>
                  </div>
                </div>
              ))}
            </Card>
            <Table
              columns={columnsSimulation}
              dataSource={components}
              pagination={false}
            />
            <Button
              type="primary"
              danger
              ghost
              style={{
                bottom: "0",
                left: "50%",
                transform: "translateX(-50%)",
                marginTop: "20px",
              }}
            >
              Delete simulation
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default SimulationChangeOverallView;
