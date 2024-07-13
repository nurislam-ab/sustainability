import React, { useEffect, useState, useContext } from "react";
import PropTypes from "prop-types";
import { AdminContext } from "../AdminContext.js";
import { Layout, Row, Col, Card, Button, Tree, Modal, Input } from "antd";
import { Typography, message } from "antd";
import { EditOutlined } from "@ant-design/icons";
import SimulationHeader from "./SimulationHeader";
import SimulationPcfOverviewCard from "./SimulationPcfOverviewCard";
import ModalChooseMaterial from "./ModalChooseMaterial";
import SimulationGraphPage from "../pages/SimulationGraphPage";
import { api } from "../utils/api";
import moment from "moment"; // Import moment

import {
  fetchProductComponents,
  calculateNewMCF,
  parseTreeData,
  calculateTotalMCF,
  updateParentMCF,
  calculateTotalWeight,
  setMaterialChartData,
  setComponentChartData,
} from "../utils/SimulationUtils";

const { Content } = Layout;
const { Title } = Typography;

// Main component to display the component tree of a product
const ComponentTree = ({ product }) => {
  const { selectedCompanyId } = useContext(AdminContext);

  // State variables
  const [components, setComponents] = useState([]); // Components of the product
  const [expandedKeys, setExpandedKeys] = useState([]); // Keys of the expanded tree nodes
  const [selectedView, setSelectedView] = useState("tableView"); // Selected view (table or chart)
  const [isChooseModalOpen, setChooseModalOpen] = useState(false); // State of the material selection modal
  const [selectedNode, setSelectedNode] = useState(null); // Currently selected tree node
  const [adjustedComponents, setAdjustedComponents] = useState({}); // Adjusted components data
  const [totalMCFOriginal, setTotalMCFOriginal] = useState(0); // Original total MCF
  const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0); // Adjusted total MCF
  const [totalWeight, setTotalWeight] = useState(0); // Total weight of components
  const [originalData, setOriginalData] = useState([]); // Original data for chart
  const [adjustedData, setAdjustedData] = useState([]); // Adjusted data for chart
  const [materialOriginalData, setMaterialOriginalData] = useState([]);
  const [materialAdjustedData, setMaterialAdjustedData] = useState([]);
  const [componentOriginalData, setComponentOriginalData] = useState([]);
  const [componentAdjustedData, setComponentAdjustedData] = useState([]);
  const [simulationName, setSimulationName] = useState(""); // Name of the simulation
  const [isNameChangeModalOpen, setIsNameChangeModalOpen] = useState(false); // State of the name change modal
  const [tempSimulationName, setTempSimulationName] = useState(""); // Temporary name input state for the modal

  // Fetch product components when the product ID changes
  useEffect(() => {
    fetchProductComponents(product.id, setComponents);
  }, [product.id]);

  // Set initial simulation name when component mounts
  useEffect(() => {
    const currentDate = moment().format("YYYY-MM-DD");
    setSimulationName(`${product.name} ${currentDate}`);
  }, [product.name]);

  // Calculate total MCF and weight whenever components or adjusted components change
  useEffect(() => {
    const totalMCFValues = calculateTotalMCF(components, adjustedComponents);
    setMaterialChartData(
      totalMCFValues,
      setTotalMCFOriginal,
      setTotalMCFAdjusted,
      setMaterialOriginalData,
      setMaterialAdjustedData
    );
    setComponentChartData(
      components,
      adjustedComponents,
      setComponentOriginalData,
      setComponentAdjustedData
    );
    calculateTotalWeight(components, setTotalWeight);
  }, [components, adjustedComponents]);

  // Handle tree node expand/collapse
  const handleExpand = (keys) => {
    setExpandedKeys(keys);
  };

  // Handle click on the adjust button
  const handleAdjustClick = (node) => {
    setSelectedNode(node);
    setChooseModalOpen(true);
  };

  // Handle material selection from the modal
  const handleMaterialSelect = (material) => {
    if (selectedNode) {
      const newWeight = material.adjustedWeight || selectedNode.weight;
      const newQuantity = material.adjustedQuantity || selectedNode.quantity;

      // Calculate the new MCF value for the selected node with the new material
      const newMCF = calculateNewMCF(
        { ...selectedNode, weight: newWeight },
        material
      );

      setAdjustedComponents((prevState) => {
        const updatedComponents = {
          ...prevState,
          [selectedNode.id]: {
            ...selectedNode,
            weight: newWeight,
            quantity: newQuantity,
            newmaterialName: material.name,
            material_id: material.id, // Ensure the material ID is correct
            factor_value: material.factor_value,
            total_quantity_mcf: newMCF,
          },
        };

        // Update the MCF values of the parent components
        updateParentMCF(selectedNode.parent_id, updatedComponents, components); // Pass 'components' as third parameter

        return updatedComponents;
      });

      setChooseModalOpen(false);
    }
  };

  // Handle save simulation
  //

  const handleSaveSimulation = async () => {
    const simulationData = {
      company_id: selectedCompanyId,
      product_id: product.id,
      name: simulationName,
      componentOriginalData,
      componentAdjustedData,
      materialOriginalData,
      materialAdjustedData,
      components: Object.keys(adjustedComponents).map((key) => {
        const component = adjustedComponents[key];
        console.log("component_id", component.id);
        return {
          component_id: component.id,
          material_id: component.material_id,
          emission_level: component.total_quantity_mcf,
          weight: component.weight,
          quantity: component.quantity,
        };
      }),
    };

    try {
      const response = await api.post("/simulations", simulationData);
      message.success("Simulation saved successfully!");
      console.log("Simulation saved successfully:", response.data);
    } catch (error) {
      message.error("Failed to save simulation");
      console.error("Error saving simulation:", error);
    }
  };

  // Handle name change modal visibility
  const handleNameChangeModal = () => {
    console.log(adjustedComponents);
    console.log(componentOriginalData);
    console.log(componentAdjustedData);
    console.log(materialOriginalData);
    console.log(materialAdjustedData);
    setTempSimulationName(simulationName);
    setIsNameChangeModalOpen(true);
  };

  // Handle name change input
  const handleTempNameChange = (e) => {
    setTempSimulationName(e.target.value);
  };

  // Handle saving the new simulation name
  const handleSaveNewName = () => {
    setSimulationName(tempSimulationName);
    setIsNameChangeModalOpen(false);
  };

  // Prepare data for the left tree (original components)
  const treeDataLeft = components.map((node) =>
    parseTreeData(
      node,
      true,
      false,
      expandedKeys,
      setExpandedKeys,
      handleAdjustClick,
      adjustedComponents,
      true
    )
  );

  // Prepare data for the right tree (adjusted components)
  const treeDataRight = components.map((node) =>
    parseTreeData(
      node,
      false,
      true,
      expandedKeys,
      setExpandedKeys,
      handleAdjustClick,
      adjustedComponents,
      true
    )
  );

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
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <Title level={2} style={{ margin: 0 }}>
                        {simulationName}
                      </Title>
                      <Button
                        value="changeName"
                        style={{
                          backgroundColor:
                            selectedView === "showTable" ? "#002766" : "#fff",
                          color:
                            selectedView === "showTable" ? "#fff" : "#002766",
                          marginLeft: "10px", // Add margin to separate the buttons
                        }}
                        onClick={handleNameChangeModal}
                      >
                        <EditOutlined />
                      </Button>
                    </div>
                    <Button
                      style={{
                        backgroundColor: "#4c6ef5",
                        color: "#fff",
                        borderColor: "#4c6ef5",
                        borderRadius: "4px",
                        fontSize: "16px",
                      }}
                      onClick={handleSaveSimulation}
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
                    />
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        ) : (
          <SimulationGraphPage
            materialOriginalData={materialOriginalData}
            materialAdjustedData={materialAdjustedData}
            componentOriginalData={componentOriginalData}
            componentAdjustedData={componentAdjustedData}
          />
        )}
      </Content>
      <ModalChooseMaterial
        isOpen={isChooseModalOpen}
        onClose={() => setChooseModalOpen(false)}
        onSelectMaterial={handleMaterialSelect}
        selectedNode={selectedNode} // <-- Pass the selectedNode to the modal
        selectedOriginalMaterial={selectedNode?.componentMaterial} // <-- Pass the selectedOriginalMaterial to the modal
        singleView={true}
      />
      <Modal
        title="Change Simulation Name"
        visible={isNameChangeModalOpen}
        onOk={handleSaveNewName}
        onCancel={() => setIsNameChangeModalOpen(false)}
      >
        <Input
          placeholder="Enter new simulation name"
          value={tempSimulationName}
          onChange={handleTempNameChange}
        />
      </Modal>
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

