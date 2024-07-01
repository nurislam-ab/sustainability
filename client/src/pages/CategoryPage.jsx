// src/pages/CategoryPage.js
import React, { useState } from "react";
import { Layout , Typography} from "antd";
import CategoryList from "../components/CategoryList";
import CategoryView from "../components/CategoryView";


const { Header, Content } = Layout;
const { Title } = Typography;
const CategoryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <Layout>
      <Header>
        <h1>Product Categories</h1> 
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
