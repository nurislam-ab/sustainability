// src/pages/MaterialPage.js
import React, { useState } from "react";
import { Layout } from "antd";
import MaterialList from "../components/MaterialList";
import MaterialView from "../components/MaterialView";

const { Header, Content } = Layout;

const MaterialsPage = () => {
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  return (
    <Layout>
      <Header>
        <div style={{ color: "white", fontSize: "20px" }}>Materials</div>
      </Header>
      <Content style={{ padding: "20px" }}>
        {!selectedMaterial ? (
          <MaterialList onSelectMaterial={setSelectedMaterial} />
        ) : (
          <MaterialView
            materialId={selectedMaterial.id}
            onBack={() => setSelectedMaterial(null)}
          />
        )}
      </Content>
    </Layout>
  );
};

export default MaterialsPage;