export default ComponentTree;

// // Import necessary modules and functions
// import React, { useEffect, useState, useContext } from "react";
// import PropTypes from "prop-types";
// import { AdminContext } from "../AdminContext.js";
// import { Layout, Row, Col, Card, Button, Tree, Modal, Input } from "antd";
// import { Typography, message } from "antd";
// import { EditOutlined } from "@ant-design/icons";
// import SimulationHeader from "./SimulationHeader";
// import SimulationPcfOverviewCard from "./SimulationPcfOverviewCard";
// import ModalChooseMaterial from "./ModalChooseMaterial";
// import SimulationGraphPage from "../pages/SimulationGraphPage";
// import { api } from "../utils/api";
// import moment from "moment";

// import {
//   fetchProductComponents,
//   calculateNewMCF,
//   parseTreeData,
//   calculateTotalMCF,
//   updateParentMCF,
//   calculateTotalWeight,
//   setMaterialChartData,
//   setComponentChartData,
// } from "../utils/SimulationUtils";

// const { Content } = Layout;
// const { Title } = Typography;

// // Main component to display the component tree of a product
// const ComponentTree = ({ product }) => {
//   const { selectedCompanyId } = useContext(AdminContext);

//   // State variables
//   const [components, setComponents] = useState([]); // Components of the product
//   const [expandedKeys, setExpandedKeys] = useState([]); // Keys of the expanded tree nodes
//   const [selectedView, setSelectedView] = useState("tableView"); // Selected view (table or chart)
//   const [isChooseModalOpen, setChooseModalOpen] = useState(false); // State of the material selection modal
//   const [selectedNode, setSelectedNode] = useState(null); // Currently selected tree node
//   const [adjustedComponents, setAdjustedComponents] = useState({}); // Adjusted components data
//   const [totalMCFOriginal, setTotalMCFOriginal] = useState(0); // Original total MCF
//   const [totalMCFAdjusted, setTotalMCFAdjusted] = useState(0); // Adjusted total MCF
//   const [totalWeight, setTotalWeight] = useState(0); // Total weight of components
//   const [originalData, setOriginalData] = useState([]); // Original data for chart
//   const [adjustedData, setAdjustedData] = useState([]); // Adjusted data for chart
//   const [materialOriginalData, setMaterialOriginalData] = useState([]);
//   const [materialAdjustedData, setMaterialAdjustedData] = useState([]);
//   const [componentOriginalData, setComponentOriginalData] = useState([]);
//   const [componentAdjustedData, setComponentAdjustedData] = useState([]);
//   const [simulationName, setSimulationName] = useState(""); // Name of the simulation
//   const [isNameChangeModalOpen, setIsNameChangeModalOpen] = useState(false); // State of the name change modal
//   const [tempSimulationName, setTempSimulationName] = useState(""); // Temporary name input state for the modal

