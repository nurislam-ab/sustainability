import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import store from "./store";
import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductListPage from "./pages/ProductsListPage";
import ProductAddPage from "./pages/ProductAddPage";
import CategoryPage from "./pages/CategoryPage";
import MaterialCategoryPage from "./pages/MaterialCategoryPage";
import MaterialsPage from "./pages/MaterialsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import { Layout, Menu } from "antd";
import { Content, Footer, Header } from "antd/es/layout/layout";
import ImportPreviewPage from "./pages/ImportPreviewPage";
import Sidebar from "./components/Sidebar";
import ProductImportPage from "./pages/ProductImportPage";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <Router>
        <Layout>
          <Sidebar />
          <Layout style={{ marginLeft: 200 }}>
            <Header>
              <div className="logo" />
              <Menu theme="dark" mode="horizontal" defaultSelectedKeys={["1"]}>
                <Menu.Item key="1">
                  <a href="/">Home</a>
                </Menu.Item>
                <Menu.Item key="2">
                  <a href="/import">Import</a>
                </Menu.Item>
              </Menu>
            </Header>
            <Content style={{ margin: "24px 16px 0", overflow: "initial" }}>
              <div className="site-layout-content">
                <Routes>
                  <Route exact path="/" element={<App />} />
                  <Route path="/categories" element={<CategoryPage />} />
                  <Route
                    path="/material-categories"
                    element={<MaterialCategoryPage />}
                  />
                  <Route path="/materials" element={<MaterialsPage />} />
                  <Route path="/products" element={<ProductListPage />} />
                  <Route
                    path="/products/:id"
                    element={<ProductDetailsPage />}
                  />
                  <Route path="/products/new" element={<ProductAddPage />} />
                  <Route
                    path="/products/import"
                    element={<ProductImportPage />}
                  />
                  <Route path="/products-list" element={<ProductListPage />} />
                  <Route path="/import" element={<ImportPreviewPage />} />
                </Routes>
              </div>
            </Content>
            <Footer style={{ textAlign: "center" }}>
              © 2024 Created by Group №4 (even though there are 5 of us)
            </Footer>
          </Layout>
        </Layout>
      </Router>
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
