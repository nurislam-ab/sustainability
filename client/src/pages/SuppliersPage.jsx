// src/pages/SuppliersPage.jsx
import React, { useState } from "react";
import { Layout } from "antd";
import SupplierList from "../components/Supplier/SupplierList";
import SupplierModal from "../components/Supplier/SupplierModal";

const { Header, Content } = Layout;

const SuppliersPage = () => {
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelectSupplier = (supplier) => {
    setSelectedSupplier(supplier);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedSupplier(null);
  };

  return (
    <Layout>
      <Header>
        <h1>Suppliers</h1>
      </Header>
      <Content style={{ padding: "20px" }}>
        <SupplierList onSelectSupplier={handleSelectSupplier} />
        <SupplierModal
          visible={modalVisible}
          onClose={handleCloseModal}
          supplier={selectedSupplier}
        />
      </Content>
    </Layout>
  );
};

export default SuppliersPage;
