import React, { useState } from "react";
import { Layout } from "antd";
import CategoryList from "./components/CategoryList";
import CategoryView from "./components/CategoryView";

// import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
// import { Container } from "react-bootstrap";
// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import HomeScreen from "./screens/HomeScreen";
// import ProductScreen from "./screens/ProductScreen";
const { Header, Content } = Layout;

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="App">
      {/* <MaterialsCategories />
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
      <ImportComponentForm /> */}
    </div>
    // <Layout>
    //   <Header>
    //     <div style={{ color: "white", fontSize: "20px" }}>
    //       Product Categories
    //     </div>
    //   </Header>
    //   <Content style={{ padding: "20px" }}>
    //     {!selectedCategory ? (
    //       <CategoryList onSelectCategory={setSelectedCategory} />
    //     ) : (
    //       <CategoryView
    //         categoryId={selectedCategory.id}
    //         onBack={() => setSelectedCategory(null)}
    //       />
    //     )}
    //   </Content>
    // </Layout>
  );
};

export default App;
