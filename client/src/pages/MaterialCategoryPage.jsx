// src/pages/MaterialCategoryPage.js
import React, { useState } from "react";
import { Layout } from "antd";
import MaterialCategoryList from "../components/MaterialCategoryList";
import MaterialCategoryView from "../components/MaterialCategoryView";

const { Header, Content } = Layout;

const MaterialCategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <Layout>
      <Header>
        <div style={{ color: "white", fontSize: "20px" }}>
          Material Categories
        </div>
      </Header>
      <Content style={{ padding: "20px" }}>
        {!selectedCategory ? (
          <MaterialCategoryList onSelectCategory={setSelectedCategory} />
        ) : (
          <MaterialCategoryView
            categoryId={selectedCategory.id}
            onBack={() => setSelectedCategory(null)}
          />
        )}
      </Content>
    </Layout>
  );
};

export default MaterialCategoryPage;
