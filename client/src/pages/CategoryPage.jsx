import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import CategoryList from "../components/CategoryList";
import CategoryView from "../components/CategoryView";
import CategoryModal from "../components/CategoryModal";
import { PageHeader } from "../components/styledComponents";

const { Header, Content } = Layout;

const CategoryPage = () => {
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
        <h1>Product Categories</h1>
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
          <CategoryList
            ref={categoryListRef}
            onSelectCategory={setSelectedCategory}
          />
        ) : (
          <CategoryView
            categoryId={selectedCategory.id}
            onBack={() => setSelectedCategory(null)}
          />
        )}
      </Content>
      {isModalVisible && (
        <CategoryModal
          visible={isModalVisible}
          onClose={handleModalClose}
          category={selectedCategory}
        />
      )}
    </Layout>
  );
};

export default CategoryPage;
