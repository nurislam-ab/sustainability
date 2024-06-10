import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Tree,
  Button,
  message,
  Row,
  Col,
  Layout,
  Card,
  Typography,
} from "antd";
import {
  DownOutlined,
  UpOutlined,
  MinusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";

import "../css/SimulationPage.css"; // Ensure this path matches your project structure
import SimulationHeader from "./SimulationHeader";
import SimulationChart from "./SimulationChart"; // Ensure this path matches your project structure
import SimulationPcfOverviewCard from "./SimulationPcfOverviewCard";
import ModalChooseMaterial from "./ModalChooseMaterial";

const { Header, Content } = Layout;
const { Title } = Typography;

const SimulationChangeOverallView = ({ product }) => {
  const [components, setComponents] = useState([]);
  const [expandedKeys, setExpandedKeys] = useState([]);
  const [selectedView, setSelectedView] = useState("tableView");
  const [isChooseModalOpen, setChooseModalOpen] = useState(false);
  const [productMaterials, setProductMaterials] = useState([]);
  const [adjustedProductMaterials, setAdjustedProductMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState([]);
  const [adjustedComponents, setAdjustedComponents] = useState({});
  const [totalMCFOriginal, setTotalMCFOriginal] = useState(0);
  const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0);

  useEffect(() => {
    fetchProductComponents(product.id);
    fetchProductMaterials(product.id);
    calculateTotalMCF();
  }, [product.id]);

  useEffect(() => {
    calculateTotalMCF();
  }, [adjustedProductMaterials]);

  const fetchProductComponents = async (productId) => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/products/${productId}/components`
      );
      const fetchedComponents = response.data.map((component) => ({
        ...component,
        key: component.id,
      }));
      setComponents(fetchedComponents);
    } catch (error) {
      message.error("Failed to fetch product components");
    }
  };

  const fetchProductMaterials = async (productId) => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/products/${productId}/component-materials`
      );
      const fetchedProductMaterials = Object.entries(response.data).map(
        ([key, material]) => {
          const { materialName, components } = material;

          // Calculate the total Mcf for all components of the material
          const totalMcf = components.reduce(
            (sum, component) => sum + component.total_quantity_mcf,
            0
          );

          return {
            materialName,
            totalMcf,
            components: components.map((component) => ({
              ...component,
              key: component.id,
            })),
          };
        }
      );

      setProductMaterials(fetchedProductMaterials);
      setAdjustedProductMaterials(fetchedProductMaterials);
    } catch (error) {
      message.error("Failed to fetch product materials");
    }
  };

  const onExpand = (keys) => {
    setExpandedKeys(keys);
  };

  const handleAdjustClick = (material) => {
    setSelectedMaterial(material);
    setChooseModalOpen(true);
  };

  const calculateTotalMCF = () => {
    let totalOriginal = 0;
    let totalAdjusted = 0;

    productMaterials.map((material) => {
      totalOriginal += material.totalMcf;
    });
    console.log("adjustedProductMaterials", adjustedProductMaterials);

    adjustedProductMaterials.map((material) => {
      totalAdjusted += material.totalMcf;
    });
    setTotalMCFOriginal(totalOriginal);
    setTotalMCFAdjusted(totalAdjusted);
  };

  const handleMaterialSelect = (newMaterial) => {
    setAdjustedProductMaterials((prevState) => {
      const materialId = Object.keys(prevState).find(
        (key) => prevState[key].materialName === selectedMaterial.materialName
      );
      if (!materialId) return prevState;

      // Format the new material to match the existing structure
      const formattedNewMaterial = {
        ...prevState[materialId],
        materialName: newMaterial.name,
      };

      // Update the material name
      const updatedMaterials = {
        ...prevState,
        [materialId]: formattedNewMaterial,
      };
      // Recalculate the totalMcf for each material
      const newProductMaterials = Object.entries(updatedMaterials).reduce(
        (acc, [key, material]) => {
          const { materialName, components } = material;

          // Calculate the total Mcf for all components of the material
          const totalMcf = components.reduce(
            (sum, component) => sum + (component.total_quantity_mcf || 0),
            0
          );

          acc[key] = {
            materialName,
            totalMcf,
            components: components.map((component) => ({
              ...component,
              key: component.id,
            })),
          };

          return acc;
        },
        []
      );

      return newProductMaterials;
    });

    setChooseModalOpen(false);
  };

  const renderSwitcherIcon = (expanded) => {
    return expanded ? <UpOutlined /> : <DownOutlined />;
  };

  // const handleMaterialSelect = (material, newMaterial) => {
  //   if (selectedMaterial) {
  //     const newMCF = calculateNewMCF(material);
  //     setAdjustedComponents((prevState) => ({
  //       ...prevState,
  //       [selectedNode.id]: {
  //         ...selectedNode,
  //         material_id: newMaterial.name,
  //         factor_value: newMaterial.factor_value,
  //         total_quantity_mcf: newMCF,
  //       },
  //     }));
  //     setChooseModalOpen(false);
  //   }
  // };

  // const calculateTotalMCF = (material) => {
  //   let totalOriginal = 0;
  //   let totalAdjusted = 0;

  //   const sumMCF = (node) => {
  //     if (node.is_lowest_hierarchy) {
  //       totalOriginal += node.total_quantity_mcf || 0;
  //       const adjustedNode = adjustedComponents[node.componentMaterial.name] === material.name ? adjustedComponents[node.id] : {};
  //       totalAdjusted += adjustedNode
  //         ? adjustedNode.total_quantity_mcf
  //         : node.total_quantity_mcf || 0;
  //     }
  //     if (node.children) {
  //       node.children.forEach(sumMCF);
  //     }
  //   };

  //   components.forEach(sumMCF);

  //   setTotalMCFOriginal(totalOriginal);
  //   setTotalMCFAdjusted(totalAdjusted);
  // };

  // const renderSwitcherIcon = (expanded) => {
  //   return expanded ? <UpOutlined /> : <DownOutlined />;
  // };

  const parseTreeData = (
    node,
    showAdjustButton = true,
    isRightTable = false
  ) => {
    const adjustedNode = isRightTable
      ? adjustedComponents[node.id] || node
      : node;
    const originalNode = node;
    const isIncreased =
      adjustedNode.total_quantity_mcf > originalNode.total_quantity_mcf;
    const mcfClassName = isIncreased
      ? "mcf-increased"
      : adjustedNode.total_quantity_mcf < originalNode.total_quantity_mcf
      ? "mcf-decreased"
      : "";
    const materialClassName = isIncreased
      ? "material-increased"
      : adjustedNode.total_quantity_mcf < originalNode.total_quantity_mcf
      ? "material-decreased"
      : "";

    return {
      title: (
        <div className="tree-node">
          <div className="tree-node-title">
            {adjustedNode.name || <MinusOutlined />}
          </div>
          <div
            className={`tree-node-material ${
              isRightTable ? materialClassName : ""
            }`}
          >
            {adjustedNode.material_id || <MinusOutlined />}
          </div>
          <div className={`tree-node-mcf ${isRightTable ? mcfClassName : ""}`}>
            {adjustedNode.total_quantity_mcf || <MinusOutlined />}
          </div>
          <div className="tree-node-action">
            {node.children && node.children.length > 0 && (
              <span
                className="custom-tree-switcher"
                onClick={(e) => {
                  e.stopPropagation();
                  const expanded = expandedKeys.includes(node.id);
                  if (expanded) {
                    setExpandedKeys(
                      expandedKeys.filter((key) => key !== node.id)
                    );
                  } else {
                    setExpandedKeys([...expandedKeys, node.id]);
                  }
                }}
              >
                {renderSwitcherIcon(expandedKeys.includes(node.id))}
              </span>
            )}
            {/* {node.is_lowest_hierarchy && showAdjustButton && (
              <Button
                size="small"
                className="adjust-button"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent the tree node from collapsing/expanding
                  handleAdjustClick(node);
                }}
              >
                Adjust
              </Button>
            )} */}
            {node.is_lowest_hierarchy && !showAdjustButton && <MinusOutlined />}
          </div>
        </div>
      ),
      key: node.id,
      children: node.children
        ? node.children.map((child) =>
            parseTreeData(child, showAdjustButton, isRightTable)
          )
        : [],
    };
  };

  const treeDataLeft =
    components.length > 0
      ? components.map((node) => parseTreeData(node, true, false))
      : [];
  const treeDataRight =
    components.length > 0
      ? components.map((node) => parseTreeData(node, false, true))
      : [];

  const SimulationMcfOverviewCard = ({ isRightTable = false }) => {
    const [processedMaterials, setProcessedMaterials] = useState([]);

    const calculatePercentageChange = (newMCF, oldMCF) => {
      return (((newMCF - oldMCF) / oldMCF) * 100).toFixed(2);
    };
    useEffect(() => {
      const processed = productMaterials.map((material, index) => {
        const adjustedMaterial = adjustedProductMaterials[index];
        const adjustedMaterialName = adjustedMaterial.materialName;
        const isAdjusted =
          material.materialName !== adjustedMaterial.materialName;
        const isIncreased = adjustedMaterial.totalMcf > material.totalMcf;
        const isDecreased = adjustedMaterial.totalMcf < material.totalMcf;

        const mcfClassName = isIncreased
          ? "mcf-increased"
          : isDecreased
          ? "mcf-decreased"
          : "";

        const materialClassName = isIncreased
          ? "material-increased"
          : isDecreased
          ? "material-decreased"
          : "";

        const percentageChange = isAdjusted
          ? calculatePercentageChange(
              adjustedMaterial.totalMcf,
              material.totalMcf
            )
          : 0;

        const arrowIcon = isIncreased ? (
          <ArrowUpOutlined />
        ) : isDecreased ? (
          <ArrowDownOutlined />
        ) : (
          ""
        );

        return {
          ...material,
          adjustedMaterialName,
          isAdjusted,
          isIncreased,
          isDecreased,
          mcfClassName,
          materialClassName,
          percentageChange,
          arrowIcon,
          adjustedTotalMcf: isAdjusted
            ? adjustedMaterial.totalMcf
            : material.totalMcf,
        };
      });
      setProcessedMaterials(processed);
    }, []);

    return (
      <Card style={{ marginBottom: 20 }}>
        <Title level={4}>Material Carbon Footprint</Title>
        {processedMaterials.map((material) => (
          <div
            key={material.materialName}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              {!isRightTable && material.isAdjusted && (
                <span
                  style={{
                    backgroundColor: "green",
                    borderRadius: "50%",
                    width: "10px",
                    height: "10px",
                    display: "inline-block",
                    marginRight: "10px",
                  }}
                ></span>
              )}
              <span style={{ marginRight: "10px" }}>
                {!isRightTable
                  ? material.materialName
                  : material.adjustedMaterialName}
              </span>
            </div>
            <div style={{ textAlign: "right" }}>
              <span>
                {!isRightTable
                  ? material.totalMcf.toFixed(2)
                  : material.adjustedTotalMcf.toFixed(2)}{" "}
                kg CO₂e
              </span>
              <span style={{ marginLeft: "5px" }}>
                (
                {!isRightTable
                  ? ((material.totalMcf / totalMCFOriginal) * 100).toFixed(0)
                  : (
                      (material.adjustedTotalMcf / totalMCFAdjusted) *
                      100
                    ).toFixed(0)}
                %)
              </span>
              {!isRightTable ? (
                <Button
                  style={{ marginLeft: "10px" }}
                  onClick={() => {
                    setChooseModalOpen(true);
                    handleAdjustClick(material);
                  }}
                >
                  Ajdust
                </Button>
              ):(
                <span className={material.isIncreased || material.isDecreased ? material.materialClassName : ''} style={{ marginLeft: '10px' }}>
                  {material.percentageChange != '0.00' ?  `${material.percentageChange}%`:''} {material.arrowIcon}
                </span>
              )}
            </div>
          </div>
        ))}
      </Card>
    );
  };

  return (
    <Layout>
      <SimulationHeader
        selectedView={selectedView}
        setSelectedView={setSelectedView}
      />

      <Content>
        {selectedView === "tableView" ? (
          <div>
            <Row gutter={16}>
              <Col span={12}>
                <Card style={{ marginBottom: 20 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 0",
                    }}
                  >
                    <Title level={2} style={{ margin: 0 }}>
                      {product.name}
                    </Title>
                    <Button
                      onClick={() => window.location.reload()}
                      type="primary"
                      style={{
                        backgroundColor: "#fff",
                        color: "#002766",
                        borderColor: "#002766",
                        borderRadius: "4px",
                      }}
                    >
                      Change product
                    </Button>
                  </div>
                  <SimulationPcfOverviewCard
                    product={product}
                    totalMCF={totalMCFAdjusted}
                    isAdjusted={false}
                    originalTotalMCF = {totalMCFOriginal}
                  />
                  <SimulationMcfOverviewCard
                    productMaterials={productMaterials}
                    isRightTable={false}
                  />
                  <div className="tree-container">
                    <div className="tree-header">
                      <div className="header-cell">Part Name</div>
                      <div className="header-cell">Material</div>
                      <div className="header-cell">Mcf (kg CO₂e)</div>
                      <div className="header-cell">Action</div>
                    </div>
                    <Tree
                      className="tree-table"
                      showLine
                      switcherIcon={<span />}
                      treeData={treeDataLeft}
                      expandedKeys={expandedKeys}
                      onExpand={onExpand}
                    />
                  </div>
                </Card>
              </Col>

              <Col span={12}>
                <Card style={{ marginBottom: 20 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 0",
                    }}
                  >
                    <Title level={2} style={{ margin: 0 }}>
                      {product.name}
                    </Title>
                    <Button
                      style={{
                        backgroundColor: "#4c6ef5",
                        color: "#fff",
                        borderColor: "#4c6ef5",
                        borderRadius: "4px",
                        fontSize: "16px",
                      }}
                    >
                      Save Simulation
                    </Button>
                  </div>
                  <SimulationPcfOverviewCard
                    product={adjustedProductMaterials}
                    totalMCF={totalMCFAdjusted}
                    isAdjusted={true}
                    originalTotalMCF={totalMCFOriginal}
                  />
                  <SimulationMcfOverviewCard
                    productMaterials={adjustedProductMaterials}
                    isRightTable={true}
                  />
                  <div className="tree-container">
                    <div className="tree-header">
                      <div className="header-cell">Part Name</div>
                      <div className="header-cell">Material</div>
                      <div className="header-cell">Mcf (kg CO₂e)</div>
                      <div className="header-cell">Change</div>
                    </div>
                    <Tree
                      className="tree-table"
                      showLine
                      switcherIcon={<span />}
                      treeData={treeDataRight}
                      expandedKeys={expandedKeys}
                      onExpand={onExpand}
                    />
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        ) : (
          <SimulationChart productMaterials={productMaterials} />
        )}
      </Content>
      <ModalChooseMaterial
        isOpen={isChooseModalOpen}
        onClose={() => setChooseModalOpen(false)}
        onSelectMaterial={handleMaterialSelect}
      />
    </Layout>
  );
};

export default SimulationChangeOverallView;
