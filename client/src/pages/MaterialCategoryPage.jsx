import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import MaterialCategoryList from "../components/MaterialCategoryList";
import MaterialCategoryView from "../components/MaterialCategoryView";
import { PlusOutlined } from "@ant-design/icons";
import MaterialCategoryModal from "../components/MaterialCategoryModal";
import { PageHeader } from "../components/styledComponents";

const { Content } = Layout;

const MaterialCategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const categoryListRef = useRef();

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
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleAddCategory}
        >
          Add New Category
        </Button>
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