//   // Fetch product components when the product ID changes
//   useEffect(() => {
//     fetchProductComponents(product.id, setComponents);
//   }, [product.id]);

//   // Set initial simulation name when component mounts
//   useEffect(() => {
//     const currentDate = moment().format("YYYY-MM-DD");
//     setSimulationName(`${product.name} ${currentDate}`);
//   }, [product.name]);

//   // Calculate total MCF and weight whenever components or adjusted components change
//   useEffect(() => {
//     const totalMCFValues = calculateTotalMCF(components, adjustedComponents);
//     //setChartData(totalMCFValues, setTotalMCFOriginal, setTotalMCFAdjusted, setOriginalData, setAdjustedData);
//     setMaterialChartData(
//       totalMCFValues,
//       setTotalMCFOriginal,
//       setTotalMCFAdjusted,
//       setMaterialOriginalData,
//       setMaterialAdjustedData
//     );
//     setComponentChartData(
//       components,
//       adjustedComponents,
//       setComponentOriginalData,
//       setComponentAdjustedData
//     );
//     calculateTotalWeight(components, setTotalWeight);
//   }, [components, adjustedComponents]);

//   // Handle tree node expand/collapse
//   const handleExpand = (keys) => {
//     setExpandedKeys(keys);
//   };

//   // Handle click on the adjust button
//   const handleAdjustClick = (node) => {
//     setSelectedNode(node);
//     setChooseModalOpen(true);
//   };

//   // Handle material selection from the modal
//   const handleMaterialSelect = (material) => {
//     if (selectedNode) {
//       const newWeight = material.adjustedWeight || selectedNode.weight;
//       const newQuantity = material.adjustedQuantity || selectedNode.quantity;

//       // Calculate the new MCF value for the selected node with the new material
//       const newMCF = calculateNewMCF(
//         { ...selectedNode, weight: newWeight },
//         material
//       );

