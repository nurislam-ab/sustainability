import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import MaterialList from "../components/MaterialList";
import MaterialView from "../components/MaterialView";
import { PlusOutlined } from "@ant-design/icons";
import MaterialModal from "../components/MaterialModal";
import { PageHeader } from "../components/styledComponents";

const { Header, Content } = Layout;

const MaterialsPage = () => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const materialListRef = useRef();

  const handleAddMaterial = () => {
    setSelectedMaterial(null);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setSelectedMaterial(null);
    if (materialListRef.current) {
      materialListRef.current.fetchMaterials();
    }
  };

  return (
    <Layout>
      <PageHeader>
        <h1>Materials</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddMaterial}
        >
          Add New Material
        </Button>
      </PageHeader>
      <Content style={{ padding: "20px" }}>
        {!selectedMaterial ? (
          <MaterialList
            ref={materialListRef}
            onSelectMaterial={setSelectedMaterial}
          />
        ) : (
          <MaterialView
            materialId={selectedMaterial.id}
            onBack={() => setSelectedMaterial(null)}
          />
        )}
      </Content>
      {isModalVisible && (
        <MaterialModal
          visible={isModalVisible}
          onClose={handleModalClose}
          material={selectedMaterial}
        />
      )}
    </Layout>
  );
};

export default MaterialsPage;
