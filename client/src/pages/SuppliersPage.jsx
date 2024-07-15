import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import SupplierList from "../components/Supplier/SupplierList";
import SupplierModal from "../components/Supplier/SupplierModal";
import { PageHeader } from "../components/styledComponents";

const { Header, Content } = Layout;

const SuppliersPage = () => {
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const supplierListRef = useRef();

  const handleAddSupplier = () => {
    setSelectedSupplier(null);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedSupplier(null);
  };

  const handleSupplierAdded = () => {
    setModalVisible(false);
    setSelectedSupplier(null);
    if (supplierListRef.current) {
      supplierListRef.current.fetchSuppliers();
    }
  };

  return (
    <Layout>
      <PageHeader>
        <h1>Suppliers</h1>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddSupplier}
        >
          Add New Supplier
        </Button>
      </PageHeader>
      <Content style={{ padding: "20px" }}>
        <SupplierList
          ref={supplierListRef}
          onSelectSupplier={setSelectedSupplier}
        />
      </Content>
      {modalVisible && (
        <SupplierModal
          visible={modalVisible}
          onClose={handleCloseModal}
          onSupplierAdded={handleSupplierAdded}
          supplier={selectedSupplier}
        />
      )}
    </Layout>
  );
};

export default SuppliersPage;