//       setAdjustedComponents((prevState) => {
//         const updatedComponents = {
//           ...prevState,
//           [selectedNode.id]: {
//             ...selectedNode,
//             weight: newWeight,
//             quantity: newQuantity,
//             newmaterialName: material.name,
//             material_id: material.id, // Ensure the material ID is correct
//             factor_value: material.factor_value,
//             total_quantity_mcf: newMCF,
//           },
//         };

//         // Update the MCF values of the parent components
//         updateParentMCF(selectedNode.parent_id, updatedComponents, components); // Pass 'components' as third parameter

//         return updatedComponents;
//       });

//       setChooseModalOpen(false);
//     }
//   };

//   // Handle save simulation
//   // const handleSaveSimulation = async () => {
//   //   const simulationData = {
//   //     company_id: selectedCompanyId,
//   //     product_id: product.id,
//   //     name: simulationName,
//   //     material_adjusted_data: materialAdjustedData,
//   //     component_adjusted_data: componentAdjustedData,
//   //     components: Object.keys(adjustedComponents).map((key) => {
//   //       const component = adjustedComponents[key];
//   //       return {
//   //         component_id: component.id,
//   //         material_id: component.material_id,
//   //         emission_level: component.total_quantity_mcf,
//   //         weight: component.weight,
//   //         quantity: component.quantity,
//   //       };
//   //     }),
//   //   };

//   //   try {
//   //     const response = await api.post("/simulations", simulationData);
//   //     message.success("Simulation saved successfully!");
//   //     console.log("Simulation saved successfully:", response.data);
//   //   } catch (error) {
//   //     message.error("Failed to save simulation");
//   //     console.error("Error saving simulation:", error);
//   //   }
//   // };

//   const handleSaveSimulation = async () => {
//     const simulationData = {
//       company_id: selectedCompanyId,
//       product_id: product.id,
//       name: simulationName,
//       componentOriginalData, // Add this line
//       componentAdjustedData, // Add this line
//       materialOriginalData, // Add this line
//       materialAdjustedData, // Add this line
//       components: Object.keys(adjustedComponents).map((key) => {
//         const component = adjustedComponents[key];
//         return {
//           component_id: component.id,
//           material_id: component.material_id,
//           emission_level: component.total_quantity_mcf,
//           weight: component.weight,
//           quantity: component.quantity,
//         };
//       }),
//     };

//     try {
//       const response = await api.post("/simulations", simulationData);
//       message.success("Simulation saved successfully!");
//       console.log("Simulation saved successfully:", response.data);
//     } catch (error) {
//       message.error("Failed to save simulation");
//       console.error("Error saving simulation:", error);
//     }
//   };

//   // Handle name change modal visibility
//   const handleNameChangeModal = () => {
//     console.log(adjustedComponents);
//     console.log(componentOriginalData);
//     console.log(componentAdjustedData);
//     console.log(materialOriginalData);
//     console.log(materialAdjustedData);
//     setTempSimulationName(simulationName);
//     setIsNameChangeModalOpen(true);
//   };

//   // Handle name change input
//   const handleTempNameChange = (e) => {
//     setTempSimulationName(e.target.value);
//   };

//   // Handle saving the new simulation name
//   const handleSaveNewName = () => {
//     setSimulationName(tempSimulationName);
//     setIsNameChangeModalOpen(false);
//   };

//   // Prepare data for the left tree (original components)
//   const treeDataLeft = components.map((node) =>
//     parseTreeData(
//       node,
//       true,
//       false,
//       expandedKeys,
//       setExpandedKeys,
//       handleAdjustClick,
//       adjustedComponents,
//       true
//     )
//   );

//   // Prepare data for the right tree (adjusted components)
//   const treeDataRight = components.map((node) =>
//     parseTreeData(
//       node,
//       false,
//       true,
//       expandedKeys,
//       setExpandedKeys,
//       handleAdjustClick,
//       adjustedComponents,
//       true
//     )
//   );

