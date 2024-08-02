import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import SupplierList from "../components/Supplier/SupplierList";
import SupplierModal from "../components/Supplier/SupplierModal";
import { PageHeader } from "../components/styledComponents";
import ImportModal from "../components/ImportModal";
import { ButtonsWrapper } from "../components/styledComponents";

const { Content } = Layout;

const SuppliersPage = () => {
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const supplierListRef = useRef();
  const [importModalVisible, setImportModalVisible] = useState(false);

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
        <ButtonsWrapper>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddSupplier}
          >
            Add New Supplier
          </Button>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={() => setImportModalVisible(true)}
          >
            Import Suppliers
          </Button>
        </ButtonsWrapper>
      </PageHeader>
      <Content style={{ padding: "20px" }}>
        <SupplierList
          ref={supplierListRef}
          onSelectSupplier={setSelectedSupplier}
        />
      </Content>
      <ImportModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        model="suppliers"
        onUploadSuccess={() => supplierListRef.current.fetchSuppliers()}
      />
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
