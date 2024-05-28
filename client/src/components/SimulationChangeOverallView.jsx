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

const { Option } = Select;
const { Title, Text } = Typography;

const SimulationChangeOverallView = ({
  product,
  selectedComponents,
  selectedMaterials,
}) => {
  const selectedProduct = product;

  const [originalComponents, setOriginalComponents] =
    useState(selectedComponents);
  const [components, setComponents] = useState(selectedComponents);
  let originalMaterials = selectedMaterials;
  const [materials, setMaterials] = useState(selectedMaterials);
  const [originalTotalMCFs, setOriginalTotalMCFs] = useState(0);
  const [totalMCFs, setTotalMCFs] = useState(null);

  useEffect(() => {
    // Uncomment these functions and use them once the API is ready
    // fetchComponentData();
    // fetchMaterialData();
    calculateMCF(originalComponents);
    setOriginalTotalMCFs(totalMCFs);
  }, []);

  // const fetchComponentData = async (productId) => {
  //   try {
  //     const response = await axios.get(`http://localhost:3001/api/products/${productId}/components`);
  //     setComponents(response.data);
  //   } catch (error) {
  //     console.error('Failed to fetch components', error);
  //   }
  // };

  // const fetchMaterialData = async () => {
  //   try {
  //     const response = await axios.get('http://localhost:3001/api/materials');
  //     setMaterials(response.data);
  //   } catch (error) {
  //     console.error('Failed to fetch materials', error);
  //   }
  // };

  const handleMaterialChange = (value, record) => {
    const selectedMaterial = originalMaterials.find(
      (material) => material.name === value
    );
    if (!selectedMaterial) {
      message.error("Selected material not found");
      return;
    }
    const newComponents = components.map((item) => {
      if (item.id === record.id) {
        return {
          ...item,
          material: selectedMaterial.name,
          mcf: selectedMaterial.mcf,
        };
      }
      return item;
    });
    setComponents(newComponents);
  };

  const calculateMCF = (components) => {
    // Group components by material
    const groupedComponents = components.reduce((groups, component) => {
      const key = component.material;
      if (!groups[key]) {
        groups[key] = [];
      }
      groups[key].push(component);
      return groups;
    }, {});

    // Calculate total MCF for each group
    const totalMCFs = {};
    for (const material in groupedComponents) {
      totalMCFs[material] = groupedComponents[material].reduce(
        (total, comp) => total + (comp.mcf * comp.quantity || 1),
        0
      );
    }
    setTotalMCFs(totalMCFs);
  };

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
      render: (text, record) => (
        <Text
          style={{
            color: record.material.includes("Recycled") ? "green" : "red",
          }}
        >
          {text}
        </Text>
      ),
    },
    {
      title: "Mcf (kg CO₂e)",
      dataIndex: "mcf",
      key: "mcf",
      render: (text, record) => (
        <span
          style={{
            color: record.material.includes("Recycled") ? "green" : "red",
          }}
        >
          {text} kg CO₂e{" "}
          {record.material.includes("Recycled") ? (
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
                  <Text>{item.material}</Text>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <p style={{ marginRight: "10px", marginLeft: "auto" }}>
                      {originalTotalMCFs} kg CO₂e
                    </p>

                    <Select
                      value={item.material}
                      style={{ width: 120 }}
                      onChange={(value) => handleMaterialChange(value, item)}
                    >
                      {originalMaterials.map((material) => (
                        <Option key={material.id} value={material.name}>
                          {material.name}
                        </Option>
                      ))}
                    </Select>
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
                  <Text>{item.material}</Text>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <p style={{ marginRight: "10px", marginLeft: "auto" }}>
                      {/* {totalMCFs[item.material]} kg CO₂e */}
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
