import React, { useState, useRef } from "react";
import { Layout, Button } from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import CategoryList from "../components/CategoryList";
import CategoryView from "../components/CategoryView";
import CategoryModal from "../components/CategoryModal";
import { PageHeader } from "../components/styledComponents";
import ImportModal from "../components/ImportModal";
import { ButtonsWrapper } from "../components/styledComponents";

const { Content } = Layout;

const CategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [importModalVisible, setImportModalVisible] = useState(false);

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
      <ImportModal
        visible={importModalVisible}
        onClose={() => setImportModalVisible(false)}
        model="product-categories"
        onUploadSuccess={() => categoryListRef.current.fetchCategories()}
      />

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
