// src/pages/CategoryPage.js
import React, { useState } from "react";
import { Layout } from "antd";
import CategoryList from "../components/CategoryList";
import CategoryView from "../components/CategoryView";

const { Header, Content } = Layout;

const CategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <Layout>
      <Header>
        <div style={{ color: "white", fontSize: "20px" }}>
          Product Categories
        </div>
      </Header>
      <Content style={{ padding: "20px" }}>
        {!selectedCategory ? (
          <CategoryList onSelectCategory={setSelectedCategory} />
        ) : (
          <CategoryView
            categoryId={selectedCategory.id}
            onBack={() => setSelectedCategory(null)}
          />
        )}
      </Content>
    </Layout>
  );
};

export default CategoryPage;
