import React, { useEffect, useState } from "react";
import axios from "axios";
import PropTypes from 'prop-types';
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
import ComponentTree from "./SimulationChangeSingleView"
import ModalChooseMaterial from "./ModalChooseMaterial";
import WaterfallChart2 from './WaterfallChart2';
import { 
  fetchProductComponents, 
  calculateNewMCF, 
  parseTreeData, 
  calculatePercentageChange,
  calculateTotalMCF, 
  setChartData, 
  calculateTotalWeight 
} from '../utils/SimulationUtils';

const { Header, Content } = Layout;
const { Title } = Typography;

const SimulationChangeOverallView = ({ product }) => {

  const [components, setComponents] = useState([]); // Components of the product
  const [expandedKeys, setExpandedKeys] = useState([]); // Keys of the expanded tree nodes
  const [selectedView, setSelectedView] = useState('tableView'); // Selected view (table or chart)
  const [isChooseModalOpen, setChooseModalOpen] = useState(false); // State of the material selection modal
  const [adjustedComponents, setAdjustedComponents] = useState({}); // Adjusted components data
  const [totalMCFOriginal, setTotalMCFOriginal] = useState(0); // Original total MCF
  const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0); // Adjusted total MCF
  const [totalWeight, setTotalWeight] = useState(0); // Total weight of components
  const [originalData, setOriginalData] = useState([]); // Original data for chart
  const [adjustedData, setAdjustedData] = useState([]); // Adjusted data for chart
  const [productMaterials, setProductMaterials] = useState([]);
  const [adjustedProductMaterials, setAdjustedProductMaterials] = useState([]);
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [processedAdjustedProductMaterials, setProcessedAdjustedProductMaterials] = useState(null);
  


  useEffect(() => {
    fetchProductComponents(product.id, setComponents);
    fetchProductMaterials(product.id);
  }, [product.id]);

  useEffect(() => {
    const totalMCFValues = calculateTotalMCF(components, adjustedComponents);
    console.log('totalMCFValues', totalMCFValues);
    setChartData(totalMCFValues, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData);
    calculateTotalWeight(components, setTotalWeight);
}, [components, adjustedComponents]);


  const fetchProductMaterials = async (productId) => {
    try {
      const response = await axios.get(
        `http://localhost:3001/api/products/${productId}/component-materials`
      );
  
      const fetchedProductMaterials = Object.entries(response.data).map(
        ([key, material]) => ({
          materialName: material.materialName,
          category_id: material.category_id,
          components: material.components.map((component) => ({
            ...component,
            key: component.id,
          })),
        })
      );
  
      // Set the initial state with fetched data without MCF calculation
      setProductMaterials(fetchedProductMaterials);
      setAdjustedProductMaterials(fetchedProductMaterials);
  
      // Now calculate the MCF
      // updateMCFForProductMaterials(fetchedProductMaterials);
      
    } catch (error) {
      message.error("Failed to fetch product materials");
    }
  };
  

   // Handle tree node expand/collapse
   const handleExpand = (keys) => {
    setExpandedKeys(keys);
};

  const handleAdjustClick = (material) => {
    setSelectedMaterial(material);
    setChooseModalOpen(true);
  };

  const handleMaterialSelect = (newMaterial) => {
    const updateComponents = (components) => {
      return components.map((component) => {
        let updatedComponent = { ...component };
  
        // Check if the component's material matches the selected material
        if (component.componentMaterial?.name === selectedMaterial.materialName) {
          // Calculate the new MCF
          // const newMCF = component.total_quantity_weight * newMaterial.factor_value;
          // console.log('component.total_quantity_weight', component.total_quantity_weight);
  
          // Only update if there is a change in material
          if (component.componentMaterial?.name !== newMaterial.materialName ) {
            updatedComponent = {
              ...component,
              newmaterialName: newMaterial.name,
              factor_value: newMaterial.factor_value,
              // total_quantity_mcf_new: newMCF,
            };
  
            setAdjustedComponents((prevState) => ({
              ...prevState,
              [updatedComponent.id]: updatedComponent,
            }));
          } else {
            // Remove component from adjustedComponents if it hasn't changed
            setAdjustedComponents((prevState) => {
              const { [component.id]: _, ...rest } = prevState;
              return rest;
            });
          }
        }
  
        // If the component has children, recursively update them as well
        if (component.children && component.children.length > 0) {
          updatedComponent = {
            ...updatedComponent,
            children: updateComponents(component.children),
          };
        }
  
        return updatedComponent;
      });
    };
  
    // Update the components with the new material information
    const updatedComponents = updateComponents(components);
    console.log('updatedComponents', updatedComponents);
    console.log('adjustedComponents',adjustedComponents)
  
    // Calculate the new total MCF
    const processedAdjustedProductMaterials = adjustedProductMaterials.map((material) => {
      const materialName = material.materialName;
      const originalMCF = originalData.find((m) => m.name == materialName)?.y || 0;
      
      const calculateAdjustedMCF = (material) => {
        let totalAdjusted = 0;
        const findNode = (components, id) => {
          for (let component of components) {
            if (component.id === id) {
              return component;
            }
            if (component.children && component.children.length > 0) {
              const found = findNode(component.children, id);
              if (found) {
                return found;
              }
            }
          }
          return null;
        };
        
        // Iterate through all indices of material.components
        for (let i = 0; i < material.components.length; i++) {
          const component = material.components[i];
          const node = findNode(updatedComponents, component.id);

          if (node) {
            if (material.materialName == newMaterial.materialName) {
              totalAdjusted += node.total_quantity_mcf
            } else {
              totalAdjusted += node.total_quantity_weight * newMaterial.factor_value;
            console.log(`node.name: ${node.name}, node.total_quantity_mcf: ${node.total_quantity_mcf}, totalAdjusted: ${totalAdjusted}`);
            }
          } else {
            console.error(`Node with id ${component.id} not found`);
          }
        }
        return totalAdjusted;
      }

      // Retain previous state for materials that are not changed
    if (materialName !== selectedMaterial.materialName) {
      return material;
    } else if (materialName === selectedMaterial.materialName) {  
      
      let newMaterialName = newMaterial.name || null;
      let adjustedMCF = calculateAdjustedMCF(material) || originalMCF;
      let percentageChange = calculatePercentageChange(adjustedMCF, originalMCF) || null;
      let isAdjusted = false;
      let isIncreased = false;
      let isDecreased = false;
      let mcfClassName = "";
      let materialClassName = "";
      let arrowIcon = null;
  
          isAdjusted = materialName !== newMaterial.name;
          isIncreased = adjustedMCF > originalMCF;
          isDecreased = adjustedMCF < originalMCF;
          mcfClassName = isIncreased ? "mcf-increased" : isDecreased ? "mcf-decreased" : "";
          materialClassName = isIncreased ? "material-increased" : isDecreased ? "material-decreased" : "";
          arrowIcon = percentageChange > 0 ? <ArrowUpOutlined /> : percentageChange < 0 ? <ArrowDownOutlined /> : null;
      
  
      return {
          ...material,
          newMaterialName: newMaterialName,
          originalMCF,
          adjustedMCF,
          percentageChange,
          isAdjusted,
          mcfClassName,
          materialClassName,
          arrowIcon,
          isIncreased,
          isDecreased,
      };
    }
  });
  
    setAdjustedProductMaterials(processedAdjustedProductMaterials);
    console.log('processedAdjustedProductMaterials', processedAdjustedProductMaterials);
  
    // Close the modal
    setChooseModalOpen(false);
  };


   // Prepare data for the left tree (original components)
   const treeDataLeft = components.map((node) => parseTreeData(node, true, false, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents, false));
    
   // Prepare data for the right tree (adjusted components)
   const treeDataRight = components.map((node) => parseTreeData(node, false, true, expandedKeys, setExpandedKeys, handleAdjustClick, adjustedComponents, false));


  const SimulationMcfOverviewCard = ({adjustedProductMaterials, isRightTable = false }) => {
    return (
      <Card className='mcf-container' style={{ marginBottom: 20 }}>
        <Title className='mcf-header' level={4}>Material Carbon Footprint</Title>
        {adjustedProductMaterials.map((material) => (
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
                  : material.newMaterialName || material.materialName}
              </span>
            </div>
            <div style={{ textAlign: "right" }}>
            <span>
  {!isRightTable
    ? (material.originalMCF? material.originalMCF.toFixed(2) : originalData.find((m) => m.name == material.materialName)?.y.toFixed(2) || '0.00')
    : (material.adjustedMCF? material.adjustedMCF.toFixed(2) : adjustedData.find((m) => m.name == material.materialName)?.y.toFixed(2) || '0.00')}{" "}
  kg CO₂e
</span>
              <span style={{ marginLeft: "5px" }}>
                (
                {!isRightTable
                  ? ((originalData.find((m) => m.name == material.materialName)?.y / totalMCFOriginal) * 100).toFixed(0)
                  : (
                      (adjustedData.find((m) => m.name == material.materialName)?.y / totalMCFAdjusted) *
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
                  {material.percentageChange && material.percentageChange !== "0.00" ?  `${material.percentageChange}%`:''} {material.arrowIcon}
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
                                        totalMCF={totalMCFOriginal}
                                        weight={totalWeight}
                                    />
                  <SimulationMcfOverviewCard
                    adjustedProductMaterials={adjustedProductMaterials}
                    isRightTable={false}
                  />
                  <div className="tree-container">
                                        <div className="tree-header">
                                            <div className="header-cell">Part Name</div>
                                            <div className="header-cell">Quantity</div>
                                            <div className="header-cell">Total Weight</div>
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
                                            onExpand={handleExpand}
                                            singleView={false}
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
                                        product={product}
                                        totalMCF={totalMCFAdjusted}
                                        isAdjusted={true}
                                        originalTotalMCF={totalMCFOriginal}
                                        weight={totalWeight}
                                    />
                  <SimulationMcfOverviewCard
                    adjustedProductMaterials={adjustedProductMaterials}
                    isRightTable={true}
                  />
                  <div className="tree-container">
                                        <div className="tree-header">
                                            <div className="header-cell">Part Name</div>
                                            <div className="header-cell">Quantity</div>
                                            <div className="header-cell">Total Weight</div>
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
                                            onExpand={handleExpand}
                                            singleView={false}
                                        />
                                    </div>
                </Card>
              </Col>
            </Row>
          </div>
        ) : (
          <WaterfallChart2 originalData={originalData} adjustedData={adjustedData} />
        )}
      </Content>
      <ModalChooseMaterial
        isOpen={isChooseModalOpen}
        onClose={() => setChooseModalOpen(false)}
        onSelectMaterial={handleMaterialSelect}
        selectedOriginalMaterial={selectedMaterial} 
        singleView={false}
      />
    </Layout>
  );
};
// Prop types for ComponentTree
ComponentTree.propTypes = {
  product: PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
  }).isRequired,
};

export default SimulationChangeOverallView;
