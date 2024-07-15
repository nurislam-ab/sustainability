import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import MaterialCategoryList from "../components/MaterialCategoryList";
import MaterialCategoryView from "../components/MaterialCategoryView";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import MaterialCategoryModal from "../components/MaterialCategoryModal";
import { PageHeader } from "../components/styledComponents";
import ImportModal from "../components/ImportModal";
import { ButtonsWrapper } from "../components/styledComponents";

const { Content } = Layout;

const MaterialCategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const categoryListRef = useRef();
  const [importModalVisible, setImportModalVisible] = useState(false);

  const handleAddCategory = () => {
    setSelectedCategory(null);
    setIsModalVisible(true);
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setSelectedCategory(null);
    if (categoryListRef.current) {
      categoryListRef.current.fetchCategories();
    }
  };

  return (
    <Layout>
      <PageHeader>
        <h1>Material Categories</h1>
        <ButtonsWrapper>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleAddCategory}
          >
            Add New Category
          </Button>
          <Button
            type="primary"
            icon={<UploadOutlined />}
            onClick={() => setImportModalVisible(true)}
          >
            Import Categories
          </Button>
        </ButtonsWrapper>
      </PageHeader>
      <Content style={{ padding: "20px" }}>
        {!selectedCategory ? (
          <MaterialCategoryList
            ref={categoryListRef}
            onSelectCategory={setSelectedCategory}
          />
        ) : (
          <MaterialCategoryView
            categoryId={selectedCategory.id}
            onBack={() => setSelectedCategory(null)}
          />
        )}
      </Content>
      <ImportModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        model="material-categories"
        onUploadSuccess={() => categoryListRef.current.fetchCategories()}
      />

      {isModalVisible && (
        <MaterialCategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={selectedCategory}
        />
      )}
    </Layout>
  );
};

export default MaterialCategoryPage;
