import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import MaterialList from "../components/MaterialList";
import MaterialView from "../components/MaterialView";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import MaterialModal from "../components/MaterialModal";
import { PageHeader } from "../components/styledComponents";
import ImportModal from "../components/ImportModal";
import { ButtonsWrapper } from "../components/styledComponents";

const { Content } = Layout;

const MaterialsPage = () => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const materialListRef = useRef();
  const [importModalVisible, setImportModalVisible] = useState(false);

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
        <ButtonsWrapper>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddMaterial}
          >
            Add New Material
          </Button>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={() => setImportModalVisible(true)}
          >
            Import Materials
          </Button>
        </ButtonsWrapper>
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
      <ImportModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        model="materials"
        onUploadSuccess={() => materialListRef.current.fetchMaterials()}
      />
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