//   return (
//     <Layout>
//       <SimulationHeader
//         selectedView={selectedView}
//         setSelectedView={setSelectedView}
//       />
//       <Content>
//         {selectedView === "tableView" ? (
//           <div>
//             <Row gutter={16}>
//               <Col span={12}>
//                 <Card style={{ marginBottom: 20 }}>
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       padding: "10px 0",
//                     }}
//                   >
//                     <Title level={2} style={{ margin: 0 }}>
//                       {product.name}
//                     </Title>
//                     <Button
//                       onClick={() => window.location.reload()}
//                       type="primary"
//                       style={{
//                         backgroundColor: "#fff",
//                         color: "#002766",
//                         borderColor: "#002766",
//                         borderRadius: "4px",
//                       }}
//                     >
//                       Change product
//                     </Button>
//                   </div>
//                   <SimulationPcfOverviewCard
//                     product={product}
//                     totalMCF={totalMCFOriginal}
//                     weight={totalWeight}
//                   />
//                   <div className="tree-container">
//                     <div className="tree-header">
//                       <div className="header-cell">Part Name</div>
//                       <div className="header-cell">Quantity</div>
//                       <div className="header-cell">Total Weight</div>
//                       <div className="header-cell">Material</div>
//                       <div className="header-cell">Mcf (kg CO₂e)</div>
//                       <div className="header-cell">Action</div>
//                     </div>
//                     <Tree
//                       className="tree-table"
//                       showLine
//                       switcherIcon={<span />}
//                       treeData={treeDataLeft}
//                       expandedKeys={expandedKeys}
//                       onExpand={handleExpand}
//                     />
//                   </div>
//                 </Card>
//               </Col>
//               <Col span={12}>
//                 <Card style={{ marginBottom: 20 }}>
//                   <div
//                     style={{
//                       display: "flex",
//                       justifyContent: "space-between",
//                       alignItems: "center",
//                       padding: "10px 0",
//                     }}
//                   >
//                     <div style={{ display: "flex", alignItems: "center" }}>
//                       <Title level={2} style={{ margin: 0 }}>
//                         {simulationName}
//                       </Title>
//                       <Button
//                         value="changeName"
//                         style={{
//                           backgroundColor:
//                             selectedView === "showTable" ? "#002766" : "#fff",
//                           color:
//                             selectedView === "showTable" ? "#fff" : "#002766",
//                           marginLeft: "10px", // Add margin to separate the buttons
//                         }}
//                         onClick={handleNameChangeModal}
//                       >
//                         <EditOutlined />
//                       </Button>
//                     </div>
//                     <Button
//                       style={{
//                         backgroundColor: "#4c6ef5",
//                         color: "#fff",
//                         borderColor: "#4c6ef5",
//                         borderRadius: "4px",
//                         fontSize: "16px",
//                       }}
//                       onClick={handleSaveSimulation}
//                     >
//                       Save Simulation
//                     </Button>
//                   </div>

//                   <SimulationPcfOverviewCard
//                     product={product}
//                     totalMCF={totalMCFAdjusted}
//                     isAdjusted={true}
//                     originalTotalMCF={totalMCFOriginal}
//                     weight={totalWeight}
//                   />
//                   <div className="tree-container">
//                     <div className="tree-header">
//                       <div className="header-cell">Part Name</div>
//                       <div className="header-cell">Quantity</div>
//                       <div className="header-cell">Total Weight</div>
//                       <div className="header-cell">Material</div>
//                       <div className="header-cell">Mcf (kg CO₂e)</div>
//                       <div className="header-cell">Change</div>
//                     </div>
//                     <Tree
//                       className="tree-table"
//                       showLine
//                       switcherIcon={<span />}
//                       treeData={treeDataRight}
//                       expandedKeys={expandedKeys}
//                       onExpand={handleExpand}
//                     />
//                   </div>
//                 </Card>
//               </Col>
//             </Row>
//           </div>
//         ) : (
//           <SimulationGraphPage
//             materialOriginalData={materialOriginalData}
//             materialAdjustedData={materialAdjustedData}
//             componentOriginalData={componentOriginalData}
//             componentAdjustedData={componentAdjustedData}
//           />
//         )}
//       </Content>
//       <ModalChooseMaterial
//         isOpen={isChooseModalOpen}
//         onClose={() => setChooseModalOpen(false)}
//         onSelectMaterial={handleMaterialSelect}
//         selectedNode={selectedNode} // <-- Pass the selectedNode to the modal
//         selectedOriginalMaterial={selectedNode?.componentMaterial} // <-- Pass the selectedOriginalMaterial to the modal
//         singleView={true}
//       />
//       <Modal
//         title="Change Simulation Name"
//         visible={isNameChangeModalOpen}
//         onOk={handleSaveNewName}
//         onCancel={() => setIsNameChangeModalOpen(false)}
//       >
//         <Input
//           placeholder="Enter new simulation name"
//           value={tempSimulationName}
//           onChange={handleTempNameChange}
//         />
//       </Modal>
//     </Layout>
//   );
// };

// // Prop types for ComponentTree
// ComponentTree.propTypes = {
//   product: PropTypes.shape({
//     id: PropTypes.string.isRequired,
//     name: PropTypes.string.isRequired,
//   }).isRequired,
// };

// export default ComponentTree;
